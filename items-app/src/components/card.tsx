import React, { type ReactNode } from 'react';

// The props (settings) this card accepts. All are optional.
interface CardProps {
  title?: string;
  description?: string;
  image?: string;           // image web address
  price?: number;
  children?: ReactNode;     // anything placed inside the card, like a button
  className?: string;       // extra styles you can add
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  price,
  children,
  className = ""
}) => (
  // Card box: white, rounded, gets a bigger shadow on hover.
  // "group" lets the image react when you hover the whole card.
  <div className={`
    group bg-white rounded-3xl border border-slate-100 shadow-sm
    hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500
    overflow-hidden ${className}
  `}>
    {/* Image: only shown if an image was given. Zooms in slightly on hover. */}
    {image && (
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title || "Item"}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
    )}

    <div className="p-8">
      {/* Each part below only shows if its prop was given */}
      {title && <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>}

      {description && <p className="text-slate-500 leading-relaxed mb-6">{description}</p>}

      {/* Checks for undefined so a price of 0 still shows */}
      {price !== undefined && <p className="font-bold text-lg mb-4">£{price}</p>}

      {/* Any extra content, like a Button */}
      {children}
    </div>
  </div>
);