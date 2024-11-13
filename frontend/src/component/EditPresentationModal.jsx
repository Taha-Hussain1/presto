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
      <Box sx={styles.modalBox}>
        <h2>Edit Presentation</h2>
        <TextField
          label="Title"
          variant="outlined"
          name="title"
          value={editData.title}
          onChange={handleEditChange}
          fullWidth
          margin="normal"
        />

        <div style={styles.thumbnailContainer}>
          <h3>Thumbnail Preview</h3>
          {editData.thumbnail ? (
            <img src={editData.thumbnail} alt="Thumbnail Preview" style={styles.thumbnailPreview} />
          ) : (
            <div style={styles.noThumbnail}>No Thumbnail Available</div>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ margin: '16px 0' }}
        />
        <Button variant="contained" color="primary" onClick={handleSaveChanges}>
          Save Changes
        </Button>
        <Button variant="text" onClick={onClose}>
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};

const styles = {
  modalBox: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: '8px',
  },
  thumbnailContainer: {
    marginBottom: '16px',
    textAlign: 'center',
  },
  thumbnailPreview: {
    width: '100%',
    maxWidth: '200px',
    maxHeight: '150px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  noThumbnail: {
    width: '100%',
    maxWidth: '200px',
    height: '150px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ddd',
    color: '#666',
    borderRadius: '8px',
  },
};

export default EditPresentationModal;
