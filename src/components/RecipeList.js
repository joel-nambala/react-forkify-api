import { Recipe } from "./Recipe";

export const RecipeList = function ({
  recipes,
  loading,
  onSelectId,
  bookmarked,
  onDeleteBookMark,
}) {
  return (
    <aside>
      {loading && <p className="message">Loading</p>}
      {recipes.length < 1 && !loading ? (
        <p className="message">Start by searching recipes</p>
      ) : (
        <ul className="recipe-list">
          {recipes.map((recipe) => (
            <Recipe
              recipe={recipe}
              key={recipe.id}
              onSelectId={onSelectId}
              bookmarked={bookmarked}
              onDeleteBookMark={onDeleteBookMark}
            />
          ))}
        </ul>
      )}
    </aside>
  );
};
