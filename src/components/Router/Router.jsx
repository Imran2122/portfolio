import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Navbar from "../Pages/Navbar";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import Skills from "../Pages/Skills";
import ProjectPage from "../Pages/ProjectPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,

    children: [
      {
        path: "/",
        element: <Navbar></Navbar>,
      },
      {
        path: "/home",
        element: <Home></Home>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>,
      },
        {
        path: "projects",
        element: <ProjectPage></ProjectPage>,
      },
      {
        path: "/skills",
        element: <Skills></Skills>,
      },
    
    ],
  },
]);
