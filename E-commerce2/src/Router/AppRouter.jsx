import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../Layout/AuthLayout";
import ProtectedRoute from "../Component/ProtectedRoute";
import Homepage from "../Pages/Homepage";
import Homelayout from "../Layout/Homelayout";
import WomenPage from "../Pages/WomenPage";
import MenPage from "../Pages/MenPage";
import AccessoriesPage from "../Pages/AccessoriesPage";
import BeautyPage from "../Pages/BeautyPage";
import ShoesPage from "../Pages/ShoesPage";
import BagsPage from "../Pages/BagsPage";
import WomenDetails from "../Pages/WomenDetails";
import MensDetails from "../Pages/MensDetails";
import AccessoriesDetails from "../Pages/AccessoriesDetails";
import BeautyDetails from "../Pages/BeautyDetails";
import ShoesDetails from "../Pages/ShoesDetails";
import BagsDetails from "../Pages/BagsDetails";
import AddToCart from "../Pages/AddToCart";
import BuyCard from "../Pages/BuyCard";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
    },
    {
      path: "/home",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <Homelayout />,
          children: [
            {
              path: "",
              element: <Homepage />,
            },
            {
              path: "women",
              element: <WomenPage />,
            },
            {
              path: "men",
              element: <MenPage />,
            },
            {
              path: "accessories",
              element: <AccessoriesPage />,
            },
            {
              path: "beauty",
              element: <BeautyPage />,
            },
            {
              path: "shoes",
              element: <ShoesPage />,
            },
            {
              path: "bags",
              element: <BagsPage />,
            },
            {
              path: "women/details/:id",
              element: <WomenDetails />,
            },
            {
              path: "men/details/:id",
              element: <MensDetails />,
            },
            {
              path: "accessories/details/:id",
              element: <AccessoriesDetails />,
            },
            {
              path: "beauty/details/:id",
              element: <BeautyDetails />,
            },
            {
              path: "shoes/details/:id",
              element: <ShoesDetails />,
            },
            {
              path: "bags/details/:id",
              element: <BagsDetails />,
            },
            {
              path: "products/cart/:id",
              element: <AddToCart />,
            },
            {
              path: "products/buy/:id",
              element: <BuyCard />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default AppRouter;
