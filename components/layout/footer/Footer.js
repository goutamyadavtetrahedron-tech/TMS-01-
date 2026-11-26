"use client";
import Link from "next/link";
import { useState } from "react";
import ContactFormModal from "@/components/ContactFormModal";
import { FaXTwitter } from "react-icons/fa6";
import styles from "./Footer.module.css";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  const openModal = (buttonText) => {
    setModalButtonText(buttonText);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalButtonText("");
  };

  return (
    <>
      {/*Site Footer Two Start*/}
      <footer className={`site-footer-two ${styles.siteFooterTwo}`}>
        <div
          className={`site-footer-two__shape-1 img-bounce ${styles.siteFooterTwoShape}`}
          style={{
            backgroundImage:
              "url(assets/images/shapes/site-footer-two-shape-1.png)",
          }}
        ></div>
        <div className={`site-footer-two__top ${styles.topSection}`}>
          <div className="container">
            <div className={`site-footer-two__top-inner ${styles.topInner}`}>
              <div className="row">
                <div
                  className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                  data-wow-delay="100ms"
                >
                  <div className={`footer-widget-two__column footer-widget-two__about ${styles.aboutColumn}`}>
                    <div className={`footer-widget-two__logo ${styles.logoBox}`}>
                      <Link href="/">
                        <img
                          src="assets/images/Tetrahedron Logo.png"
                          alt="Tetrahedron Logo"
                          style={{ width: "150px", height: "auto" }}
                        />
                      </Link>
                    </div>
                    <p className={`footer-widget-two__about-text ${styles.aboutText}`}>
                      We believe in the best solution at the most competitive price.
                    </p>
                    <div className={`site-footer-two__social ${styles.socialLinks}`}>
                      <Link href="https://www.facebook.com/TetrahedronManufacturingServices" aria-label="Facebook">
                        <i className="icon-facebook"></i>
                      </Link>
                      <Link href="https://www.instagram.com/tetrahedron_tms/" aria-label="Instagram">
                        <i className="icon-instagram"></i>
                      </Link>
                      <Link href="https://x.com/tetrahedrontms" aria-label="Twitter">
                        <FaXTwitter />
                      </Link>
                      <Link href="https://www.linkedin.com/company/tetrahedronmanufacturingservicesprivatelimited/" aria-label="LinkedIn">
                        <i className="icon-link-in"></i>
                      </Link>
                    </div>
                    <form className={`footer-widget-two__about-form mc-form ${styles.aboutForm}`}>
                      <div className={`footer-widget-two__about-form-input-box ${styles.aboutInputBox}`}>
                        <input
                          type="email"
                          placeholder="Your e-mail"
                          name="EMAIL"
                        />
                        <button
                          type="button"
                          className={`footer-widget-two__about-btn ${styles.aboutBtn}`}
                          onClick={() => openModal("Quick Support")}
                          aria-label="Submit"
                        >
                          <span className="icon-arrow-right"></span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div
                  className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                  data-wow-delay="200ms"
                >
                  <div className={`footer-widget-two__column footer-widget-two__service ${styles.serviceColumn}`}>
                    <div className={`footer-widget-two__title-box ${styles.titleBox}`}>
                      <h3 className={`footer-widget-two__title ${styles.widgetTitle}`}>Expertise</h3>
                    </div>
                    <ul className={`footer-widget-two__service-list list-unstyled ${styles.serviceList}`}>
                      <li>
                        <Link href="/manufacturing-operational-excellence-consulting/">
                          <span className="icon-angle-left"></span>
                          Consulting Services
                        </Link>
                      </li>
                      <li>
                        <Link href="/corporate-training-companies/">
                          <span className="icon-angle-left"></span>
                          Corporate Training
                        </Link>
                      </li>
                      <li>
                        <Link href="/automated-guided-vehicle-manufacturers/">
                          <span className="icon-angle-left"></span>
                          Automation
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                  data-wow-delay="300ms"
                >
                  <div className={`footer-widget-two__column footer-widget-two__links ${styles.linksColumn}`}>
                    <div className={`footer-widget-two__title-box ${styles.titleBox}`}>
                      <h3 className={`footer-widget-two__title ${styles.widgetTitle}`}>Quick Links</h3>
                    </div>
                    <ul className={`footer-widget-two__service-list list-unstyled ${styles.serviceList}`}>
                      <li>
                        <Link href="/">
                          <span className="icon-angle-left"></span> Home
                        </Link>
                      </li>
                      <li>
                        <Link href="/about-us/">
                          <span className="icon-angle-left"></span> About Us
                        </Link>
                      </li>
                      <li>
                        <Link href="/contact-us/">
                          <span className="icon-angle-left"></span> Contact Us
                        </Link>
                      </li>
                      <li>
                        <Link href="/gallery/">
                          <span className="icon-angle-left"></span> Gallery
                        </Link>
                      </li>
                      <li>
                        <Link href="/blog/">
                          <span className="icon-angle-left"></span> Blog
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                  data-wow-delay="400ms"
                >
                  <div className={`footer-widget-two__column footer-widget-two__contact ${styles.contactColumn}`}>
                    <div className={`footer-widget-two__title-box ${styles.titleBox}`}>
                      <h3 className={`footer-widget-two__title ${styles.widgetTitle}`}>Contact Us</h3>
                    </div>
                    <ul className={`footer-widget-two__contact-list list-unstyled ${styles.contactList}`}>
                      <li>
                        <div className="icon">
                          <span className="icon-arrow-up-2"></span>
                        </div>
                        <div className="content">
                          <p>
                            <Link href="mailto:marketing@tetrahedron.in">
                              marketing@tetrahedron.in
                            </Link>
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="icon">
                          <span className="icon-arrow-up-2"></span>
                        </div>
                        <div className="content">
                          <p>
                            <Link href="tel:918984189814">+91-8984189814</Link>
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="icon">
                          <span className="icon-arrow-up-2"></span>
                        </div>
                        <div className="content">
                          <p>
                            <Link href="https://maps.app.goo.gl/U4G6MZNJ3Vvommwe7" target="_blank" rel="noopener noreferrer">
                              Main Office:- 204, Block A, Ecotech III, Greater Noida,
                              Uttar Pradesh 201306, India
                            </Link>
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="icon">
                          <span className="icon-arrow-up-2"></span>
                        </div>
                        <div className="content">
                          <p>
                            Regional Office (East):- Unit 630, Located at DLF
                            Cybercity, Infocity Park, Patia – 751024,
                            Bhubaneswar, Odisha (India)
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`site-footer-two__bottom ${styles.bottomSection}`}>
          <div className="container">
            <div className={`site-footer-two__bottom-inner ${styles.bottomInner}`}>
              <p className={`site-footer-two__bottom-text ${styles.bottomText}`}>
                Copyright© 2025, Tetrahedron Manufacturing Services Pvt. Ltd.
                All Rights Reserved.
              </p>
              <ul className={`list-unstyled site-footer-two__bottom-menu ${styles.bottomMenu}`}>
                <li>
                  <Link href="/terms-of-service/">Terms & Condition</Link>
                </li>
                <li>
                  <Link href="/privacy-policy/">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/contact-us/">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
      {/*Site Footer End*/}
      <ContactFormModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText}
      />
    </>
  );
}
