"use client";
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from "react";
import ContactFormModal from "@/components/ContactFormModal";

export default function Home() {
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
        <Layout headerStyle={6} footerStyle={6} breadcrumbTitle="Services">
        {/*Services Page Start*/}
        <section className="services-page">
            <div className="container">
                <div className="row">
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-1.jpg" alt="Manufacturing Management Consulting Services - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/manufacturing-operational-excellence-consulting">Management Consulting</Link>
                                </h5>
                                <p className="services-four__text">Comprehensive shop-floor advisory driving Lean, TPM, plant layout optimization, and 10%–20% operational margin gains.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/manufacturing-operational-excellence-consulting" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-2.jpg" alt="Corporate Training and DOJO Skilling - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/corporate-training-companies">Skill Training &amp; DOJO</Link>
                                </h5>
                                <p className="services-four__text">Practical capability building with 400+ targeted training modules and turnkey experiential DOJO skilling center setup.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/corporate-training-companies" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-3.jpg" alt="Automated Guided Vehicle AGV AMR Manufacturing - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/automated-guided-vehicle-manufacturers">Automation &amp; AGV/AMR</Link>
                                </h5>
                                <p className="services-four__text">Heavy-duty autonomous mobile robots up to 50 tons with SLAM &amp; QR navigation for turnkey smart factory logistics.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/automated-guided-vehicle-manufacturers" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-4.jpg" alt="Industrial Energy Efficiency Services - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/energy-audit-and-efficiency-services">Energy Cost Reduction</Link>
                                </h5>
                                <p className="services-four__text">Comprehensive energy audits, ISO 50001 EnMS advisory, and targeted carbon reduction strategies for industrial plants.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/energy-audit-and-efficiency-services" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-5.jpg" alt="ISO Certification and Quality Consulting - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/iso-certification-consultants">ISO Implementation</Link>
                                </h5>
                                <p className="services-four__text">End-to-end consulting for ISO 9001, ISO 14001, ISO 45001, and ISO 31000 enterprise risk management systems.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/iso-certification-consultants" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                    {/* Services Four Single Start */}
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="services-four__single">
                            <div className="services-four__img">
                                <img src="assets/images/services/services-4-6.jpg" alt="Industry 4.0 and Smart Automation - Tetrahedron"/>
                            </div>
                            <div className="services-four__content">
                                <h5 className="services-four__title"><Link href="/corporate-training-companies/technical-trainings/industry-4-0-courses">Industry 4.0 Transformation</Link>
                                </h5>
                                <p className="services-four__text">Digital factory transformation integrating IoT sensors, predictive analytics, and automated material handling.
                                </p>
                                <div className="services-four__btn-box">
                                    <Link href="/corporate-training-companies/technical-trainings/industry-4-0-courses" className="services-four__btn">Read more <span
                                            className="icon-dabble-arrow-right"></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Services Four Single End */}
                </div>
            </div>
        </section>
        {/*Services Page End*/}

        {/*CTA One Start*/}
        <section
            className="cta-one"
            style={{ height: "auto", padding: "60px 0", boxSizing: "border-box", width: "100%" }}
        >
            <div
                className="container"
                style={{
                    margin: "0 auto",
                    gap: "32px",
                    width: "100%",
                    maxWidth: "1200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexDirection: "row",
                }}
            >
                {/* Left Side: Text and Form */}
                <div
                    style={{
                        flex: 1,
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "flex-start",
                        height: "100%",
                        minHeight: "400px",
                        padding: "0 0 0 24px",
                    }}
                >
                    <h3
                        className=""
                        style={{
                            marginBottom: "20px",
                            fontSize: "36px",
                            fontWeight: 700,
                            width: "200%",
                            color: "white"
                        }}
                    >
                        Driving Operational &amp; Manufacturing Excellence
                    </h3>
                    <div className="cta-one__from-box">
                        <form className="cta-one__form">
                            <div className="cta-one__input-box">
                                <input type="email" placeholder="Your E-mail" name="email" />
                            </div>
                            <button
                                type="button"
                                className="cta-one__btn thm-btn"
                                style={{ width: "60%" }}
                                onClick={() => openModal("Subscribe Us")}
                            >
                                Subscribe Us
                            </button>
                        </form>
                    </div>
                </div>
                {/* Right Side: Images */}
                <div
                    style={{
                        flex: 1,
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        justifyContent: "center",
                        height: "80%",
                        gap: "16px",
                        paddingRight: "24px",
                    }}
                >
                    {/* Use the existing images from the original selection */}
                    <div className="cta-one__shape-1" style={{ marginBottom: "16px" }}>
                        <img src="assets/images/shapes/cta-one-shape-1.png" alt="Decorative Shape" style={{ maxWidth: "120px", width: "100%" }} />
                    </div>
                    <div className="cta-one__img">
                        <img
                            src="assets/images/resources/cta-one-img.png"
                            alt="Tetrahedron Manufacturing Solutions"
                            style={{
                                marginBottom: "8px",
                                zIndex: 2,
                                maxWidth: "350px",
                                width: "90%",
                                minHeight: "150px",
                                maxHeight: "40%",
                                borderRadius: "10px",
                                objectFit: "cover",
                                background: "none",
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
        {/*CTA One End*/}
            
            <ContactFormModal
          open={isModalOpen}
          onClose={closeModal}
          buttonText={modalButtonText}
        />
            </Layout>
        </>
    )
}