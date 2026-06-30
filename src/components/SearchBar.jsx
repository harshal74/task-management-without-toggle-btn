function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by title or description..."
        value={search}
        onChange={onSearchChange}
      />
    </div>
  );
}

export default SearchBar;
