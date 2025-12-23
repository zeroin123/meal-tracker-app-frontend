import React, {useState} from 'react';
import {BackButton, Dropdown} from "../ui/index.js";

const unitOptions = [
    'kilos',
    'grams',
    'liters',
    'milliliters',
    'cups',
    'tablespoons',
    'teaspoons',
    'count',
];

export const AddIngredientPage = () => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [units, setUnits] = useState(unitOptions[0]);
    
    const addToIngredients= async () => {
        const newIngredient = {
            name : name.toLowerCase(),
            amount,
            units,
        }
        await fetch('/ingredients', {
            method: 'POST',
            body:JSON.stringify(newIngredient),
            headers: {'Content-Type': 'application/json'},
        });
    }
    return ( 
        <div className = 'page'>

            <BackButton/>
            <div className = 'centered-container'>
                <h1>Add Ingredient</h1>
                <input 
                    type="text"
                    placeholder="Ingredient Name"
                    className = 'full-width space-before space-after'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Quantity"
                                        className = 'full-width space-before space-after'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <Dropdown
                    className = 'space-before full-width'
                    placeholder="Unit"
                    value={units}
                    onChange={(e) => setUnits(e.target.value)}
                    options = {unitOptions}
                />
                <button 
                    className = 'space-before full-width'
                    onClick = {addToIngredients}>
                    Add
                </button>
            </div>
        </div>
    );
}