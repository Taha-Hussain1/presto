import React from 'react';
import { Button } from '@mui/material';
import TextBoxModal from './TextBoxModal';

const PresentationSideBar = ( { isTextBoxModalOpen, setIsTextBoxModalOpen, textBoxProps, setTextBoxProps, editingIndex, setEditingIndex, handleAddTextBox, handleSaveTextBox }) => {
  const handleOpenAddTextBoxModal = () => {
    setTextBoxProps({ width: 50, height: 50, text: '', fontSize: 1, color: '#000000' });
    setEditingIndex(null); // No index, so we're adding
    setIsTextBoxModalOpen(true);
  };
  if (editingIndex !== null) editingIndex = editingIndex + 1;
  return (
    
    <div className="bg-gray-800 w-1/5 h-screen text-white flex flex-col p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">Menu</h2>
      <Button variant="outlined" onClick={handleOpenAddTextBoxModal}>Add Text Box</Button>
      <TextBoxModal
        open={isTextBoxModalOpen}
        onClose={() => setIsTextBoxModalOpen(false)}
        onSave={editingIndex !== null ? handleSaveTextBox : handleAddTextBox}
        textBoxProps={textBoxProps}
        setTextBoxProps={setTextBoxProps}
        isEdit={editingIndex}
      />
    </div>    
  )
}

export default PresentationSideBar