import Link from "next/link";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb({ breadcrumbTitle }) {
    return (
        <section className={`page-header ${styles.pageHeader}`}>
            <div
                className={`page-header__bg ${styles.pageHeaderBg}`}
                style={{ backgroundImage: "url('/assets/images/backgrounds/page-header-bg-modern.jpg')" }}
            />
            <div className="container">
                <div className={`page-header__inner ${styles.pageHeaderInner}`}>
                    <h2 className={styles.pageHeaderTitle}>{breadcrumbTitle}</h2>
                    <div className={`thm-breadcrumb__box ${styles.breadcrumbBox}`}>
                        <ul className={`thm-breadcrumb list-unstyled ${styles.breadcrumbList}`}>
                            <li className={styles.breadcrumbItem}>
                                <Link href="/">Home</Link>
                            </li>
                            <li className={styles.breadcrumbSeparator}>
                                <span className="icon-angle-left"></span>
                            </li>
                            <li className={styles.breadcrumbItem}>
                                {breadcrumbTitle}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
