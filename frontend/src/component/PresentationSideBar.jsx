import React from 'react';
import { Button } from '@mui/material';

const PresentationSideBar = ( { setIsTextBoxModalOpen, setTextBoxProps, setEditingIndex, setIsImageModalOpen, setImageProps, setEditingImageIndex }) => {
  const handleOpenAddTextBoxModal = () => {
    setTextBoxProps({ width: 50, height: 50, text: '', fontSize: 1, color: '#000000', x: 0, y: 0, type: 'textBox' });
    setEditingIndex(null); // No index, so we're adding
    setIsTextBoxModalOpen(true);
  };

  const handleOpenImageModal = () => {
    setImageProps({ width: 50, height: 50, url: '', alt: '', x: 0, y: 0, type: 'image'});
    setEditingImageIndex(null); // No index, so we're adding
    setIsImageModalOpen(true);
  }
  return (
    
    <div className="bg-gray-800 w-1/5 h-screen text-white flex flex-col p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">Menu</h2>
      <Button variant="outlined" onClick={handleOpenAddTextBoxModal}>Add Text Box</Button>
      <Button variant="outlined" onClick={handleOpenImageModal}>Add Image</Button>
    </div>    
  )
}

export default PresentationSideBar