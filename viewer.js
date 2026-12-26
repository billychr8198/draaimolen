// Full-screen photo viewer: whole photo first, then zoom with buttons, wheel, pinch, double tap or keys.
const Viewer = (() => {
  const d = document.createElement('dialog'); d.id = 'zoomer'; d.setAttribute('aria-label', 'Photo viewer');
  d.innerHTML = `<div class="zs"><img alt="" draggable="false"></div><p class="zt"><b></b><a target="_blank" rel="noopener"></a></p>
    <div class="zb"><button data-z="out" aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button data-z="in" aria-label="Zoom in">+</button><button data-z="fit">Fit</button></div><button class="zx" data-z="close" aria-label="Close photo">✕</button>`;
  document.body.append(d);
  const st = d.querySelector('.zs'), im = d.querySelector('img'), out = d.querySelector('output'), P = new Map(), MAX = 10;
  let k = 1, x = 0, y = 0, w = 0, h = 0, ratio = 1.5, src = null, level = 0, gap = 0, moved = 0, lastTap = 0;
  const clamp = (v, a) => Math.min(a, Math.max(-a, v));
  // x, y: how far the photo's centre sits from the centre of the screen
  function put(){
    x = clamp(x, Math.max(0, (w*k - st.clientWidth)/2)); y = clamp(y, Math.max(0, (h*k - st.clientHeight)/2));
    im.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${k})`;
    out.textContent = Math.round(k*100) + '%'; st.classList.toggle('in', k > 1);
    d.querySelector('[data-z=out]').disabled = k <= 1; d.querySelector('[data-z=in]').disabled = k >= MAX;
    const need = w*k*(devicePixelRatio || 1); if (need > 1920*1.1) load(3840); else if (need > 1280*1.05) load(1920);
  }
  function fit(){ const W = st.clientWidth, H = Math.max(160, st.clientHeight - 172); w = Math.min(W, H*ratio); h = w/ratio; im.style.width = w+'px'; im.style.height = h+'px'; k = 1; x = y = 0; put(); }
  function zoom(f, cx, cy){ const r = st.getBoundingClientRect(), n = Math.min(MAX, Math.max(1, k*f)); f = n/k;
    const a = (cx ?? r.left + r.width/2) - r.left - r.width/2, b = (cy ?? r.top + r.height/2) - r.top - r.height/2;
    x = a - (a - x)*f; y = b - (b - y)*f; k = n; put(); }
  // Sharper versions load in the background and replace the photo without moving it.
  function load(px){ if (px <= level || !src) return; level = px; const s = src, i = new Image(); i.onload = () => { if (s === src && px === level) im.src = i.src; }; i.src = s(px); }
  d.addEventListener('click', e => { const z = e.target.closest('[data-z]')?.dataset.z; if (z === 'in') zoom(1.6); if (z === 'out') zoom(1/1.6); if (z === 'fit') fit(); if (z === 'close') d.close(); });
  d.addEventListener('keydown', e => { const s = 90, m = {'+':()=>zoom(1.6), '=':()=>zoom(1.6), '-':()=>zoom(1/1.6), '0':fit, ArrowLeft:()=>{x+=s;put()}, ArrowRight:()=>{x-=s;put()}, ArrowUp:()=>{y+=s;put()}, ArrowDown:()=>{y-=s;put()}}[e.key]; if (m && !e.ctrlKey && !e.metaKey) { e.preventDefault(); m(); } });
  st.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY*(e.ctrlKey ? .01 : .0018)), e.clientX, e.clientY); }, {passive:false});
  st.addEventListener('pointerdown', e => { st.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) moved = 0; gap = 0; });
  st.addEventListener('pointermove', e => { const a = P.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; P.set(e.pointerId, b);
    if (P.size === 1) { x += b[0]-a[0]; y += b[1]-a[1]; moved += Math.hypot(b[0]-a[0], b[1]-a[1]); put(); }
    if (P.size === 2) { moved = 99; const [p, q] = [...P.values()], g = Math.hypot(p[0]-q[0], p[1]-q[1]); if (gap) zoom(g/gap, (p[0]+q[0])/2, (p[1]+q[1])/2); gap = g; } });
  const up = e => { if (!P.delete(e.pointerId)) return; gap = 0; if (e.type !== 'pointerup' || moved > 8 || P.size) return;
    if (e.timeStamp - lastTap < 320) { lastTap = 0; k > 1 ? fit() : zoom(2.5, e.clientX, e.clientY); } else lastTap = e.timeStamp; };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  addEventListener('resize', () => d.open && fit());
  d.addEventListener('close', () => { src = null; im.removeAttribute('src'); P.clear(); });
  return { open(thumb, url, name, link){ src = url; level = 1280; ratio = thumb.naturalWidth/thumb.naturalHeight; im.src = thumb.src; im.alt = thumb.alt;
    d.querySelector('.zt b').textContent = name; const a = d.querySelector('.zt a'); a.href = link.href; a.textContent = link.textContent; d.showModal(); fit(); } };
})();
