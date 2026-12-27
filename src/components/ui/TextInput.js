// Текстове поле
function TextInput({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      className="text-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}

export default TextInput;
