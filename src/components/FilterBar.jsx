function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="filter-bar">
      <label>
        <input
          type="radio"
          name="filter"
          value="All"
          checked={filter === "All"}
          onChange={onFilterChange}
        />
        All
      </label>

      <label>
        <input
          type="radio"
          name="filter"
          value="Pending"
          checked={filter === "Pending"}
          onChange={onFilterChange}
        />
        Pending
      </label>

      <label>
        <input
          type="radio"
          name="filter"
          value="Completed"
          checked={filter === "Completed"}
          onChange={onFilterChange}
        />
        Completed
      </label>
    </div>
  );
}

export default FilterBar;
