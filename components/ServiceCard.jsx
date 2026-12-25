import React, { useId } from "react";

const iconContent = {
  software: (
    <>
      <rect x="3.5" y="4.5" width="17" height="12" rx="1" />
      <path d="M8 20h8M12 16.5V20M7.5 8.5h9M7.5 12h5" />
    </>
  ),
  hardware: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1" />
      <path d="M9 7.5h6M9 11h6M9 14.5h2M15.5 16.5h.01" />
    </>
  ),
  code: (
    <>
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
    </>
  ),
};

function ServiceCard({ number, title, description, icon, items, onSelect, featured = false }) {
  const listId = useId();

  return (
    <article className={featured ? "service-card service-card--featured" : "service-card"}>
      <div className="service-card-top">
        <span className="service-number">{number} / 03</span>
        <svg
          aria-hidden="true"
          className="service-icon"
          viewBox="0 0 24 24"
          fill="none"
        >
          {iconContent[icon]}
        </svg>
      </div>
      <div className="service-card-copy">
        <h3>{title}</h3>
        <p className="service-description">{description}</p>
      </div>
      <ul id={listId}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <a
        className="service-link"
        href="#contact"
        onClick={onSelect}
        aria-describedby={listId}
      >
        Discuss this service <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export default ServiceCard;
