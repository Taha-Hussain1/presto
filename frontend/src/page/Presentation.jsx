import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import DeletePresentationModal from '../component/DeletePresentationModal';

const Presentation = function ({ token, store, setStore }) {
  const { presentationid } = useParams();
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const presentation = store?.presentations?.find(p => p.id === presentationid);

  const handleBack = () => { navigate('/dashboard'); };

  const handleOpenDeleteDialog = () => setIsDeleteModalOpen(true);
  const handleCloseDeleteDialog = () => setIsDeleteModalOpen(false);

  const handleDeletePresentation = () => {
    const updatedStore = {
      ...store,
      presentations: store.presentations.filter(p => p.id !== presentationid),
    };

    axios.put('http://localhost:5005/store', {
      store: updatedStore,
    }, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then(() => {
      setStore(updatedStore);
      navigate('/dashboard');
    })
    .catch((error) => {
      alert(error.response?.data?.error || "Failed to delete presentation.");
    });
  };

  if (!presentation) {
    return <p>Presentation not found.</p>;
  }

  return (
    <div>
      <h1>Viewing: {presentation.name}</h1>

      <Button variant="contained" color="primary" onClick={handleBack}>
        Back
      </Button>

      <Button variant="outlined" color="secondary" onClick={handleOpenDeleteDialog}>
        Delete Presentation
      </Button>

      <DeletePresentationModal
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleDeletePresentation}
      />

      <div>
        <h2>First Slide (Placeholder)</h2>

        </div>
        <div style={styles.container}>
        <div style={styles.thumbnailContainer}>
          {presentation.thumbnail ? (
            <img
              src={presentation.thumbnail}
              alt={`${presentation.name} thumbnail`}
              style={styles.thumbnail}
            />
          ) : (
            <div style={styles.placeholderThumbnail}></div>
          )}
          <div style={styles.titleOverlay}>
            <h2 style={styles.title}>{presentation.name}</h2>
          </div>
        </div>
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh', // Full viewport height to center vertically
    textAlign: 'center',
  },
  thumbnailContainer: {
    position: 'relative',
    width: '80%', // Responsive width, adjust as needed
    maxWidth: '500px', // Max width to prevent it from growing too large
    aspectRatio: '16 / 9', // Aspect ratio for the thumbnail
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    objectFit: 'fill',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ccc',
  },
  titleOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)', // Center title overlay
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background for readability
    color: 'white',
    padding: '10px 20px',
    borderRadius: '4px',
  },
  title: {
    margin: 0,
    fontSize: '1.5em',
  },
};

export default Presentation;
