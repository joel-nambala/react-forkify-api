import { useEffect, useState } from "react";

const SelectedRecipe = function ({ selectedId, onBookmarkRecipe, bookmarked }) {
  const [selectedRecipe, setSelectedRecipe] = useState({});

  const handleBookmark = function () {
    onBookmarkRecipe(selectedRecipe);
  };

  const bookmarkedRecipe = bookmarked
    .map((recipe) => recipe.id)
    .includes(selectedId);

  const getRecipeDetails = async function () {
    try {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${selectedId}`
      );
      const result = await response.json();
      setSelectedRecipe(result.data.recipe);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(
    function () {
      getRecipeDetails();
    },
    [selectedId]
  );

  return (
    <section>
      <div className="recipe-figure">
        <img
          src={selectedRecipe.image_url}
          alt={selectedRecipe.title}
          className="recipe-img"
        />
        <h2 className="recipe-title">{selectedRecipe.title}</h2>
      </div>
      <div className="recipe-details">
        <p>
          <strong>{selectedRecipe.cooking_time}</strong> Minutes
        </p>
        <p>
          <strong>{selectedRecipe.servings}</strong> Servings
        </p>
        {!bookmarkedRecipe && (
          <button className="btn-bookmark" onClick={handleBookmark}>
            Bookmark
          </button>
        )}
      </div>
      <div className="recipe-ingredients">
        <h3>Recipe ingredients</h3>
        <ul className="recipe-ingredients-list">
          {selectedRecipe.ingredients?.map((ingredient, i) => (
            <li key={i + 1}>
              <span>✔️</span> {ingredient.quantity} {ingredient.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default SelectedRecipe;
