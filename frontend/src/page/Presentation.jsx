import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeletePresentationModal from '../component/DeletePresentationModal';
import EditPresentationModal from '../component/EditPresentationModal';
import CurrentSlide from '../component/CurrentSlide';
import TextBoxModal from '../component/TextBoxModal';
import PresentationSideBar from '../component/PresentationSideBar';
import ImageModel from '../component/ImageModal';

const Presentation = function ({ token, store, setStore }) {
  const { presentationid } = useParams();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isTextBoxModalOpen, setIsTextBoxModalOpen] = useState(false);
  const [textBoxProps, setTextBoxProps] = useState({
    width: 50,
    height: 50,
    text: '',
    fontSize: 1,
    color: '#000000',
    x: 0,
    y: 0,
    type: 'textBox'
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageProps, setImageProps] = useState({
    width: 50,
    height: 50,
    url: '',
    alt: '',
    x: 0,
    y: 0,
    type: 'image'
  });
  const [editingImageIndex, setEditingImageIndex] = useState(null);

  const presentation = store?.presentations?.find(p => p.id === presentationid);

  const navigate = useNavigate();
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

  const handleDeleteSlide = () => {
    if (presentation.slides.length > 1) {
      const updatedStore = {
        ...store,
        presentations: store.presentations.map(p => 
          p.id === presentationid 
            ? { ...p, slides: p.slides.filter((_, index) => index !== currentSlideIndex) } : p
        ),
      };
      setCurrentSlideIndex((prevIndex) =>
        prevIndex === updatedStore.presentations.find(p => p.id === presentationid).slides.length
          ? prevIndex - 1
          : prevIndex
      );
    

      reallySetStore(updatedStore);
    } else {
      alert("A presentation must have at least one slide.");
    }
  }

  // const handleAddElement = (newElement) => {
  //   const updatedSlide = {
  //     ...presentation.slides[currentSlideIndex],
  //     elements: [...(presentation.slides[currentSlideIndex].elements || []), newElement],
  //   };
    
  //   const updatedPresentation = {
  //     ...presentation,
  //     slides: presentation.slides.map((s, idx) => (idx === currentSlideIndex ? updatedSlide : s)),
  //   };

  //   const updatedStore = {
  //     ...store,
  //     presentations: store.presentations.map((p) =>
  //       p.id === presentationid ? updatedPresentation : p
  //     ),
  //   };
  //   console.log(newElement.type)
  //   reallySetStore(updatedStore);
  //   if (newElement.type === 'textBox') setIsTextBoxModalOpen(false);
  //   else if (newElement.type === 'image') setIsImageModalOpen(false);
  // };

  const handleAddElement = (newElement) => {
    const updatedSlide = {
      ...presentation.slides[currentSlideIndex],
      elements: [
        ...(presentation.slides[currentSlideIndex].elements || []),
        newElement, // Use the provided element which includes type
      ],
    };
  
    const updatedPresentation = {
      ...presentation,
      slides: presentation.slides.map((slide, idx) =>
        idx === currentSlideIndex ? updatedSlide : slide
      ),
    };
  
    const updatedStore = {
      ...store,
      presentations: store.presentations.map((p) =>
        p.id === presentationid ? updatedPresentation : p
      ),
    };
  
    reallySetStore(updatedStore);
    setIsImageModalOpen(false);
  };  


  const handleSaveElement = (updatedProps) => {
    const slide = presentation.slides[currentSlideIndex];
    const updatedElements = slide.elements.map((el, idx) =>
      idx === editingIndex ? { ...el, ...updatedProps } : el
    );
  
    const updatedSlide = { ...slide, elements: updatedElements };
  
    const updatedPresentation = {
      ...presentation,
      slides: presentation.slides.map((s, idx) => (idx === currentSlideIndex ? updatedSlide : s)),
    };
  
    const updatedStore = {
      ...store,
      presentations: store.presentations.map((p) =>
        p.id === presentationid ? updatedPresentation : p
      ),
    };
  
    reallySetStore(updatedStore);
  
    setIsTextBoxModalOpen(false);
    setIsImageModalOpen(false);
    setEditingIndex(null);
  };

  const handleDeleteElement = (index) => {
    const slide = presentation.slides[currentSlideIndex];
    const updatedElements = slide.elements.filter((_, i) => i !== index);
    const updatedSlide = { ...slide, elements: updatedElements };
  
    const updatedPresentation = {
      ...presentation,
      slides: presentation.slides.map((s, idx) => (idx === currentSlideIndex ? updatedSlide : s)),
    };
  
    const updatedStore = {
      ...store,
      presentations: store.presentations.map((p) =>
        p.id === presentationid ? updatedPresentation : p
      ),
    };
    reallySetStore(updatedStore);
  };

  if (!presentation) return <p>Presentation not found.</p>;
  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-col items-center w-full pt-5">
        <div className="flex items-center justify-center w-full py-5 border-b border-gray-300">
          <h2 className="text-2xl font-bold text-gray-800">{presentation.name}</h2>
          <IconButton onClick={handleOpenEditModal} className="ml-2">
            <EditIcon />
          </IconButton>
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
          <EditPresentationModal
            open={isEditModalOpen}
            onClose={handleCloseEditModal}
            onSave={handleSaveChanges}
            initialTitle={presentation.name}
            initialThumbnail={presentation.thumbnail}
          />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden bg-gray-100">
        {/* Side Bar */}
        <PresentationSideBar
          setIsTextBoxModalOpen={setIsTextBoxModalOpen}
          setTextBoxProps={setTextBoxProps}
          setEditingIndex={setEditingIndex}
          setIsImageModalOpen={setIsImageModalOpen}
          setImageProps={setImageProps}
          setEditingImageIndex={setEditingImageIndex}
        />
        <TextBoxModal
          open={isTextBoxModalOpen}
          onClose={() => setIsTextBoxModalOpen(false)}
          onSave={editingIndex !== null ? (data) => handleSaveElement(data, 'textbox') : handleAddElement}
          textBoxProps={textBoxProps}
          setTextBoxProps={setTextBoxProps}
          isEdit={editingIndex}
        />
        <ImageModel
          open={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          onSave={editingImageIndex !== null ? (data) => handleSaveElement(data, 'image') : handleAddElement}
          imageProps={imageProps}
          setImageProps={setImageProps}
          isEdit={editingImageIndex !== null}
        />
        
        {/* Current Slide */}
        <div className="flex-grow w-4/5">
          <CurrentSlide 
            presentation={presentation} 
            currentSlideIndex={currentSlideIndex} 
            setCurrentSlideIndex={setCurrentSlideIndex}
            handleDeleteSlide={handleDeleteSlide}
            handleAddSlide={handleAddSlide}
            reallySetStore={reallySetStore}
            setIsTextBoxModalOpen={setIsTextBoxModalOpen}
            setTextBoxProps={setTextBoxProps}
            setEditingIndex={setEditingIndex}
            handleDeleteElement={handleDeleteElement}
            handleSaveElement={handleSaveElement}
            setIsImageModalOpen={setIsImageModalOpen}
            setImageProps={setImageProps}
            setEditingImageIndex={setEditingImageIndex}
          />
        </div>
      </div>
    </div>
  );
};


export default Presentation;
