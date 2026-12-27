// Перемикач (вкл/викл)
function Switch({ label, checked, onChange }) {
  return (
    <div className="sort-control">
      <span>{label}</span>
      <label className="switch">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="slider"></span>
      </label>
    </div>
  );
}

export default Switch;
