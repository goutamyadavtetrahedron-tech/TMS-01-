"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import JobApplicationModal from "@/components/JobApplicationModal";
import styles from "./Career.module.css";

export default function CareerPage() {
  const [selectedOption, setSelectedOption] = useState("job");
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

  const images = [
    { img: "1.jpeg" }, { img: "2.jpg" }, { img: "3.jpeg" },
    { img: "4.webp" }, { img: "5.webp" }, { img: "6.webp" },
    { img: "7.jpeg" }, { img: "8.jpeg" }, { img: "9.jpeg" },
  ];

  const jobData = [
    { title: "Business Development Executive", description: "Drive growth by identifying new business opportunities, building client relationships, and closing deals." },
    { title: "Senior HR (Human Resources)", description: "Lead recruitment, employee relations, and organizational development to foster a positive workplace culture." },
    { title: "Manager", description: "Oversee daily operations, manage team performance, and ensure strategic goals are met efficiently." },
    { title: "Lean Layout Consultant", description: "Optimize facility layouts, improve process flow, and implement lean manufacturing principles." }
  ];
  const internshipData = [
    {
      title: "Training Content Development Intern",
      type: "Work from Home",
      duration: "6 Months",
      stipend: "As per the interview",
      positions: "3–4",
      description: "Develop, structure, and create high-quality training content, learning materials, and course modules."
    },
    {
      title: "Digital Marketing Intern",
      type: "Work from Home / On-site",
      duration: "6 Months",
      stipend: "As per the interview",
      positions: "1",
      description: "Assist with SEO, performance marketing campaigns, and social media management."
    },
    {
      title: "Graphic Designer Intern",
      type: "Work from Home / On-site",
      duration: "6 Months",
      stipend: "As per the interview",
      positions: "1",
      description: "Create compelling visual concepts, assist with marketing materials, and support brand design initiatives."
    },
    {
      title: "ROS Engineer (Robotics)",
      type: "On-site / Hybrid",
      duration: "6 Months",
      stipend: "As per the interview",
      positions: "1",
      description: "Build and optimize ROS-based control systems for robotic automation."
    }
  ];

  return (
    <Layout headerStyle={6} footerStyle={6}>
      {/* Banner Image */}
      <div className="career-banner">
        <img
          src="/assets/images/career/career img.webp"
          alt="Career Banner"
          style={{
            width: "100%",
            height: "300px",
            display: "block",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Heading */}
      <div className={`section-title text-center ${styles.sectionTitleContainer}`}>
        <h4
          className="section-title__title"
          style={{ fontSize: "30px", margin: "0 auto" }}
        >
          Welcome to Careers at Tetrahedron
        </h4>
      </div>

      {/* Career Images Grid */}
      <div className="container">
        <div className="row">
          {images.map((item, index) => (
            <div
              key={index}
              className={`col-xl-4 col-lg-4 col-md-6 col-sm-12 wow fadeInUp ${styles.careerImgCard}`}
              data-wow-delay={`${100 * (index + 1)}ms`}
            >
              <div className="services-four__single">
                <div className="services-four__img">
                  <img
                    src={`/assets/images/career/${item.img}`}
                    alt={`Career ${index + 1}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Open Positions Section */}
      <div className="container text-center" style={{ fontFamily: "var(--font-poppins)", padding: "60px 20px" }}>
        <p style={{ color: "#ff6600", fontWeight: 600, fontSize: "14px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>We&apos;re Hiring</p>
        <h3 style={{ fontSize: "32px", fontWeight: 700, color: "#1a1a2e", fontFamily: "var(--font-poppins)", marginBottom: "8px" }}>
          Open Positions
        </h3>
        <p style={{ color: "#666", fontSize: "15px", maxWidth: "500px", margin: "0 auto 36px" }}>
          Join our team and build something remarkable. Explore roles that match your passion.
        </p>

        {/* Toggle Pills */}
        <div className={styles.toggleContainer}>
          <button
            onClick={() => setSelectedOption("job")}
            className={`${styles.toggleBtn} ${selectedOption === "job" ? styles.toggleBtnActive : ""}`}
          >
            💼 Jobs
          </button>
          <button
            onClick={() => setSelectedOption("internship")}
            className={`${styles.toggleBtn} ${selectedOption === "internship" ? styles.toggleBtnActive : ""}`}
          >
            🎓 Internships
          </button>
        </div>

        {/* Job & Internship Cards */}
        <div className={styles.careerCardRow}>
          {(selectedOption === "job" ? jobData : internshipData).map(
            (item, index) => (
              <div
                key={index}
                className={styles.careerCardWrapper}
              >
                <div className={styles.careerCard}>
                  {/* Top accent bar */}
                  <div className={styles.careerCardAccent} />

                  <div className={styles.careerCardBody}>
                    {/* Badge */}
                    <span className={styles.careerBadge}>
                      {item.type ? `Internship (${item.type})` : (selectedOption === "job" ? "Full Time" : "Internship")}
                    </span>

                    {/* Title */}
                    <h5 className={styles.careerCardTitle}>{item.title}</h5>

                    {/* Description */}
                    <p className={styles.careerCardDesc}>{item.description}</p>

                    {/* Role metadata details */}
                    {(item.type || item.duration || item.stipend || item.positions) && (
                      <div className={styles.careerMetaBox}>
                        {item.type && (
                          <div className={styles.careerMetaRow}>
                            <span className={styles.careerMetaLabel}>Type:</span>
                            <span className={styles.careerMetaValue}>{item.type}</span>
                          </div>
                        )}
                        {item.duration && (
                          <div className={styles.careerMetaRow}>
                            <span className={styles.careerMetaLabel}>Duration:</span>
                            <span className={styles.careerMetaValue}>{item.duration}</span>
                          </div>
                        )}
                        {item.stipend && (
                          <div className={styles.careerMetaRow}>
                            <span className={styles.careerMetaLabel}>Stipend:</span>
                            <span className={styles.careerMetaValue}>{item.stipend}</span>
                          </div>
                        )}
                        {item.positions && (
                          <div className={styles.careerMetaRow}>
                            <span className={styles.careerMetaLabel}>Positions:</span>
                            <span className={styles.careerMetaValue}>{item.positions}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Apply Button */}
                    <button
                      className={styles.careerApplyBtn}
                      onClick={() => openModal(item.title)}
                    >
                      Apply Now →
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>


      {/* TMS Work Culture Section */}
      <div
        className="container text-center"
        style={{ textAlign: "center" }}
      >
        <h4
          className="section-title__title"
          style={{ fontSize: "30px", marginBottom: "20px" }}
        >
          TMS Work Culture
        </h4>

        <div className="row align-items-center">
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <img
              src="/assets/images/career/tms culture.png"
              alt="TMS Work Culture"
              className={styles.cultureImg}
            />
          </div>
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <div className={styles.cultureText}>
              <p>
                Having a positive work culture is a must nowadays. It helps
                employees focus and maximize productivity.
              </p>
              <p>
                We ensure job satisfaction and encourage long-term career
                growth.
              </p>
              <p>
                We balance formal and informal routines to provide great
                flexibility and support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TMS Values Section */}
      <div
        className="container"
        style={{ textAlign: "center", fontFamily: "var(--font-poppins)" }}
      >
        <h4
          className="section-title__title"
          style={{ fontSize: "30px", marginBottom: "20px", fontFamily: "var(--font-poppins)" }}
        >
          TMS Values
        </h4>

        <div className="row align-items-center">
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <div
              className={styles.cultureText}
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              <p>Our work speaks of our efforts.</p>
              <p>We believe in integrity – doing what is right.</p>
              <p>
                We encourage teamwork and a shared business goal to build a
                strong personality.
              </p>
            </div>
          </div>
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <img
              src="/assets/images/career/tms values.png"
              alt="TMS Values"
              className={styles.cultureImg}
            />
          </div>
        </div>
      </div>
      {/* Boost Your Career Section */}
      <div
        className="container"
        style={{ textAlign: "center", fontFamily: "var(--font-poppins)" }}
      >
        <h4
          className="section-title__title"
          style={{ fontSize: "30px", marginBottom: "20px", fontFamily: "var(--font-poppins)" }}
        >
          Boost Your Career
        </h4>

        <div className="row align-items-center">
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <img
              src="/assets/images/career/tms culture.png"
              alt="TMS Work Culture"
              className={styles.cultureImg}
            />
          </div>
          <div className={`col-md-6 ${styles.cultureCol}`}>
            <div
              className={styles.cultureText}
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              <p>
                We provide opportunities to grow and learn and help you to enhance your skills. You can also take guidance from our mentors whenever you feel like.Gain exposure and boost your learning skills and experience for your better career.
              </p>
            </div>
          </div>
        </div>
      </div>

      <JobApplicationModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText}
      />
    </Layout>
  );
}
