import { React, useState } from 'react';
import { Modal, TextField, Button, Checkbox, FormControlLabel } from '@mui/material';

const VideoModal = ({ open, onClose, onSave, videoProps, setVideoProps, isEdit }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setVideoProps((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      type: prev.type || 'video'
    }));
  };

  const handleSave = () => {
    if (validateFields()) {
      onSave(videoProps);
      onClose();
    }
  };

  const validateFields = () => {
    const newErrors = {};

    // Width and Height Validation
    if (videoProps.width < 0 || videoProps.width > 100) {
      newErrors.width = 'Width must be between 0 and 100.';
    }
    if (videoProps.height < 0 || videoProps.height > 100) {
      newErrors.height = 'Height must be between 0 and 100.';
    }

    // X and Y Position Validation (only for editing)
    if (isEdit) {
      if (videoProps.x < 0 || videoProps.x > 100) {
        newErrors.x = 'X Position must be between 0 and 100.';
      }
      if (videoProps.y < 0 || videoProps.y > 100) {
        newErrors.y = 'Y Position must be between 0 and 100.';
      }
    }

    // Video URL Validation
    if (!videoProps.url) {
      newErrors.url = 'Please provide a video URL.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="video-modal-title"
      aria-describedby="video-modal-description"
      aria-modal="true"
    >
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 id="video-modal-title" className="text-xl font-bold mb-4">
          {isEdit ? 'Edit Video' : 'Add Video'}
        </h2>
        <p id="video-modal-description" className="sr-only">
          {isEdit
            ? 'Edit the properties of the video such as width, height, URL, and position.'
            : 'Add a new video with properties like width, height, URL, and optional autoplay.'}
        </p> 
        <form onSubmit={(e) => e.preventDefault()}>       
          <TextField
            label="Width (%)"
            name="width"
            type="number"
            fullWidth
            margin="normal"
            value={videoProps.width}
            onChange={handleChange}
            error={!!errors.width}
            helperText={errors.width}
            aria-label="Video width as a percentage"
          />
          
          <TextField
            label="Height (%)"
            name="height"
            type="number"
            fullWidth
            margin="normal"
            value={videoProps.height}
            onChange={handleChange}
            error={!!errors.height}
            helperText={errors.height}
            aria-label="Video height as a percentage"
          />
          
          <TextField
            label="Video URL"
            name="url"
            type="text"
            fullWidth
            margin="normal"
            value={videoProps.url}
            onChange={handleChange}
            error={!!errors.url}
            helperText={errors.url}
            aria-label="Video URL"
            placeholder="Enter a valid video URL (e.g., .mp4, .webm, .ogg)"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={videoProps.autoplay}
                onChange={handleChange}
                name="autoplay"
                aria-label="Autoplay video"
              />
            }
            label="Autoplay"
          />
          
          {isEdit && (
            <>
              <TextField
                label="X Position (0-100)"
                name="x"
                type="number"
                fullWidth
                margin="normal"
                value={videoProps.x}
                onChange={handleChange}
                error={!!errors.x}
                helperText={errors.x}
                aria-label="X position of the video as a percentage"
              />
              
              <TextField
                label="Y Position (0-100)"
                name="y"
                type="number"
                fullWidth
                margin="normal"
                value={videoProps.y}
                onChange={handleChange}
                error={!!errors.y}
                helperText={errors.y}
                aria-label="Y position of the video as a percentage"
              />
            </>
          )}
          
          <div className="flex justify-end mt-4">
            <Button onClick={onClose} aria-label="Cancel video addition or edit">Cancel</Button>
            <Button onClick={handleSave} color="primary" aria-label={isEdit ? "Save changes to video" : "Add new video"}>
              {isEdit ? 'Save' : 'Add'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default VideoModal;