import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  endValue: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  delay?: number;
  formatter?: (value: number) => string;
}

export function AnimatedCounter({
  endValue,
  duration = 2000,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  delay = 0,
  formatter,
}: AnimatedCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const startAnimation = () => {
      const startTime = Date.now();
      const startValue = 0;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const value = startValue + (endValue - startValue) * easeOutQuart;

        setCurrentValue(value);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setCurrentValue(endValue);
        }
      };

      animationRef.current = requestAnimationFrame(animate);
    };

    const timer = setTimeout(startAnimation, delay);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isVisible, endValue, duration, delay]);

  const formatValue = (value: number): string => {
    if (formatter) {
      return formatter(value);
    }

    if (decimals === 0) {
      return Math.floor(value).toLocaleString();
    }

    return value.toFixed(decimals);
  };

  return (
    <span
      ref={counterRef}
      className={cn(
        "inline-block transition-all duration-300",
        isVisible && "animate-in fade-in slide-in-from-bottom-2",
        className,
      )}
    >
      {prefix}
      {formatValue(currentValue)}
      {suffix}
    </span>
  );
}

// Specialized counter for different data types
export function CurrencyCounter({
  value,
  duration = 2000,
  delay = 0,
  className,
}: {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <AnimatedCounter
      endValue={value}
      duration={duration}
      delay={delay}
      prefix="$"
      formatter={(val) => {
        if (val >= 1e9) {
          return (val / 1e9).toFixed(1) + "B";
        }
        if (val >= 1e6) {
          return (val / 1e6).toFixed(1) + "M";
        }
        if (val >= 1e3) {
          return (val / 1e3).toFixed(0) + "K";
        }
        return val.toFixed(0);
      }}
      suffix="+"
      className={className}
    />
  );
}

export function UserCounter({
  value,
  duration = 2000,
  delay = 0,
  className,
}: {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <AnimatedCounter
      endValue={value}
      duration={duration}
      delay={delay}
      formatter={(val) => {
        if (val >= 1e6) {
          return (val / 1e6).toFixed(1) + "M";
        }
        if (val >= 1e3) {
          return (val / 1e3).toFixed(0) + "K";
        }
        return val.toFixed(0);
      }}
      suffix="+"
      className={className}
    />
  );
}

export function PercentageCounter({
  value,
  duration = 2000,
  delay = 0,
  className,
}: {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <AnimatedCounter
      endValue={value}
      duration={duration}
      delay={delay}
      decimals={1}
      suffix="%"
      className={className}
    />
  );
}
