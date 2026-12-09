import React from "react";
import { useState, useEffect } from "react";
import { fetchCards } from "./utils/fetchCards";
import Card from "./Card";
import GridView from "./GridView";

const ids = [
  { id: "683a5707-cddb-494d-9b41-51b4584ded69" },
  { id: "59a118d1-30b8-42c0-ac42-6fba0778200a" },
  { id: "2d39f746-7b82-476a-9774-3375debb47bd" },
  { id: "5030e6ac-211d-4145-8c87-998a8351a467" },
  { id: "3a144e7f-e0f7-4346-a4e8-f4a358c3b4a9" },
];

export default function CardsDemo() {
  const [cards, setCards] = useState([]);
  const [identifiers, setIdentifiers] = useState(ids);

  useEffect(
    () =>
      async function () {
        {
          fetchCards(identifiers).then((result) =>
            setCards([...cards, ...result.found]),
          );
        }
      },
    [identifiers],
  );

  console.log(cards);

  return (
    <div>
      <p>Cards:</p>
      {/* {cards.map((cardData) => (
        <Card cardData={cardData} key={cardData.id} />
      ))} */}

      {cards.length !== 0 ?
        <GridView cards={cards} />
      : <p>So empty...</p>}
    </div>
  );
}
