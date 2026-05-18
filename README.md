# edors — Premium Next-Gen 3D React & Next.js Landing Page Template 🚀

An absolute state-of-the-art, high-converting React & Next.js landing page built for technical marketing, design agencies, and high-growth startups. Leveraging deep space aesthetics, smooth WebGL animations, and seamless glassmorphic layers to convert visitors into customers.

🔗 **Live Preview**: [https://edors.surge.sh](https://edors.surge.sh)  
💳 **Purchase Template**: [payments.cashfree.com/forms/edors](https://payments.cashfree.com/forms/edors)

---

## ✨ Features

- **Blazing Fast**: Engineered with Next.js App Router and optimized with Bun, achieving near-perfect load times.
- **Dynamic 3D Canvas**: Engaging, scroll-interactive WebGL particle field hero background.
- **Glassmorphic Layouts**: Sleek, modern Services and Testimonials components styling.
- **Preloader System**: Immersive preloading sequence with fluid text transition animations.
- **Magnetic Nav Physics**: Floating bubble navbar with interactive magnetic cursor snapping.
- **Clean & Lightweight**: Fully optimized asset streaming from CDN and compressed resources, bringing the entire export bundle size down to just 5.2MB!
- **SEO Ready**: Out-of-the-box configuration for semantic tags, OpenGraph previews, and custom responsive layouts.

---

## 🛠️ Tech Stack

- **Core Framework**: React 18+ & Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Si/Bs)
- **3D Engine**: WebGL Canvas Overlay

---

## 🚀 Getting Started Locally

Follow these quick steps to launch the project in your local development environment:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed. We recommend [Bun](https://bun.sh/) for ultra-fast installs and execution:

```bash
# Verify installation
node -v
bun -v
```

### Setup Instructions

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/mr-shade/edors.git
   cd edors
   ```

2. **Install Dependencies**:
   ```bash
   bun install
   # or: npm install
   ```

3. **Start the Development Server**:
   ```bash
   bun run dev
   # or: npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to see your template running locally!

---

## 🚢 Production Build & Static Deployment

The repository is pre-configured for optimized, lightweight static exports.

### 1. Compile the Project
```bash
bun run build
# or: npm run build
```
This generates a highly optimized static bundle inside the `./out` directory.

### 2. Run Deploy to Surge
Deploy your production site live in seconds using:
```bash
npx surge ./out your-subdomain.surge.sh
```

---

## 📁 Project Structure

- `app/page.tsx` — Directs the landing page's narrative flow and handles section imports.
- `app/layout.tsx` — Controls custom scrollbars, root html wrappers, and global metadata settings.
- `app/sections/` — Contains highly modular section files (Hero, About, Services, Work, Tools, Testimonials, Contact, Footer).
- `app/components/` — Holds canvas backgrounds, preloader animations, custom containers, and layout grids.
- `app/globals.css` — Global styles, gradient definitions, and custom overlay-masks.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE.md](LICENSE.md) file for details.
