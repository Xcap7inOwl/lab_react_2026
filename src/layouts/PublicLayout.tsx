import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <header>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </nav>
      </header>
      <main>
        <Outlet /> {/* Aquí se renderiza la página específica */}
      </main>
      <footer>© 2026 Mi App</footer>
    </div>
  );
}
