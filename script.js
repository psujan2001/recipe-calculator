/*
==================================================
RECIPE CALCULATOR
==================================================

All recipes are based on 1 kg.

Calculation:

Required Amount =
Amount per 1 kg × Required kg

Example:

Salt = 15 g per 1 kg

For 5 kg:

15 × 5 = 75 g
==================================================
*/


const recipes = {


    // ==================================================
    // 1. KAFTA
    // Base: 1 kg Kafta
    // ==================================================

    kafta: {

        name: "Kafta",

        description:
            "Ingredients based on 1 kg of Kafta",

        ingredients: [

            {
                name: "Onion",
                amount: 160,
                unit: "g"
            },

            {
                name: "Parsley",
                amount: 50,
                unit: "g"
            },

            {
                name: "Salt",
                amount: 15,
                unit: "g"
            },

            {
                name: "Black Pepper & 5 Spices",
                amount: 2,
                unit: "g"
            }

        ]

    },


    // ==================================================
    // 2. MOHAMMARA
    // Base: 1 kg Roasted Bell Pepper
    // ==================================================

    mohammara: {

        name: "Mohammara",

        description:
            "Ingredients based on 1 kg of Roasted Bell Pepper",

        ingredients: [

            {
                name: "Roasted Bell Pepper",
                amount: 1000,
                unit: "g"
            },

            {
                name: "Walnut",
                amount: 150,
                unit: "g"
            },

            {
                name: "Bread Crumbs",
                amount: 300,
                unit: "g"
            },

            {
                name: "Olive Oil",
                amount: 85,
                unit: "g"
            },

            {
                name: "Salt",
                amount: 15,
                unit: "g"
            },

            {
                name: "Pepper Paste",
                amount: 250,
                unit: "g"
            },

            {
                name: "Chilli Powder",
                amount: 5,
                unit: "g"
            },

            {
                name: "Roasted Pepper Juice",
                amount: 250,
                unit: "g"
            },

            {
                name: "Molasses",
                amount: 25,
                unit: "g"
            },

            {
                name: "Chopped Walnut",
                amount: 100,
                unit: "g"
            }

        ]

    },


    // ==================================================
    // 3. SHISH TAEWOOK
    // Base: 1 kg Shish Taewook
    // ==================================================

    shishTaewook: {

        name: "Shish Taewook",

        description:
            "Ingredients based on 1 kg of Shish Taewook",

        ingredients: [

            {
                name: "Salt",
                amount: 5,
                unit: "g"
            },

            {
                name: "Shish Taewook Mix",
                amount: 4,
                unit: "g"
            },

            {
                name: "Lemon Juice",
                amount: 24,
                unit: "g"
            },

            {
                name: "Greek Yogurt",
                amount: 17,
                unit: "g"
            },

            {
                name: "Garlic Mince",
                amount: 8.34,
                unit: "g"
            },

            {
                name: "Tomato Paste",
                amount: 16.7,
                unit: "g"
            },

            {
                name: "Chef Oil",
                amount: 12.5,
                unit: "g"
            }

        ]

    },


    // ==================================================
    // 4. LAHME MISHWEE
    // Base: 1 kg Lahme Mishwee
    // ==================================================

    lahmeMishwee: {

        name: "Lahme Mishwee",

        description:
            "Ingredients based on 1 kg of Lahme Mishwee",

        ingredients: [

            {
                name: "Salt",
                amount: 6,
                unit: "g"
            },

            {
                name: "Mild Pepper Paste",
                amount: 30,
                unit: "g"
            },

            {
                name: "Chef Oil",
                amount: 20,
                unit: "g"
            }

        ]

    },


    // ==================================================
    // 5. CHICKEN SHAWARMA
    // Base: 1 kg Chicken Shawarma
    // ==================================================

    chickenShawarma: {

        name: "Chicken Shawarma",

        description:
            "Ingredients based on 1 kg of Chicken Shawarma",

        ingredients: [

            {
                name: "Salt",
                amount: 8,
                unit: "g"
            },

            {
                name: "Shawarma Mix",
                amount: 52.46,
                unit: "g"
            },

            {
                name: "Mild Pepper Paste",
                amount: 33,
                unit: "g"
            },

            {
                name: "Orange Juice",
                amount: 50,
                unit: "g"
            },

            {
                name: "Lemon Juice",
                amount: 100,
                unit: "g"
            },

            {
                name: "Oil",
                amount: 83,
                unit: "g"
            },

            {
                name: "White Vinegar",
                amount: 17,
                unit: "g"
            }

        ]

    },


    // ==================================================
    // 6. MEAT SHAWARMA
    // Base: 1 kg Meat Shawarma
    // ==================================================

    meatShawarma: {

        name: "Meat Shawarma",

        description:
            "Ingredients based on 1 kg of Meat Shawarma",

        ingredients: [

            {
                name: "Salt",
                amount: 5,
                unit: "g"
            },

            {
                name: "Shawarma Mix",
                amount: 24,
                unit: "g"
            },

            {
                name: "Red Vinegar",
                amount: 20,
                unit: "g"
            },

            {
                name: "Minced Garlic",
                amount: 20,
                unit: "g"
            },

            {
                name: "Lemon Juice",
                amount: 20,
                unit: "g"
            },

            {
                name: "Orange Juice",
                amount: 20,
                unit: "g"
            },

            {
                name: "Tahini",
                amount: 20,
                unit: "g"
            },

            {
                name: "Oil",
                amount: 30,
                unit: "g"
            }

        ]

    }

};



// ==================================================
// CALCULATE RECIPE
// ==================================================

function calculateRecipe() {


    // Get recipe selector

    const recipeElement =
        document.getElementById("recipe");


    // Get quantity input

    const quantityElement =
        document.getElementById("quantity");


    // Get results container

    const results =
        document.getElementById("results");


    // Get description

    const description =
        document.getElementById(
            "recipeDescription"
        );


    // Make sure elements exist

    if (
        !recipeElement ||
        !quantityElement ||
        !results ||
        !description
    ) {

        return;

    }


    // Get selected recipe

    const recipeId =
        recipeElement.value;


    // Get quantity

    const quantity =
        parseFloat(
            quantityElement.value
        );


    // Clear previous results

    results.innerHTML = "";


    // Validate quantity

    if (
        isNaN(quantity) ||
        quantity <= 0
    ) {

        description.textContent =
            "Please enter a valid quantity.";

        return;

    }


    // Find recipe

    const recipe =
        recipes[recipeId];


    // Check recipe

    if (!recipe) {

        description.textContent =
            "Recipe not found.";

        return;

    }


    // Display recipe name

    description.textContent =
        `${recipe.name} - ${formatAmount(quantity)} kg`;


    // Calculate each ingredient

    recipe.ingredients.forEach(
        ingredient => {


            // Calculate required amount

            const requiredAmount =
                ingredient.amount * quantity;


            // Create ingredient row

            const row =
                document.createElement("div");


            row.className =
                "ingredient";


            // Add ingredient name and amount

            row.innerHTML = `

                <span class="ingredient-name">

                    ${ingredient.name}

                </span>


                <span class="ingredient-amount">

                    ${formatAmount(requiredAmount)}
                    ${ingredient.unit}

                </span>

            `;


            // Add row to results

            results.appendChild(row);

        }
    );

}



// ==================================================
// FORMAT AMOUNT
// ==================================================

function formatAmount(amount) {


    /*
    Maximum 2 decimal places.

    Examples:

    15       → 15
    22.5     → 22.5
    41.7     → 41.7
    52.46    → 52.46
    */


    if (
        Number.isInteger(amount)
    ) {

        return amount;

    }


    return parseFloat(
        amount.toFixed(2)
    );

}



// ==================================================
// RUN CALCULATION WHEN APP OPENS
// ==================================================

calculateRecipe();
