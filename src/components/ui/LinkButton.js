import { Link } from "react-router-dom";

// Посилання, що виглядає як кнопка (веде на іншу сторінку)
function LinkButton({ to, children, fullWidth = false }) {
  return (
    <Link to={to} className={fullWidth ? "btn-primary link-btn full" : "btn-primary link-btn"}>
      {children}
    </Link>
  );
}

export default LinkButton;
