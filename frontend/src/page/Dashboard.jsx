import React, { useState } from 'react';
import axios from 'axios';
import { Modal, Box, Button, TextField } from '@mui/material';
import presentationModal from '../components/presentationModal';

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

      <presentationModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onCreate={handleCreatePresentation}
      />

      {/* <br /> ALL YOUR STUFF! <br /> */}
			{/* <button onClick={newDeck}>New Deck</button> */}
			{/* {store ? JSON.stringify(store) : 'Loading...'} */}
      {store?.presentations?.map((presentation, index) => (
        <div key={index}>
          <h3>{presentation.name}</h3>
          <p>{presentation.description}</p>
          {presentation.thumbnail && <img src={presentation.thumbnail} alt={`${presentation.name} thumbnail`} style={{ width: '100px', height: 'auto' }} />}
        </div>
      ))}


    </>
  );

};

export default Dashboard;
