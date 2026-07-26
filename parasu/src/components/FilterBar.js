function FilterBar({ priority, setPriority }) {
  return (
    <div className="filter-bar">
      <label>Priority</label>
      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option value="all">All</option>
        <option value="expiring-soon">Expiring Soon</option>
        <option value="low-stock">Low Stock</option>
      </select>
    </div>
  );
}

export default FilterBar;
