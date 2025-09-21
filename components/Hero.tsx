'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import * as THREE from 'three';
import { personalInfo } from '@/lib/data';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Create enhanced gaming particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 4000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    // Gaming-style particle distribution
    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Position
      posArray[i] = (Math.random() - 0.5) * 12;
      posArray[i + 1] = (Math.random() - 0.5) * 12;
      posArray[i + 2] = (Math.random() - 0.5) * 12;

      // Colors - cyberpunk gaming palette
      const colorChoice = Math.random();
      if (colorChoice < 0.3) {
        // Cyan
        colorArray[i] = 0;
        colorArray[i + 1] = 1;
        colorArray[i + 2] = 1;
      } else if (colorChoice < 0.6) {
        // Magenta
        colorArray[i] = 1;
        colorArray[i + 1] = 0;
        colorArray[i + 2] = 1;
      } else {
        // Yellow/Orange
        colorArray[i] = 1;
        colorArray[i + 1] = 0.5;
        colorArray[i + 2] = 0;
      }
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.008,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      sizeAttenuation: true
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Create multiple gaming-style geometric objects
    const objects: THREE.Mesh[] = [];

    // Rotating dodecahedron
    const dodecaGeometry = new THREE.DodecahedronGeometry(0.8);
    const dodecaMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });
    const dodecahedron = new THREE.Mesh(dodecaGeometry, dodecaMaterial);
    dodecahedron.position.set(-2, 0, 0);
    scene.add(dodecahedron);
    objects.push(dodecahedron);

    // Octahedron
    const octaGeometry = new THREE.OctahedronGeometry(1);
    const octaMaterial = new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.5
    });
    const octahedron = new THREE.Mesh(octaGeometry, octaMaterial);
    octahedron.position.set(2, 1, -1);
    scene.add(octahedron);
    objects.push(octahedron);

    // Torus knot - repositioned to avoid overlap
    const torusKnotGeometry = new THREE.TorusKnotGeometry(0.5, 0.15, 100, 16);
    const torusKnotMaterial = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const torusKnot = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
    torusKnot.position.set(-3, -2.5, -1);
    scene.add(torusKnot);
    objects.push(torusKnot);

    // Icosahedron - repositioned to avoid social icons area
    const icosaGeometry = new THREE.IcosahedronGeometry(0.6);
    const icosaMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      wireframe: true,
      transparent: true,
      opacity: 0.5
    });
    const icosahedron = new THREE.Mesh(icosaGeometry, icosaMaterial);
    icosahedron.position.set(-2.5, 2, -0.5);
    scene.add(icosahedron);
    objects.push(icosahedron);

    camera.position.z = 3;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Animate particles
      particlesMesh.rotation.y += 0.002;
      particlesMesh.rotation.x += 0.001;

      // Gaming-style complex animations for each object
      objects.forEach((object, index) => {
        switch (index) {
          case 0: // Dodecahedron - orbital motion
            object.rotation.x += 0.01;
            object.rotation.y += 0.015;
            object.position.x = -2 + Math.sin(elapsedTime * 0.5) * 0.5;
            object.position.y = Math.cos(elapsedTime * 0.3) * 0.3;
            break;
          case 1: // Octahedron - figure-8 motion
            object.rotation.x += 0.02;
            object.rotation.z += 0.01;
            object.position.x = 2 + Math.sin(elapsedTime * 0.8) * 0.4;
            object.position.y = 1 + Math.sin(elapsedTime * 1.6) * 0.3;
            break;
          case 2: // Torus knot - complex rotation (away from social icons)
            object.rotation.x += 0.008;
            object.rotation.y += 0.012;
            object.rotation.z += 0.006;
            object.position.y = -2.5 + Math.sin(elapsedTime * 0.7) * 0.3;
            object.position.x = -3 + Math.cos(elapsedTime * 0.4) * 0.2;
            break;
          case 3: // Icosahedron - pulsing motion (positioned away from center)
            object.rotation.y += 0.025;
            object.rotation.x += 0.01;
            const scale = 1 + Math.sin(elapsedTime * 2) * 0.1;
            object.scale.set(scale, scale, scale);
            object.position.x = -2.5 + Math.sin(elapsedTime * 0.5) * 0.3;
            object.position.y = 2 + Math.cos(elapsedTime * 0.6) * 0.2;
            break;
        }
      });

      // Enhanced camera movement with gaming feel
      camera.position.x = mouseX * 0.8;
      camera.position.y = mouseY * 0.8;
      camera.position.z = 3 + Math.sin(elapsedTime * 0.2) * 0.1;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const letterVariants = {
    hidden: {
      y: 80,
      opacity: 0,
      scale: 0.8,
      rotateX: -90
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        delay: i * 0.08,
        type: 'spring' as const,
        stiffness: 100,
        damping: 12,
        duration: 0.8
      }
    })
  };

  const name = personalInfo.name.split('');

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 cyber-grid opacity-20" />

      {/* Gaming-style floating UI elements */}
      <motion.div
        className="absolute top-20 left-10 w-24 h-24 border-2 border-cyan-400/50 rounded-lg backdrop-blur-sm"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          rotate: [0, 360, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg" />
      </motion.div>

      <motion.div
        className="absolute top-32 right-20 w-16 h-16 border border-purple-400/60 rounded-full backdrop-blur-sm"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.8, 0.3],
          rotate: [0, -360, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-full h-full bg-purple-500/20 rounded-full" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-20 w-20 h-20 border border-yellow-400/50 rounded-xl backdrop-blur-sm"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full bg-gradient-to-tl from-yellow-500/15 to-orange-500/10 rounded-xl" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-32 w-12 h-32 border-l-2 border-pink-400/60 backdrop-blur-sm"
        animate={{
          scaleY: [1, 2, 1],
          opacity: [0.4, 0.9, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-full h-full bg-gradient-to-t from-pink-500/20 to-transparent" />
      </motion.div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="mb-8"
        >
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 animate-pulse">
            <div className="bg-slate-950 rounded-full p-8">
              <motion.div
                className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-5xl font-bold text-white"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {personalInfo.name.charAt(0)}
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="mb-8 sm:mb-12 lg:mb-16 space-y-4 sm:space-y-6 lg:space-y-8">
          <motion.h1
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight px-2 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {name.map((letter, index) => (
              <motion.span
                key={index}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                className={`inline-block ${
                  letter === ' ' ? 'mx-3 sm:mx-4' : ''
                } bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent hover:from-cyan-300 hover:via-purple-300 hover:to-pink-300 transition-all duration-300`}
                style={{
                  textShadow: '0 0 40px rgba(0, 255, 255, 0.3)',
                  filter: 'drop-shadow(0 0 20px rgba(0, 255, 255, 0.2))'
                }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.h2
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-cyan-400 font-semibold tracking-wide mb-4 px-2 sm:px-0"
            data-text={personalInfo.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{
              textShadow: '0 0 20px rgba(6, 182, 212, 0.5)'
            }}
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-xs xs:max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto leading-relaxed px-4 sm:px-6 lg:px-8 font-medium relative z-30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{
              color: 'rgb(209, 213, 219)',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              filter: 'none'
            }}
          >
            {personalInfo.tagline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-3 xs:gap-4 sm:gap-6 lg:gap-8 justify-center mb-8 sm:mb-12 lg:mb-16 px-4 sm:px-6 lg:px-8"
        >
          <motion.a
            href="#projects"
            className="px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 cyber-button rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-cyan-400 font-semibold hover:from-cyan-500/30 hover:to-purple-500/30 transition-all duration-300 backdrop-blur-sm border border-cyan-500/30 hover:border-cyan-500/60 text-center text-sm sm:text-base lg:text-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              textShadow: '0 0 10px rgba(6, 182, 212, 0.5)'
            }}
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            className="px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 text-center text-sm sm:text-base lg:text-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Contact Me
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap gap-8 sm:gap-12 justify-center mb-16 px-6 relative z-40"
        >
          {[
            { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
            { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
            { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' }
          ].map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl glass-morphism flex items-center justify-center text-cyan-400 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-purple-500/30 transition-all duration-300 backdrop-blur-md border border-white/10 hover:border-cyan-500/50 relative z-50"
                whileHover={{
                  scale: 1.05,
                  rotate: 2,
                  y: -2,
                  boxShadow: "0 6px 20px rgba(6, 182, 212, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 1.3 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                  damping: 10
                }}
              >
                <Icon size={22} />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer group"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center group-hover:border-cyan-300 transition-colors"
            whileHover={{
              boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
              borderColor: "rgb(34, 211, 238)"
            }}
          >
            <motion.div
              className="w-1 h-3 bg-cyan-400 rounded-full mt-2 group-hover:bg-cyan-300"
              animate={{
                y: [0, 12, 0],
                opacity: [1, 0.3, 1]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
          <motion.p
            className="text-xs text-cyan-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
            initial={{ opacity: 0, y: 5 }}
            whileHover={{ opacity: 1, y: 0 }}
          >
            Scroll to About
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}