import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextInput from "./ui/TextInput";
import OutlineButton from "./ui/OutlineButton";
import { useFilters } from "../context/FilterContext";

function SearchBar() {
  const { setSearch } = useFilters();
  const [text, setText] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setSearch(text);          // зберегли пошук у фільтрах; каталог сам зробить GET-запит
    navigate("/catalog");
  }

  function handleClear() {
    setText("");
    setSearch("");
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <TextInput
        placeholder="Type something..."
        value={text}
        onChange={event => setText(event.target.value)}
      />
      <OutlineButton type="submit" color="blue">Search</OutlineButton>
      <OutlineButton color="red" onClick={handleClear}>Clear</OutlineButton>
    </form>
  );
}

export default SearchBar;
