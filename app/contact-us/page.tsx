import Link from "next/link";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export default function ContactUsPage() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <section className="banner position-relative">
          <div className="parallax" style={{ backgroundImage: "url(https://via.placeholder.com/1920x570)" }} />
          <div className="banner-data text-center">
            <h2 className="text-white font-bold">Contact Us</h2>
            <ul className="flex-all">
              <li><Link href="/" className="text-white">Home</Link></li>
              <li><Link href="/contact-us" className="text-white">Contact Us</Link></li>
            </ul>
            <img src="https://via.placeholder.com/50x65" alt="Banner Logo" />
          </div>
        </section>

        <section className="gap contact-us">
          <div className="heading">
            <h2 className="m-auto">If You Have any Questions Feel Free to Contact Us</h2>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="content">
                  <div className="c-detail d-flex" data-aos="fade-right" data-aos-delay="500" data-aos-duration="1000">
                    <span className="font-bold">United State</span>
                    <ul>
                      <li>901-947 South Ripple Creek Drive, Houston, TX 77057, USA</li>
                      <li><span>Telephone:</span> +1 555 1234</li>
                      <li><span>Fax:</span> +1 555 4444</li>
                      <li><span>Email:</span> username@domain.com</li>
                    </ul>
                  </div>
                  <div className="c-detail d-flex" data-aos="fade-right" data-aos-delay="800" data-aos-duration="1500">
                    <span className="font-bold">South Africa</span>
                    <ul>
                      <li>901-947 South Ripple Creek Drive, Houston, TX 77057, USA</li>
                      <li><span>Telephone:</span> +1 555 1234</li>
                      <li><span>Fax:</span> +1 555 4444</li>
                      <li><span>Email:</span> username@domain.com</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <form>
                  <input type="text" name="text" placeholder="Full Name" data-aos="fade-up" data-aos-delay="100" data-aos-duration="400" />
                  <input type="email" name="email" placeholder="Email Id" data-aos="fade-up" data-aos-delay="200" data-aos-duration="500" />
                  <input type="text" name="text" placeholder="Subject" data-aos="fade-up" data-aos-delay="300" data-aos-duration="600" />
                  <textarea placeholder="Your Message" data-aos="fade-up" data-aos-delay="400" data-aos-duration="700" />
                  <button type="submit" className="theme-btn" data-aos="fade-up" data-aos-delay="400" data-aos-duration="800">Send Message</button>
                </form>
              </div>
            </div>
            <div className="row">
              <div className="map">
                <iframe
                  className="w-100"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26137911.08693326!2d17.528036024622846!3d36.8984100952845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f0da6b3046c9d%3A0xa7b70f43237dbb45!2sUniversity%20of%20South%20Wales!5e0!3m2!1sen!2s!4v1629136073507!5m2!1sen!2s"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Map"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Scripts />
    </>
  );
}
