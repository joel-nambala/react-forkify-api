const Navbar = function ({
  recipes,
  query,
  setQuery,
  bookmarked,
  onBookmarkedRecipe,
}) {
  const numResults = recipes.length;

  return (
    <nav>
      <div className="nav-logo">Forkify</div>
      <input
        type="text"
        placeholder="Search over 10000+ recipes..."
        className="nav-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="nav-bookmark" onClick={onBookmarkedRecipe}>
        <p>{bookmarked.length} Bookmarks</p>
      </div>
      <div className="nav-result">
        <p>
          Found <strong>{numResults}</strong> results
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
