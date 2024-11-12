import React, { useState } from 'react';
import axios from 'axios';
import { Modal, Box, Button, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import PresentationModal from '../component/presentationModal';

const Dashboard = function ({ token, store, setStore }) {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const reallySetStore = (newStore) => {
    axios.put('http://localhost:5005/store', {
      store: newStore,  
    }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(function (response) {
      setStore(newStore);
    })
    .catch(function (error) {
      alert(error.response.data.error);
    });
  }

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleCreatePresentation = (presentationData) => {
    const updatedStore = {
      ...store,
      presentations: [
        ...(store.presentations || []),
        presentationData,
      ],
    };
    reallySetStore(updatedStore);
  };

  return ( 
    <>
      <h1>Dashboard</h1>
      <Button variant="contained" color="primary" onClick={handleOpenModal}>New Presentation</Button>

      <PresentationModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onCreate={handleCreatePresentation}
      />

      <div style={styles.gridContainer}>
        {store?.presentations?.map((presentation) => (
          <Link 
            key={presentation.id} 
            to={`/presentation/${presentation.id}`} 
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={styles.card}>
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
              </div>
              <h3 style={styles.name}>{presentation.name}</h3>
              {presentation.description && <p style={styles.description}>{presentation.description}</p>}
              <p style={styles.slideCount}>Slides: {presentation.slides ? presentation.slides.length : 0}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

const styles = {
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
    gap: '16px',
    marginTop: '20px',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px',
    width: '15%',
    aspectRatio: '2 / 1',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    cursor: 'pointer',
  },
  thumbnailContainer: {
    width: '100%',
    flex: '1 0 0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ccc',
    borderRadius: '4px',
  },
  name: {
    fontSize: '1.2em',
    margin: '8px 0 4px 0',
  },
  description: {
    fontSize: '0.9em',
    color: '#666',
    margin: '4px 0',
  },
  slideCount: {
    fontSize: '0.8em',
    color: '#333',
    marginTop: '8px',
  },
};

export default Dashboard;
