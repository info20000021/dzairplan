import React from 'react';

// Reusable component to render destination media overlay
// Injects background image into header if provided
export default function DestinationMedia({ coverImage, alt, children }) {
  const style = coverImage
    ? { backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.4), transparent), url(${coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  return (
    <div className="destination-card__header" style={style}>
      {children}
    </div>
  );
}
