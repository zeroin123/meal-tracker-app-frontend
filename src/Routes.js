import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { HomePage } from "./home";
import { ShoppingListPage } from "./shopping-list";
import { RecipieSearchPage } from "./recipies";
import { AddIngredientPage } from "./ingredients";

const routes = [
  { path: "/", element: <HomePage />, exact: true },
  { path: "/shopping-list", element: <ShoppingListPage /> },
  { path: "/recipies", element: <RecipieSearchPage /> },
  { path: "/ingredients", element: <AddIngredientPage /> },
];

export const AppRoutes = () => (
  <Router>
    <Routes>
      {routes.map((route, index) => (
        <Route key={index} path={route.path} element={route.element} />
      ))}
    </Routes>
  </Router>
);
