# IIT Bombay Techfest - 3D Interactive Website

An immersive, premium 3D landing page developed for **IIT Bombay Techfest** — Asia's Largest Science and Technology Festival. 

This project features a highly innovative "Cyber-Tech" aesthetic, blending fluid 3D graphics, physics-based interactions, and buttery-smooth scrolling to create a memorable web experience.

## ✨ Features

- **Interactive Quantum Gyro-Core (3D):** A custom 3D centerpiece featuring a crystalline glass shell (`MeshTransmissionMaterial`), an inner glowing core, and rotating quantum fields.
- **Physics-Based Interaction:** Users can grab, drag, and spin the 3D core in any direction. Upon release, spring-physics smoothly snap the object back into its original alignment.
- **Premium Smooth Scrolling:** Integrated **Lenis** for native-feeling, momentum-based scrolling.
- **Cinematic Scroll Animations:** Powered by **GSAP**, UI elements feature elegant reveal animations that trigger as they enter the viewport.
- **Glassmorphism UI:** A sleek, dark-themed interface built with frosted glass effects, glowing borders, and dynamic text gradients using Tailwind CSS.

## 🛠️ Tech Stack

- **Framework:** React + Vite (TypeScript)
- **3D Rendering:** Three.js + React Three Fiber (`@react-three/fiber`)
- **3D Helpers:** Drei (`@react-three/drei`)
- **Animations:** GSAP (ScrollTrigger)
- **Smooth Scroll:** Lenis (`@studio-freight/lenis`)
- **Styling:** Tailwind CSS V4

## 🚀 Getting Started

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/techfest-3d-website.git
   cd techfest-3d-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173/` (or the port specified in your terminal).

## 🎨 Design Notes

The visual direction was heavily inspired by high-end, Awwwards-winning portfolio sites. The goal was to step away from traditional flat web design and introduce an environment where the interface itself feels like a piece of futuristic technology, fitting perfectly with the theme of IIT Bombay Techfest.
