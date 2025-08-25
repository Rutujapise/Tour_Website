import React from "react";

const DeleteButton = ({ onDelete }) => {
  return (
    <button
      onClick={onDelete}
      className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
    >
      Delete
    </button>
  );
};

export default DeleteButton;
