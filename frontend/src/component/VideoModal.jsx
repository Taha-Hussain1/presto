import React from 'react';
import { Modal, TextField, Button, Checkbox, FormControlLabel } from '@mui/material';

const VideoModal = ({ open, onClose, onSave, videoProps, setVideoProps, isEdit }) => {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setVideoProps((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      type: prev.type || 'video'
    }));
  };

  const handleSave = () => {
    onSave(videoProps);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Video' : 'Add Video'}</h2>
        
        <TextField
          label="Width (%)"
          name="width"
          type="number"
          fullWidth
          margin="normal"
          value={videoProps.width}
          onChange={handleChange}
        />
        
        <TextField
          label="Height (%)"
          name="height"
          type="number"
          fullWidth
          margin="normal"
          value={videoProps.height}
          onChange={handleChange}
        />
        
        <TextField
          label="Video URL"
          name="url"
          type="text"
          fullWidth
          margin="normal"
          value={videoProps.url}
          onChange={handleChange}
        />
        
        <FormControlLabel
          control={
            <Checkbox
              checked={videoProps.autoplay}
              onChange={handleChange}
              name="autoplay"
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
            />
            
            <TextField
              label="Y Position (0-100)"
              name="y"
              type="number"
              fullWidth
              margin="normal"
              value={videoProps.y}
              onChange={handleChange}
            />
          </>
        )}
        
        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={() => handleSave()} color="primary">
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VideoModal;