import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeletePresentationModal from '../component/DeletePresentationModal';
import EditPresentationModal from '../component/EditPresentationModal';
import CurrentSlide from '../component/CurrentSlide';

const Presentation = function ({ token, store, setStore }) {
  const { presentationid } = useParams();
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const presentation = store?.presentations?.find(p => p.id === presentationid);

  const handleBack = () => { navigate('/dashboard'); };

  const handleOpenDeleteDialog = () => setIsDeleteModalOpen(true);
  const handleCloseDeleteDialog = () => setIsDeleteModalOpen(false);

  const handleOpenEditModal = () => setIsEditModalOpen(true);
  const handleCloseEditModal = () => setIsEditModalOpen(false);

  const reallySetStore = (newStore) => {
    axios.put('http://localhost:5005/store', {
      store: newStore,  
    }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      setStore(newStore);
    })
    .catch((error) => {
      alert(error.response?.data?.error || "Failed to save changes.");
    });
  };

  const handleDeletePresentation = () => {
    const updatedStore = {
      ...store,
      presentations: store.presentations.filter(p => p.id !== presentationid),
    };

    reallySetStore(updatedStore);
    navigate('/dashboard');
  };

  const handleSaveChanges = (updatedData) => {
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(p =>
        p.id === presentationid ? { ...p, name: updatedData.title, thumbnail: updatedData.thumbnail } : p
      ),
    };

    reallySetStore(updatedStore);
    handleCloseEditModal();
  };

  const handleAddSlide = () => {
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(p =>
        p.id === presentationid ? { ...p, slides: [...p.slides, {}] } : p
      ),
    };

    reallySetStore(updatedStore);
  };


  if (!presentation) return <p>Presentation not found.</p>;
  return (
    <div>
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

      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>{presentation.name}</h2>
          <IconButton onClick={handleOpenEditModal}>
            <EditIcon />
          </IconButton>
        </div>
      </div>

      <EditPresentationModal
        open={isEditModalOpen}
        onClose={handleCloseEditModal}
        onSave={handleSaveChanges}
        initialTitle={presentation.name}
        initialThumbnail={presentation.thumbnail}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleAddSlide}
        className="mt-4"
      >
        Add Slide
      </Button>

      <CurrentSlide presentation={presentation} currentSlideIndex={currentSlideIndex} setCurrentSlideIndex={setCurrentSlideIndex}></CurrentSlide>


    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: '20px',
  },
  header: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    padding: '20px 0',
    borderBottom: '1px solid #ddd',
    marginBottom: '20px',
  },
  title: {
    fontSize: '2em',
    fontWeight: 'bold',
    color: '#333',
  },
};

export default Presentation;
