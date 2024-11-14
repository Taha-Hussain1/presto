import React, { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import hljs from 'highlight.js';

const RenderElement = ({ element, index, onEdit, onDelete, onPositionChange }) => {
  const startDragPosition = useRef({ x: 0, y: 0 });

  const commonStyle = {
    position: 'absolute',
    top: `${position.y}%`,
    left: `${position.x}%`,
    zIndex: index + 1,
  };

  const handleDoubleClick = () => {
    onEdit(index, element.type);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onDelete(index);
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
              position: 'relative',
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
              position: 'relative',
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
