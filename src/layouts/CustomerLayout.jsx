import { Outlet } from "react-router-dom";
import { Footer } from "../components/navigation/Footer";
import { Header } from "../components/navigation/Header";

export function CustomerLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
