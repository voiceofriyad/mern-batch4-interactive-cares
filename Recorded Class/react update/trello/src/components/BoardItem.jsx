import { useContext } from "react";
import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";
import { TaskContext } from "../contexts/TaskContext";

const BoardItem = ({ board }) => {
  const { dispatchBoardActions } = useContext(BoardContext);
  const { dispatchListActions } = useContext(ListContext);
  const { dispatchTaskActions } = useContext(TaskContext);

  const removeHandler = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatchBoardActions({ type: "REMOVE_BOARD", payload: board.id });

    board.lists.forEach((listId) => {
      dispatchListActions({ type: "REMOVE_LIST", payload: listId });
    });

    board.lists.forEach((taskId) => {
      dispatchTaskActions({ type: "REMOVE_TASK", payload: taskId });
    });
  };

  return (
    <div className="board-box d-flex flex-direction-column">
      <div className="d-flex justify-content-between">
        <h5>{board.title}</h5>
        <p onClick={removeHandler}>x</p>
      </div>
    </div>
  );
};

export default BoardItem;
