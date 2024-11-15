import React, { useRef, useEffect } from 'react';
import { Button, TextField } from '@mui/material';
import RenderElement from './RenderElement';

function CurrentSlide({ presentation, currentSlideIndex, setCurrentSlideIndex, handleDeleteSlide, handleAddSlide, reallySetStore,
  setIsTextBoxModalOpen, setTextBoxProps, setEditingIndex, handleDeleteElement, handleSaveElement,
  setIsImageModalOpen, setImageProps, setEditingImageIndex, setIsVideoModalOpen, setVideoProps, setEditingVideoIndex,
  setIsCodeBlockModalOpen, setCodeBlockProps, setEditingCodeBlockIndex }) {

  
  const slide = presentation.slides[currentSlideIndex]
  const slideRef = useRef(null);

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
    const selectedTextBox = slide.elements[index];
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

  const handleOpenEditImageModal = (index) => {
    const selectedImage = slide.elements[index];
    setImageProps({
      width: selectedImage.width,
      height: selectedImage.height,
      url: selectedImage.url,
      file: selectedImage.file,
      alt: selectedImage.alt,
      x: selectedImage.x || 0,
      y: selectedImage.y || 0
    });
    setEditingImageIndex(index);
    setIsImageModalOpen(true);
  }

  const handleOpenEditVideoModal = (index) => {
    const selectedVideo = slide.elements[index];
    setVideoProps({
      width: selectedVideo.width,
      height: selectedVideo.height,
      url: selectedVideo.url,
      autoplay: selectedVideo.autoplay,
      x: selectedVideo.x || 0,
      y: selectedVideo.y || 0    
    })
    setEditingVideoIndex(index);
    setIsVideoModalOpen(true);

  }

  const handleOpenEditCodeModal = (index) => {
    const selectedCode = slide.elements[index];
    setCodeBlockProps({
      width: selectedCode.width,
      height: selectedCode.height,
      code: selectedCode.code,
      fontSize: selectedCode.fontSize,
      x: selectedCode.x || 0,
      y: selectedCode.y || 0    
    })
    setEditingCodeBlockIndex(index);
    setIsCodeBlockModalOpen(true);
  }


  const handleEditModal = (index, type) => {
    if (type === 'textBox') {
      handleOpenEditTextBoxModal(index)
    } else if (type === 'image') {
      handleOpenEditImageModal(index)
    } else if (type === 'video') {
      handleOpenEditVideoModal(index)
    } else if (type === 'code') {
      handleOpenEditCodeModal(index)
    }
  }

  return (
    <div className="mt-6 w-full h-screen flex flex-col items-center">
      <div ref={slideRef} className="relative w-3/4 h-3/4 flex items-center justify-center border bg-white border-gray-300 rounded-md shadow-md">
        <div className="absolute bottom-0 left-0 w-12 h-12 text-base text-gray-800 flex items-center justify-center overflow-hidden">
          {currentSlideIndex + 1}
        </div>        
        {/* Render all slide elements */}
        {(slide.elements || []).map((element, index) => (
          <RenderElement
            key={`${element.type}-${index}`}
            element={element}
            index={index}
            onEdit={handleEditModal}
            onDelete={handleDeleteElement}
            handleSaveElement={handleSaveElement}
            slideRef={slideRef}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full justify-center">
        <Button
          variant="contained"
          color="primary"
          onClick={handlePreviousSlide}
          disabled={currentSlideIndex === 0}
          size="small"
        >
          Previous
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleNextSlide}
          disabled={currentSlideIndex === presentation.slides.length - 1}
          size="small"
        >
          Next
        </Button>

        <Button
          variant="contained"
          color="primary"
          onClick={handleAddSlide}
          className="mt-4"
          size="small"
        >
          Add Slide
        </Button>

        <Button
          variant="contained"
          color="secondary"
          onClick={handleDeleteSlide}
          size="small"
        >
          Delete Slide
        </Button>

      </div>
    </div>
  )
}
    
export default CurrentSlide