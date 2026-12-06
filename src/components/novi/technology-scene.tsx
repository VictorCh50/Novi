import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { images } from "@/lib/catalogue";
export default function TechnologyScene() {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    const css = getComputedStyle(host);
    const token = (name: string) => css.getPropertyValue(name).trim();
    const swatch = document.createElement("canvas");
    swatch.width = 1;
    swatch.height = 1;
    const swatchContext = swatch.getContext("2d");
    function color(name: string) {
      if (!swatchContext) return new THREE.Color();
      swatchContext.clearRect(0, 0, 1, 1);
      swatchContext.fillStyle = token(name);
      swatchContext.fillRect(0, 0, 1, 1);
      const pixel = swatchContext.getImageData(0, 0, 1, 1).data;
      return new THREE.Color(
        (pixel[0] ?? 0) / 255,
        (pixel[1] ?? 0) / 255,
        (pixel[2] ?? 0) / 255,
      ).convertSRGBToLinear();
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 2.2, 8.7);
    camera.lookAt(0, 0.1, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    host.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(color("--scene-light"), 2.7));
    const light = new THREE.DirectionalLight(color("--scene-light"), 5);
    light.position.set(-3, 6, 5);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    scene.add(light);
    const rim = new THREE.DirectionalLight(color("--scene-blue"), 3);
    rim.position.set(5, 2, -3);
    scene.add(rim);
    const assembly = new THREE.Group();
    scene.add(assembly);
    assembly.rotation.y = -0.34;
    assembly.position.y = -0.1;
    const metal = new THREE.MeshStandardMaterial({
      color: color("--scene-metal"),
      metalness: 0.72,
      roughness: 0.3,
    });
    const dark = new THREE.MeshStandardMaterial({
      color: color("--scene-dark"),
      metalness: 0.35,
      roughness: 0.4,
    });
    const keys = new THREE.MeshStandardMaterial({ color: color("--scene-key"), roughness: 0.65 });
    function box(
      w: number,
      h: number,
      d: number,
      material: THREE.Material,
      x: number,
      y: number,
      z: number,
      parent: THREE.Group = assembly,
      r = 0.045,
    ) {
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }
    // Laptop base, keyboard and trackpad.
    box(3.65, 0.13, 2.35, metal, 0, -0.48, 0.36);
    box(3.58, 0.027, 2.28, metal, 0, -0.397, 0.36);
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 14; col++)
        box(
          0.2,
          0.018,
          0.16,
          keys,
          (col - 6.5) * 0.232,
          -0.37,
          -0.47 + row * 0.195,
          assembly,
          0.017,
        );
    box(1.6, 0.015, 0.15, keys, 0, -0.37, 0.53, assembly, 0.02);
    box(1.13, 0.012, 0.62, metal, 0, -0.375, 1.05, assembly, 0.025);
    // Lid and screen.
    const lid = new THREE.Group();
    lid.position.set(0, -0.43, -0.76);
    lid.rotation.x = -0.19;
    assembly.add(lid);
    box(3.65, 2.35, 0.12, dark, 0, 1.17, 0, lid, 0.07);
    box(3.57, 2.27, 0.04, metal, 0, 1.17, -0.075, lid, 0.06);
    box(3.4, 2.08, 0.018, dark, 0, 1.18, 0.069, lid, 0.02);
    const screen = document.createElement("canvas");
    screen.width = 1024;
    screen.height = 640;
    const ctx = screen.getContext("2d");
    if (ctx) {
      ctx.fillStyle = token("--scene-screen");
      ctx.fillRect(0, 0, 1024, 640);
      ctx.fillStyle = token("--scene-blue");
      ctx.fillRect(50, 55, 12, 12);
      ctx.fillStyle = token("--scene-light");
      ctx.font = "bold 28px sans-serif";
      ctx.fillText("NOVI", 78, 79);
      ctx.font = "bold 76px sans-serif";
      ctx.fillText("Built for", 72, 248);
      ctx.fillText("what’s next.", 72, 337);
      ctx.fillStyle = token("--scene-blue");
      ctx.fillRect(74, 386, 174, 5);
      ctx.fillStyle = token("--scene-muted");
      ctx.font = "21px sans-serif";
      ctx.fillText("TECHNOLOGY. PROCUREMENT. POSSIBILITIES.", 74, 459);
      ctx.strokeStyle = token("--scene-blue");
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(770 + i * 26, 120);
        ctx.lineTo(620 + i * 26, 550);
        ctx.stroke();
      }
    }
    const texture = new THREE.CanvasTexture(screen);
    texture.colorSpace = THREE.SRGBColorSpace;
    const display = new THREE.Mesh(
      new THREE.PlaneGeometry(3.36, 2.02),
      new THREE.MeshBasicMaterial({ map: texture }),
    );
    display.position.set(0, 1.18, 0.082);
    lid.add(display);
    // Webcam dot.
    box(0.025, 0.025, 0.012, keys, 0, 2.277, 0.086, lid, 0.008);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.ShadowMaterial({ opacity: 0.12 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.73;
    floor.receiveShadow = true;
    scene.add(floor);
    let pointerX = 0,
      pointerY = 0;
    const pointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.3;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.1;
    };
    host.addEventListener("pointermove", pointer);
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
    };
    host.addEventListener("pointerleave", reset);
    const resize = () => {
      const w = host.clientWidth,
        h = host.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = w / h < 1.3 ? 10.2 : 8.2;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const start = performance.now();
    let visible = true;
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    visibility.observe(host);
    function animate() {
      frame = requestAnimationFrame(animate);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;
      if (!reduced.matches) {
        assembly.rotation.y += (-0.34 + pointerX - assembly.rotation.y) * 0.04;
        assembly.rotation.x += (pointerY - assembly.rotation.x) * 0.04;
        assembly.position.y = -0.1 + Math.sin(t * 0.7) * 0.045;
      }
      renderer.render(scene, camera);
    }
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", pointer);
      host.removeEventListener("pointerleave", reset);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((m) => m.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return (
    <div
      className="technology-scene"
      ref={container}
      role="img"
      aria-label="Interactive illustration of a modern business laptop"
    >
      {failed && (
        <img
          src={images.technology}
          alt="Modern laptop on a clean office desk"
          width={1920}
          height={1088}
        />
      )}
    </div>
  );
}
