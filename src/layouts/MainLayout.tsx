import { Outlet } from "react-router-dom";
import PageFooter from "../components/PageFooter";
import PageNav from "../components/PageNav";

export default function MainLayout() {
  return (
    <div>
      <PageNav></PageNav>
      <main>
        <Outlet></Outlet>
      </main>
      <PageFooter></PageFooter>
    </div>
  );
}
