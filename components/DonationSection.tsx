"use client";

export default function DonationSection() {
  return (
    <section className="donation light-bg overflow-hidden">
      <div className="container-fluid p-0">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img className="img-fluid sideimage" src="https://via.placeholder.com/945x770" alt="Donation" />
          </div>
          <div className="col-lg-6">
            <div className="parallax pattren" style={{ backgroundImage: "url(https://via.placeholder.com/1920x600)" }} />
            <div className="donation-data">
              <h2 data-aos="fade-up" data-aos-duration="900">Stand Up the Church Climate Crisis</h2>
              <p data-aos="fade-up" data-aos-duration="1100">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed totam rem ape eaque ipsa quae ab illo inven tore Loaperiam, eaque ipsa quae ab illo invento eaqu e ipsa quae ab ille ab illo inventore.
              </p>
              <div className="donation-form">
                <div className="custom-donation-amount" data-aos="fade-up" data-aos-duration="1300">
                  <span className="text-white">$</span>
                  <input className="donated_amount" type="number" placeholder="Custom Amount" />
                </div>
                <ul className="list-unstyled" data-aos="fade-up" data-aos-duration="1400">
                  <li><a className="donating" href="#">$<span className="donation_amount">5</span></a></li>
                  <li><a className="donating" href="#">$<span className="donation_amount">10</span></a></li>
                  <li><a className="donating" href="#">$<span className="donation_amount">20</span></a></li>
                  <li><a className="donating" href="#">$<span className="donation_amount">30</span></a></li>
                </ul>
                <a className="theme-btn" href="/donation-page" data-aos="fade-up" data-aos-duration="1500">Donate Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
