const recipes = {

    chickenCurry: {

        name: "Chicken Curry",

        description: "Ingredients based on 1 kg of chicken",

        ingredients: [

            {
                name: "Salt",
                amount: 15,
                unit: "g"
            },

            {
                name: "Turmeric",
                amount: 3,
                unit: "g"
            },

            {
                name: "Cumin",
                amount: 4,
                unit: "g"
            },

            {
                name: "Coriander Powder",
                amount: 6,
                unit: "g"
            },

            {
                name: "Chilli Powder",
                amount: 5,
                unit: "g"
            },

            {
                name: "Garam Masala",
                amount: 3,
                unit: "g"
            }

        ]

    }

};


function calculateRecipe() {

    const recipeId = document.getElementById("recipe").value;

    const quantity = parseFloat(
        document.getElementById("quantity").value
    );

    const results = document.getElementById("results");

    const description =
        document.getElementById("recipeDescription");


    if (!quantity || quantity <= 0) {

        alert("Please enter a valid quantity.");

        return;

    }


    const recipe = recipes[recipeId];


    description.textContent =
        `${recipe.name} - ${quantity} kg`;


    results.innerHTML = "";


    recipe.ingredients.forEach(ingredient => {

        const requiredAmount =
            ingredient.amount * quantity;


        const row = document.createElement("div");

        row.className = "ingredient";


        row.innerHTML = `

            <span class="ingredient-name">
                ${ingredient.name}
            </span>

            <span class="ingredient-amount">
                ${formatAmount(requiredAmount)}
                ${ingredient.unit}
            </span>

        `;


        results.appendChild(row);

    });

}


function formatAmount(amount) {

    if (Number.isInteger(amount)) {

        return amount;

    }

    return parseFloat(amount.toFixed(2));

}


// Calculate 1 kg automatically when the page opens
calculateRecipe();