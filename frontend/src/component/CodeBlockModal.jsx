import React from 'react';
import { Modal, TextField, Button, MenuItem } from '@mui/material';

const CodeBlockModal = ({ open, onClose, onSave, codeBlockProps, setCodeBlockProps, isEdit }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCodeBlockProps((prev) => ({
      ...prev,
      [name]: name === 'fontSize' ? parseFloat(value) : value,
      type: prev.type || 'code'
    }));
  };

  const handleSave = () => {
    onSave(codeBlockProps);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-4 bg-white rounded shadow-lg max-w-md mx-auto mt-20">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Code Block' : 'Add Code Block'}</h2>
        <TextField
          label="Width (%)"
          name="width"
          type="number"
          fullWidth
          margin="normal"
          value={codeBlockProps.width}
          onChange={handleChange}
        />
        <TextField
          label="Height (%)"
          name="height"
          type="number"
          fullWidth
          margin="normal"
          value={codeBlockProps.height}
          onChange={handleChange}
        />
        <TextField
          label="Font Size (em)"
          name="fontSize"
          type="number"
          fullWidth
          margin="normal"
          value={codeBlockProps.fontSize}
          onChange={handleChange}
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
          style={{ whiteSpace: 'pre' }} // Preserve whitespace
        />
        {isEdit && (
          <>
            <TextField label="X Position (0-100)" name="x" type="number" fullWidth margin="normal" value={codeBlockProps.x} onChange={handleChange} />
            <TextField label="Y Position (0-100)" name="y" type="number" fullWidth margin="normal" value={codeBlockProps.y} onChange={handleChange} />
          </>
        )}

        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} color="primary">
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CodeBlockModal;