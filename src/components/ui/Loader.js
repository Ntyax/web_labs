// Спінер: крутиться, поки чекаємо відповідь сервера
function Loader({ text = "Loading..." }) {
  return (
    <div className="loader-box" role="status">
      <div className="loader"></div>
      <span>{text}</span>
    </div>
  );
}

export default Loader;
