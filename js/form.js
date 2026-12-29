/* FIXIA signature: one field of blocks that takes different forms.
   Plain WebGL2, no library. Forms are lists of blocks: [x, y, z, size, accent]. */
(() => {
  const N = 1400;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  const box = (x0, x1, y0, y1, z0, z1, step, lime = 0, size = step * 0.9) => {
    const out = [];
    const n = (a, b) => Math.max(1, Math.round((b - a) / step));
    const nx = n(x0, x1), ny = n(y0, y1), nz = n(z0, z1);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++)
      out.push([x0 + (i + 0.5) * step, y0 + (j + 0.5) * step, z0 + (k + 0.5) * step, size, lime]);
    return out;
  };
  const ball = (cx, cy, cz, r, step, lime = 0) => box(-r, r, -r, r, -r, r, step, lime)
    .filter(([x, y, z]) => { const d = Math.hypot(x, y, z); return d <= r && d > r - step * 1.8; })
    .map(([x, y, z, s, l]) => [x + cx, y + cy, z + cz, s, l]);
  const disc = (cx, r, thick, step, lime = 0) => box(cx, cx + thick, -r, r, -r, r, step, lime)
    .filter(([, y, z]) => Math.hypot(y, z) <= r);
  const turnX = (list, a) => list.map(([x, y, z, s, l]) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a), s, l]);

  // The bug: a pixel beetle seen from above.
  const oval = (cx, cy, rx, ry, dome, step, paint) => {
    const out = [];
    for (let x = -rx; x <= rx; x += step) for (let y = -ry; y <= ry; y += step) {
      const d = (x / rx) ** 2 + (y / ry) ** 2; if (d > 1) continue;
      const top = Math.max(step, dome * Math.sqrt(1 - d));
      for (let z = 0; z < top; z += step) if (z > top - step * 2 || d > 0.72) out.push([x + cx, y + cy, z, step * 0.9, paint(x, y)]);
    }
    return out;
  };
  const bug = () => {
    const s = 0.125, spot = (x, y) => [[0.45, 0.35], [0.5, -0.4], [0.28, -0.85]].some(([a, b]) => Math.hypot(Math.abs(x) - a, y - b) < 0.17);
    const out = [...oval(0, -0.3, 0.98, 1.2, 0.7, s, (x, y) => (Math.abs(x) < s * 0.6 || spot(x, y) ? 0 : 1)), ...oval(0, 1.02, 0.56, 0.36, 0.42, s, x => (Math.abs(x) > 0.3 ? 0 : 1))];
    [-1, 1].forEach(m => {
      [[0.55, 1.05, 1.35], [-0.2, 1.2, -0.25], [-0.9, 1.0, -1.7]].forEach(([y, x1, y1], n) => {
        for (let i = 0; i <= 9; i++) { const k = i / 9, bend = Math.sin(k * 3.14) * (n === 1 ? 0.22 : 0.12); out.push([m * (0.85 + k * (x1 - 0.1)), y + (y1 - y) * k + bend, 0.12 + Math.sin(k * 3.14) * 0.3, 0.13, 0]); }
      });
      for (let i = 0; i < 6; i++) out.push([m * (0.2 + i * 0.1), 1.36 + i * 0.11 - i * i * 0.006, 0.25 + i * 0.03, 0.1, 0]);
    });
    const a = 0.5, c = Math.cos(a), d = Math.sin(a);
    return turnX(out.map(([x, y, z, q, l]) => [(x * c - y * d) * 1.05, (x * d + y * c) * 1.05, (z - 0.2) * 1.05, q * 1.05, l]), -0.5);
  };

  const FORMS = {
    bug,
    scatter: () => Array.from({ length: N }, () => {
      const a = rnd() * 6.283, r = Math.sqrt(rnd());
      return [Math.cos(a) * r * 3.7, Math.sin(a) * r * 1.9, (rnd() - 0.5) * 3, 0.04 + rnd() * 0.15, rnd() < 0.09 ? 1 : 0];
    }),
    mark: () => [...box(-1.2, -0.5, -1.5, 1.5, -0.35, 0.35, 0.175), ...box(-0.5, 1.25, 0.8, 1.5, -0.35, 0.35, 0.175), ...ball(0.62, -0.52, 0, 0.66, 0.165, 1)],
    web: () => [...box(-1.9, 1.9, -1.25, 1.25, 0, 0.18, 0.18), ...box(-1.9, 1.9, 1.06, 1.24, 0.18, 0.36, 0.18), ...box(-1.55, 0.25, -0.05, 0.67, 0.18, 0.54, 0.18, 1),
      ...box(-1.55, -0.65, -0.9, -0.36, 0.18, 0.36, 0.18), ...box(-0.45, 0.45, -0.9, -0.36, 0.18, 0.36, 0.18), ...box(0.65, 1.55, -0.9, -0.36, 0.18, 0.36, 0.18)],
    app: () => [...box(-0.8, 0.8, -1.6, 1.6, -0.16, 0.16, 0.16), ...box(-0.56, 0.56, 0.56, 1.2, 0.16, 0.32, 0.16), ...box(-0.56, 0.56, 0.08, 0.24, 0.16, 0.32, 0.16),
      ...box(-0.56, 0.56, -0.4, -0.24, 0.16, 0.32, 0.16), ...box(-0.56, 0.56, -1.2, -0.88, 0.16, 0.48, 0.16, 1)],
    software: () => {
      const h = [2, 4, 3, 6, 4, 7, 9], out = [];
      h.forEach((n, i) => { for (let row = 0; row < 3; row++) {
        const top = Math.max(1, n - row * 2);
        out.push(...box(-1.75 + i * 0.5, -1.39 + i * 0.5, -1.15, -1.15 + top * 0.26, 0.7 - row * 0.65, 1.0 - row * 0.65, 0.18, i === 6 && !row ? 1 : 0));
      } });
      return [...out, ...box(-1.9, 1.75, -1.36, -1.18, -0.8, 1.15, 0.2)];
    },
    erp: () => {
      const out = [...box(-0.36, 0.36, -0.36, 0.36, -0.36, 0.36, 0.18, 1)];
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([x, y, z]) => {
        const c = 1.45; out.push(...box(-0.27, 0.27, -0.27, 0.27, -0.27, 0.27, 0.18).map(p => [p[0] + x * c, p[1] + y * c, p[2] + z * c, p[3], 0]));
        for (let i = 0; i < 5; i++) { const d = 0.52 + i * 0.15; out.push([x * d, y * d, z * d, 0.09, 0]); }
      });
      return out;
    },
    saas: () => turnX([0, 1, 2, 3].flatMap(l => box(-1.2, 1.2, -1.2, 1.2, -0.95 + l * 0.6, -0.79 + l * 0.6, 0.16, 0).map(p => l === 3 && p[0] > -0.2 && p[1] < 0.2 ? [p[0], p[1], p[2], p[3], 1] : p)), -1.12),
    ai: () => {
      const fib = (n, r, s, l) => Array.from({ length: n }, (_, i) => {
        const y = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996;
        return [Math.cos(a) * q * r, y * r, Math.sin(a) * q * r, s, l];
      });
      return [...fib(560, 1.6, 0.085, 0), ...fib(150, 0.62, 0.13, 1)];
    },
    automation: () => {
      const out = [];
      for (let i = 0; i < 60; i++) for (let j = 0; j < 12; j++) {
        const a = i / 60 * 6.283, b = j / 12 * 6.283, r = 1.25 + Math.cos(b) * 0.36;
        out.push([Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 0.36, 0.125, i < 15 ? 1 : 0]);
      }
      return out;
    },
    dumbbell: () => [...box(-1.0, 1.0, -0.16, 0.16, -0.16, 0.16, 0.16), ...disc(-1.32, 0.95, 0.34, 0.17, 1), ...disc(0.98, 0.95, 0.34, 0.17, 1), ...disc(-1.66, 0.62, 0.34, 0.17), ...disc(1.32, 0.62, 0.34, 0.17), ...box(-1.9, -1.66, -0.16, 0.16, -0.16, 0.16, 0.16), ...box(1.66, 1.9, -0.16, 0.16, -0.16, 0.16, 0.16)],
  };

  const cache = {};
  const points = (name) => {
    if (cache[name]) return cache[name];
    seed = 7;
    let list = FORMS[name]();
    // Spread any blocks over the limit evenly; hide spare blocks inside others.
    if (list.length > N) list = Array.from({ length: N }, (_, i) => list[Math.floor(i * list.length / N)]);
    const order = list.map((p) => [rnd(), p]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
    const data = new Float32Array(N * 5);
    for (let i = 0; i < N; i++) {
      const p = order[i % order.length];
      data.set(i < order.length ? p : [p[0], p[1], p[2], 0, p[4]], i * 5);
    }
    return (cache[name] = data);
  };

  const VS = `#version 300 es
  in vec3 p; in vec3 n; in vec4 a; in float la; in vec4 b; in float lb; in vec4 r;
  uniform float t, time, asp, ca, cb, zoom, wa, wb; uniform vec2 rot, off;
  out vec3 vn; out float vl; out float vz;
  mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
  mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
  void main(){
    float k=smoothstep(0.,1.,clamp(t*1.5-r.w*.5,0.,1.)), fly=sin(k*3.14159), ch=mix(ca,cb,k);
    vec3 c=mix(a.xyz,b.xyz,k)+(r.xyz-.5)*fly*1.5;
    c+=ch*.09*vec3(sin(time*.5+r.x*20.),cos(time*.4+r.y*20.),0.);
    c+=mix(wa,wb,k)*smoothstep(1.15,1.7,length(c.xy))*vec3(.05*cos(time*7.+floor(c.y*3.)*2.),.09*sin(time*7.+floor(c.y*3.)*2.),.04);
    mat3 own=ry((ch*(r.x*6.28+time*.25))+fly*r.y*2.)*rx((ch*(r.y*6.28))+fly*r.x*2.);
    mat3 all=rx(rot.x)*ry(rot.y);
    vec3 w=all*(own*p*mix(a.w,b.w,k)+c);
    vn=all*own*n; vl=mix(la,lb,k); w.z-=8.5; vz=-w.z;
    gl_Position=vec4(w.x*zoom/asp+off.x*-w.z,w.y*zoom+off.y*-w.z,(-w.z-8.5)*.12*-w.z,-w.z);
  }`;
  const FS = `#version 300 es
  precision highp float; in vec3 vn; in float vl; in float vz; uniform float inv; out vec4 o;
  void main(){
    vec3 n=normalize(vn); float d=max(0.,dot(n,normalize(vec3(-.45,.75,.6)))), rim=max(0.,dot(n,normalize(vec3(.9,-.1,.25))));
    vec3 plain=mix(mix(vec3(.13),vec3(.95),pow(d,1.2)),mix(vec3(.0),vec3(.20),d),inv)+rim*.06;
    vec3 fire=mix(mix(vec3(.52,.10,.02),vec3(1.,.31,.12),clamp(d*.75+.38,0.,1.)),mix(vec3(.66,.60,.58),vec3(1.),clamp(d+.25,0.,1.)),inv);
    o=vec4(mix(plain,fire,vl)*clamp(1.55-vz*.062,.55,1.),1.);
  }`;

  function mount(host) {
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    const gl = cv.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
    if (!gl) { host.classList.remove('wait'); return; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { host.classList.remove('wait'); return; }
    host.prepend(cv); gl.useProgram(pr);
    const U = {}; ['t', 'time', 'asp', 'ca', 'cb', 'zoom', 'rot', 'off', 'wa', 'wb', 'inv'].forEach(k => (U[k] = gl.getUniformLocation(pr, k)));
    const at = k => gl.getAttribLocation(pr, k);

    const cube = [];
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([u, v, w]) => [-1, 1].forEach(s => {
      const c = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; if (s < 0) c.reverse();
      c.forEach(([x, y]) => { const q = [0, 0, 0], m = [0, 0, 0]; q[u] = x / 2; q[v] = y / 2; q[w] = s / 2; m[w] = s; cube.push(...q, ...m); });
    }));
    const buf = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
    const attr = (name, size, stride, offset, div) => { const l = at(name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, offset); gl.vertexAttribDivisor(l, div); };
    buf(new Float32Array(cube)); attr('p', 3, 24, 0, 0); attr('n', 3, 24, 12, 0);
    seed = 99; buf(new Float32Array(Array.from({ length: N * 4 }, rnd))); attr('r', 4, 16, 0, 1);
    const bufs = {}; const use = (name, a, l) => { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[name] || (bufs[name] = buf(points(name)))); attr(a, 4, 20, 0, 1); attr(l, 1, 20, 16, 1); };
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);

    let to = host.dataset.form || 'mark', from = host.dataset.from || to, t = from === to || still ? 1 : 0, dur = 2400, held = false, inv = 0, size2 = 1;
    const bind = () => { use(from, 'a', 'la'); use(to, 'b', 'lb'); }; bind();
    let px = 0, py = 0, sx = 0, sy = 0, seen = false, raf = 0, last = 0, clock = 0, w = 0, h = 0;
    const base = +(host.dataset.zoom || 3.1), ox = +(host.dataset.x || 0), oy = +(host.dataset.y || 0);
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2); w = host.clientWidth; h = host.clientHeight;
      cv.width = Math.max(1, w * d); cv.height = Math.max(1, h * d); gl.viewport(0, 0, cv.width, cv.height); if (!raf) frame(performance.now());
    };
    function frame(now) {
      const gap = now - last || 16, dt = Math.min(50, gap); last = now; clock += dt / 1000; raf = 0;
      if (t < 1 && !held) t = Math.min(1, t + Math.min(250, gap) / dur);
      sx += (px - sx) * 0.05; sy += (py - sy) * 0.05;
      const narrow = Math.min(1, (w / h) / 1.08), scroll = host.dataset.scroll ? Math.min(1, Math.max(0, scrollY / innerHeight)) : 0;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(U.t, t); gl.uniform1f(U.time, clock); gl.uniform1f(U.asp, w / h); gl.uniform1f(U.zoom, base * narrow * size2); gl.uniform1f(U.wa, from === 'bug' ? 1 : 0); gl.uniform1f(U.wb, to === 'bug' ? 1 : 0); gl.uniform1f(U.inv, inv);
      gl.uniform1f(U.ca, from === 'scatter' ? 1 : 0); gl.uniform1f(U.cb, to === 'scatter' ? 1 : 0);
      gl.uniform2f(U.rot, 0.16 + sy * 0.22 + scroll * 0.7, -0.42 + Math.min(1, clock / 2) * 0.1 + sx * 0.45 + scroll * 1.5);
      gl.uniform2f(U.off, innerWidth > 860 ? ox : 0, innerWidth > 860 ? oy : 0);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, N);
      const moving = t < 1 && !held || from === 'bug' && t < 1 || to === 'bug' || to === 'scatter' || clock < 2.2 || Math.abs(px - sx) + Math.abs(py - sy) > 0.004;
      if (seen && !still && moving && !document.hidden) raf = requestAnimationFrame(frame);
    }
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    host.morph = name => {
      if (name === to || !FORMS[name]) return;
      from = t > 0.5 ? to : from; to = name; t = still ? 1 : 0; dur = 1100; bind(); wake();
    };
    // Scroll control: step between two forms by hand. dark = 1 switches to the colours used on orange.
    host.scrub = (a, b, k, dark = 0, zoom = 1) => {
      if (a !== from || b !== to) { from = a; to = b; bind(); }
      held = true; t = k; inv = dark; size2 = zoom; if (!raf) frame(performance.now());
    };
    host.dispatchEvent(new Event('ready'));
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); host.classList.remove('on', 'wait'); });
    new ResizeObserver(size).observe(host);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(host);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && seen) wake(); });
    if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; if (seen && !still) wake(); }, { passive: true });
    size(); host.classList.remove('wait'); host.classList.add('on');
  }

  const start = host => { try { mount(host); } catch (e) { host.classList.remove('wait', 'on'); } };
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); start(e.target); } }), { rootMargin: '60% 0px' });
  document.querySelectorAll('[data-form]').forEach(h => { h.classList.add('wait'); near.observe(h); });
})();
