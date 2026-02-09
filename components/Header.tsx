"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  {
    label: "Home",
    children: [
      { label: "Home One", href: "/" },
      { label: "Home Two", href: "/index-two" },
      { label: "Home Three", href: "/index-three" },
    ],
  },
  {
    label: "Sermons",
    children: [
      { label: "Our Sermons", href: "/sermons" },
      { label: "Sermons Detail", href: "/sermon-detail" },
    ],
  },
  {
    label: "Events",
    children: [
      { label: "Our Events", href: "/events" },
      { label: "Event Detail", href: "/event-detail" },
    ],
  },
  {
    label: "Blog",
    children: [
      { label: "Our Blog", href: "/blog" },
      { label: "Blog Detail", href: "/blog-detail" },
    ],
  },
  {
    label: "Pages",
    children: [
      { label: "404 Page", href: "/404" },
      { label: "About", href: "/about-us" },
      { label: "Our Ministries", href: "/our-ministries" },
      { label: "Pastor Detail", href: "/pastor-detail" },
      { label: "Cause Detail", href: "/cause-detail" },
      { label: "Donate Now", href: "/donation-page" },
      { label: "Our Products", href: "/shop" },
      { label: "Product Detail", href: "/product-detail" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="header-one">
        <div className="top-bar">
          <div className="container">
            <div className="row">
              <div className="col-lg-9">
                <ul className="login">
                  <li>
                    <a href="#">
                      <img src="/assets/images/user-profile.svg" alt="User Profile" />
                      Login or Register
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <img src="/assets/images/bell.svg" alt="Bell" />
                      One in Christ Jesus, engaged in parent&apos;s mission, empowered by the Spirit.
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-lg-2 offset-1">
                <ul className="social-medias">
                  <li><a href="#"><img src="/assets/images/facebook.svg" alt="facebook" /></a></li>
                  <li><a href="#"><img src="/assets/images/twitter.svg" alt="twitter" /></a></li>
                  <li><a href="#"><img src="/assets/images/instagram.svg" alt="instagram" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="desktop-nav" id="stickyHeader">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <nav>
                  <div className="logo">
                    <Link href="/">
                      <img src="https://via.placeholder.com/185x70" alt="Logo" width={185} height={70} />
                    </Link>
                  </div>
                  <div className="nav-bar">
                    <ul>
                      {navItems.map((item) => (
                        <li key={item.label} className="menu-item-has-children">
                          <a href="#">{item.label}</a>
                          <ul className="sub-menu">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href}>{child.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                      <li>
                        <Link href="/contact-us">Contact</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="donation">
                    <a href="#" className="pr-cart" onClick={(e) => { e.preventDefault(); setCartOpen(!cartOpen); }}>
                      <svg id="Shoping-bags" enableBackground="new 0 0 512 512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <g>
                          <path d="m452 120h-60.946c-7.945-67.478-65.477-120-135.054-120s-127.109 52.522-135.054 120h-60.946c-11.046 0-20 8.954-20 20v352c0 11.046 8.954 20 20 20h392c11.046 0 20-8.954 20-20v-352c0-11.046-8.954-20-20-20zm-196-80c47.484 0 87.019 34.655 94.659 80h-189.318c7.64-45.345 47.175-80 94.659-80zm176 432h-352v-312h40v60c0 11.046 8.954 20 20 20s20-8.954 20-20v-60h192v60c0 11.046 8.954 20 20 20s20-8.954 20-20v-60h40z" />
                        </g>
                      </svg>
                    </a>
                    <div className={`cart-popup ${cartOpen ? "open" : ""}`}>
                      <ul>
                        <li className="d-flex align-items-center position-relative">
                          <div className="p-img light-bg">
                            <img src="https://via.placeholder.com/75x75" alt="Product" />
                          </div>
                          <div className="p-data">
                            <h3 className="font-semi-bold">Pastoral Principles Cards</h3>
                            <p className="theme-clr font-semi-bold">1 x $25.00</p>
                          </div>
                          <a href="#" id="crosss" onClick={(e) => e.preventDefault()} />
                        </li>
                        <li className="d-flex align-items-center position-relative">
                          <div className="p-img light-bg">
                            <img src="https://via.placeholder.com/75x75" alt="Product" />
                          </div>
                          <div className="p-data">
                            <h3 className="font-semi-bold">Pastoral Principles Cards</h3>
                            <p className="theme-clr font-semi-bold">1 x $25.00</p>
                          </div>
                          <a href="#" id="cross" onClick={(e) => e.preventDefault()} />
                        </li>
                      </ul>
                      <div className="cart-total d-flex align-items-center justify-content-between">
                        <span className="font-semi-bold">Total:</span>
                        <span className="font-semi-bold">$60.00</span>
                      </div>
                      <div className="cart-btns d-flex align-items-center justify-content-between">
                        <Link className="font-bold" href="/shop" onClick={() => setCartOpen(false)}>View Cart</Link>
                        <Link className="font-bold theme-bg-clr text-white checkout" href="/donation-page" onClick={() => setCartOpen(false)}>Checkout</Link>
                      </div>
                    </div>
                    <button type="button" className="theme-btn" onClick={() => setDonationModalOpen(true)}>Give Now</button>
                  </div>
                  <div
                    className={`nav-icon4 ${mobileOpen ? "open" : ""}`}
                    id="nav-icon4"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>

        <div className={`mobile-nav ${mobileOpen ? "open" : ""}`} id="mobile-nav">
          <div className="res-log">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <img src="https://via.placeholder.com/185x70" alt="Logo" width={185} height={70} />
            </Link>
          </div>
          <ul>
            {navItems.map((item) => (
              <li key={item.label} className="menu-item-has-children">
                <a href="#">{item.label}</a>
                <ul className="sub-menu">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={() => setMobileOpen(false)}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <Link href="/contact-us" onClick={() => setMobileOpen(false)}>Contact</Link>
            </li>
          </ul>
          <a href="#" id="res-cross" onClick={(e) => { e.preventDefault(); setMobileOpen(false); }} aria-label="Close menu" />
        </div>
      </header>

      {donationModalOpen && (
        <div className="modal fade donation-model show" id="staticBackdrop" style={{ display: "block" }} tabIndex={-1}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Donate Now</h5>
                <button type="button" className="btn-close" onClick={() => setDonationModalOpen(false)} aria-label="Close" />
              </div>
              <div className="modal-body">
                <div className="donation-data">
                  <h2>Stand Up the Church Climate Crisis</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed totam rem ape eaque.</p>
                  <div className="donation-form">
                    <div className="custom-donation-amount">
                      <span className="text-white">$</span>
                      <input className="donated_amount" type="number" placeholder="Custom Amount" />
                    </div>
                    <ul className="list-unstyled">
                      <li><a className="donating" href="#">$<span className="donation_amount">5</span></a></li>
                      <li><a className="donating" href="#">$<span className="donation_amount">10</span></a></li>
                      <li><a className="donating" href="#">$<span className="donation_amount">20</span></a></li>
                      <li><a className="donating" href="#">$<span className="donation_amount">30</span></a></li>
                    </ul>
                    <a className="theme-btn" href="/donation-page" onClick={() => setDonationModalOpen(false)}>Donate Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setDonationModalOpen(false)} />
        </div>
      )}
    </>
  );
}
