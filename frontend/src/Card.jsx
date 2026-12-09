import React from "react";

export default function Card({ cardData }) {
  return (
    <img
      className="my-3"
      src={cardData.image_uris.display}
      alt={cardData.name}
      height={"327px"}
    />
  );
}
