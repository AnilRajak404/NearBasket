import React, { useEffect, useRef } from "react";
import "./Carousel.css";

/**
 * Carousel component – displays an infinite looping slideshow.
 * It expects an array of slide objects with `title`, `description` and optional `image`.
 */
const Carousel = ({ slides }) => {
  const carouselRef = useRef(null);

  // Clone first slide to the end for seamless transition
  const extendedSlides = [...slides, slides[0]];

  useEffect(() => {
    const el = carouselRef.current;
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % extendedSlides.length;
      el.style.transform = `translateX(-${index * 100}%)`;
    }, 3000); // slide every 3 seconds
    return () => clearInterval(interval);
  }, [extendedSlides]);

  return (
    <div className="carousel-wrapper">
      <div className="carousel-track" ref={carouselRef}>
        {extendedSlides.map((slide, i) => (
          <div className="carousel-slide" key={i} style={{ backgroundImage: slide.image ? `url(${slide.image})` : "none" }}>
            <div className="carousel-content">
              <h2 className="carousel-title">{slide.title}</h2>
              <p className="carousel-desc">{slide.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Carousel;
