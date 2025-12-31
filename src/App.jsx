import React from "react";
import ImageGallery from "./components/Image";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>Mini Project 4: Image Lightbox</h1>
      <p style={{ textAlign: "center" }}>
        Click any image to open it in a fullscreen lightbox.
      </p>

      <ImageGallery />
    </div>
  );
}

export default App;
