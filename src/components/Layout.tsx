// File: src/components/Layout.tsx

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <main className="flex-1 pt-16">
      <Outlet />
    </main>
  </div>
);

export default Layout;
