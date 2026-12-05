import { useContext, useState } from "react";
import { BoardContext } from "../contexts/BoardContext";

const BoardCreatingForm = () => {
  const [boardTitle, setBoardTitle] = useState("");

  const { dispatchBoardActions } = useContext(BoardContext);

  const submitHandler = (e) => {
    e.preventDefault();
    if (boardTitle.trim() === "") {
      return alert(`Please Provide a Valid Title`);
    }
    dispatchBoardActions({ type: "CHANGE_BOARD", payload: boardTitle });
    setBoardTitle("");
  };

  return (
    <div className="align-center m-top-md">
      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={boardTitle}
          onChange={(e) => setBoardTitle(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginRight: "8px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Create Board
        </button>
      </form>
    </div>
  );
};

export default BoardCreatingForm;
