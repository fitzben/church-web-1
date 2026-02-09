"use client";

import { useRef, useEffect } from "react";
import Slider from "react-slick";

const sponsors = Array(10).fill("https://via.placeholder.com/140x80");

const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  speed: 2000,
  responsive: [
    { breakpoint: 768, settings: { slidesToShow: 3 } },
  ],
};

export default function Sponsors() {
  const sliderRef = useRef<Slider>(null);

  return (
    <div className="gap no-top sponsors">
      <div className="container">
        <div className="sponsors-slider">
          <Slider ref={sliderRef} {...settings}>
            {sponsors.map((src, i) => (
              <div key={i}>
                <img className="img-fluid" src={src} alt={`Sponsor ${i + 1}`} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}
