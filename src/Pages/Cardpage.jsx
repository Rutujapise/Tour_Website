import React, { useState } from "react";
import data from "../data"; // ✅ must be array of objects with id, name, description, image
import Card from "../Component/Card";
import RefreshButton from "../Component/RefreshButton";
import "../App.css";

const Cardpage = () => {
  const [cards, setCards] = useState(data);

  const handleDelete = (id) => {
    setCards(cards.filter((card) => card.id !== id));
  };

  const handleRefresh = () => {
    setCards(data);
  };


  return (
    <div>
      <RefreshButton onRefresh={handleRefresh} />
       <h1 className="website-heading text-center my-4">🌍 Travel Website</h1>
        <div className="card-container">
        {cards.length > 0 ? (
          cards.map((c) => (
            <Card key={c.id} card={c} onDelete={handleDelete} />
          ))
        ) : (
          <div className="empty-message">
            <p>No destinations left!</p>
            <RefreshButton onRefresh={handleRefresh} />
          </div>
        )}
      </div>
      <div className="card-container">
        
        {cards.map((c) => (
          <Card key={c.id} card={c} onDelete={handleDelete} />
        ))}
      </div>
    </div>
    
  );
};

export default Cardpage;
