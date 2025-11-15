import React, { useState, useEffect, useCallback } from 'react';
import Navigation from './components/Navigation';
import FooterNavigation from './components/FooterNavigation';
import SlideContent from './components/SlideContent';
import { slides } from './constants'; // Import the slide data
import { Slide } from './types'; // Import the Slide interface

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const currentSlide: Slide = slides[currentSlideIndex];

  const changeSlide = useCallback((direction: number) => {
    setCurrentSlideIndex((prevIndex) => {
      const newIndex = prevIndex + direction;
      if (newIndex >= 0 && newIndex < slides.length) {
        return newIndex;
      }
      return prevIndex; // Stay at current index if out of bounds
    });
  }, []); // No dependencies needed for useCallback as it uses functional update for state

  useEffect(() => {
    // Optionally, if there were any side effects needed when slide changes,
    // they would go here. For now, it's handled by component rendering.
    console.log(`Current Slide: ${currentSlideIndex + 1} - ${currentSlide.title}`);
  }, [currentSlideIndex, currentSlide.title]); // eslint-disable-line react-hooks/exhaustive-deps

  const slideCounterText = `(${currentSlideIndex + 1} / ${slides.length})`;

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation
        slideTitle={currentSlide.title}
        slideCounter={slideCounterText}
      />

      <main className="flex-grow p-4 md:p-8">
        <SlideContent htmlContent={currentSlide.content} />
      </main>

      <FooterNavigation
        onPrev={() => changeSlide(-1)}
        onNext={() => changeSlide(1)}
        canGoPrev={currentSlideIndex > 0}
        canGoNext={currentSlideIndex < slides.length - 1}
      />
    </div>
  );
};

export default App;
