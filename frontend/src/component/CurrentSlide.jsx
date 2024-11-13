import React, { useEffect } from 'react';
import { Button } from '@mui/material';

function CurrentSlide({ presentation, currentSlideIndex, setCurrentSlideIndex, handleDeleteSlide }) {
  const handleNextSlide = () => {
    if (currentSlideIndex < presentation.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const handlePreviousSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        handleNextSlide();
      } else if (event.key === 'ArrowLeft') {
        handlePreviousSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlideIndex, presentation.slides.length]);

  return (
    <div className="mt-6 w-full flex flex-col items-center">
      <div className="w-3/4 h-80 flex items-center justify-center bg-gray-100 border border-gray-300 rounded-md shadow-md">
        <p className="text-xl">Slide {currentSlideIndex + 1}</p>
      </div>

      <div className="mt-4 flex space-x-4">
        <Button
          variant="contained"
          color="primary"
          onClick={handlePreviousSlide}
          disabled={currentSlideIndex === 0}
        >
          Previous
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleNextSlide}
          disabled={currentSlideIndex === presentation.slides.length - 1}
        >
          Next
        </Button>

        <Button
          variant="contained"
          color="secondary"
          onClick={handleDeleteSlide}
        >
          Delete Slide
        </Button>
      </div>
    </div>
  )
}
    
export default CurrentSlide