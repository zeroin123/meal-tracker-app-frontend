import React from 'react';
import { useMeals, MealsList } from '../meals';
import { useIngredients, IngredientsList } from '../ingredients';
import {Link} from 'react-router-dom';
export const HomePage = () => {
    const {meals, isLoading:isLoadingMeals, setMeals} = useMeals();
    const {ingredients, isLoading:isLoadingIngredients, setIngredients} = useIngredients();
    const onDeleteMeal = async (mealId) => {
        const response = await fetch(`/meals/${mealId}`, {  
            method: 'DELETE'
        });
        const updatedMeals = await response.json();
        setMeals(updatedMeals)
    }
    const onDeleteIngredient = async (ingredientId) => {
        const response = await fetch(`/ingredients/${ingredientId}`, {  
            method: 'DELETE'
        });
        const updatedIngredients = await response.json();
        setIngredients(updatedIngredients)
    }
    return (
        <div className = 'page-container'>
            <div className = "column">
                <MealsList
                    isLoading={isLoadingMeals}
                    meals={meals}
                    onDelete = {onDeleteMeal}
                />
            </div>
            <div className = 'column'>
                <IngredientsList
                    isLoading={isLoadingIngredients}
                    ingredients={ingredients}
                    onDelete = {onDeleteIngredient}
                />
                <Link to = 'shopping-list' >
                    <button className = 'shopping-list-button list-container full-width'>Generate shopping LIist
                    </button>
                </Link>
                
            </div>
        </div>
    );
    
}
