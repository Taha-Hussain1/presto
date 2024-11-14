import React from 'react';

const RenderElement = ({ element, index, onEdit, onDelete }) => {
  const commonStyle = {
    position: 'absolute',
    top: `${element.y}%`,
    left: `${element.x}%`,
    zIndex: index + 1, // Unified zIndex across all types
  };

  const handleDoubleClick = () => {
    onEdit(element.internalIndex, element.source); // Pass the internal index and source for editing
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    console.log(index)
    console.log(element.internalIndex)
    onDelete(element.internalIndex, element.source); // Pass the internal index and source for deleting
  };

  switch (element.type) {
    case 'textBox':
      return (
        <div
          style={{
            ...commonStyle,
            width: `${element.width}%`,
            height: `${element.height}%`,
            fontSize: `${element.fontSize}em`,
            color: element.color,
            border: '1px solid lightgrey',
            overflow: 'hidden',
            wordWrap: 'break-word',
          }}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        >
          {element.text}
        </div>
      );
      
    case 'image':
      return (
        <img
          src={element.url}
          alt={element.alt}
          style={{
            ...commonStyle,
            width: `${element.width}%`,
            height: `${element.height}%`,
          }}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        />
      );

    default:
      return null;
  }
};

export default React.memo(RenderElement);
