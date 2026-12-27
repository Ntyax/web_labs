// Кнопки на картці: variant = "edit" або "remove"
function ActionButton({ children, variant = "edit", onClick }) {
  return (
    <button type="button" className={`btn-action ${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default ActionButton;
