import React, { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import hljs from 'highlight.js';
import { Rnd } from 'react-rnd';

const RenderElement = ({ element, index, onEdit, onDelete, handleSaveElement }) => {
  const [selected, setSelected] = useState(false);

  const commonStyle = {
    zIndex: index + 1,
  };

  const handleClick = (e) => {
    e.stopPropagation();
    setSelected(true);
  };

  const handleOutsideClick = (e) => {
    setSelected(false);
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

  const handleSave = (x, y, width, height) => {
    console.log(x, y, width, height)
    handleSaveElement(
      {
        ...element,
        x: (x / window.innerWidth) * 100,
        y: (y / window.innerHeight) * 100,
        width: (width / window.innerWidth) * 100,
        height: (height / window.innerHeight) * 100,
      },
      index
    );
    console.log(x, y, width, height)
  };

  const renderCornerMarkers = () => {
    if (!selected) return null;
    return (
      <>
        <div style={{ ...cornerMarkerStyle, 
        top: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
        left: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
        }} />

        <div style={{ ...cornerMarkerStyle, 
          top: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
          right: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
        }} />

        <div style={{ ...cornerMarkerStyle, 
          bottom: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
          left: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px',      
        }} />

        <div style={{ ...cornerMarkerStyle, 
          bottom: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px', 
          right: element.type === 'textBox' || element.type === 'code' ? '0px' : '-5px',      
        }} />
      </>
    );
  };

  const cornerMarkerStyle = {
    position: 'absolute',
    width: '5px',
    height: '5px',
    backgroundColor: 'black',
  };

  const renderContent = () => {
    switch (element.type) {
      case 'textBox':
        return (
          <Rnd
            default={{
              x: (element.x / 100) * window.innerWidth,
              y: (element.y / 100) * window.innerHeight,
              width: `${element.width}%`,
              height: `${element.height}%`,
            }}
            bounds="parent"
            style={{
              ...commonStyle,
              fontSize: `${element.fontSize}em`,
              color: element.color,
              border: '1px solid lightgrey',
              overflow: 'hidden',
              wordWrap: 'break-word',
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onDragStop={(e, d) => handleSave(d.x, d.y, element.width, element.height)}
            onResizeStop={(e, direction, ref, delta, position) => {
              handleSave(position.x, position.y, ref.offsetWidth, ref.offsetHeight);
            }}
          >
            {element.text}
            {renderCornerMarkers()}
          </Rnd>
        );

      case 'image':
        return (
          <Rnd
            default={{
              x: (element.x / 100) * window.innerWidth,
              y: (element.y / 100) * window.innerHeight,
              width: `${element.width}%`,
              height: `${element.height}%`,
            }}
            bounds="parent"
            style={{
              ...commonStyle,
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onDragStop={(e, d) => handleSave(d.x, d.y, element.width, element.height)}
            onResizeStop={(e, direction, ref, delta, position) => {
              handleSave(position.x, position.y, ref.offsetWidth, ref.offsetHeight);
            }}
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
            {renderCornerMarkers()}
          </Rnd>
        );

      case 'video':
        return (
          <Rnd
            default={{
              x: (element.x / 100) * window.innerWidth,
              y: (element.y / 100) * window.innerHeight,
              width: `${element.width}%`,
              height: `${element.height}%`,
            }}
            bounds="parent"
            style={{
              ...commonStyle,
              border: '10px solid #D3D3D3',
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onDragStop={(e, d) => handleSave(d.x, d.y, element.width, element.height)}
            onResizeStop={(e, direction, ref, delta, position) => {
              handleSave(position.x, position.y, ref.offsetWidth, ref.offsetHeight);
            }}
          >
            <iframe
              src={`${element.url}${element.autoplay ? (element.url.includes('?') ? '&' : '?') + 'autoplay=1' : ''}`}
              style={{ width: '100%', height: '100%' }}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            {renderCornerMarkers()}
          </Rnd>
        );

      case 'code':
        const detectedLanguage = hljs.highlightAuto(element.code).language || 'plaintext';
        return (
          <Rnd
            default={{
              x: (element.x / 100) * window.innerWidth,
              y: (element.y / 100) * window.innerHeight,
              width: `${element.width}%`,
              height: `${element.height}%`,
            }}
            bounds="parent"
            style={{
              ...commonStyle,
              overflow: 'auto',
              border: '1px solid lightgrey',
              fontSize: `${element.fontSize}em`,
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onDragStop={(e, d) => handleSave(d.x, d.y, element.width, element.height)}
            onResizeStop={(e, direction, ref, delta, position) => {
              handleSave(position.x, position.y, ref.offsetWidth, ref.offsetHeight);
            }}
          >
            <SyntaxHighlighter language={detectedLanguage} style={solarizedlight} showLineNumbers wrapLongLines>
              {element.code}
            </SyntaxHighlighter>
            {renderCornerMarkers()}
          </Rnd>
        );

      default:
        return null;
    }
  };

  return renderContent();
};

export default React.memo(RenderElement);