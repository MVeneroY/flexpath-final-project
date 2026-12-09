import React from "react";
import Card from "./Card";

// const cardsPerRow = 4;

export default function GridView({ cards }) {
  //   const rows = Math.ceil(cards.length / cardsPerRow);
  console.log(cards.length);

  return (
    <div className="container">
      <div className="row container-sm">
        {cards.map((cardData) => (
          <div key={cardData.id} className="col">
            <Card cardData={cardData} />
          </div>
        ))}
      </div>
    </div>
  );
}
