import React from "react";

function GameCard({ title, developer, description, imageUrl }) {
  return (
    <div className="game-card">
      <div className="image-container">
        <img src={imageUrl} alt={title} className="game-image" />
      </div>
      <div className="game-info">
        <h3 className="game-title">{title}</h3>
        <p className="game-developer">Developed by {developer}</p>
        <p className="game-description">{description}</p>
      </div>
    </div>
  );
}

export default GameCard;
