import type { ReactNode, HTMLAttributes } from 'react';
import styles from './Layout.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevation?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export function Card({ children, elevation = 'sm', interactive = false, className = '', ...props }: CardProps) {
  return (
    <div 
      className={`${styles.card} ${styles[`elevation_${elevation}`]} ${interactive ? styles.interactive : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Surface({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`${styles.surface} ${className}`} {...props}>
      {children}
    </div>
  );
}

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  vertical?: boolean;
}

export function Divider({ vertical = false, className = '', ...props }: DividerProps) {
  return (
    <hr className={`${vertical ? styles.dividerVertical : styles.dividerHorizontal} ${className}`} {...props} />
  );
}
