import React, { useState } from "react";

const Card = ({ card, onDelete }) => {
  const { id, name, info, image, price } = card;
  const [readMore, setReadMore] = useState(false);

  return (
    <div className="card shadow-lg">
      <img src={image} alt={name} className="card-img-top" />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center">{name}</h5>
        <h6 className="text-success text-center mb-3">₹ {price}</h6>

        <p className="card-text">
          {readMore ? info : `${info.substring(0, 120)}...`}
          <button
            className="btn btn-link p-0 ms-2"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? "Show Less" : "Read More"}
          </button>
        </p>

        <button
          className="btn btn-danger w-100 mt-auto"
          onClick={() => onDelete(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;
