import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page not-found">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/" className="back-link">Back to home</Link>
    </div>
  );
}

export default NotFoundPage;
