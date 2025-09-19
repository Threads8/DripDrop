import React from 'react';

interface BadgeProps {
  text: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, className }) => {
  return (
    <div className={`absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded ${className}`}>
      {text}
    </div>
  );
};

export default Badge;