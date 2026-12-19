"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/tracking";

export default function SearchPopup({ isPopup, handlePopup }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    trackEvent("search", { label: trimmed });
    if (handlePopup) handlePopup();
    router.push(`/blog?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <>
      <div className={`search-popup ${isPopup ? "active" : ""}`}>
        <div
          className="search-popup__overlay search-toggler"
          onClick={handlePopup}
        ></div>
        <div className="search-popup__content">
          <form onSubmit={handleSubmit}>
            <label className="sr-only">search here</label>
            <input
              type="text"
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Here..."
            />
            <button
              type="submit"
              aria-label="search submit"
              className="thm-btn"
            >
              <i className="fas fa-search"></i>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
