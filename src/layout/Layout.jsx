import React from "react";
import Footer from "../components/navbar/footer/Footer";
import { Outlet } from "react-router-dom";
import NavbarApp from "../components/navbar/NavbarApp";

function Layout() {
  return (
    <>
      <NavbarApp />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
