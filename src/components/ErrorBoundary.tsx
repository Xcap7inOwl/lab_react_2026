import { useRouteError, Link } from "react-router-dom";
/**
 * Error Boundary para manejar errores en las rutas
 */
export default function ErrorBoundary() {
  const error = useRouteError() as { statusText?: string; message?: string };
  console.error(error);
  return (
    <div>
      <h1>Error</h1>
      <p>{error?.statusText || error?.message || "Error desconocido"}</p>
      <Link to="/">Volver</Link>
    </div>
  );
}
