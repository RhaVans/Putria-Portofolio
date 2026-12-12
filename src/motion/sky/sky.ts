import { VERT, FRAG } from './shader';

type Tier = 'high' | 'medium';

export interface SkyHandle {
  ready: Promise<void>;
  destroy: () => void;
}

const TIER_KEY = 'po-sky-tier';

let handle: SkyHandle | null = null;
let mountedCanvas: HTMLCanvasElement | null = null;

type GL = WebGLRenderingContext | WebGL2RenderingContext;

function compile(gl: GL, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function create(wrapper: HTMLElement, canvas: HTMLCanvasElement, gl: GL): SkyHandle {
  let tier: Tier =
    (sessionStorage.getItem(TIER_KEY) as Tier | null) ?? (window.innerWidth < 768 ? 'medium' : 'high');

  let raf = 0;
  let running = false;
  let destroyed = false;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let uniform = {
    res: null as WebGLUniformLocation | null,
    time: null as WebGLUniformLocation | null,
    scroll: null as WebGLUniformLocation | null,
    pointer: null as WebGLUniformLocation | null,
    intensity: null as WebGLUniformLocation | null,
  };
  let startedAt = performance.now();
  let frameTimes: number[] = [];
  let probed = sessionStorage.getItem(TIER_KEY) !== null;
  let last = 0;
  let acc = 0;
  let frames = 0;
  let covered = false;
  let checkTick = 0;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let readyResolve: (() => void) | null = null;
  const ready = new Promise<void>((resolve) => {
    readyResolve = resolve;
  });

  function build(): boolean {
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    program = gl.createProgram();
    if (!program) return false;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    uniform = {
      res: gl.getUniformLocation(program, 'uRes'),
      time: gl.getUniformLocation(program, 'uTime'),
      scroll: gl.getUniformLocation(program, 'uScroll'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      intensity: gl.getUniformLocation(program, 'uIntensity'),
    };
    return true;
  }

  function resize(): void {
    const dpr =
      tier === 'high'
        ? Math.min(window.devicePixelRatio || 1, 1.75)
        : Math.min(window.devicePixelRatio || 1, 1);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function isCovered(): boolean {
    const blocks = document.querySelectorAll<HTMLElement>('[data-sky-block]');
    const mid = window.innerHeight * 0.5;
    for (const block of blocks) {
      const rect = block.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom >= mid) return true;
    }
    return false;
  }

  function draw(now: number): void {
    if (!program) return;
    const time = (now - startedAt) / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    gl.uniform2f(uniform.res, canvas.width, canvas.height);
    gl.uniform1f(uniform.time, time);
    gl.uniform1f(uniform.scroll, window.scrollY / scrollMax);
    gl.uniform2f(uniform.pointer, pointer.x, pointer.y);
    gl.uniform1f(uniform.intensity, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!canvas.classList.contains('is-ready')) {
      canvas.classList.add('is-ready');
      wrapper.classList.add('is-live');
      readyResolve?.();
      readyResolve = null;
    }
  }

  function loop(now: number): void {
    if (destroyed) return;
    raf = requestAnimationFrame(loop);

    const delta = now - last;
    last = now;

    if (now - startedAt < 900 || frames < 40) {
      if (frameTimes.length < 40 && delta < 200) frameTimes.push(delta);
      if (frameTimes.length === 40 && !probed) {
        const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        probed = true;
        if (avg > 30 && tier === 'high') {
          tier = 'medium';
          resize();
        }
        sessionStorage.setItem(TIER_KEY, tier);
      }
    }

    acc += delta;
    frames += 1;

    if (document.hidden) {
      last = now;
      return;
    }

    if (checkTick++ % 12 === 0) covered = isCovered();
    if (covered) return;

    const step = tier === 'high' ? 0 : 1000 / 30;
    if (step && acc < step) return;
    acc = 0;

    resize();
    draw(now);
  }

  function start(): void {
    if (running || destroyed) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  function stop(): void {
    running = false;
    cancelAnimationFrame(raf);
  }

  function onPointerMove(event: PointerEvent): void {
    pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (0.5 - event.clientY / window.innerHeight) * 2;
  }

  function onVisibility(): void {
    if (document.hidden) stop();
    else start();
  }

  function onLost(event: Event): void {
    event.preventDefault();
    stop();
    wrapper.classList.remove('is-live');
    canvas.classList.remove('is-ready');
  }

  function onRestored(): void {
    if (!build()) return;
    resize();
    start();
  }

  function onScroll(): void {
    if (!running && !document.hidden) start();
  }

  if (!build()) {
    readyResolve?.();
    return { ready, destroy: () => {} };
  }

  resize();
  wrapper.classList.add('is-live');
  canvas.classList.add('is-ready');
  readyResolve?.();
  readyResolve = null;

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  start();

  return {
    ready,
    destroy() {
      destroyed = true;
      stop();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      wrapper.classList.remove('is-live');
    },
  };
}

export function initSky(): SkyHandle | null {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const conn = (navigator as { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return null;

  if (handle && mountedCanvas?.isConnected) return handle;

  const wrapper = document.querySelector<HTMLElement>('[data-sky]');
  const canvas = wrapper?.querySelector<HTMLCanvasElement>('canvas');
  if (!wrapper || !canvas) return null;

  const attrs: WebGLContextAttributes = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  };
  const gl = (canvas.getContext('webgl2', attrs) ||
    canvas.getContext('webgl', attrs)) as GL | null;
  if (!gl) return null;

  handle?.destroy();
  handle = create(wrapper, canvas, gl);
  mountedCanvas = canvas;
  return handle;
}
