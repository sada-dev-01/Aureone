'use client';
// ONE persistent WebGL canvas for the whole site. Pages never create their own
// watch - they only move `target` (lib/pose.js). That is why every page feels
// like the same product seen from a different angle.
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildWatch } from '@/lib/buildWatch';
import { current, target, style } from '@/lib/pose';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function WatchCanvas() {
  const wrapRef = useRef(null);
  const shadowRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'gl';
    wrap.prepend(canvas);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      canvas.remove();
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // studio reflections for the metal
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 60);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(3, 4, 6);
    const rimLight = new THREE.DirectionalLight(0x9fb4ff, 1.2);
    rimLight.position.set(-5, 2, -3);
    scene.add(keyLight, rimLight);

    const watch = buildWatch();
    scene.add(watch.group);

    let w = 0;
    let h = 0;
    const size = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      if (nw === w && Math.abs(nh - h) < 120) return; // ignore mobile URL-bar resize
      w = nw; h = nh;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    size();
    window.addEventListener('resize', size);

    let last = performance.now();
    let t = 0;
    const keys = Object.keys(current);
    let raf;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      // chase the target: this is the smoothing that removes all jank
      const k = 1 - Math.exp(-dt * 5);
      for (const key of keys) current[key] += (target[key] - current[key]) * k;

      // responsive fit
      const aspect = w / h;
      const fit = aspect < 1 ? 1 + (1 - aspect) * 0.85 : 1;
      const xk = aspect < 0.8 ? 0.25 : aspect < 1.2 ? 0.6 : 1;
      const vh = 2 * current.camZ * fit * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const yOff = aspect < 0.8 ? vh * 0.13 : 0;
      camera.position.z = current.camZ * fit;

      watch.update(t, current, style, k, { xk, yOff });
      canvas.style.opacity = clamp(current.fade, 0, 1);

      // shadow expands / contracts with depth and narrows when the watch turns side-on
      const sh = shadowRef.current;
      if (sh) {
        const pxPerUnit = h / vh;
        const depth = clamp((8.5 / (current.camZ * fit)) * current.scale * current.zoom, 0.5, 2.4);
        const side = 0.55 + 0.45 * Math.abs(Math.cos(current.rotY));
        const o = clamp((current.camZ - 4.5) / 3, 0, 1) * clamp(current.fade, 0, 1) * 0.9 * current.shadow;
        sh.style.transform = `translate3d(${current.x * xk * pxPerUnit}px,0,0) scale(${depth * side},${depth})`;
        sh.style.opacity = o;
      }

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      watch.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div ref={wrapRef} className="canvas-wrap" aria-hidden="true">
      <div ref={shadowRef} className="watch-shadow" />
      {failed && <img className="gl-fallback" src="/aureone-one.jpg" alt="" />}
    </div>
  );
}