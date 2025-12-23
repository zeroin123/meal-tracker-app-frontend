import React, {useState} from 'react';
import {BackButton} from "../ui/index.js";
import { useIngredients } from '../ingredients/index.js';
import { RecipeSearchList} from './index.js';
import {useRecipeSearchResults} from './index.js';
import { Link } from 'react-router-dom';

export const RecipeSearchPage = () => {
    const [searchInputValue, setSearchInputValue] = useState('');
    const [searchString,setSearchString] = useState('');
    const {ingredients} = useIngredients();
    const {searchResults} = useRecipeSearchResults(searchString);

    const onSearchClicked = () => {
        setSearchString(searchInputValue);
    }

    return (
        <div className="page">
            <BackButton />
            <div className="centered-container">
                <h1>Add Meal to Plan</h1>
                <input
                    type="text"
                    className="full-width space-before space-after"
                    placeholder="Enter keyword here"
                    value={searchInputValue}
                    onChange={e => setSearchInputValue(e.target.value)} />
                <button
                    className="full-width space-after"
                    onClick={onSearchClicked}
                >Search</button>
                <RecipeSearchList
                    recipes={searchResults}
                    ingredients={ingredients} />
                
            </div>
            <Link to = '/allrecipes'>
                <button className="allrecipes-button space-after space-before">View all available recipes!</button>
            </Link>
        </div>
    )
}

