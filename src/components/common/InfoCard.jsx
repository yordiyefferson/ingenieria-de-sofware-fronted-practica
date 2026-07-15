import React from 'react';

export function InfoCard({ icon: Icon, label, value }) {
  return (
    <article className="info-card">
      <div className="info-card__icon">
        <Icon size={16} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
