// Головна синя кнопка (disabled — вимкнена, наприклад під час запиту)
function PrimaryButton({ children, onClick, fullWidth = false, disabled = false }) {
  return (
    <button
      type="button"
      className={fullWidth ? "btn-primary full" : "btn-primary"}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
