export const Recipe = function ({
  recipe,
  onSelectId,
  bookmarked,
  onDeleteBookMark,
}) {
  const bookmarkedRecipe = bookmarked
    .map((bookmark) => bookmark.id)
    .includes(recipe.id);

  const handleDeleteBookmark = function () {
    onDeleteBookMark(recipe.id);
  };
  return (
    <li className="recipe-item" onClick={() => onSelectId(recipe.id)}>
      <img src={recipe.image_url} alt={recipe.title} />
      <div>
        <h4>{`${recipe.title.split("").slice(0, 30).join("")}...`}</h4>
        <p>{recipe.publisher}</p>
      </div>
      {bookmarkedRecipe && (
        <p className="btn-remove" onClick={handleDeleteBookmark}>
          ❌
        </p>
      )}
    </li>
  );
};
