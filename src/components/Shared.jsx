import React from 'react';

function PageIntro({ kicker, title, desc, action }) {
  return (
    <div className="page-intro">
      <div>
        <div className="eyebrow">{kicker}</div>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}

function Stat({ icon, label, value, sub, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        {icon}
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{sub}</small>
      </div>
    </div>
  );
}

function Service({
  icon,
  image,
  color,
  title,
  text,
  onClick,
  tag
}) {
  const [imageFailed, setImageFailed] = React.useState(false);

  const isTextSymbol = [
    '✦', '⚕', '▦', '☼', '↗', '▣'
  ].includes(icon);

  const showImage = image && !imageFailed;

  return (
    <button
      className={`service-card ${showImage ? 'service-card-illustrated' : ''}`}
      onClick={onClick}
      type="button"
    >
      {showImage ? (
        <div className="service-image-wrap">
          <img
            src={`${import.meta.env.BASE_URL}${image}`}
            className="service-image"
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        </div>
      ) : (
        <div
          className={`service-icon ${color} ${
            isTextSymbol ? 'text-symbol-icon' : ''
          }`}
        >
          {icon}
        </div>
      )}

      <div className="service-copy">
        {tag && (
          <span className="service-tag">{tag}</span>
        )}

        <b>{title}</b>

        <p>{text}</p>

        <span className="service-arrow">
          Explore <b>↗</b>
        </span>
      </div>
    </button>
  );
}

function Empty({ text, button, onClick }) {
  return (
    <div className="empty-state">
      <p>{text}</p>

      <button className="btn-outline" onClick={onClick}>
        {button} →
      </button>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export { PageIntro, Stat, Service, Empty, Field };