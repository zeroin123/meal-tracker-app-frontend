import React from 'react';
import {BackButton} from "../ui/index.js";
import { useIngredients } from '../ingredients/index.js';
import { useRecipe } from './index.js';
import { RecipeSearchList} from './index.js';

export const AllRecipesPage = () => {
    const {ingredients} = useIngredients();
    const {recipes} = useRecipe();

    return (
        <div className="page">
            <BackButton />
            <div className="column centered-container">
                <h1>Click on a Meal to Add to Your Plan!</h1>
                <RecipeSearchList
                    recipes={recipes}
                    ingredients={ingredients} />
            </div>
        </div>
    )
}

