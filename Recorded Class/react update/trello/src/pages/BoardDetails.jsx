import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DragDropContext } from "@hello-pangea/dnd";

import AddItem from "../components/AddItem";
import AddItemForm from "../components/AddItemForm";
import TaskList from "../components/TaskList";

import { BoardContext } from "../contexts/BoardContext";
import { ListContext } from "../contexts/ListContext";

const BoardDetails = () => {
  const [editMode, setEditMode] = useState(false);

  const [listTitle, setListTitle] = useState("");

  const { boardId } = useParams();

  const { dispatchBoardActions } = useContext(BoardContext);

  const { lists, dispatchListActions } = useContext(ListContext);

  const renderedList = lists.filter((item) => item.boardId === boardId);

  const submitHandler = (e) => {
    e.preventDefault();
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

  const dragHandler = () => {};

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
