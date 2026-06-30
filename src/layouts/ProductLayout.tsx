import { Outlet } from "react-router-dom";

export default function ProductLayout() {
  return (
    <div>
      Layout del modulo producto
      <Outlet /> {/* Aquí se renderiza la página específica del producto */}
    </div>
  );
}
