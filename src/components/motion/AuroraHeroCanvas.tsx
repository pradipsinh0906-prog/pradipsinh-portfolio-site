import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _targetMouse = new THREE.Vector2(0, 0);
const _currentMouse = new THREE.Vector2(0, 0);

export const AuroraHeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 5.5;

    // 1. Subtle Aurora Shader Plane behind particle field
    const shaderGeo = new THREE.PlaneGeometry(18, 12, 1, 1);
    const shaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float wave1 = sin(uv.x * 3.1 + uTime * 0.25 + uMouse.x * 0.4) * 0.14;
          float wave2 = cos(uv.y * 2.6 - uTime * 0.2 + uMouse.y * 0.35) * 0.14;

          float dViolet = distance(uv, vec2(0.28 + wave1, 0.56 + wave2));
          float dCyan = distance(uv, vec2(0.74 - wave2, 0.42 - wave1));
          float dWarm = distance(uv, vec2(0.55 + wave1 * 0.5, 0.22));

          vec3 colViolet = vec3(0.545, 0.361, 0.965) * exp(-dViolet * 3.2) * 0.42;
          vec3 colCyan   = vec3(0.024, 0.714, 0.831) * exp(-dCyan * 3.3) * 0.38;
          vec3 colWarm   = vec3(0.961, 0.620, 0.043) * exp(-dWarm * 5.2) * 0.12;

          vec3 color = colViolet + colCyan + colWarm;
          float alpha = clamp(length(color) * 1.15, 0.0, 0.55);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });
    const auroraMesh = new THREE.Mesh(shaderGeo, shaderMat);
    auroraMesh.position.z = -2.2;
    scene.add(auroraMesh);

    // 2. Lightweight Cosmic Particle Constellation
    const count = 650;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorViolet = new THREE.Color('#8B5CF6');
    const colorCyan = new THREE.Color('#22D3EE');
    const colorWarm = new THREE.Color('#F59E0B');
    const mixed = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 12;
      positions[i3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i3 + 2] = (Math.random() - 0.5) * 4.5;

      const t = i / count;
      if (t > 0.94) {
        mixed.copy(colorWarm);
      } else {
        mixed.copy(colorViolet).lerp(colorCyan, (Math.sin(i * 0.37) + 1) * 0.5);
      }
      colors[i3] = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(pointsGeo, pointsMat);
    scene.add(particles);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      _targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      _targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
          return;
        }
      } catch {}
      frameId = window.setTimeout(cb, 80);
    };

    const renderFrame = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      _currentMouse.x = THREE.MathUtils.damp(_currentMouse.x, _targetMouse.x, 4, delta);
      _currentMouse.y = THREE.MathUtils.damp(_currentMouse.y, _targetMouse.y, 4, delta);

      shaderMat.uniforms.uTime.value = elapsed;
      shaderMat.uniforms.uMouse.value.copy(_currentMouse);

      particles.rotation.y = elapsed * 0.025 + _currentMouse.x * 0.12;
      particles.rotation.x = _currentMouse.y * 0.08;

      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      shaderGeo.dispose();
      shaderMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
