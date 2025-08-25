import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Pages/Navbar";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import Skills from "../Pages/Skills";
import ProjectPage from "../Pages/ProjectPage";
import Footer from "../Pages/Footer";

const MainLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Home></Home>
       <Skills></Skills>
       <ProjectPage></ProjectPage>
      <Contact></Contact>
      <Footer></Footer>
     
    </div>
  );
};

export default MainLayout;
