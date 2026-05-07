import { useState, useEffect } from "react";
import "./index.css";

function Quotes() {
  const slides = [
    {
      text: "Stay focused and never give up.",
      img: "https://images.unsplash.com/photo-1506784365847-bbad939e9335",
    },
    {
      text: "Discipline is the key to success.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      text: "Push yourself, because no one else will.",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  ];

  const [index, setIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setIndex((index + 1) % slides.length);
  };

  const prev = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  return (
    <div className="quotes-page">
      <h1>💬 Motivation</h1>

      <div className="carousel">
        <img src={slides[index].img} alt="slide" />

        <div className="overlay">
          <p>{slides[index].text}</p>
        </div>

        <button className="prev" onClick={prev}>‹</button>
        <button className="next" onClick={next}>›</button>
      </div>
    </div>
  );
}

export default Quotes;