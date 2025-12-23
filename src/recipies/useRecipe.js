import {useState, useEffect} from 'react';

export const useRecipe = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [recipes, setRecipes] = useState([]);
    
    useEffect(() => {
        const loadRecipes = async () => {
            const response = await fetch('/allrecipes');
            const recipes  = await response.json();
            setRecipes(recipes);
            setIsLoading(false);
        }
        loadRecipes();
    },[]);
    return {
        isLoading, 
        recipes,
        setRecipes};
}