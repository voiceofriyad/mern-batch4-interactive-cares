import { useState, useContext } from "react";
import { Draggable } from "@hello-pangea/dnd";

import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";
import { TaskContext } from "../contexts/TaskContext";

import AddItemForm from "./AddItemForm";

const TaskCard = ({ task, index }) => {
  const [editMode, setEditMode] = useState(false);
  const [taskTitle, setTaskTitle] = useState(task.title);

  const { dispatchBoardActions } = useContext(BoardContext);
  const { dispatchListActions } = useContext(ListContext);
  const { dispatchTaskActions } = useContext(TaskContext);

  const removeHandler = (e) => {
    e.stopPropagation();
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
        taskId: task.id,
      },
    });
  };

  const submitHandler = () => {
    if (taskTitle.trim() === "") {
      return alert("Please Provide a Valid Title");
    }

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
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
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
      )}
    </Draggable>
  );
};

export default TaskCard;
