const recipesField = document.getElementById("recipes");

const pancakeBtn = document.getElementById("pancake").addEventListener("click", () => getRecipe("pancakes"));
const pastaBtn = document.getElementById("pasta").addEventListener("click", () => getRecipe("pasta"));
const soupBtn = document.getElementById("soup").addEventListener("click", () => getRecipe("soup"));



async function getRecipe(recipe) {
    const respons = await fetch(`./recipes/${recipe}.txt`, {
        headers: {"Accept": "text/plain"}
    });

    const recipeContent = await respons.text();

    recipesField.innerText = recipeContent;
}

