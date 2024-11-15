import React, { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import hljs from 'highlight.js';

const RenderElement = ({ element, index, onEdit, onDelete, handleSaveElement, slideRef }) => {
  const [selected, setSelected] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: element.x, y: element.y });
  const elementRef = useRef(null);
  let newPosX; let newPosY;
  const startDragPosition = useRef({ x: 0, y: 0 });

  const commonStyle = {
    position: 'absolute',
    top: `${position.y}%`,
    left: `${position.x}%`,
    zIndex: index + 1,
  };

  const handleClick = (e) => {
    e.stopPropagation();
    setSelected(true);
  };

  const handleOutsideClick = (e) => {
    if (elementRef.current && !elementRef.current.contains(e.target)) {
      setSelected(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleDoubleClick = () => {
    onEdit(index, element.type);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onDelete(index);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    const slideRect = slideRef.current.getBoundingClientRect();
    startDragPosition.current = {
      x: e.clientX - slideRect.left - (position.x / 100) * slideRect.width,
      y: e.clientY - slideRect.top - (position.y / 100) * slideRect.height,
    };
    e.stopPropagation();
  };

  const handleMouseMove = (e) => {
    if (isDragging && slideRef.current) {
      const slideRect = slideRef.current.getBoundingClientRect();

      let newX = ((e.clientX - slideRect.left - startDragPosition.current.x) / slideRect.width) * 100;
      let newY = ((e.clientY - slideRect.top - startDragPosition.current.y) / slideRect.height) * 100;

      const elementWidthPercent = (elementRef.current.offsetWidth / slideRect.width) * 100;
      const elementHeightPercent = (elementRef.current.offsetHeight / slideRect.height) * 100;

      newX = Math.max(0, Math.min(newX, 100 - elementWidthPercent));
      newY = Math.max(0, Math.min(newY, 100 - elementHeightPercent));

      setPosition({ x: newX, y: newY });
      newPosX = newX;  newPosY = newY;
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      handleSave ({
        ...element,
        x: newPosX,
        y: newPosY,
      })
    }
  };

  const handleSave = (updatedProps) => {
    handleSaveElement(updatedProps, index); // Pass the index directly here
  };

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const renderCornerBoxes = () => (
    <>
      {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((position) => (
        <div
          key={position}
          style={{
            position: 'absolute',
            width: '5px',
            height: '5px',
            backgroundColor: 'black',
            ...cornerBoxStyles[position],
          }}
        />
      ))}
    </>
  );

  const cornerBoxStyles = {
    topLeft: { 
      top: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      left: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      cursor: 'nwse-resize' 
    },
    topRight: { 
      top: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      right: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      cursor: 'nesw-resize' 
    },
    bottomLeft: { 
      bottom: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      left: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      cursor: 'nesw-resize' 
    },
    bottomRight: { 
      bottom: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      right: element.type === 'textBox' || element.type === 'code' ? '0px' : '-3px', 
      cursor: 'nwse-resize' 
    },
  };

  const renderContent = () => {
    switch (element.type) {
      case 'textBox':
        return (
          <div
            ref={elementRef}
            style={{
              ...commonStyle,
              width: `${element.width}%`,
              height: `${element.height}%`,
              fontSize: `${element.fontSize}em`,
              color: element.color,
              border: '1px solid lightgrey',
              overflow: 'hidden',
              wordWrap: 'break-word',
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onMouseDown={handleMouseDown}
          >
            {element.text}
            {selected && renderCornerBoxes()}
          </div>
        );

      case 'image':
        return (
          <div
            ref={elementRef}
            style={{
              ...commonStyle,
              width: `${element.width}%`,
              height: `${element.height}%`,
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onMouseDown={handleMouseDown}
          >
            <img
              src={element.file}
              alt={element.alt}
              style={{
                width: '100%',
                height: '100%',
              }}
              onDragStart={(input) => input.preventDefault()}
            />
            {selected && renderCornerBoxes()}
          </div>
        );

      case 'video':
        return (
          <div
            ref={elementRef}
            style={{
              ...commonStyle,
              width: `${element.width}%`,
              height: `${element.height}%`,
              border: '5px solid lightblue',
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onMouseDown={handleMouseDown}
          >
            <iframe
              src={`${element.url}${element.autoplay ? (element.url.includes('?') ? '&' : '?') + 'autoplay=1' : ''}`}
              style={{ width: '100%', height: '100%' }}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            {selected && renderCornerBoxes()}
          </div>
        );

      case 'code':
        const detectedLanguage = hljs.highlightAuto(element.code).language || 'plaintext';
        return (
          <div
            ref={elementRef}
            style={{
              ...commonStyle,
              width: `${element.width}%`,
              height: `${element.height}%`,
              overflow: 'auto',
              border: '1px solid lightgrey',
              fontSize: `${element.fontSize}em`,
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onMouseDown={handleMouseDown}
          >
            <SyntaxHighlighter language={detectedLanguage} style={solarizedlight} showLineNumbers wrapLongLines>
              {element.code}
            </SyntaxHighlighter>
            {selected && renderCornerBoxes()}
          </div>
        );

      default:
        return null;
    }
  };

  return renderContent();
};

export default React.memo(RenderElement);
