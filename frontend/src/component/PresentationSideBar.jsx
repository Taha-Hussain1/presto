import React from 'react';
import { Button } from '@mui/material';

const PresentationSideBar = ( { setIsTextBoxModalOpen, setTextBoxProps, setEditingIndex, setIsImageModalOpen, setImageProps, setEditingImageIndex, 
                                setIsVideoModalOpen, setVideoProps, setEditingVideoIndex, setIsCodeBlockModalOpen, setCodeBlockProps, setEditingCodeBlockIndex }) => {
  const handleOpenAddTextBoxModal = () => {
    setTextBoxProps({ width: 50, height: 50, text: '', fontSize: 1, color: '#000000', x: 0, y: 0, type: 'textBox' });
    setEditingIndex(null); // No index, so we're adding
    setIsTextBoxModalOpen(true);
  };

  const handleOpenImageModal = () => {
    setImageProps({ width: 50, height: 50, url: '', alt: '', x: 0, y: 0, type: 'image'});
    setEditingImageIndex(null); 
    setIsImageModalOpen(true);
  }

  const handleOpenVideoModal = () => {
    setVideoProps({ width: 50, height: 50, url: '', autoplay: false, x: 0, y: 0, type: 'video'});
    setEditingVideoIndex(null); 
    setIsVideoModalOpen(true);  
  }

  const handleOpenCodeBlockModal = () => {
    setCodeBlockProps({ width: 50, height: 50, code: '', fontSize: 1, x: 0, y: 0, type: 'code'});
    setEditingCodeBlockIndex(null); 
    setIsCodeBlockModalOpen(true);  
  }


  return (
    
    <div className="bg-gray-800 w-1/5 h-screen text-white flex flex-col p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">Menu</h2>
      <Button variant="outlined" onClick={handleOpenAddTextBoxModal}   
        sx={{
          color: 'white', 
          borderColor: 'white', 
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)', 
            borderColor: 'white', 
          },
        }}>
        Add Text Box
      </Button>
      <Button variant="outlined" onClick={handleOpenImageModal}
        sx={{
          color: 'white', 
          borderColor: 'white', 
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)', 
            borderColor: 'white', 
          },
        }}>
        Add Image
      </Button>
      <Button variant="outlined" onClick={handleOpenVideoModal}
        sx={{
          color: 'white', 
          borderColor: 'white', 
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)', 
            borderColor: 'white', 
          },
        }}>
        Add Video
      </Button>
      <Button variant="outlined" onClick={handleOpenCodeBlockModal}
        sx={{
          color: 'white', 
          borderColor: 'white', 
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)', 
            borderColor: 'white', 
          },
        }}>
        Add Code Block
      </Button>
    </div>    
  )
}

export default PresentationSideBar