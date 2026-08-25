/*
========================================
RECIPE DATA
========================================

All ingredient quantities are based on 1 kg.

For example:

If Salt = 15 g

1 kg  = 15 g
2 kg  = 30 g
5 kg  = 75 g
10 kg = 150 g
*/


const recipes = {


    // ========================================
    // KAFTA
    // Base = 1 kg Kafta
    // ========================================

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


    // ========================================
    // MOHAMMARA
    // Base = 1 kg Roasted Bell Pepper
    // ========================================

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

    }

};



// ========================================
// CALCULATE RECIPE
// ========================================

function calculateRecipe() {


    // Get selected recipe

    const recipeId =
        document.getElementById("recipe").value;


    // Get quantity

    const quantity =
        parseFloat(
            document.getElementById("quantity").value
        );


    // Get HTML elements

    const results =
        document.getElementById("results");


    const description =
        document.getElementById(
            "recipeDescription"
        );


    // Clear old results

    results.innerHTML = "";


    // Check quantity

    if (
        isNaN(quantity) ||
        quantity <= 0
    ) {

        description.textContent =
            "Please enter a valid quantity.";

        return;

    }


    // Get selected recipe

    const recipe =
        recipes[recipeId];


    // Show recipe information

    description.textContent =
        `${recipe.name} - ${quantity} kg`;


    // Calculate each ingredient

    recipe.ingredients.forEach(
        ingredient => {


            /*
            Formula:

            Amount per 1 kg × required kg

            Example:

            Salt = 15 g per kg

            5 kg:

            15 × 5 = 75 g
            */


            const requiredAmount =
                ingredient.amount * quantity;


            // Create result row

            const row =
                document.createElement("div");


            row.className =
                "ingredient";


            // Add ingredient information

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



// ========================================
// FORMAT NUMBERS
// ========================================

function formatAmount(amount) {


    // Whole number

    if (
        Number.isInteger(amount)
    ) {

        return amount;

    }


    // Decimal number

    return parseFloat(
        amount.toFixed(2)
    );

}



// ========================================
// CALCULATE WHEN PAGE OPENS
// ========================================

calculateRecipe();
