import { useLayoutEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import './ScrollStack.css';

export const ScrollStackItem = ({ children, itemClassName = '' }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>
    {children}
  </div>
);

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = '20%',
  scaleEndPosition = '10%',
  baseScale = 0.85,
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0
}) => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const updateCards = useCallback(() => {
    if (!containerRef.current) return;

    const cards = cardsRef.current;
    if (!cards.length) return;

    const windowHeight = window.innerHeight;
    const stackPoint = windowHeight * (parseFloat(stackPosition) / 100);
    const scaleEndPoint = windowHeight * (parseFloat(scaleEndPosition) / 100);
    const totalDistance = Math.max(1, stackPoint - scaleEndPoint);

    cards.forEach((card, index) => {
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const cardTop = rect.top;

      // Calculate progress from stackPoint upwards
      let progress = 0;
      if (cardTop <= stackPoint) {
        progress = Math.min(1, (stackPoint - cardTop) / totalDistance);
      }

      // Calculate transformations based on progress
      const scale = 1 - (progress * itemScale * (cards.length - index)); // Wait, the original code is `1 - progress * itemScale`. Let's just use the exact subagent code. Let's look at the subagent code: `1 - (progress * itemScale);`. Wait, the subagent code applies scaling instantly to all cards? Progress is local to the card!
      // Let's use the exact code extracted to guarantee it works.
      const calcScale = 1 - (progress * itemScale);
      const translateY = -(progress * itemStackDistance);
      const rotate = progress * rotationAmount;
      const blur = progress * blurAmount;
      const opacity = 1 - (progress * 0.2);

      const cardInner = card.querySelector('.scroll-stack-card');
      if (cardInner) {
        cardInner.style.transform = `scale(${calcScale}) translateY(${translateY}px) rotate(${rotate}deg)`;
        cardInner.style.filter = blur > 0 ? `blur(${blur}px)` : 'none';
        cardInner.style.opacity = opacity;
      }
    });
  }, [stackPosition, scaleEndPosition, itemScale, itemStackDistance, rotationAmount, blurAmount]);

  useLayoutEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      updateCards();
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    window.addEventListener('resize', updateCards);
    updateCards();

    return () => {
      lenis.destroy();
      window.removeEventListener('resize', updateCards);
    };
  }, [updateCards]);

  return (
    <div ref={containerRef} className={`scroll-stack-container ${className}`}>
      {children.map((child, index) => (
        <div
          key={index}
          ref={(el) => (cardsRef.current[index] = el)}
          className="scroll-stack-item-wrapper"
        >
          {child}
        </div>
      ))}
      <div className="scroll-stack-end" />
    </div>
  );
};

export default ScrollStack;
