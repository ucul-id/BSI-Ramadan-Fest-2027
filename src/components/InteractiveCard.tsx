import React, { useRef } from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  spotColor?: string;
  onClick?: () => void;
  as?: 'div' | 'article' | 'button';
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  spotColor = 'rgba(0, 163, 157, 0.11)',
  onClick,
  as = 'article',
}) => {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      type={as === 'button' ? 'button' : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      style={{ '--spot-color': spotColor } as React.CSSProperties}
      className={`spotlight-card ${className}`}
    >
      {children}
    </Tag>
  );
};
