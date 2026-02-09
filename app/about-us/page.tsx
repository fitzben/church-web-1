import Link from "next/link";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export default function AboutUsPage() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <section className="banner position-relative">
          <div className="parallax" style={{ backgroundImage: "url(https://via.placeholder.com/1920x570)" }} />
          <div className="banner-data text-center">
            <h2 className="text-white font-bold">About Us</h2>
            <ul className="flex-all">
              <li><Link href="/" className="text-white">Home</Link></li>
              <li><Link href="/about-us" className="text-white">About Us</Link></li>
            </ul>
            <img src="https://via.placeholder.com/50x65" alt="Banner Logo" />
          </div>
        </section>

        <section className="gap no-bottom about-us">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="content">
                  <h2>Welcome to The First Church of The Plains</h2>
                  <p className="w-85">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit ipsa quae ab illo invene ipsa quae ab ille ab illo inventor sed totam rem ape eaque ipsa quae ab illo invene ipsa ae ab ille ab illo inventore.
                  </p>
                  <div className="sidetwo">
                    <div className="contacts">
                      <span className="icon">
                        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 559.98 559.98" xmlSpace="preserve">
                          <path d="M279.99,0C125.601,0,0,125.601,0,279.99c0,154.39,125.601,279.99,279.99,279.99c154.39,0,279.99-125.601,279.99-279.99 C559.98,125.601,434.38,0,279.99,0z M279.99,498.78c-120.644,0-218.79-98.146-218.79-218.79 c0-120.638,98.146-218.79,218.79-218.79s218.79,98.152,218.79,218.79C498.78,400.634,400.634,498.78,279.99,498.78z" />
                          <path d="M304.226,280.326V162.976c0-13.103-10.618-23.721-23.716-23.721c-13.102,0-23.721,10.618-23.721,23.721v124.928 c0,0.373,0.092,0.723,0.11,1.096c-0.312,6.45,1.91,12.999,6.836,17.926l88.343,88.336c9.266,9.266,24.284,9.266,33.543,0 c9.26-9.266,9.266-24.284,0-33.544L304.226,280.326z" />
                        </svg>
                      </span>
                      <ul>
                        <li><p>We are now meeting online!</p></li>
                        <li><p className="theme-clr">Every Sunday @ 11:30am via Zoom.</p></li>
                      </ul>
                    </div>
                    <div className="contacts">
                      <span className="icon">
                        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 512 512" xmlSpace="preserve">
                          <path d="M256,0C153.755,0,70.573,83.182,70.573,185.426c0,126.888,165.939,313.167,173.004,321.035 c6.636,7.391,18.222,7.378,24.846,0c7.065-7.868,173.004-194.147,173.004-321.035C441.425,83.182,358.244,0,256,0z M256,278.719 c-51.442,0-93.292-41.851-93.292-93.293S204.559,92.134,256,92.134s93.291,41.851,93.291,93.293S307.441,278.719,256,278.719z" />
                        </svg>
                      </span>
                      <ul>
                        <li><p>Haberdashers&apos; Aske&apos;s Hatcham College Jerningham Road London,</p></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="church-about-img">
                  <img src="https://via.placeholder.com/870x600" alt="Church" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gap about-us">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="church-about-img-two">
                  <img src="https://via.placeholder.com/660x510" alt="Church" />
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="content services-online">
                  <h2>Watch our church services online</h2>
                  <div className="sidetwo">
                    <div className="contacts">
                      <span className="icon" />
                      <ul>
                        <li><h3>Funeral ceremony</h3></li>
                        <li><p>il odio amet nibh vulpuate cursus laccumsan ipsuy vel ibh vulpuatet nibh.</p></li>
                      </ul>
                    </div>
                    <div className="contacts">
                      <span className="icon" />
                      <ul>
                        <li><h3>Wedding Concert</h3></li>
                        <li><p>il odio amet nibh vulpuate cursus laccumsan ipsuy vel ibh vulpuatet nibh.</p></li>
                      </ul>
                    </div>
                  </div>
                </div>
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
