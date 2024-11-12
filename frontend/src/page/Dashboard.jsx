import React, { useState } from 'react';
import axios from 'axios';
import { Modal, Box, Button, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import PresentationModal from '../component/presentationModal';
import PresentationList from '../component/PresentationList';

const Dashboard = function ({ token, store, setStore }) {

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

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

  const handleOpenModal = () => setIsNewModalOpen(true);
  const handleCloseModal = () => setIsNewModalOpen(false);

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
    <div className="p-8 flex">
      <div className="w-1/4">
        <h1 className="text-4xl font-semibold text-gray-700 mb-5">Dashboard</h1>

        <Button variant="contained" color="primary" onClick={handleOpenModal}>New Presentation</Button>

        <PresentationModal
          open={isNewModalOpen}
          onClose={handleCloseModal}
          onCreate={handleCreatePresentation}
        />
      </div>
      <PresentationList store={store}></PresentationList>
    </div>
  );
};

export default Dashboard;
