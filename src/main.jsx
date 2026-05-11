import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./Home.jsx";
import './index.css';
import App from './App.jsx';
import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import Header from "./Header.jsx";
import FilterDropdown from "./FilterDropdown.jsx";
import CountryDetail from "./CountryDetail.jsx";
import { ThemeProvider } from "./ThemeContext";


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index:true,
        Component: Home,
      },
      {
        path: "/country/:name",
        Component: CountryDetail,
      },
    ],
  },
]);

const root = document.getElementById("root");
ReactDOM.createRoot(root).render(
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
);