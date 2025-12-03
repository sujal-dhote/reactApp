import { useSelector, useDispatch } from "react-redux";
import { removeSholder, updateSholder } from "../features/sholders/sholderSlice";
import { useState } from "react";

function Sholders() {
  const sholders = useSelector((state) => state.sholder.sholders);
  const dispatch = useDispatch();

  // local state for editing
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEditing = (sholder) => {
    setEditId(sholder.id);
    setEditText(sholder.text);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    dispatch(updateSholder({ id, text: editText }));
    setEditId(null);
    setEditText("");
  };

  return (
    <>
      <div className="text-xl font-bold text-white">Sholders</div>
      <ul className="list-none">
        {sholders.map((sholder) => (
          <li
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
            key={sholder.id}
          >
            {editId === sholder.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="bg-gray-700 text-white rounded px-2 py-1 mr-2"
              />
            ) : (
              <div className="text-white">{sholder.text}</div>
            )}

            <div className="flex space-x-2">
              {editId === sholder.id ? (
                <button
                  onClick={() => saveEdit(sholder.id)}
                  className="text-white bg-green-500 py-1 px-3 rounded hover:bg-green-600"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEditing(sholder)}
                  className="text-white bg-blue-500 py-1 px-3 rounded hover:bg-blue-600"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => dispatch(removeSholder(sholder.id))}
                className="text-white bg-red-500 py-1 px-3 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Sholders;
