"use client";

import { consultingPages, skillTrainingData } from "@/lib/servicesData";
import { notFound } from "next/navigation";
import ModernLayout from "@/components/layout/ModernLayout";
import { useState, useMemo } from "react";
import * as Icons from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ContactFormModal from "@/components/ContactFormModal";

const themes = {
  themeBlueOrange: {
    name: "blueOrange",
    primary: "#005f73",
    secondary: "#ff7b00",
    accentLight: "#e0f7fa",
    accentDark: "#003440",
    textPrimary: "#212529",
    textSecondary: "#495057",
    bgLight: "#f8f9fa",
    bgAccent: "#e0f7fa",
    bannerBg: "#004c5a",
    cardRadius: "8px",
    buttonPadding: "0.85rem 2.2rem",
    hoverEffect: {
      transform: "translateY(-5px)",
      shadow: "0 10px 20px rgba(0, 95, 115, 0.28)",
    },
    iconWrapperBg: "rgba(0, 95, 115, 0.1)",
    underlineColor: "#ff7b00",
    titleFontWeight: "700",
  },
  themeGreenGray: {
    name: "greenGray",
    primary: "#2d6a4f",
    secondary: "#808080",
    accentLight: "#edf7f2",
    accentDark: "#1b4332",
    textPrimary: "#343a40",
    textSecondary: "#5a6268",
    bgLight: "#fdfdfd",
    bgAccent: "#edf7f2",
    bannerBg: "#1b4332",
    cardRadius: "12px",
    buttonPadding: "0.9rem 2.4rem",
    hoverEffect: {
      transform: "scale(1.03)",
      shadow: "0 8px 18px rgba(45, 106, 79, 0.2)",
    },
    iconWrapperBg: "rgba(45, 106, 79, 0.1)",
    underlineColor: "#2d6a4f",
    titleFontWeight: "bold",
  },
  themePurpleYellow: {
    name: "purpleYellow",
    primary: "#6a0dad",
    secondary: "#ffdd00",
    accentLight: "#f3e5f5",
    accentDark: "#4a0072",
    textPrimary: "#333333",
    textSecondary: "#555555",
    bgLight: "#fafafa",
    bgAccent: "#f3e5f5",
    bannerBg: "#4a0072",
    cardRadius: "6px",
    buttonPadding: "0.8rem 2rem",
    hoverEffect: {
      transform: "rotate(1deg) translateY(-4px)",
      shadow: "0 6px 15px rgba(106, 13, 173, 0.25)",
    },
    iconWrapperBg: "rgba(106, 13, 173, 0.1)",
    underlineColor: "#6a0dad",
    titleFontWeight: "600",
  },
  themeMinimalist: {
    name: "minimalist",
    primary: "#0077b6",
    secondary: "#adb5bd",
    accentLight: "#f1f3f5",
    accentDark: "#023e8a",
    textPrimary: "#111",
    textSecondary: "#444",
    bgLight: "#ffffff",
    bgAccent: "#f1f3f5",
    bannerBg: "#03045e",
    cardRadius: "4px",
    buttonPadding: "0.9rem 2.5rem",
    hoverEffect: {
      transform: "translateY(-4px)",
      shadow: "0 8px 12px rgba(0, 119, 182, 0.1)",
    },
    iconWrapperBg: "rgba(0, 119, 182, 0.08)",
    underlineColor: "#0077b6",
    titleFontWeight: "700",
  },
  defaultTheme: {
    name: "default",
    primary: "#005f73",
    secondary: "#ff7b00",
    accentLight: "#e0f7fa",
    accentDark: "#003440",
    textPrimary: "#212529",
    textSecondary: "#495057",
    bgLight: "#f8f9fa",
    bgAccent: "#e0f7fa",
    bannerBg: "#004c5a",
    cardRadius: "8px",
    buttonPadding: "0.85rem 2.2rem",
    hoverEffect: {
      transform: "translateY(-5px)",
      shadow: "0 10px 20px rgba(0, 95, 115, 0.15)",
    },
    iconWrapperBg: "rgba(0, 95, 115, 0.1)",
    underlineColor: "#ff7b00",
    titleFontWeight: "700",
  },
};

export default function TrainingCourseDetailPage({ slug }) {
  let data = consultingPages[slug];
  if (!data) {
    data = skillTrainingData[slug];
    if (!data) return notFound();
  }

  const currentTheme = useMemo(() => {
    const themeName = data.theme || "defaultTheme";
    return themes[themeName] || themes.defaultTheme;
  }, [data.theme]);

  const [hoverStates, setHoverStates] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  const isNonEmptyArray = (arr) => Array.isArray(arr) && arr.length > 0;
  const isNonEmptyString = (str) =>
    typeof str === "string" && str.trim() !== "";

  const dynamicStyles = useMemo(
    () => ({
      sectionTitle: {
        fontWeight: currentTheme.titleFontWeight || "700",
        marginBottom: "2.5rem",
        position: "relative",
        display: "inline-block",
        paddingBottom: "12px",
        color: currentTheme.accentDark || "#002244",
        fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
        textAlign: "center",
        width: "100%",
      },
      sectionTitleAfter: {
        position: "absolute",
        bottom: "0",
        left: "50%",
        transform: "translateX(-50%)",
        width: "100px",
        height: "4px",
        backgroundColor: currentTheme.underlineColor || currentTheme.primary,
        borderRadius: "2px",
      },
      dynamicSection: { padding: "3rem 0", marginBottom: "2rem" },
      dynamicSectionBgLight: {
        backgroundColor: currentTheme.bgLight || "#f9fafb",
        borderRadius: "12px",
        padding: "3.5rem 1.5rem",
        marginBottom: "2rem",
      },
      dynamicSectionBgAccent: {
        backgroundColor: currentTheme.bgAccent || "#e8f0f8",
        borderRadius: "12px",
        padding: "3.5rem 1.5rem",
        marginBottom: "2rem",
      },
      cardBase: {
        transition: "all 0.35s ease",
        backgroundColor: "#ffffff",
        borderRadius: currentTheme.cardRadius || "8px",
        height: "100%",
        border: "1px solid #e0e7ef",
        boxShadow: "0 4px 10px rgba(0, 34, 68, 0.06)",
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        padding: "2rem",
      },
      cardTitle: {
        fontWeight: "600",
        marginBottom: "0.75rem",
        fontSize: "1.15rem",
        color: currentTheme.accentDark || "#002244",
        marginTop: "0.5rem",
      },
      cardDescription: {
        fontSize: "0.98rem",
        color: currentTheme.textSecondary || "#4a5568",
        lineHeight: 1.6,
        flexGrow: 1,
      },
      listGroupIcon: {
        marginRight: "0.8rem",
        marginTop: "0.15rem",
        flexShrink: 0,
        color: currentTheme.primary,
      },
      listStyleBase: {
        listStyle: "none",
        paddingLeft: 0,
        maxWidth: "850px",
        margin: "1.5rem auto",
      },
      listItemBase: {
        marginBottom: "0.8rem",
        display: "flex",
        alignItems: "flex-start",
        fontSize: "1.05rem",
        color: currentTheme.textPrimary || "#334155",
      },
      courseModuleItem: {
        paddingLeft: "1.8rem",
        position: "relative",
        borderLeft: `3px solid ${currentTheme.secondary || "#d1e0ec"}`,
        paddingBottom: "0.8rem",
      },
      courseModuleItemBefore: {
        position: "absolute",
        left: "-7px",
        top: "8px",
        width: "10px",
        height: "10px",
        backgroundColor: currentTheme.accentDark || "#002244",
        borderRadius: "50%",
      },
      stepItem: {
        display: "flex",
        alignItems: "flex-start",
        marginBottom: "1.8rem",
        fontSize: "1.05rem",
      },
      stepNumber: {
        backgroundColor: currentTheme.accentDark || "#002244",
        color: "white",
        minWidth: "40px",
        height: "40px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginRight: "1.2rem",
        flexShrink: "0",
        fontWeight: "bold",
        fontSize: "1.1rem",
      },
      ctaButton: {
        backgroundColor: currentTheme.primary,
        border: "none",
        padding: currentTheme.buttonPadding || "0.85rem 2.2rem",
        borderRadius: "50px",
        fontWeight: "600",
        transition: "all 0.3s ease",
        color: "white",
        textTransform: "uppercase",
        letterSpacing: "0.8px",
        display: "inline-block",
        textDecoration: "none",
        fontSize: "0.95rem",
        boxShadow: `0 4px 10px ${currentTheme.primary}55`,
      },
    }),
    [currentTheme]
  );

  const getIcon = (iconName, size = 28) => {
    const IconComponent = Icons[iconName];
    if (!IconComponent) return <Icons.HelpCircle size={size} />;
    return <IconComponent size={size} />;
  };

  const renderSectionTitle = (title) => (
    <h2 style={dynamicStyles.sectionTitle}>
      {title}
      <span style={dynamicStyles.sectionTitleAfter} />
    </h2>
  );

  const renderParagraphs = (text, style = {}) => {
    if (!text) return null;
    const paragraphs = Array.isArray(text)
      ? text.filter((p) => isNonEmptyString(p))
      : isNonEmptyString(text)
      ? text.split("\n")
      : [];
    if (paragraphs.length === 0) return null;
    const baseStyle = {
      lineHeight: 1.7,
      color: style.color || currentTheme.textSecondary || "#4a5568",
    };
    return paragraphs.map((paragraph, index) => (
      <p key={index} className="mb-3" style={{ ...baseStyle, ...style }}>
        {paragraph.trim()}
      </p>
    ));
  };

  const handleMouseEnter = (key) => {
    setHoverStates((prev) => ({ ...prev, [key]: true }));
  };
  const handleMouseLeave = (key) => {
    setHoverStates((prev) => ({ ...prev, [key]: false }));
  };

  const renderCtaButton = (text, href = "#") => {
    const key = `cta-${text?.replace(/\s+/g, "-") || "default"}`;
    const isHovered = hoverStates[key];
    const baseButtonStyle = dynamicStyles.ctaButton;
    const hoverButtonStyle = {
      backgroundColor: currentTheme.accentDark || "#003440",
      transform: currentTheme.hoverEffect?.transform || "translateY(-3px)",
      boxShadow:
        currentTheme.hoverEffect?.shadow ||
        `0 7px 18px ${currentTheme.primary}77`,
    };

    return (
      <a
        href={href}
        style={
          isHovered
            ? { ...baseButtonStyle, ...hoverButtonStyle }
            : baseButtonStyle
        }
        onMouseEnter={() => handleMouseEnter(key)}
        onMouseLeave={() => handleMouseLeave(key)}
        onClick={(e) => {
          e.preventDefault();
          setModalButtonText(text || "Learn More");
          setModalOpen(true);
        }}
      >
        {text || "Learn More"}
      </a>
    );
  };

  const getGridColsClass = (totalCount) => {
    if (totalCount === 4) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
    if (totalCount === 2) return "grid-cols-1 md:grid-cols-2";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  };

  const renderCard = (item, index, type) => {
    const cardTitle = item.title || item.level || item.phase || item.step;
    const cardDescriptionContent = renderParagraphs(
      item.description || item.desc || item.content
    );
    if (!isNonEmptyString(cardTitle) && !cardDescriptionContent) return null;

    const key = `${type}-${index}`;
    const isHovered = hoverStates[key];
    const cardStyle = {
      ...dynamicStyles.cardBase,
      ...(isHovered
        ? {
            transform: currentTheme.hoverEffect?.transform,
            boxShadow: currentTheme.hoverEffect?.shadow,
          }
        : {}),
    };

    return (
      <div key={key} className="flex flex-col">
        <div
          style={cardStyle}
          className="h-full flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
          onMouseEnter={() => handleMouseEnter(key)}
          onMouseLeave={() => handleMouseLeave(key)}
        >
          {item.icon && (
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 transition-colors duration-300 shadow-sm">
              {getIcon(item.icon, 28)}
            </div>
          )}
          {isNonEmptyString(cardTitle) && (
            <h3
              style={dynamicStyles.cardTitle}
              className="text-lg font-bold text-slate-800 mb-2"
            >
              {cardTitle}
            </h3>
          )}
          {cardDescriptionContent && (
            <div
              style={dynamicStyles.cardDescription}
              className="text-slate-600 text-sm leading-relaxed"
            >
              {cardDescriptionContent}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBanner = () => (
    <div className="relative min-h-[90vh] flex items-center justify-center p-4 lg:p-12 mb-12 overflow-hidden bg-[#004c5a]">
      {(data.img || data.image) && (
        <img
          src={data.img || data.image}
          className="absolute inset-0 w-full h-full object-cover opacity-90 z-0"
          alt={data.title || "Training Banner"}
        />
      )}

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-10">
        <div className="flex-1 w-full max-w-2xl bg-slate-900/60 rounded-xl shadow-2xl p-8 backdrop-blur-sm text-center lg:text-left">
          {data.bannerTitle && (
            <h1 className="text-3xl lg:text-5xl font-bold mb-4 text-white drop-shadow-md">
              {data.bannerTitle}
            </h1>
          )}
          {data.bannerSubtitle && (
            <p className="text-lg lg:text-2xl font-light text-white/90 mb-6">
              {data.bannerSubtitle}
            </p>
          )}
          {renderParagraphs(data.bannerDescription, {
            color: "rgba(255,255,255,0.95)",
            fontSize: "1.1rem",
          }) && (
            <div className="mb-6 leading-relaxed">
              {renderParagraphs(data.bannerDescription, {
                color: "rgba(255,255,255,0.95)",
              })}
            </div>
          )}
          {renderCtaButton(
            data.ctaButtonText || "Enroll Now / Learn More",
            data.ctaButtonLink
          )}
        </div>

        <div className="flex-1 w-full max-w-md flex justify-center items-center">
          <div className="w-full bg-white/95 rounded-2xl shadow-xl backdrop-blur-sm">
            <ContactForm buttonText="Contact Us" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderIntro = () => {
    const introContent = renderParagraphs(data.introText);
    return (
      introContent && (
        <section style={dynamicStyles.dynamicSection} className="text-center px-4">
          <div className="text-lg sm:text-xl mx-auto max-w-4xl">
            {introContent}
          </div>
        </section>
      )
    );
  };

  const renderWhyChoose = () => {
    const whyChooseData = data.whyChoose;
    if (!whyChooseData) return null;

    const hasContent = renderParagraphs(whyChooseData.content);
    const hasSubText = renderParagraphs(whyChooseData.subText);
    const hasButton =
      whyChooseData.button && isNonEmptyString(whyChooseData.button.title);

    if (!hasContent && !hasSubText && !hasButton) return null;

    return (
      <section
        style={{
          ...dynamicStyles.dynamicSection,
          ...dynamicStyles.dynamicSectionBgLight,
        }}
        className="text-center"
      >
        {renderSectionTitle(
          whyChooseData.title || "Why Choose This Training?"
        )}

        {hasContent && (
          <div className="text-lg mx-auto mb-6 max-w-4xl">{hasContent}</div>
        )}

        {whyChooseData.subTitle && (
          <h4
            className="font-semibold text-xl mt-6 mb-3"
            style={{ color: currentTheme.accentDark || "#002244" }}
          >
            {whyChooseData.subTitle}
          </h4>
        )}

        {hasSubText && (
          <div className="text-lg mx-auto mb-6 max-w-4xl">{hasSubText}</div>
        )}

        {hasButton &&
          renderCtaButton(
            whyChooseData.button.title,
            whyChooseData.button.link
          )}
      </section>
    );
  };

  const renderPillars = () => {
    if (!data.pillars || !Array.isArray(data.pillars)) return null;

    const titlePillar = data.pillars.find((p) => p.isSectionTitle);
    const imagePillar = data.pillars.find((p) => p.isImage);
    const cardPillars = data.pillars.filter(
      (p) => !p.isSectionTitle && !p.isImage
    );
    const renderedCards = cardPillars
      .map((pillar, index) => renderCard(pillar, index, "pillar"))
      .filter(Boolean);

    if (renderedCards.length === 0 && !imagePillar) return null;

    return (
      <section style={dynamicStyles.dynamicSection}>
        {(imagePillar || renderedCards.length > 0) &&
          titlePillar &&
          renderSectionTitle(titlePillar.title)}

        {imagePillar && (
          <div className="w-full flex justify-center items-center my-8 text-center">
            <img
              src={imagePillar.image}
              alt={titlePillar?.title || "Pillars"}
              className="mx-auto block max-w-full lg:max-w-[700px] h-auto rounded-2xl shadow-md object-contain"
            />
          </div>
        )}
        {renderedCards.length > 0 && (
          <div className={`grid ${getGridColsClass(cardPillars.length)} gap-6`}>
            {renderedCards}
          </div>
        )}
      </section>
    );
  };

  const renderKeyConcepts = (dataKey, defaultTitle) => {
    const sectionData = data[dataKey];
    if (!sectionData) return null;

    let itemsToRender = sectionData.items || sectionData.technicalPillars || [];
    if (dataKey === "wcmPillars" && sectionData.managerialPillars) {
      itemsToRender = [...itemsToRender, ...sectionData.managerialPillars];
    }

    const descriptionContent = renderParagraphs(sectionData.description);
    const renderedCards = isNonEmptyArray(itemsToRender)
      ? itemsToRender
          .map((item, index) => renderCard(item, index, dataKey))
          .filter(Boolean)
      : [];

    if (!sectionData.image && !descriptionContent && renderedCards.length === 0)
      return null;

    return (
      <section
        style={{
          ...dynamicStyles.dynamicSection,
          ...dynamicStyles.dynamicSectionBgAccent,
        }}
      >
        {(sectionData.image ||
          descriptionContent ||
          renderedCards.length > 0) &&
          renderSectionTitle(sectionData.title || defaultTitle)}

        {sectionData.image && (
          <div className="w-full flex justify-center items-center my-8 text-center">
            <img
              src={sectionData.image}
              alt={sectionData.title || defaultTitle}
              className="mx-auto block max-w-full lg:max-w-[700px] h-auto rounded-2xl shadow-md object-contain"
            />
          </div>
        )}
        {descriptionContent && (
          <div className="text-lg text-center mx-auto mb-8 max-w-4xl">
            {descriptionContent}
          </div>
        )}
        {renderedCards.length > 0 && (
          <div className={`grid ${getGridColsClass(itemsToRender.length)} gap-6`}>
            {renderedCards}
          </div>
        )}
      </section>
    );
  };

  const renderProcessSteps = () => {
    const sectionData = data.processSteps;
    const steps = sectionData?.steps;
    if (!isNonEmptyArray(steps) && !sectionData?.image) return null;

    const validSteps = steps?.filter(
      (step) =>
        isNonEmptyString(step.title) || renderParagraphs(step.description)
    );
    if (validSteps?.length === 0 && !sectionData?.image) return null;

    return (
      <section
        style={{
          ...dynamicStyles.dynamicSection,
          ...dynamicStyles.dynamicSectionBgLight,
        }}
      >
        {(sectionData.image || validSteps?.length > 0) &&
          renderSectionTitle(sectionData.title || "Our Approach")}

        {sectionData.image && (
          <div className="w-full flex justify-center items-center my-8 text-center">
            <img
              src={sectionData.image}
              alt={sectionData.title || "Process Steps"}
              className="mx-auto block max-w-full lg:max-w-[600px] h-auto rounded-2xl shadow-md object-contain"
            />
          </div>
        )}
        {validSteps?.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <ol className="list-none p-0 m-0">
              {validSteps.map((step, idx) => {
                const stepDescription = renderParagraphs(step.description, {
                  marginBottom: "0",
                });
                return (
                  (isNonEmptyString(step.title) || stepDescription) && (
                    <li key={idx} style={dynamicStyles.stepItem}>
                      <div style={dynamicStyles.stepNumber}>{idx + 1}</div>
                      <div>
                        {isNonEmptyString(step.title) && (
                          <h4
                            className="font-semibold text-base mb-1"
                            style={{ color: currentTheme.textPrimary }}
                          >
                            {step.title}
                          </h4>
                        )}
                        {stepDescription}
                      </div>
                    </li>
                  )
                );
              })}
            </ol>
          </div>
        )}
      </section>
    );
  };

  const renderFeatures = () => {
    if (!isNonEmptyArray(data.features)) return null;
    const renderedCards = data.features
      .map((feature, idx) => renderCard(feature, idx, "feature"))
      .filter(Boolean);
    if (renderedCards.length === 0) return null;

    return (
      <section style={dynamicStyles.dynamicSection}>
        {renderSectionTitle(data.features.title || "Key Benefits")}
        <div className={`grid ${getGridColsClass(data.features.length)} gap-6`}>
          {renderedCards}
        </div>
      </section>
    );
  };

  const renderTargetAudience = () => {
    const audienceData = data.targetAudience;
    if (!audienceData) return null;

    const introContent = renderParagraphs(audienceData.introText);
    const audienceListItems = audienceData.list?.filter(isNonEmptyString);
    const hasList = isNonEmptyArray(audienceListItems);
    const hasPrerequisite = isNonEmptyString(audienceData.prerequisite);

    if (!introContent && !hasList && !hasPrerequisite) return null;

    return (
      <section
        style={{
          ...dynamicStyles.dynamicSection,
          ...dynamicStyles.dynamicSectionBgAccent,
        }}
      >
        {renderSectionTitle(audienceData.title || "Who Should Attend?")}

        {introContent && (
          <div className="text-lg text-center mx-auto mb-6 max-w-3xl">
            {introContent}
          </div>
        )}

        {hasList && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto my-6 px-3">
            {audienceListItems.map((item, index) => (
              <div
                key={index}
                className="group flex items-center gap-3.5 p-3.5 px-4 bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50/90 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-xs">
                  <Icons.UserCheck size={19} />
                </div>
                <span className="text-slate-800 font-medium text-sm sm:text-[15px] leading-snug group-hover:text-blue-900 transition-colors duration-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        )}
        {hasPrerequisite && (
          <div className="flex justify-center mt-6 px-3">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-blue-50/90 border border-blue-200/80 rounded-full text-blue-900 text-sm font-medium shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>{audienceData.prerequisite}</span>
            </div>
          </div>
        )}
      </section>
    );
  };

  const renderCourseContent = () => {
    const contentData = data.courseContent;
    if (!contentData) return null;

    const introContent = renderParagraphs(contentData.introText);
    const moduleItems = contentData.modules?.filter(isNonEmptyString);
    const hasModules = isNonEmptyArray(moduleItems);
    const hasImage = contentData.image;

    if (!introContent && !hasModules && !hasImage) return null;

    return (
      <section style={dynamicStyles.dynamicSection}>
        {renderSectionTitle(contentData.title || "Course Outline")}

        {introContent && (
          <div className="text-lg text-center mx-auto mb-6 max-w-3xl">
            {introContent}
          </div>
        )}
        {hasImage && (
          <div className="w-full flex justify-center items-center my-8 text-center">
            <img
              src={contentData.image}
              alt="Course Content Visual"
              className="mx-auto block max-w-full lg:max-w-[600px] h-auto rounded-2xl shadow-md object-contain"
            />
          </div>
        )}
        {hasModules && (
          <ul style={dynamicStyles.listStyleBase}>
            {moduleItems.map((moduleText, index) => (
              <li
                key={index}
                style={{
                  ...dynamicStyles.listItemBase,
                  ...dynamicStyles.courseModuleItem,
                }}
              >
                <span style={dynamicStyles.courseModuleItemBefore} />
                <span>{moduleText}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  };

  const renderMethodology = () => {
    const methodologyData = data.methodology;
    if (!methodologyData) return null;

    const introContent = renderParagraphs(methodologyData.introText);
    const pointItems = methodologyData.points?.filter(isNonEmptyString);
    const hasPoints = isNonEmptyArray(pointItems);
    const hasImage = methodologyData.image;

    if (!introContent && !hasPoints && !hasImage) return null;

    return (
      <section
        style={{
          ...dynamicStyles.dynamicSection,
          ...dynamicStyles.dynamicSectionBgLight,
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={hasImage ? "lg:col-span-7" : "lg:col-span-12"}>
            {(introContent || hasPoints) &&
              renderSectionTitle(
                methodologyData.title || "Training Methodology"
              )}

            {introContent && <div className="text-lg mb-4">{introContent}</div>}
            {hasPoints && (
              <ul style={dynamicStyles.listStyleBase}>
                {pointItems.map((point, index) => (
                  <li key={index} style={dynamicStyles.listItemBase}>
                    <Icons.CheckCircle
                      size={20}
                      style={dynamicStyles.listGroupIcon}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {hasImage && (
            <div className="lg:col-span-5 flex justify-center items-center text-center">
              <img
                src={methodologyData.image}
                alt="Training Methodology"
                className="mx-auto block max-w-full lg:max-w-[450px] h-auto rounded-2xl shadow-md object-contain"
              />
            </div>
          )}
        </div>
      </section>
    );
  };

  const renderClients = () => {
    const clientData = data.clients;
    if (!clientData) return null;

    const hasLogosArray = isNonEmptyArray(clientData.logos);
    const hasImage = clientData.image;
    const textContent = renderParagraphs(clientData.text);

    if (!hasLogosArray && !hasImage && !textContent) return null;

    return (
      <section
        style={{ ...dynamicStyles.dynamicSection, paddingBottom: "1rem" }}
        className="text-center"
      >
        {renderSectionTitle(clientData.title || "Trusted By")}
        <div className="max-w-7xl mx-auto px-4">
          {hasLogosArray ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center mt-6">
              {clientData.logos.map(
                (logo, index) =>
                  logo.image && (
                    <div key={index} className="flex justify-center">
                      <img
                        src={logo.image}
                        alt={logo.name || `Client ${index + 1}`}
                        className="max-h-[60px] w-auto object-contain grayscale opacity-80"
                      />
                    </div>
                  )
              )}
            </div>
          ) : hasImage ? (
            <div className="space-y-4">
              <img
                src={clientData.image}
                alt="Client Logos"
                className="max-w-full h-auto mx-auto block"
              />
              {clientData.image2 && (
                <img
                  src={clientData.image2}
                  alt="Client Logos"
                  className="max-w-full h-auto mx-auto block"
                />
              )}
            </div>
          ) : null}
          {textContent && (
            <div className="text-lg mt-4 text-slate-500">{textContent}</div>
          )}
        </div>
      </section>
    );
  };

  return (
    <ModernLayout>
      <ContactFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        buttonText={modalButtonText}
      />
      {renderBanner()}
      {renderIntro()}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderWhyChoose()}
        {renderPillars()}
        {renderKeyConcepts("keyConcepts", "Key Concepts")}
        {renderKeyConcepts("keyFocusAreas", "Key Focus Areas")}
        {renderKeyConcepts("keyLeanTools", "Key Lean Tools")}
        {renderKeyConcepts("designThinkingPhases", "Design Thinking Phases")}
        {renderKeyConcepts(
          "bscPerspectives",
          "Balanced Scorecard Perspectives"
        )}
        {renderProcessSteps()}
        {renderKeyConcepts("keyTechniques", "Key Techniques")}
        {renderKeyConcepts("keyConceptsTools", "Key Concepts & Tools")}
        {renderKeyConcepts("keyTechniquesCovered", "Key Techniques Covered")}
        {renderKeyConcepts("wcmPillars", "WCM Pillars")}
        {renderKeyConcepts("ppapElements", "Key PPAP Elements")}
        {renderKeyConcepts("keyStrategies", "Key Strategies")}
        {renderKeyConcepts("keyTools", "Key Tools Covered")}
        {renderFeatures()}
        {renderTargetAudience()}
        {renderCourseContent()}
        {renderMethodology()}
        {renderClients()}
      </div>
    </ModernLayout>
  );
}
