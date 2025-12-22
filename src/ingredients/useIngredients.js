import { useState, useEffect } from 'react';

export const useIngredients = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [ingredients, setIngredients] = useState([]);

    const loadIngredients = async () => {
        const response = await fetch('/ingredients');
        const ingredients = await response.json();
        setIngredients(ingredients);
        setIsLoading(false);
    }

    useEffect(() => {
        loadIngredients();
    }, []);

    return { isLoading, ingredients, setIngredients };
}