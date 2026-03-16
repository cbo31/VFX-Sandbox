import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function Scene() {

  const mountRef = useRef(null);

  useEffect(() => {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    mountRef.current.appendChild(renderer.domElement);

    const particles = 2000;
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(particles * 3);

    for (let i = 0; i < particles * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 5
    };

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      color: 0xff88ff,
      size: 0.05
    });

    const particleSystem = new THREE.Points(geometry, material);

    scene.add(particleSystem);

    function explode() {

      const positions = geometry.attributes.position.array;

      for(let i = 0; i < positions.length; i++) {
        positions[i] *= 1.2;
      };

      geometry.attributes.position.needsUpdate = true;
    };

    renderer.domElement.addEventListener('click', explode)

    function animate() {

      requestAnimationFrame(animate)

      particleSystem.rotation.y += 0.002

      renderer.render(scene, camera)

    };

    animate();

  }, [])

  return <div ref={mountRef} />

}