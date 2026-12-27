// Ліва панель: сортування і підрахунок
function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Manage banks</h2>

      <div className="sort-control">
        <span>Sort by the most clients</span>
        <label className="switch">
          <input type="checkbox" />
          <span className="slider"></span>
        </label>
      </div>

      <hr />

      <p className="count-title">Count total issued loans:</p>
      <button className="btn-blue">Count</button>
      <p className="total-result">
        Total loans: <b>—</b>
      </p>
    </aside>
  );
}

export default Sidebar;
