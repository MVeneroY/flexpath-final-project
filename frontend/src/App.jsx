/**
 * Questions:
 * Typescript allowed?
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import CardsDemo from "./CardsDemo";

function App() {
  return (
    <>
      <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
          {/* <p> tag is a placeholder, You'll need to change the tag/component type later*/}
          <p className="navbar-brand ms-4 nav-link">You've got this!</p>
        </nav>
        <hr />
      </div>
      <main>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="cards" element={<CardsDemo />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
