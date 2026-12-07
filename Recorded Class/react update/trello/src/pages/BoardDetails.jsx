import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DragDropContext } from "@hello-pangea/dnd";

import AddItem from "../components/AddItem";
import AddItemForm from "../components/AddItemForm";
import TaskList from "../components/TaskList";

import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";
import { TaskContext } from "../contexts/TaskContext";

const BoardDetails = () => {
  const [editMode, setEditMode] = useState(false);

  const [listTitle, setListTitle] = useState("");

  const { boardId } = useParams();

  const { dispatchBoardActions } = useContext(BoardContext);

  const { lists, dispatchListActions } = useContext(ListContext);

  const { dispatchTaskActions } = useContext(TaskContext);

  const renderedList = lists.filter((item) => item.boardId === boardId);

  const submitHandler = (e) => {
    e.preventDefault();

    if (listTitle.trim() === "") {
      return alert("Please Provide a Valid Title");
    }

    const id = crypto.randomUUID();

    dispatchListActions({
      type: "CREATE_LIST",
      payload: {
        id: id,
        title: listTitle,
        boardId: boardId,
      },
    });

    dispatchBoardActions({
      type: "ADD_LIST_ID_TO_A_BOARD",
      payload: {
        id: boardId,
        listId: id,
      },
    });

    setEditMode(false);
    setListTitle("");
  };

  const dragHandler = (result) => {
    // console.log(result, 'result');
    const { draggableId, destination, source } = result;

    if (!destination) {
      // console.log(destination); null
      return;
    }

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    if (source.droppableId !== destination.droppableId) {
      dispatchTaskActions({
        type: "CHANGE_LIST_ID_TO_A_TASK",
        payload: {
          id: draggableId,
          listId: destination.droppableId,
        },
      });
    }

    dispatchListActions({
      type: "SORT_TASKS_IDS_IN_A_LIST",
      payload: {
        draggableId,
        source,
        destination,
      },
    });
  };

  return (
    <DragDropContext onDragEnd={dragHandler}>
      <div className="d-flex m-top-sm flex-direction-row">
        <Link to="/">Back to Boards</Link>

        {renderedList.map((list) => (
          <TaskList key={list.id} list={list} />
        ))}

        {editMode === false ? (
          <AddItem listAddItem={true} setEditMode={setEditMode} />
        ) : (
          <AddItemForm
            listForm={true}
            title={listTitle}
            onChangeHandler={(e) => setListTitle(e.target.value)}
            setEditMode={setEditMode}
            submitHandler={submitHandler}
          />
        )}
      </div>
    </DragDropContext>
  );
};

export default BoardDetails;
