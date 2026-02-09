"use client";

import { useEffect, useRef } from "react";
import Slider from "react-slick";

const slides = [
  { img: "https://via.placeholder.com/1920x810", title: "Worship That\n is Pleasing to God", subtitle: "God has given us power and authority." },
  { img: "https://via.placeholder.com/1920x810", title: "We Love God\n We Belive in God", subtitle: "There is no other way except jesus." },
  { img: "https://via.placeholder.com/1920x810", title: "Love God\n Love Doing Good", subtitle: "We are a church that belives in Jesus christ." },
];

const settings = {
  dots: false,
  arrows: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  cssEase: "linear",
};

export default function HeroOne() {
  const sliderRef = useRef<Slider>(null);

  return (
    <section className="hero-one">
      <div className="hero-one-slider">
        <Slider ref={sliderRef} {...settings}>
          {slides.map((slide, i) => (
            <div key={i}>
              <img src={slide.img} alt="hero-one-slider" />
              <div className="hero-data text-center">
                <h1 dangerouslySetInnerHTML={{ __html: slide.title.replace(/\n/g, "<br />") }} />
                <p>{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
