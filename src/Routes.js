import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { HomePage } from "./home";
import { ShoppingListPage } from "./shopping-list";
import { RecipeSearchPage } from "./recipies";
import { AddIngredientPage } from "./ingredients";
import {AllRecipesPage} from "./recipies/allRecipes.js";

const routes = [
  { path: "/", element: <HomePage />, exact: true },
  { path: "/shopping-list", element: <ShoppingListPage /> },
  { path: "/recipes", element: <RecipeSearchPage /> },
  { path: "/ingredients", element: <AddIngredientPage /> },
  { path: "/allrecipes", element: <AllRecipesPage /> },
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
