import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function NeuralNetwork3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 28;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Node positions
    const nodeCount = 60;
    const nodes = [];
    const nodePositions = [];

    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 8 + Math.random() * 8;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      nodePositions.push(new THREE.Vector3(x, y, z));
    }

    // Create nodes
    nodePositions.forEach((pos) => {
      const size = 0.08 + Math.random() * 0.15;
      const geo = new THREE.SphereGeometry(size, 8, 8);

      const isPurple = Math.random() > 0.4;
      const color = isPurple ? 0x9D4EDD : 0x00B4D8;
      const mat = new THREE.MeshBasicMaterial({ color });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      scene.add(mesh);
      nodes.push(mesh);

      // Glow halo
      const haloGeo = new THREE.SphereGeometry(size * 2.5, 8, 8);
      const haloMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.08,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(pos);
      scene.add(halo);
    });

    // Create edges
    const maxDist = 7;
    const edgeGroup = new THREE.Group();
    const edgeData = [];

    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDist) {
          const points = [nodePositions[i], nodePositions[j]];
          const geo = new THREE.BufferGeometry().setFromPoints(points);

          const isPurple = Math.random() > 0.5;
          const color = isPurple ? 0x7B2FBE : 0x0077B6;
          const opacity = 0.15 + (1 - dist / maxDist) * 0.35;

          const mat = new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity,
          });

          const line = new THREE.Line(geo, mat);
          edgeGroup.add(line);
          edgeData.push({ line, mat, baseOpacity: opacity });
        }
      }
    }
    scene.add(edgeGroup);

    // Central core
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x9D4EDD,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const innerCoreGeo = new THREE.IcosahedronGeometry(0.6, 0);
    const innerCoreMat = new THREE.MeshBasicMaterial({ color: 0xCC88FF });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    scene.add(innerCore);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Animation
    let frame = 0;
    const animate = () => {
      const animId = requestAnimationFrame(animate);
      frame += 0.005;

      // Smooth mouse follow
      targetRotY += (mouseX * 0.4 - targetRotY) * 0.05;
      targetRotX += (mouseY * 0.2 - targetRotX) * 0.05;

      // Rotate entire scene
      edgeGroup.rotation.y = frame * 0.3 + targetRotY;
      edgeGroup.rotation.x = Math.sin(frame * 0.2) * 0.15 + targetRotX;

      nodes.forEach((node, i) => {
        node.rotation.y = frame * 0.3 + targetRotY;
        node.rotation.x = Math.sin(frame * 0.2) * 0.15 + targetRotX;

        // Pulsating
        const pulse = 1 + Math.sin(frame * 2 + i * 0.3) * 0.15;
        node.scale.setScalar(pulse);
        node.material.opacity = 0.6 + Math.sin(frame * 1.5 + i * 0.5) * 0.4;
      });

      // Pulsate edges
      edgeData.forEach(({ mat, baseOpacity }, i) => {
        mat.opacity = baseOpacity + Math.sin(frame * 1.2 + i * 0.1) * 0.08;
      });

      // Core rotation
      core.rotation.y += 0.008;
      core.rotation.x += 0.005;
      innerCore.rotation.y -= 0.012;
      innerCore.rotation.z += 0.007;

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
