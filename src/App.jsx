import React from "react";
import Home from "./components/Home/Home.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Fruits from "./components/Fruits/Fruits.jsx";
import Dairy from "./components/Dairy/Dairy.jsx";
import SeaFood from "./components/SeaFood/SeaFood.jsx";
import AllProduct from "./components/AllProducts/AllProduct.jsx";
import Layout from "./components/Layout/Layout.jsx";
import AboutUs from "./components/AboutUs/AboutUs.jsx";
import ProcessPage from "./components/Process/ProcessPage.jsx";
import ContactUs from "./components/ContactUs/ContactUs.jsx";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <AboutUs />,
        },
        {
          path: "/process",
          element: <ProcessPage />,
        },
        {
          path: "/contact",
          element: <ContactUs />,
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/dairy",
          element: <Dairy />,
        },
        {
          path: "/seafood",
          element: <SeaFood />,
        },
        {
          path: "/allproducts",
          element: <AllProduct />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
