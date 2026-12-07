import { useState, useContext } from "react";

import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";
import { TaskContext } from "../contexts/TaskContext";

import AddItemForm from "./AddItemForm";

const TaskCard = ({ task }) => {
  const [editMode, setEditMode] = useState(false);
  const [taskTitle, setTaskTitle] = useState(task.title);

  const { dispatchBoardActions } = useContext(BoardContext);
  const { dispatchListActions } = useContext(ListContext);
  const { dispatchTaskActions } = useContext(TaskContext);

  const removeHandler = () => {
    dispatchTaskActions({
      type: "REMOVE_TASK",
      payload: task.id,
    });

    dispatchListActions({
      type: "REMOVE_TASK_FROM_A_LIST",
      payload: {
        id: task.listId,
        taskId: task.id,
      },
    });

    dispatchBoardActions({
      type: "REMOVE_TASK_ID_FROM_A_BOARD",
      payload: {
        id: task.boardId,
        title: taskTitle,
      },
    });
  };

  const submitHandler = () => {
    dispatchTaskActions({
      type: "UPDATE_TASK_TITLE",
      payload: {
        id: task.id,
        title: taskTitle,
      },
    });

    setEditMode(false);
  };

  return (
    <div>
      {editMode === false ? (
        <div className="task-card" onClick={() => setEditMode(true)}>
          <p>{task.title}</p>
          <p className="add-item-icon" onClick={removeHandler}>
            x
          </p>
        </div>
      ) : (
        <AddItemForm
          title={taskTitle}
          onChangeHandler={(e) => {
            setTaskTitle(e.target.value);
          }}
          setEditMode={setEditMode}
          submitHandler={submitHandler}
          listForm={false}
        />
      )}
    </div>
  );
};

export default TaskCard;
