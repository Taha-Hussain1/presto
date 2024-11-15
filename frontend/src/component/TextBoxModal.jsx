import { React, useState } from 'react';
import { Modal, TextField, Button } from '@mui/material';



const TextBoxModal = ({ open, onClose, onSave, textBoxProps, setTextBoxProps, isEdit }) => {
  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const newErrors = {};

    if (textBoxProps.width < 0 || textBoxProps.width > 100) {
      newErrors.width = 'Width must be between 0 and 100.';
    }
    if (textBoxProps.height < 0 || textBoxProps.height > 100) {
      newErrors.height = 'Height must be between 0 and 100.';
    }
    if (isEdit) {
      if (textBoxProps.x < 0 || textBoxProps.x > 100) {
        newErrors.x = 'X Position must be between 0 and 100.';
      }
      if (textBoxProps.y < 0 || textBoxProps.y > 100) {
        newErrors.y = 'Y Position must be between 0 and 100.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (event) => {
    event.preventDefault(); 

    if (validateFields()) {
      handleSave(); 
      onClose(); 
    }
  };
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
    <Modal open={open} onClose={onClose} aria-labelledby="text-box-modal-title" aria-describedby="text-box-modal-description" aria-modal="true">
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Text Box' : 'Add Text Box'}</h2>
        <form onSubmit={handleFormSubmit}>
          <TextField label="Width (%)" name="width" type="number" fullWidth margin="normal" value={textBoxProps.width} onChange={handleChange} error={!!errors.width} helperText={errors.width}/>
          <TextField label="Height (%)" name="height" type="number" fullWidth margin="normal" value={textBoxProps.height} onChange={handleChange} error={!!errors.height} helperText={errors.height} />
          <TextField label="Text" name="text" fullWidth margin="normal" value={textBoxProps.text} multiline minRows={4} onChange={handleChange} />
          <TextField label="Font Size (em)" name="fontSize" type="number" fullWidth margin="normal" value={textBoxProps.fontSize} onChange={handleChange} />
          <TextField label="Color (HEX)" name="color" fullWidth margin="normal" value={textBoxProps.color} onChange={handleChange} />
          {isEdit && (
            <>
              <TextField label="X Position (0-100)" name="x" type="number" fullWidth margin="normal" value={textBoxProps.x} onChange={handleChange} error={!!errors.x} helperText={errors.x} />
              <TextField label="Y Position (0-100)" name="y" type="number" fullWidth margin="normal" value={textBoxProps.y} onChange={handleChange} error={!!errors.y} helperText={errors.y} />
            </>
          )}

          <div className="flex justify-end mt-4">
            <Button onClick={onClose} aria-label="Cancel adding or editing the text box">Cancel</Button>
            <Button type="submit" color="primary" aria-label={isEdit ? "Save changes to text box" : "Add new text box"}>
              {isEdit ? 'Save' : 'Add'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default TextBoxModal