import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Landing3D(){
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = mount.current!;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1021);
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(5,5,5);
    scene.add(light);

    const planet = new THREE.Mesh(new THREE.SphereGeometry(1.5, 64, 64), new THREE.MeshStandardMaterial({ color: 0x3355ff }));
    scene.add(planet);
    const cell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), new THREE.MeshStandardMaterial({ color: 0xff66aa, wireframe: true }));
    cell.position.x = 3;
    scene.add(cell);

    let raf = 0;
    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const animate = () => {
      planet.rotation.y += 0.003;
      cell.rotation.x += 0.01;
      cell.rotation.y += 0.008;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="w-full h-full" />
}



