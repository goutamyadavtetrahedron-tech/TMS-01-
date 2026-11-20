import Link from "next/link"

export default function Breadcrumb({ breadcrumbTitle }) {
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.tetrahedron.in/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": breadcrumbTitle
            }
        ]
    };

    return (
        <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {/*Page Header Start*/}
        <section className="page-header">
            <div className="page-header__bg" style={{ backgroundImage: "url('/assets/images/backgrounds/page-header-bg-modern.jpg')" }} >
            </div>
            <div className="container">
                <div className="page-header__inner">
                    <h1 ref={node => { if (node) node.style.setProperty("font-family", "var(--font-poppins)", "important"); }}>{breadcrumbTitle}</h1>
                    <div className="thm-breadcrumb__box">
                        <ul className="thm-breadcrumb list-unstyled">
                            <li ref={node => { if (node) node.style.setProperty("font-family", "var(--font-poppins)", "important"); }}><Link href="/">Home</Link></li>
                            <li><span className="icon-angle-left"></span></li>
                            <li ref={node => { if (node) node.style.setProperty("font-family", "var(--font-poppins)", "important"); }}>{breadcrumbTitle}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
        {/*Page Header End*/}
        </>
    )
}
