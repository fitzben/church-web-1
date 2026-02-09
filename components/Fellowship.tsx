"use client";

import { useEffect } from "react";

const items = [
  { icon: "/assets/images/wedding.svg", alt: "Wedding", title: "Praise & Worship", text: "Our church is open and friendly with many social activities. To keep our church running smoothly." },
  { icon: "/assets/images/pray.svg", alt: "Pray", title: "Connect Members", text: "Our church is open and friendly with many social activities. To keep our church running smoothly." },
  { icon: "/assets/images/bird.svg", alt: "Bird", title: "Parent's Love", text: "Our church is open and friendly with many social activities. To keep our church running smoothly." },
];

export default function Fellowship() {
  useEffect(() => {
    const AOS = require("aos");
    AOS.init({ duration: 400 });
  }, []);

  return (
    <section className="gap fellowship">
      <div className="container">
        <h2 className="text-center mx-auto">
          We Gather for Inspiration, Fellowship, and Guidance in the of Christian Discipleship.
        </h2>
        <div className="row">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="col-lg-4 col-md-6 col-sm-12"
              data-aos="fade-up"
              data-aos-delay={200 + i * 200}
              data-aos-duration={400 + i * 300}
            >
              <div className="offer text-center">
                <span>
                  <img src={item.icon} alt={item.alt} />
                </span>
                <h3><a href="#">{item.title}</a></h3>
                <p className="mx-auto">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
