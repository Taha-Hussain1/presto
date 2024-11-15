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
      .then((response) => {
        setStore(newStore);
      })
      .catch((error) => {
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
    <div className="p-4 md:p-8 flex flex-col md:flex-row items-start md:items-center">
      <div className="w-full md:w-1/4 mb-4 md:mb-0">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-700 mb-5 text-center md:text-left">Dashboard</h1>
        <div className="flex justify-center md:justify-start">
          <Button
            variant="contained"
            color="primary"
            onClick={handleOpenModal}
            className="w-full md:w-auto"
          >
            New Presentation
          </Button>
        </div>
        <PresentationModal
          open={isNewModalOpen}
          onClose={handleCloseModal}
          onCreate={handleCreatePresentation}
        />
      </div>
      <div className="w-full md:w-3/4">
        <PresentationList store={store} />
      </div>    
    </div>
  );
};

export default Dashboard;
