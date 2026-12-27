// Поле пошуку з кнопками Search і Clear
function SearchBar() {
  return (
    <div className="search">
      <input type="text" placeholder="Type something..." />
      <button className="btn-search">Search</button>
      <button className="btn-clear">Clear</button>
    </div>
  );
}

export default SearchBar;
