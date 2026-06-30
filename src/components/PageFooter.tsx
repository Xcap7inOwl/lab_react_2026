import { Link } from "react-router-dom";

export default function PageFooter() {
  return (
    <footer className="bg-primary text-center text-white mt-4 fixed-bottom">
      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
      >
        © 2026 Copyright:
        <Link className="text-white ms-3" to={"https://www.utp.edu.pe"}>
          Universidad Tecnológica del Perú
        </Link>
      </div>
    </footer>
  );
}
