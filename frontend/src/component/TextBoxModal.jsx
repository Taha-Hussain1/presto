import React from 'react';
import { Modal, TextField, Button } from '@mui/material';



const TextBoxModal = ({ open, onClose, onSave, textBoxProps, setTextBoxProps, isEdit }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTextBoxProps((prev) => ({
      ...prev,
      [name]: value,
      type: prev.type || 'textBox'
    }));
  };

  const handleSave = () => {
    onSave(textBoxProps)
    onClose()
  }
  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Text Box' : 'Add Text Box'}</h2>
        <TextField label="Width (%)" name="width" type="number" fullWidth margin="normal" value={textBoxProps.width} onChange={handleChange} />
        <TextField label="Height (%)" name="height" type="number" fullWidth margin="normal" value={textBoxProps.height} onChange={handleChange} />
        <TextField label="Text" name="text" fullWidth margin="normal" value={textBoxProps.text} multiline minRows={4} onChange={handleChange} />
        <TextField label="Font Size (em)" name="fontSize" type="number" fullWidth margin="normal" value={textBoxProps.fontSize} onChange={handleChange} />
        <TextField label="Color (HEX)" name="color" fullWidth margin="normal" value={textBoxProps.color} onChange={handleChange} />
        {isEdit && (
          <>
            <TextField label="X Position (0-100)" name="x" type="number" fullWidth margin="normal" value={textBoxProps.x} onChange={handleChange} />
            <TextField label="Y Position (0-100)" name="y" type="number" fullWidth margin="normal" value={textBoxProps.y} onChange={handleChange} />
          </>
        )}

        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={() => handleSave()} color="primary">
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default TextBoxModal