import React, { useState } from 'react';
import { Modal, TextField, Button } from '@mui/material';

const ImageModel = ({ open, onClose, onSave }) => {
  const [imageData, setImageData] = useState({
    width: 300,
    height: 200,
    url: '',
    file: null,
    alt: ''
  });

  // Handle image file selection and convert it to base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setImageData(prev => ({ ...prev, file: reader.result, url: '' })); // Clear URL if using a file
      };
    }
  };

  // Handle saving the image data
  const handleSave = () => {
    onSave(imageData);
    onClose();
  };

  // Update imageData for URL, size, and alt description
  const handleChange = (e) => {
    const { name, value } = e.target;
    setImageData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">Add Image</h2>
        
        {/* Image Size Inputs */}
        <TextField 
          label="Width (px)" 
          name="width" 
          type="number" 
          fullWidth 
          margin="normal" 
          value={imageData.width} 
          onChange={handleChange} 
        />
        <TextField 
          label="Height (px)" 
          name="height" 
          type="number" 
          fullWidth 
          margin="normal" 
          value={imageData.height} 
          onChange={handleChange} 
        />
        
        {/* Image URL Input */}
        <TextField 
          label="Image URL" 
          name="url" 
          type="text" 
          fullWidth 
          margin="normal" 
          value={imageData.url} 
          onChange={(e) => setImageData({ ...imageData, url: e.target.value, file: null })}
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
          value={imageData.alt} 
          onChange={handleChange} 
          placeholder="Describe the image for accessibility" 
        />

        {/* Thumbnail Preview */}
        <div className="mb-4 text-center">
          <h3 className="text-lg font-medium mb-2">Thumbnail Preview</h3>
          {imageData.file || imageData.url ? (
            <img 
              src={imageData.file || imageData.url} 
              alt={imageData.alt} 
              style={{ width: imageData.width, height: imageData.height }} 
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
            Save Image
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ImageModel;