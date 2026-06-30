import { Navigate } from "react-router-dom";
import ErrorBoundary from "../components/ErrorBoundary";
import MainLayout from "../layouts/MainLayout";
import PersonLayout from "../layouts/PersonLayout";
import PublicLayout from "../layouts/PublicLayout";
import PageLogin from "../pages/auth/PageLogin";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";
import PagePersonaList from "../pages/person/PagePersonaList";
import PagePersonNew from "../pages/person/PagePersonNew";
import PagePersonView from "../pages/person/PagePersonView";
import ProductLayout from "../layouts/ProductLayout";
import PageProductList from "../pages/product/PageProductList";
import PageAbout from "../pages/PageAbout";

export const routesConfig = [
  {
    path: "/",
    element: <PublicLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <PageLogin /> },
      { path: "/login", element: <PageLogin /> },
      { path: "/about", element: <PageAbout /> },
      { path: "*", element: <Navigate to="/login" replace /> },
    ],
  },
  {
    element: <MainLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      //modulo 1
      { path: "/dashboard", element: <Dashboard /> },
      //modulo 2 - personas
      {
        path: "/person",
        element: <PersonLayout />,
        children: [
          { index: true, element: <Navigate to="/person/list" replace /> },
          { path: "list", element: <PagePersonaList /> },
          { path: "new", element: <PagePersonNew /> },
          { path: "edit/:id", element: <PagePersonNew /> },
          { path: ":id", element: <PagePersonView /> },
          { path: "*", element: <NotFound /> },
        ],
      },
      //modulo 3 - productos (ejemplo de otro módulo)
      {
        path: "/product",
        element: <ProductLayout />,
        children: [
          { index: true, element: <Navigate to="/product/list" replace /> },
          { path: "list", element: <PageProductList /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFound /> },
];
