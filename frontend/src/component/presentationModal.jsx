import React, { useState } from 'react';
import { Modal, Box, Button, TextField } from '@mui/material';
import { modalBoxStyle, textFieldStyle } from '../style/dashboardStyles';
import { v4 } from 'uuid';

const defaultThumbnail = 'https://www.contentviewspro.com/wp-content/uploads/2017/07/default_image.png';

const presentationModal = ({ open, onClose, onCreate }) => {
  const [newPresentation, setNewPresentation] = useState({
    name: '',
    description: '',
    thumbnail: null,
  });

  const handleInputChange = (input) => {
    const { name, value } = input.target;
    setNewPresentation((prev) => ({ ...prev, [name]: value }));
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

  const handleCreatePresentation = () => {
    if (!newPresentation.name.trim()) {
      alert("The Name field is required.");
      return;
    }

    const presentationData = {
      ...newPresentation,
      slides: [{}],
      thumbnail: newPresentation.thumbnail || defaultThumbnail,
      id: v4 (),
    };
    
    onCreate(presentationData); 
    setNewPresentation({ name: '', description: '', thumbnail: null });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalBoxStyle}>
        <h2>Create New Presentation</h2>
        <TextField
          label="Name"
          variant="outlined"
          name="name"
          value={newPresentation.name}
          onChange={handleInputChange}
          sx={textFieldStyle}
        />
        <TextField
          label="Description"
          variant="outlined"
          name="description"
          value={newPresentation.description}
          onChange={handleInputChange}
          sx={textFieldStyle}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: '16px', width: '100%' }}
        />
        <Button variant="contained" color="primary" onClick={handleCreatePresentation}>
          Create
        </Button>
        <Button variant="text" onClick={onClose}>
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};

export default presentationModal;
