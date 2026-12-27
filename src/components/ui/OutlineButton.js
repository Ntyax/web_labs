// Кнопка з рамкою: color = "blue" або "red"; type = "button" або "submit"
function OutlineButton({ children, color = "blue", type = "button", onClick }) {
  return (
    <button type={type} className={`btn-outline ${color}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default OutlineButton;
