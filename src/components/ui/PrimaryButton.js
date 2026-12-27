// Головна синя кнопка
function PrimaryButton({ children, onClick, fullWidth = false }) {
  return (
    <button
      type="button"
      className={fullWidth ? "btn-primary full" : "btn-primary"}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
