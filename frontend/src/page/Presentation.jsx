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
    width: 200,
    height: 100,
    text: '',
    fontSize: 1,
    color: '#000000',
    x: 0,
    y: 0 
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageProps, setImageProps] = useState({
    width: 300,
    height: 200,
    url: '',
    alt: '',
    x: 0,
    y: 0,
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

  const handleAddTextBox = (newTextBox) => {
    const defaultTextBox = {
      ...newTextBox,
      x: 0,  
      y: 0,  
    };
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(p =>
        p.id === presentationid
          ? {
              ...p,
              slides: p.slides.map((slide, index) =>
                index === currentSlideIndex
                  ? { ...slide, textBoxes: [...(slide.textBoxes || []), defaultTextBox] }
                  : slide
              )
            }
          : p
      ),
    };
    reallySetStore(updatedStore);
    setIsTextBoxModalOpen(false)  
  };

  const handleAddImage = (newImage) => {
    const defaultImage = {
      ...newImage,
      x: 0,  
      y: 0,  
    };
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(p =>
        p.id === presentationid
          ? {
              ...p,
              slides: p.slides.map((slide, index) =>
                index === currentSlideIndex
                  ? { ...slide, images: [...(slide.images || []), defaultImage] }
                  : slide
              )
            }
          : p
      ),
    };
    reallySetStore(updatedStore);
    setIsImageModalOpen(false)  
  }

  const handleSaveElement = (updatedProps, type) => {
    const slide = presentation.slides[currentSlideIndex];
    const elementKey = type === 'textBox' ? 'textBoxes' : 'images';
    const updatedSlide = { ...slide };
    if (type === 'textBox' && editingIndex !== null) {
      // Update an existing text box
      updatedSlide[elementKey][editingIndex] = updatedProps;
    } else if (type === 'image' && editingImageIndex !== null) {
      // Update an existing image
      updatedSlide[elementKey][editingImageIndex] = updatedProps;
    } else {
      // Add a new element (text box or image)
      updatedSlide[elementKey] = [...(slide[elementKey] || []), updatedProps];
    }
  
    // Update the store with the modified slide
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(p =>
        p.id === presentationid
          ? { ...p, slides: p.slides.map((s, idx) => idx === currentSlideIndex ? updatedSlide : s) }
          : p
      ),
    };
    reallySetStore(updatedStore);
  
    // Reset modal and editing index based on type
    if (type === 'textBox') {
      setIsTextBoxModalOpen(false);
      setEditingIndex(null);
    } else if (type === 'image') {
      setIsImageModalOpen(false);
      setEditingImageIndex(null);
    }
  };

  const handleDeleteElement = (internalIndex, source) => {
    const slide = presentation.slides[currentSlideIndex];
    const updatedElements = slide[source].filter((_, i) => i !== internalIndex);
    const updatedSlide = { ...slide, [source]: updatedElements };
  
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
          onSave={editingIndex !== null ? (data) => handleSaveElement(data, 'textbox') : handleAddTextBox}
          textBoxProps={textBoxProps}
          setTextBoxProps={setTextBoxProps}
          isEdit={editingIndex}
        />
        <ImageModel
          open={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          onSave={editingImageIndex !== null ? (data) => handleSaveElement(data, 'image') : handleAddImage}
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
