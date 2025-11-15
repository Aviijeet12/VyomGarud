# VyomGarud

VyomGarud is a modern, high-impact landing experience for military‑grade autonomous drone systems. It combines a cinematic 3D hero section with a clean, responsive UI built on Next.js and React.

## Features

- **3D Hero Drone Scene**  
  - GLB model rendered with `three`, `@react-three/fiber`, and `@react-three/drei`  
  - Auto‑rotating, centered, and scaled drone model  
  - Adaptive DPR and performance‑oriented settings for smoother loading

- **Modern UI & Layout**  
  - Built with **Next.js App Router**  
  - Responsive hero, navigation, product highlights, capabilities, and contact sections  
  - Typography via **Poppins** and **Inter** Google Fonts

- **Branding & Visuals**  
  - Orange‑centric visual identity  
  - Gradient overlays, glow effects, and glassmorphism cards  
  - Mobile‑first layout and animations with **Framer Motion**

- **Performance & DX**  
  - Optimized GLB variant (`buster_drone_opt.glb`) generated via `gltfpack`  
  - Static prerendering where possible  
  - Simple configuration for deployment to **Vercel**

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Rendering:** React 19
- **3D:** three.js, @react-three/fiber, @react-three/drei
- **Styling:** Tailwind CSS + custom global styles
- **Animation:** Framer Motion
- **Deployment:** Vercel

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended)
- **pnpm** (preferred package manager)

Install pnpm if you don’t have it:

```powershell
npm install -g pnpm
```

### Installation

Clone the repository:

```powershell
git clone https://github.com/Aviijeet12/VyomGarud.git
cd VyomGarud
```

Install dependencies:

```powershell
pnpm install
```

### Development

Run the development server:

```powershell
pnpm dev
```

Then open: http://localhost:3000

The app will hot‑reload as you edit files under `app/` and `components/`.

### Production Build

Build and start a production server:

```powershell
pnpm build
pnpm start
```

---

## 3D Model Details

- Base model: `public/models/buster_drone.glb`
- Optimized model: `public/models/buster_drone_opt.glb` (preferred in production)

The component `DroneSceneBackground`:

- Automatically checks for the optimized `_opt.glb` version.
- Falls back to the base `.glb` if the optimized asset is not available.
- Shows a graceful background if loading fails.

If you update the model, keep both a source GLB and an optimized version in `public/models/`.

---

## Project Structure (High Level)

- `app/` – Next.js App Router entry (`layout.tsx`, `page.tsx`, global styles)
- `components/`  
  - `hero.tsx` – Main hero section with 3D background  
  - `drone-scene.tsx` – 3D scene and model loader  
  - `about.tsx`, `capabilities.tsx`, `products.tsx`, `contact.tsx`, etc.
- `components/ui/` – Reusable UI primitives (buttons, cards, dialogs, etc.)
- `public/`  
  - `models/` – Drone GLB assets  
  - `images/` – Landing page imagery and icons
- `styles/` – Additional global styles (e.g. `globals.css`)
- `next.config.mjs` – Next.js configuration

---

## Deployment

The project is designed to deploy smoothly to **Vercel**:

1. Push to the `main` branch on GitHub: `Aviijeet12/VyomGarud`.
2. Connect the repository in the Vercel dashboard.
3. Use **Next.js** and **pnpm** as the build system:
   - Build command: `pnpm build`
   - Install command: `pnpm install`
   - Output: `.next`

Static assets (including the GLB models) are served from the `public/` directory.

---

## Scripts

Common scripts defined in `package.json`:

- `pnpm dev` – Start development server
- `pnpm build` – Create a production build
- `pnpm start` – Run the built app

(Additional scripts may exist for linting or formatting as the project evolves.)

---

## Notes & Future Improvements

- Consider further compressing the GLB model or leveraging CDN/LFS for very large assets.
- Add more pages/sections (e.g., docs, blog, or dashboard) as product needs grow.
- Extend analytics and monitoring as you move toward production.

---

## License

This project is currently private and intended for internal or client use.  
Add a formal license here if/when you decide to open‑source it.
