import React, { useState } from "react";
import ReactDOM from "react-dom";
import "./Image.css";

const images = [
  "https://picsum.photos/id/1015/800/600",
  "https://picsum.photos/id/1025/800/600",
  "https://picsum.photos/id/1035/800/600",
  "https://picsum.photos/id/1045/800/600",
  "https://picsum.photos/id/1055/800/600",
  "https://picsum.photos/id/1065/800/600",
];

// 3 lightbox background themes (CSS classes)
const themes = ["lightbox-dark", "lightbox-blue", "lightbox-purple"];

function Lightbox({ src, onClose, theme }) {
  return ReactDOM.createPortal(
    <div className={`lightbox-overlay ${theme}`} onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          ✖
        </button>

        <img className="lightbox-image" src={src} alt="Fullscreen preview" />
      </div>
    </div>,
    document.getElementById("model-root")
  );
}

function ImageGallery() {
  const [selected, setSelected] = useState(null);
  const [theme, setTheme] = useState(themes[0]);

  const openLightbox = (img) => {
    // pick a random theme each time user opens an image
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    setTheme(randomTheme);
    setSelected(img);
  };

  const closeLightbox = () => {
    setSelected(null);
  };

  return (
    <>
      <div className="gallery">
        {images.map((img, index) => (
          <img
            key={index}
            className="gallery-image"
            src={img}
            alt={`Gallery ${index + 1}`}
            onClick={() => openLightbox(img)}
          />
        ))}
      </div>

      {selected && <Lightbox src={selected} onClose={closeLightbox} theme={theme} />}
    </>
  );
}

export default ImageGallery;
