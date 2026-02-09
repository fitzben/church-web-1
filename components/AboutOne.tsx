"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import Slider from "react-slick";

const prayerSlides = [
  { img: "https://via.placeholder.com/570x425", quote: "O Lord, you have searched me out and known me; you know my sitting down and my rising up.", verse: "Psalm 139: 1-2" },
  { img: "https://via.placeholder.com/570x425", quote: "Unless the Lord builds the house, those who build it labour in vain.", verse: "Psalm 127: 1-2" },
  { img: "https://via.placeholder.com/570x425", quote: "God is with you, wherever you may be and whatever you may choose to do.", verse: "Psalm 127: 1-2" },
  { img: "https://via.placeholder.com/570x425", quote: "Any concern too small to be turned into a prayer is too small to be made into a burden.", verse: "Corrie Ten Boom" },
];

const prayerSettings = {
  dots: true,
  arrows: false,
  fade: true,
  autoplay: true,
  autoplaySpeed: 3000,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
};

export default function AboutOne() {
  const sliderRef = useRef<Slider>(null);

  return (
    <section className="gap no-top about-one">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-lg-6 col-md-12 col-sm-12">
            <div className="about-data">
              <h2>A Church that Loves God and People</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit totam rem ape eaque ipsa quae ab illo inven tore Loaper eaque ipsa quae ab illo invento eaqu e ipsa quae ab ille a que ipsa quae ab illo inventore.
              </p>
              <Link href="/about-us" className="theme-btn">More About us</Link>
            </div>
            <div className="about-gallery gallery">
              <figure>
                <img src="https://via.placeholder.com/300x200" alt="about" />
                <a data-fancybox="gallery" href="https://via.placeholder.com/300x200">
                  <img src="/assets/images/plus.svg" alt="Plus" />
                </a>
              </figure>
              <figure>
                <img src="https://via.placeholder.com/300x200" alt="about" />
                <a data-fancybox="gallery" href="https://via.placeholder.com/300x200">
                  <img src="/assets/images/plus.svg" alt="Plus" />
                </a>
              </figure>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 col-sm-12">
            <div className="prayers-slider green-bg">
              <Slider ref={sliderRef} {...prayerSettings}>
                {prayerSlides.map((slide, i) => (
                  <div key={i}>
                    <img className="img-fluid w-100" src={slide.img} alt="About" />
                    <div className="slider-data">
                      <h2 className="text-white">{slide.quote}</h2>
                      <h3 className="text-white">{slide.verse}</h3>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
