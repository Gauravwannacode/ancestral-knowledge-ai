"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { prefersReducedMotion } from "@/lib/motion";
import { readTokenRGB } from "@/lib/color";

/**
 * React Bits "Light Rays" — animated volumetric god-rays for the dark-theme
 * hero (the video fallback). Colored from the accent + indigo theme tokens.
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
uniform vec3 uColor;
uniform vec3 uColor2;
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
  vec2 p = uv - vec2(0.5, 1.25);
  float ang = atan(p.x, -p.y);
  float rays = fbm(vec2(ang * 6.0, uTime * 0.04 + uv.y * 1.5));
  rays = pow(rays, 2.2);
  float fade = smoothstep(1.05, -0.1, uv.y);
  float intensity = rays * fade;
  vec3 col = mix(uColor2, uColor, intensity);
  gl_FragColor = vec4(col * intensity, intensity * 0.85);
}
`;

export default function LightRays() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio, 2) });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: readTokenRGB("--c-accent", [0.79, 0.64, 0.15]) },
        uColor2: { value: readTokenRGB("--c-accent-2", [0.35, 0.29, 0.66]) },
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
