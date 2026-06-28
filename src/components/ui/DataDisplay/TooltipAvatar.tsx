import type { HTMLAttributes, ReactNode } from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'lucide-react';
import styles from './TooltipAvatar.module.css';

// --- Avatar ---
interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ src, alt, fallback, size = 'md', className = '', ...props }: AvatarProps) {
  const [error, setError] = useState(false);

  return (
    <div className={`${styles.avatar} ${styles[`avatar_${size}`]} ${className}`} {...props}>
      {src && !error ? (
        <img 
          src={src} 
          alt={alt || 'Avatar'} 
          className={styles.avatarImage} 
          onError={() => setError(true)}
        />
      ) : fallback ? (
        <span className={styles.avatarFallback}>{fallback}</span>
      ) : (
        <User className={styles.avatarIcon} />
      )}
    </div>
  );
}

// --- Tooltip ---
interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ children, content, position = 'top', className = '', ...props }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className={`${styles.tooltipContainer} ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
      {...props}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`${styles.tooltipContent} ${styles[`tooltip_${position}`]}`}
            role="tooltip"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
