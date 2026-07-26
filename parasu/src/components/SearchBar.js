function SearchBar({ searchText, setSearchText }) {
  return (
    <div className="search-bar">
      <label>Search Medicine</label>
      <input
        type="text"
        placeholder="Search by medicine name"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
