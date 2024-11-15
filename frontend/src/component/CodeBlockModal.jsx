import { React, useState } from 'react';
import { Modal, TextField, Button, MenuItem } from '@mui/material';

const CodeBlockModal = ({ open, onClose, onSave, codeBlockProps, setCodeBlockProps, isEdit }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCodeBlockProps((prev) => ({
      ...prev,
      [name]: name === 'fontSize' ? parseFloat(value) : value,
      type: prev.type || 'code'
    }));
  };

  const validateFields = () => {
    const newErrors = {};

    // Width and Height Validation
    if (codeBlockProps.width < 0 || codeBlockProps.width > 100) {
      newErrors.width = 'Width must be between 0 and 100.';
    }
    if (codeBlockProps.height < 0 || codeBlockProps.height > 100) {
      newErrors.height = 'Height must be between 0 and 100.';
    }

    // X and Y Position Validation (only for editing)
    if (isEdit) {
      if (codeBlockProps.x < 0 || codeBlockProps.x > 100) {
        newErrors.x = 'X Position must be between 0 and 100.';
      }
      if (codeBlockProps.y < 0 || codeBlockProps.y > 100) {
        newErrors.y = 'Y Position must be between 0 and 100.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateFields()) {
      onSave(codeBlockProps);
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="codeblock-modal-title"
      aria-describedby="codeblock-modal-description"
      aria-modal="true"
    >
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 id="codeblock-modal-title" className="text-xl font-bold mb-4">
          {isEdit ? 'Edit Code Block' : 'Add Code Block'}
        </h2>
        <p id="codeblock-modal-description" className="sr-only">
          {isEdit
            ? 'Edit the properties of the code block, such as width, height, font size, position, and code content.'
            : 'Add a new code block with properties like width, height, font size, and code content.'}
        </p>    
        <form onSubmit={(e) => e.preventDefault()}>

          <TextField
            label="Width (%)"
            name="width"
            type="number"
            fullWidth
            margin="normal"
            value={codeBlockProps.width}
            onChange={handleChange}
            error={!!errors.width}
            helperText={errors.width}
            aria-label="Code block width as a percentage"
          />
          <TextField
            label="Height (%)"
            name="height"
            type="number"
            fullWidth
            margin="normal"
            value={codeBlockProps.height}
            onChange={handleChange}
            error={!!errors.height}
            helperText={errors.height}
            aria-label="Code block height as a percentage"
          />
          <TextField
            label="Font Size (em)"
            name="fontSize"
            type="number"
            fullWidth
            margin="normal"
            value={codeBlockProps.fontSize}
            onChange={handleChange}
            aria-label="Font size in em units for the code block"
          />
          <TextField
            label="Code"
            name="code"
            fullWidth
            margin="normal"
            multiline
            minRows={4}
            value={codeBlockProps.code}
            onChange={handleChange}
            aria-label="Code content"
            style={{ whiteSpace: 'pre' }} // Preserve whitespace for code formatting
          />
          {isEdit && (
            <>
              <TextField
                label="X Position (0-100)"
                name="x"
                type="number"
                fullWidth
                margin="normal"
                value={codeBlockProps.x}
                onChange={handleChange}
                error={!!errors.x}
                helperText={errors.x}
                aria-label="X position of the code block as a percentage"
              />
              <TextField
                label="Y Position (0-100)"
                name="y"
                type="number"
                fullWidth
                margin="normal"
                value={codeBlockProps.y}
                onChange={handleChange}
                error={!!errors.y}
                helperText={errors.y}
                aria-label="Y position of the code block as a percentage"
              />
            </>
          )}

          <div className="flex justify-end mt-4">
            <Button onClick={onClose} aria-label="Cancel code block addition or edit">Cancel</Button>
            <Button onClick={handleSave} color="primary" aria-label={isEdit ? "Save changes to code block" : "Add new code block"}>
              {isEdit ? 'Save' : 'Add'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default CodeBlockModal;