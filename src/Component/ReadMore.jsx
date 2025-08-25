import React, { useState } from "react";

const ReadMore = ({ text }) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <p className="text-gray-600 text-sm flex-grow">
      {readMore ? text : `${text.substring(0, 100)}... `}
      <button
        onClick={() => setReadMore(!readMore)}
        className="text-blue-600 font-semibold hover:underline ml-1"
      >
        {readMore ? "Show Less" : "Read More"}
      </button>
    </p>
  );
};

export default ReadMore;
