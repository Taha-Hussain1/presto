import React, { useEffect } from 'react';
import { Button, TextField } from '@mui/material';

function CurrentSlide({ presentation, currentSlideIndex, setCurrentSlideIndex, handleDeleteSlide, handleAddSlide, 
                        reallySetStore, setIsTextBoxModalOpen, setTextBoxProps, setEditingIndex, handleDeleteTextBox }) {

  
  const slide = presentation.slides[currentSlideIndex]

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


  const handleOpenEditTextBoxModal = (index) => {
    const selectedTextBox = slide.textBoxes[index];
    setTextBoxProps({
      width: selectedTextBox.width,
      height: selectedTextBox.height,
      text: selectedTextBox.text,
      fontSize: selectedTextBox.fontSize,
      color: selectedTextBox.color,
      x: selectedTextBox.x || 0,
      y: selectedTextBox.y || 0
    });
    setEditingIndex(index);
    setIsTextBoxModalOpen(true);
  };

  return (
    <div className="mt-6 w-full h-screen flex flex-col items-center">
      <div className="relative w-3/4 h-3/4 flex items-center justify-center border bg-white border-gray-300 rounded-md shadow-md">
        <div className="absolute bottom-0 left-0 w-12 h-12 text-base text-gray-800 flex items-center justify-center overflow-hidden">
          {currentSlideIndex + 1}
        </div>        {/* Show Text Box */}
        {slide.textBoxes && slide.textBoxes.map((textBox, index) => (
          <div
            key={index}
            style={{
              width: `${textBox.width}%`,
              height: `${textBox.height}%`,
              fontSize: `${textBox.fontSize}em`,
              color: textBox.color,
              border: "1px solid lightgrey",
              overflow: "hidden",
              wordWrap: "break-word",
              position: "absolute",
              top: `${textBox.y}%`,   // Use y position
              left: `${textBox.x}%`,  // Use x position          
              zIndex: index + 1,
            }}
            onDoubleClick={() => handleOpenEditTextBoxModal(index)}
            onContextMenu={(e) => handleDeleteTextBox(index, e)} 

          >
            {textBox.text}
          </div>
        ))}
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
          color="primary"
          onClick={handleAddSlide}
          className="mt-4"
        >
          Add Slide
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