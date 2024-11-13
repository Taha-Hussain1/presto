import React, { useState } from 'react';
import { Modal, Box, TextField, Button } from '@mui/material';

const EditPresentationModal = ({ open, onClose, onSave, initialTitle, initialThumbnail }) => {
  const [editData, setEditData] = useState({
    title: initialTitle || '',
    thumbnail: initialThumbnail || '',
  });

  const handleEditChange = (input) => {
    const { name, value } = input.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (input) => {
    const file = input.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file); 
      reader.onloadend = () => {
        setEditData(prev => ({ ...prev, thumbnail: reader.result }));
      };
    }
  };

  const handleSaveChanges = () => {
    onSave(editData);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Edit Presentation</h2>
        
        <TextField
          label="Title"
          variant="outlined"
          name="title"
          value={editData.title}
          onChange={handleEditChange}
          fullWidth
          margin="normal"
        />

        <div className="mb-4 text-center">
          <h3 className="text-lg font-medium mb-2">Thumbnail Preview</h3>
          {editData.thumbnail ? (
            <img 
              src={editData.thumbnail} 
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
          className="my-4"
        />
        
        <div className="flex space-x-4">
          <Button variant="contained" color="primary" onClick={handleSaveChanges}>
            Save Changes
          </Button>
          <Button variant="text" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

export default EditPresentationModal;