"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { prefersReducedMotion } from "@/lib/motion";
import { readTokenRGB } from "@/lib/color";

/**
 * React Bits "Silk" — a slow, flowing silk-like texture for the light-theme hero
 * (the video fallback). Warm parchment + saffron tones from the theme tokens.
 * Renders a single static frame under reduced motion.
 */
const VERT = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uAccent;
varying vec2 vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = vUv;
  float t = uTime * 0.05;
  vec2 q = uv * 3.0;
  float warp = fbm(q + vec2(t, -t));
  float pattern = fbm(q + warp * 2.0 + vec2(0.0, t));
  // silky sheen bands
  float sheen = 0.5 + 0.5 * sin((pattern + uv.x + uv.y) * 6.2831 + t);
  vec3 col = mix(uBase, uAccent, smoothstep(0.35, 0.95, pattern) * 0.6);
  col += (sheen - 0.5) * 0.06;
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function Silk() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2) });
    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uBase: { value: readTokenRGB("--c-base", [0.97, 0.95, 0.91]) },
        uAccent: { value: readTokenRGB("--c-accent", [0.88, 0.54, 0.18]) },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const reduced = prefersReducedMotion();
    const render = (t: number) => {
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
      if (!reduced) raf = requestAnimationFrame(render);
    };
    render(0);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      gl.canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div ref={containerRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
