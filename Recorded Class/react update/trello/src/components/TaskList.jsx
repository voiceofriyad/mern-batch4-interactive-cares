import { useContext, useState } from "react";
import { Droppable } from "@hello-pangea/dnd";

import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";
import { TaskContext } from "../contexts/TaskContext";

import AddItem from "./AddItem";
import AddItemForm from "./AddItemForm";
import TaskCard from "./TaskCard";

const TaskList = ({ list }) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [editMode, setEditMode] = useState(false);

  const { tasks, dispatchTaskActions } = useContext(TaskContext);
  const { dispatchListActions } = useContext(ListContext);
  const { dispatchBoardActions } = useContext(BoardContext);

  const submitHandler = () => {
    if (taskTitle.trim() === "") {
      return alert("Please Provide a Valid Title");
    }

    const taskId = crypto.randomUUID();

    dispatchTaskActions({
      type: "CREATE_TASK",
      payload: {
        id: taskId,
        title: taskTitle,
        listId: list.id,
        boardId: list.boardId,
      },
    });

    dispatchListActions({
      type: "ADD_TASK_ID_TO_A_LIST",
      payload: {
        id: list.id,
        taskId: taskId,
      },
    });

    dispatchBoardActions({
      type: "ADD_TASK_ID_TO_A_BOARD",
      payload: {
        id: list.boardId,
        taskId: taskId,
      },
    });

    setEditMode(false);
    setTaskTitle("");
  };

  const removeHandler = () => {
    dispatchListActions({
      type: "REMOVE_LIST",
      payload: list.id,
    });

    list.tasks.forEach((taskId) => {
      dispatchTaskActions({ type: "REMOVE_TASK", payload: taskId });
      dispatchBoardActions({
        type: "REMOVE_TASK_ID_FROM_A_BOARD",
        payload: {
          id: list.boardId,
          taskId: taskId,
        },
      });
    });

    dispatchBoardActions({
      type: "REMOVE_LIST_ID_FROM_A_BOARD",
      payload: {
        id: list.boardId,
        listId: list.id,
      },
    });
  };

  return (
    <Droppable droppableId={list.id}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="list-container"
        >
          <div>
            <div className="list-title-container">
              <h5>{list.title}</h5>
              <p className="add-item-icon" onClick={removeHandler}>
                x
              </p>
            </div>

            {list.tasks
              .map((item) => tasks.find((el) => el.id === item))
              .map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} />
              ))}

            {editMode === false ? (
              <AddItem listAddItem={false} setEditMode={setEditMode} />
            ) : (
              <AddItemForm
                title={taskTitle}
                onChangeHandler={(e) => {
                  setTaskTitle(e.target.value);
                }}
                setEditMode={setEditMode}
                submitHandler={submitHandler}
              />
            )}
          </div>
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

export default TaskList;
