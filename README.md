<div align="center">
  <img src="https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_Green.png" alt="Spotify Logo" width="300" />
  
  <br />
  <br />

  <h1>🎵 Spotify Web Player Clone</h1>
  
  <p>
    <b>A high-fidelity, responsive Spotify Web Player clone built with modern web technologies.</b>
  </p>

  <p>
    <a href="#sparkles-features">Features</a> •
    <a href="#rocket-tech-stack">Tech Stack</a> •
    <a href="#open_file_folder-project-structure">Architecture</a> •
    <a href="#package-installation--setup">Installation</a> 
  </p>

  <br/>

  <p>
    <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React" />
    <img src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
    <img src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router" />
  </p>

</div>

---

## :sparkles: Features

Our Spotify clone isn't just about looking good—it's built to feel responsive, fast, and remarkably close to the original application.

<div align="center">
  <table>
    <tr>
      <td width="50%" align="center">
        <h3>🎨 Stunning UI/UX</h3>
        <p>Pixel-perfect implementation of Spotify's dark mode aesthetics. Beautiful gradients, smooth transitions, and glassmorphism effects.</p>
      </td>
      <td width="50%" align="center">
        <h3>📱 Fully Responsive</h3>
        <p>Flawless experience across all devices. The layout seamlessly adapts from large desktop monitors down to mobile screens.</p>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <h3>🎵 Music Navigation</h3>
        <p>Browse playlists, artists, and albums seamlessly using React Router for lightning-fast page transitions without reloads.</p>
      </td>
      <td width="50%" align="center">
        <h3>⚡ Blazing Fast</h3>
        <p>Powered by Vite and optimized React components ensuring near-instant load times and buttery smooth interactions.</p>
      </td>
    </tr>
  </table>
</div>

---

## :rocket: Tech Stack

We carefully chose an elite set of tools to ensure optimal developer experience and application performance.

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Core Framework** | [React 18](https://reactjs.org/) | Component-based UI creation with the latest concurrent features. |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework for rapid UI development and replication. |
| **Routing** | [React Router v6](https://reactrouter.com/) | Declarative routing for seamless single-page application navigation. |
| **Icons** | [React Icons](https://react-icons.github.io/react-icons/) | Customizable, easily importable icons for player controls and UI elements. |
| **Build Tool** | [Vite](https://vitejs.dev/) | Next-generation frontend tooling for instant server start and fast HMR. |

---

## :open_file_folder: Project Structure

A clean, maintainable architecture making it easy to scale or contribute to the project.

```text
├── src/
│   ├── assets/       # Visual assets, images, and fonts
│   ├── components/   # Reusable UI building blocks (Sidebar, Player, Cards)
│   ├── pages/        # Main route views (Home, Playlist, Search)
│   ├── App.jsx       # Root application component
│   └── main.jsx      # Entry point
├── index.html        # App template
├── tailwind.config.js# Custom theme configuration
└── package.json      # Dependencies and scripts
```

---

## :package: Installation & Setup

Want to run this locally? It's incredibly straightforward. Get up and running in under 2 minutes.

### 1. Clone the repository

```bash
git clone https://github.com/walterhydra/Spotify_Dev.git
cd Spotify_Dev
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will automatically open in your default browser, or you can navigate to the local link provided in your terminal (usually `http://localhost:5173`).

---

## :gear: Building for Production

When you're ready to deploy, create an optimized production build:

```bash
npm run build
```

You can preview the built files locally with:

```bash
npm run preview
```

---

<div align="center">
  <p>Built with ❤️ and a whole lot of 🎵</p>
</div>
