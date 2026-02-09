"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";

const events = Array(8).fill({
  img: "https://via.placeholder.com/335x530",
  location: "Stom Park New York",
  title: "Suicide Loss Grief Support Group",
  date: "Thursday, June 4, 2020",
  time: "1:00 pm - 2:00 pm",
});

const settings = {
  dots: false,
  arrows: false,
  centerMode: true,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 2,
  autoplay: true,
  autoplaySpeed: 2000,
  speed: 1000,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 3 } },
    { breakpoint: 768, settings: { slidesToShow: 1 } },
  ],
};

export default function EventsCarousel() {
  const sliderRef = useRef<Slider>(null);

  return (
    <section className="gap events-carousal">
      <div className="container">
        <div className="heading">
          <p>We enjoy being a multi-denominational church</p>
          <h2>Don&apos;t Miss Your Chance to Get Closer to God</h2>
        </div>
      </div>
      <div>
        <div className="events-carousal-slider">
          <Slider ref={sliderRef} {...settings}>
            {events.map((event, i) => (
              <div key={i}>
                <div className="event">
                  <img src={event.img} alt={`Event ${i + 1}`} />
                  <div className="event-data">
                    <p className="text-white">{event.location}</p>
                    <h4><Link href="/event-detail">{event.title}</Link></h4>
                    <ul>
                      <li><img src="/assets/images/calendar.svg" alt="calendar" />{event.date}</li>
                      <li><img src="/assets/images/clock.svg" alt="clock" />{event.time}</li>
                    </ul>
                    <a className="theme-btn" href="#">Book Your Seat</a>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
