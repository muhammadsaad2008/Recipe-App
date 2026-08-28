 function checkrecipe() {
    try {
        const recipeRef = document.querySelector("#recipe");
        const recipeRes = fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeRef.value}`);
        // Promise Handling
        recipeRes.then((data) => {
            return data.json();
        })
            .then((data) => {
                console.log(data);
                const divRef = document.querySelector("#recipelist");
                if (data.meals == null) {
                    divRef.innerHTML = "Recipe Not Found";
                    return;
                }
        // |Mapping
                const recipeList = data.meals.map((recipe) => {
                    return `
                <div>
                    <h2>${recipe.strMeal}</h2>
                    <img src="${recipe.strMealThumb}" width="300">
                    <p><b>Category:</b> ${recipe.strCategory}</p>
                    <p><b>Area:</b> ${recipe.strArea}</p>
                    <h3>Ingredients</h3>
                    <ul>
                        ${recipe.strIngredient1 ? `<li>${recipe.strIngredient1}-${recipe.strMeasure1}</li>` : ""}
                        ${recipe.strIngredient2 ? `<li>${recipe.strIngredient2}-${recipe.strMeasure2}</li>` : ""}
                        ${recipe.strIngredient3 ? `<li>${recipe.strIngredient3}-${recipe.strMeasure3}</li>` : ""}
                        ${recipe.strIngredient4 ? `<li>${recipe.strIngredient4}-${recipe.strMeasure4}</li>` : ""}
                        ${recipe.strIngredient5 ? `<li>${recipe.strIngredient5}-${recipe.strMeasure5}</li>` : ""}
                    </ul>
                    <h3>Instructions</h3>
                    <p>${recipe.strInstructions}</p>
                    <p><a href="${recipe.strYoutube}" target="_blank">Watch Recipe Video</a></p>
                    <hr>
                </div>`;
                });
                divRef.innerHTML = recipeList.join("");
            })
            .catch((err) => {
                console.log(err);
            });
    } catch (err) {
        console.log(err);
        console.log("Something Went Wrong");
    }
}