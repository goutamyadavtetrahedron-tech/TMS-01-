import Link from "next/link";
import { 
  FaCar, FaUtensils, FaTractor, FaBriefcaseMedical, FaShieldAlt, FaCapsules, 
  FaShippingFast, FaTv, FaCube, FaIndustry, 
  FaTools, FaFlask, FaCogs, FaPrint, FaMicrochip 
} from "react-icons/fa";

const slidingItems = [
  { icon: <FaCar />, text: "Automotive & EV" },
  { icon: <FaUtensils />, text: "Food & Beverages" },
  { icon: <FaTractor />, text: "Farming Equipments" },
  { icon: <FaBriefcaseMedical />, text: "Medical Equipments" },
  { icon: <FaShieldAlt />, text: "Defense & P.S.E." },
  { icon: <FaCapsules />, text: "Pharmaceuticals" },
  { icon: <FaShippingFast />, text: "Logistics & Packaging" },
  { icon: <FaTv />, text: "Consumer Durables" },
  { icon: <FaCube />, text: "Plastics" },
  { icon: <FaIndustry />, text: "Steel & Steel Tube" },
  { icon: <FaTools />, text: "Building Material" },
  { icon: <FaFlask />, text: "Chemical & Fertilizers" },
  { icon: <FaCogs />, text: "Heavy Engineering" },
  { icon: <FaPrint />, text: "Printing & Publication" },
  { icon: <FaMicrochip />, text: "Electronics" },
];

export default function Slidingtext() {
  return (
    <section className="sliding-text sliding-text-two">
      <div className="sliding-text__inner">
        <ul className="sliding-text__list marquee_mode">
          {slidingItems.map((item, index) => (
            <li key={index} className="sliding-text__item">
              <Link href="#" className="sliding-text__icon">
                {item.icon}
              </Link>
              <Link href="#" className="sliding-text__text">
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
