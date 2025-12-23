import React from 'react';
import { RecipeSearchListItems } from './RecipeSearchListItems.js';

export const RecipeSearchList = ({recipes, ingredients}) => (
    <>
    {recipes.map(recipe => (
        <RecipeSearchListItems
            key={recipe._id}
            recipe = {recipe}
            ingredients={ingredients}
        />
    ))}
    </>
);
