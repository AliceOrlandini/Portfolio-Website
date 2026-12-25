'use client';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import styles from '@/components/ui/flip-words.module.css';

export const FlipWords = ({
  words,
  duration = 3000,
  className
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [step, setStep] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setIsExiting(true);
      timeout = setTimeout(() => {
        setStep((prev) => prev + 1);
        setIsExiting(false);
      }, 500);
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [duration]);

  return (
    <span className={cn('relative inline-grid', className)}>
      {words.map((word) => (
        <span
          key={word}
          aria-hidden='true'
          className='invisible col-start-1 row-start-1'
        >
          {word}
        </span>
      ))}
      <span
        key={step}
        className={cn(
          'col-start-1 row-start-1',
          isExiting ? styles.wordOut : step > 0 && styles.wordIn
        )}
      >
        {words[step % words.length]}
      </span>
    </span>
  );
};
