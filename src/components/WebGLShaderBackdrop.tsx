"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
          dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
          dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec2 curl(vec2 p) {
    float eps = 0.08;
    float n1 = noise(vec2(p.x, p.y + eps));
    float n2 = noise(vec2(p.x, p.y - eps));
    float n3 = noise(vec2(p.x + eps, p.y));
    float n4 = noise(vec2(p.x - eps, p.y));
    float a = (n1 - n2) / (2.0 * eps);
    float b = (n3 - n4) / (2.0 * eps);
    return vec2(a, -b);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = vUv * aspect * 1.45;
    float t = uTime * 0.055;

    vec2 c1 = curl(p + vec2(t, -t * 0.6));
    vec2 c2 = curl(p * 1.6 - c1 * 0.35 + vec2(-t * 0.4, t * 0.5));

    float wispWarm = smoothstep(-0.35, 0.85, noise(p + c1 * 0.45 + t * 0.25));
    float wispTeal = smoothstep(-0.25, 0.90, noise(p * 1.25 - c2 * 0.40 - t * 0.2));

    // Warm archival paper base (#F5F3EE)
    vec3 paper = vec3(0.961, 0.953, 0.933);
    // Soft warm-terracotta (#C43800) & clinical-teal (#0D6E6B) wisps at ultra-low contrast
    vec3 terracotta = vec3(0.769, 0.220, 0.000);
    vec3 teal = vec3(0.051, 0.431, 0.420);

    vec3 col = paper;
    col = mix(col, terracotta, wispWarm * 0.042);
    col = mix(col, teal, wispTeal * 0.048);

    // Subtle radial paper vignette keeping center extra clean
    float centerFade = smoothstep(0.15, 0.95, length(vUv - 0.5));
    col = mix(paper, col, 0.55 + 0.45 * centerFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function WebGLShaderBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas,
        dpr: 1,
        alpha: false,
        antialias: false,
        depth: false,
      });
    } catch {
      return;
    }

    const { gl } = renderer;
    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [window.innerWidth, window.innerHeight] },
      },
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new Mesh(gl, { geometry, program });

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      // Render low-frequency paper wisps at 0.3x resolution (~11x fewer pixels)
      // CSS w-full h-full upscales smoothly with zero visual loss and huge GPU savings.
      const scale = 0.3;
      const rw = Math.max(240, Math.floor(width * scale));
      const rh = Math.max(160, Math.floor(height * scale));
      renderer.setSize(rw, rh);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      program.uniforms.uResolution.value = [rw, rh];
      if (prefersReducedMotion) {
        renderer.render({ scene: mesh });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    if (prefersReducedMotion) {
      renderer.render({ scene: mesh });
      return () => {
        window.removeEventListener("resize", handleResize);
        gl.getExtension("WEBGL_LOSS_CONTEXT")?.loseContext();
      };
    }

    let rafId = 0;
    const start = performance.now();
    let lastRender = 0;
    const FRAME_INTERVAL_MS = 1000 / 24; // 24fps is plenty for slow paper wisps

    const update = (now: number) => {
      rafId = requestAnimationFrame(update);
      if (document.hidden) return;
      if (now - lastRender < FRAME_INTERVAL_MS) return;
      lastRender = now;
      program.uniforms.uTime.value = (now - start) * 0.001;
      renderer.render({ scene: mesh });
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      gl.getExtension("WEBGL_LOSS_CONTEXT")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none select-none no-print"
    />
  );
}
