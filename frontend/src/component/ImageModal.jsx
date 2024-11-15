import React, { useState } from 'react';
import { Modal, TextField, Button, useTheme, useMediaQuery } from '@mui/material';

const ImageModal = ({ open, onClose, onSave, imageProps, setImageProps, isEdit }) => {
  const [errors, setErrors] = useState({});
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const validateFields = () => {
    const newErrors = {};

    // Width and Height Validation
    if (imageProps.width < 0 || imageProps.width > 100) {
      newErrors.width = 'Width must be between 0 and 100.';
    }
    if (imageProps.height < 0 || imageProps.height > 100) {
      newErrors.height = 'Height must be between 0 and 100.';
    }

    // X and Y Position Validation (only for editing)
    if (isEdit) {
      if (imageProps.x < 0 || imageProps.x > 100) {
        newErrors.x = 'X Position must be between 0 and 100.';
      }
      if (imageProps.y < 0 || imageProps.y > 100) {
        newErrors.y = 'Y Position must be between 0 and 100.';
      }
    }

    // Image Attachment Check
    if (!imageProps.file && !imageProps.url) {
      newErrors.image = 'Please provide an image URL or upload a file.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateFields()) {
      onSave(imageProps);
      onClose();
    }
  };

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

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="image-modal-title"
      aria-describedby="image-modal-description"
      aria-modal="true"
    >
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20" 
        style={{
          maxWidth: isMobile ? '90%' : '500px', // Responsive width
          width: '100%',
          maxHeight: '90vh', // Maximum height for scrollability
          overflowY: 'auto', // Enables scrolling within the modal
        }}>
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
          error={!!errors.width}
          helperText={errors.width}
        />
        <TextField 
          label="Height (%)" 
          name="height" 
          type="number" 
          fullWidth 
          margin="normal" 
          value={imageProps.height} 
          onChange={handleChange} 
          error={!!errors.height}
          helperText={errors.height}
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
          error={!!errors.image}
          helperText={errors.image}
        />

        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="my-4" 
          aria-label="Upload an image file"
        />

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
              error={!!errors.x}
              helperText={errors.x}
            />
            <TextField 
              label="Y Position (0-100)" 
              name="y" 
              type="number" 
              fullWidth 
              margin="normal" 
              value={imageProps.y} 
              onChange={handleChange} 
              error={!!errors.y}
              helperText={errors.y}
            />
          </>
        )}

        {/* Thumbnail Preview */}
        <div className="mb-4 text-center">
          <h3 className="text-lg font-medium mb-2">Image Preview</h3>
          {imageProps.file || imageProps.url ? (
            <img 
              src={imageProps.file || imageProps.url} 
              alt={imageProps.alt} 
              style={{ width: imageProps.width, height: imageProps.height }} 
              className="w-full max-w-xs h-36 object-cover rounded-md" 
            />
          ) : (
            <div className="w-full max-w-xs h-36 flex items-center justify-center bg-gray-300 text-gray-600 rounded-md">
              No Image Available
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end mt-4">
          <Button onClick={onClose} aria-label="Cancel image addition or edit">Cancel</Button>
          <Button onClick={handleSave} color="primary" aria-label={isEdit ? "Save changes to image" : "Add new image"}>
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ImageModal;
