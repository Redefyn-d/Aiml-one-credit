# Portfolio

> A modern, interactive portfolio website built with React, TypeScript, and Motion — showcasing projects, skills, and professional experience with smooth animations and stunning visuals.

---

## ✨ Features

- 🎨 **Custom Interactive Cursor** — Smooth cursor animations with hover detection
- 📱 **Fully Responsive** — Optimized for all devices (mobile, tablet, desktop)
- ✨ **Smooth Animations** — Powered by Motion with spring physics
- 🌓 **Dark Theme UI** — Modern aesthetic with `#ff6b6b` accent color
- 📊 **Project Showcase** — Interactive expandable project cards
- 📈 **Skills Visualization** — Animated progress bars for capabilities
- 📜 **Experience Timeline** — Clean chronological work history
- 📬 **Contact Section** — Direct contact with call-to-action

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your API keys if needed.

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19 |
| **Language** | TypeScript 5.8 |
| **Build Tool** | Vite 6.2 |
| **Styling** | TailwindCSS 4.1 |
| **Animation** | Motion 12.23 |
| **Icons** | Lucide React |

---

## 📁 Project Structure

```
Portfolio/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite configuration
├── .env.example            # Environment template
├── README.md               # Project documentation
├── docs.md                 # Detailed documentation
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Main application
    └── index.css           # Global styles
```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:3000 |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run clean` | Remove build artifacts (`dist/`) |
| `npm run lint` | Run TypeScript type checking |

---

## 🎨 Sections

### 1. Hero
Full-screen introduction with animated typography and key information.

### 2. Selected Work
Interactive project showcase with:
- Expandable cards on hover
- Project details and tech stack
- Scanline animation effects

### 3. System Specs (Capabilities)
Tabbed interface displaying:
- Programming skills
- Web development expertise
- Systems & IoT knowledge
- Tools & database proficiency

### 4. Runtime History (Experience)
Timeline-based work experience with:
- Chronological layout
- Role descriptions
- Company information

### 5. Manifesto
Creative philosophy section with animated marquee text.

### 6. Contact
Footer with:
- Contact information
- Social media links
- Call-to-action

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploy to GitHub Pages

```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key_here
```

### Vite Configuration

Customize `vite.config.ts` for:
- Port configuration
- Proxy settings
- Build optimizations

---

## 📄 License

This project is private and proprietary.

---

## 👨‍💻 Author

**Lokesh Verma**

- 📧 Email: lokeshverma0609@gmail.com
- 💼 Portfolio: [Your Portfolio URL]
- 🐙 GitHub: [@yourusername](https://github.com/yourusername)
- 📍 Location: India

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Animated with [Motion](https://motion.dev/)
- Icons from [Lucide](https://lucide.dev/)

---

<div align="center">
  <sub>Built by Lokesh Verma</sub>
</div>
