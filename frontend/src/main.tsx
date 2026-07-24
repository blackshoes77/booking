import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import "./index.css";

import Home from "./pages/Home";
import Login from "./pages/Login";


import Destinasi from "./pages/Destinasi";
import DetailDestination from "./pages/DetailDestination";
import Booking from "./pages/Booking";
import BookingAdmin from "./pages/BookingAdmin";
import Invoice from "./pages/Invoice";



import TourForm from "./pages/TourForm";
import EditTourForm from "./pages/EditTourForm";
import TourList from "./pages/TourList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/login",
    element: <Login />,
  },

  
  {
    path: "/destinasi",
    element: <Destinasi />,
  },

  {
    path: "/detail/:id",
    element: <DetailDestination />,
  },

  {
    path: "/booking/:id",
    element: <Booking />,
  },

  
  {
    path: "/booking-admin",
    element: <BookingAdmin />,
  },

  {
    path: "/tour-list",
    element: <TourList />,
  },
  {
    path: "/invoice/:id",
    element: <Invoice />,
  },

  {
    path: "/tour-form",
    element: <TourForm />,
  },

  {
    path: "/edit-tour-form/:id",
    element: <EditTourForm />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);