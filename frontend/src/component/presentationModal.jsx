import React, { useState } from 'react';
import { Modal, Box, Button, TextField } from '@mui/material';
import { v4 } from 'uuid';

const defaultThumbnail = 'https://www.contentviewspro.com/wp-content/uploads/2017/07/default_image.png';

const PresentationModal = ({ open, onClose, onCreate }) => {
  const [newPresentation, setNewPresentation] = useState({
    name: '',
    description: '',
    thumbnail: defaultThumbnail,
  });
  const [error, setError] = useState('');

  const handleInputChange = (input) => {
    const { name, value } = input.target;
    setNewPresentation((prev) => ({ ...prev, [name]: value }));
    if (name === 'name' && value.trim()) {
      setError(''); 
    }
  };

  const handleFileChange = (input) => {
    const file = input.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file); 
      reader.onloadend = () => {
        setNewPresentation((prev) => ({ ...prev, thumbnail: reader.result }));
      };
    }
  };

  const handleCreatePresentation = (e) => {
    e.preventDefault();
    
    if (!newPresentation.name.trim()) {
      alert("The Name field is required.");
      return;
    }

    const presentationData = {
      ...newPresentation,
      slides: [{}],
      thumbnail: newPresentation.thumbnail || defaultThumbnail,
      id: v4(),
    };
    
    onCreate(presentationData); 
    setNewPresentation({ name: '', description: '', thumbnail: null });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="presentation-modal-title"
      aria-describedby="presentation-modal-description"
      aria-modal="true"
    >
      <Box
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg p-6 rounded-lg"
        role="dialog"
        aria-labelledby="presentation-modal-title"
        aria-describedby="presentation-modal-description"
      >
        <h2 id="presentation-modal-title" className="text-xl font-semibold mb-4">
          Create New Presentation
        </h2>
        <p id="presentation-modal-description" className="sr-only">
          Enter the details for the new presentation, including name, description, and an optional thumbnail image.
        </p>        
        <form onSubmit={handleCreatePresentation}>
          <div className="mb-4">
            <TextField
              label="Name"
              variant="outlined"
              name="name"
              value={newPresentation.name}
              onChange={handleInputChange}
              fullWidth
              required
              error={!!error}
              helperText={error}
              aria-required="true"
              aria-describedby="name-error"
            />
          </div>

          <div className="mb-4">
            <TextField
              label="Description"
              variant="outlined"
              name="description"
              value={newPresentation.description}
              onChange={handleInputChange}
              multiline
              minRows={4}
              fullWidth
            />
          </div>

          <div className="mb-4 text-center">
            <h3 className="text-lg font-medium mb-2">Thumbnail Preview</h3>
            {newPresentation.thumbnail ? (
              <img 
                src={newPresentation.thumbnail} 
                alt="Thumbnail Preview" 
                className="w-full max-w-xs h-36 object-cover rounded-md" 
              />
            ) : (
              <div className="w-full max-w-xs h-36 flex items-center justify-center bg-gray-300 text-gray-600 rounded-md">
                No Thumbnail Available
              </div>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mb-4 w-full"
            aria-label="Upload thumbnail image"
          />
          
          <div className="flex space-x-4">
            <Button
              variant="contained"
              color="primary"
              type="submit"   
              aria-label="Create presentation"
            >
              Create
            </Button>
            <Button
              variant="text"
              onClick={onClose}
              aria-label="Cancel creation of presentation"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Box>
    </Modal>
  );
};

export default PresentationModal;
