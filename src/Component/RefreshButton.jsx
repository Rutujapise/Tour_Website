import React from "react";

const RefreshButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
    >
      Refresh
    </button>
  );
};

export default RefreshButton;
