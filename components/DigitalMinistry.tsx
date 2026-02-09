"use client";

import { useEffect } from "react";

const counters = [
  { value: 140, suffix: "", text: "countries around the world benefit from work" },
  { value: 4753, suffix: "", text: "countries around the world benefit from work" },
  { value: 1.4, suffix: "m", text: "countries around the world benefit from work" },
  { value: 2470, suffix: "", text: "countries around the world benefit from work" },
];

export default function DigitalMinistry() {
  useEffect(() => {
    const AOS = require("aos");
    AOS.init();
  }, []);

  return (
    <section className="gap digital-ministry green-overlay">
      <div className="parallax" style={{ backgroundImage: "url(https://via.placeholder.com/1920x730)" }} />
      <div className="container">
        <div className="heading">
          <h2 className="text-white mx-auto">Digital Ministry - Live Services Bible Study Recorded Streams</h2>
        </div>
        <div className="row">
          {counters.map((c, i) => (
            <div key={i} className="col-lg-3 col-md-6 col-sm-12">
              <div className="dg-counter text-center">
                <h3 className="text-white">
                  <span className="counter" data-target={c.value}>{c.value}</span>
                  {c.suffix}
                </h3>
                <p className="text-white mx-auto">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
