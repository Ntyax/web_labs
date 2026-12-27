import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextInput from "./ui/TextInput";
import OutlineButton from "./ui/OutlineButton";
import { useBanks } from "../context/BankContext";

function SearchBar() {
  const { setSearch } = useBanks();
  const [text, setText] = useState("");   
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();   
    setSearch(text);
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
