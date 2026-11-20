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
        <Layout headerStyle={6} footerStyle={6} breadcrumbTitle="Project">      
            {/*Project Page Start */}
            <section className="projects-page">
                <div className="container">
                    <div className="row">
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-1.jpg" alt="Factory Layout Optimization Project - Merino Laminates"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/case-studies">Plant Layout Optimization</Link></h3>
                                        <p className="project-three__sub-title">Merino Laminates (33% Distance Reduction)</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/case-studies"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-2.jpg" alt="Manufacturing Excellence Implementation - Romsons"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/case-studies">Manufacturing Excellence</Link></h3>
                                        <p className="project-three__sub-title">Romsons Medical (22% Productivity Boost)</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/case-studies"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-3.jpg" alt="Lean Manufacturing TPM Implementation - Apollo Pipes"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/case-studies">Lean Manufacturing &amp; TPM</Link></h3>
                                        <p className="project-three__sub-title">Apollo Pipes (59% Waste Reduction)</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/case-studies"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-4.jpg" alt="Automated Guided Vehicle Deployment - Hindalco"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/automated-guided-vehicle-manufacturers">AGV &amp; Material Logistics</Link></h3>
                                        <p className="project-three__sub-title">Hindalco Operations</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/automated-guided-vehicle-manufacturers"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-5.jpg" alt="Industrial Energy Cost Reduction - IPCL"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/energy-audit-and-efficiency-services">Energy Cost Reduction</Link></h3>
                                        <p className="project-three__sub-title">IPCL (40% Energy Bill Optimization)</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/energy-audit-and-efficiency-services"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                        {/*Project Three Single Start*/}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="project-three__single">
                                <div className="project-three__img-box">
                                    <div className="project-three__img">
                                        <img src="assets/images/project/project-3-6.jpg" alt="Smart IoT Factory Security - Fenesta"/>
                                    </div>
                                </div>
                                <div className="project-three__content">
                                    <div className="project-three__title-box">
                                        <h3 className="project-three__title"><Link href="/case-studies">IoT &amp; Smart Security</Link></h3>
                                        <p className="project-three__sub-title">Fenesta Doors &amp; Windows</p>
                                    </div>
                                    <div className="project-three__plus">
                                        <Link href="/case-studies"><span
                                                className="icon-plus"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Project Three Single End*/}
                    </div>
                </div>
            </section>
            {/*Project Page End */}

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
                        <img
                            src="assets/images/case-studies/CS2.jpg"
                            alt="Tetrahedron Manufacturing Consulting Case Study"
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
                        <img
                            src="assets/images/case-studies/CS6.jpg"
                            alt="Tetrahedron Industrial Automation Demonstration"
                            style={{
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