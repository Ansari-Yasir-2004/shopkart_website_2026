import React from "react";
import Header from "../Components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Breadcrumbs from "../Components/Breadcrumbs";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs />
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
