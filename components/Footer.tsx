import Link from "next/link";

export default function Footer() {
  return (
    <>
      <section className="subscribe">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-12 col-sm-12">
              <h3 className="text-white">Let&apos;s Keep in Touch!</h3>
              <p className="text-white">Subscribe to keep up with fresh news and exciting updates.</p>
            </div>
            <div className="col-lg-7 col-md-12 col-sm-12">
              <form>
                <input type="text" name="email" placeholder="Enter Your Email Address..." />
                <button type="button">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="gap footer-one no-bottom green-overlay">
        <div className="parallax" style={{ backgroundImage: "url(https://via.placeholder.com/1920x670)" }} />
        <div className="container">
          <div className="row part-one">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <Link href="/">
                <img className="footer-logo" src="https://via.placeholder.com/185x70" alt="footer logo" width={185} height={70} />
              </Link>
              <p className="text-white">901-947 South Ripple Creek Drive, Houston, TX 77057, USA</p>
              <div className="footer-contact">
                <p className="text-white"><span className="theme-clr">Telephone:</span> +1 555 1234</p>
                <p className="text-white"><span className="theme-clr">Fax:</span> +1 555 4444</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <h2 className="text-white">Quick Links</h2>
              <ul className="quick-links">
                <li><Link href="/sermons">Sermons & Exhortations</Link></li>
                <li><Link href="/our-ministries">Our Ministries</Link></li>
                <li><Link href="/events">Our Events</Link></li>
                <li><Link href="/sermons">Sermons & Exhortations</Link></li>
                <li><Link href="/pastor-detail">Volunteers</Link></li>
                <li><Link href="/event-detail">Domestic Violence</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <h2 className="text-white">Recent News</h2>
              <ul className="footer-events">
                <li>
                  <figure>
                    <img src="https://via.placeholder.com/110x100" alt="Event" />
                  </figure>
                  <div>
                    <Link href="/event-detail">Domestic Violence and Impact on Ministry</Link>
                    <p className="post-date">Thursday, June 4, 2021</p>
                  </div>
                </li>
                <li>
                  <figure>
                    <img src="https://via.placeholder.com/110x100" alt="Event" />
                  </figure>
                  <div>
                    <Link href="/event-detail">Support Groups: May the God Be with</Link>
                    <p className="post-date">Thursday, June 4, 2021</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="copy-right">
            <div className="social">
              <ul className="social-medias">
                <li><a href="#"><img src="/assets/images/facebook.svg" alt="facebook" /></a></li>
                <li><a href="#"><img src="/assets/images/twitter.svg" alt="twitter" /></a></li>
                <li><a href="#"><img src="/assets/images/instagram.svg" alt="instagram" /></a></li>
              </ul>
            </div>
            <div className="footer-rights">
              <p className="text-white">© Copyright <span>2021 Blesso</span>. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      <button id="scrollTop" className="scrollTopStick" type="button" aria-label="Scroll to top">
        <svg viewBox="0 0 490.523 490.523" fill="#fff" height="15">
          <path style={{ fill: "#FFC107" }} d="M487.411,355.047L252.744,120.38c-4.165-4.164-10.917-4.164-15.083,0L2.994,355.047 c-4.093,4.237-3.976,10.99,0.262,15.083c4.134,3.993,10.687,3.993,14.821,0l227.115-227.115l227.115,227.136 c4.237,4.093,10.99,3.976,15.083-0.261c3.993-4.134,3.993-10.688,0-14.821L487.411,355.047z" />
          <path d="M479.859,373.266c-2.831,0.005-5.548-1.115-7.552-3.115L245.192,143.015L18.077,370.151 c-4.237,4.093-10.99,3.976-15.083-0.262c-3.993-4.134-3.993-10.687,0-14.821l234.667-234.667c4.165-4.164,10.917-4.164,15.083,0 l234.667,234.667c4.159,4.172,4.148,10.926-0.024,15.085C485.388,372.146,482.681,373.265,479.859,373.266z" />
        </svg>
      </button>
    </>
  );
}
