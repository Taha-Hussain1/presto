import React, { useState } from 'react';
import { Modal, TextField, Button } from '@mui/material';

const ImageModal = ({ open, onClose, onSave, imageProps, setImageProps, isEdit }) => {
  // Handle image URL or file change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setImageProps(prev => ({ ...prev, file: reader.result, url: '' })); // Reset URL when file is selected
      };
    }
  };

  // Handle input changes for image properties
  const handleChange = (e) => {
    const { name, value } = e.target;
    setImageProps((prev) => ({
      ...prev,
      [name]: value,
      type: prev.type || 'image' // Ensure type is preserved
    }));
  };

  // Handle save action
  const handleSave = () => {
    onSave(imageProps);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Image' : 'Add Image'}</h2>

        {/* Image Size Inputs */}
        <TextField 
          label="Width (%)" 
          name="width" 
          type="number" 
          fullWidth 
          margin="normal" 
          value={imageProps.width} 
          onChange={handleChange} 
        />
        <TextField 
          label="Height (%)" 
          name="height" 
          type="number" 
          fullWidth 
          margin="normal" 
          value={imageProps.height} 
          onChange={handleChange} 
        />
        
        {/* Image URL Input */}
        <TextField 
          label="Image URL" 
          name="url" 
          type="text" 
          fullWidth 
          margin="normal" 
          value={imageProps.url} 
          onChange={(e) => setImageProps({ ...imageProps, url: e.target.value, file: null })}
          placeholder="Enter image URL or upload a file below" 
        />

        {/* File Upload Input */}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="my-4" 
        />

        {/* Alt Text Input */}
        <TextField 
          label="Image Description (alt text)" 
          name="alt" 
          type="text" 
          fullWidth 
          margin="normal" 
          value={imageProps.alt} 
          onChange={handleChange} 
          placeholder="Describe the image for accessibility" 
        />

        {/* Optional X, Y Position Inputs if editing */}
        {isEdit && (
          <>
            <TextField 
              label="X Position (0-100)" 
              name="x" 
              type="number" 
              fullWidth 
              margin="normal" 
              value={imageProps.x} 
              onChange={handleChange} 
            />
            <TextField 
              label="Y Position (0-100)" 
              name="y" 
              type="number" 
              fullWidth 
              margin="normal" 
              value={imageProps.y} 
              onChange={handleChange} 
            />
          </>
        )}

        {/* Thumbnail Preview */}
        <div className="mb-4 text-center">
          <h3 className="text-lg font-medium mb-2">Thumbnail Preview</h3>
          {imageProps.file || imageProps.url ? (
            <img 
              src={imageProps.file || imageProps.url} 
              alt={imageProps.alt} 
              style={{ width: imageProps.width, height: imageProps.height }} 
              className="w-full max-w-xs h-36 object-cover rounded-md" 
            />
          ) : (
            <div className="w-full max-w-xs h-36 flex items-center justify-center bg-gray-300 text-gray-600 rounded-md">
              No Thumbnail Available
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} color="primary">
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ImageModal;
