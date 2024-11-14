import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import hljs from 'highlight.js';



const RenderElement = ({ element, index, onEdit, onDelete }) => {
  const commonStyle = {
    position: 'absolute',
    top: `${element.y}%`,
    left: `${element.x}%`,
    zIndex: index + 1, // Unified zIndex across all types
  };

  const handleDoubleClick = () => {
    onEdit(index, element.type); // Pass index and element type for editing
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onDelete(index); // Pass the index to delete the element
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
    
    case 'video':
      return (
        <div
          style={{
            border: '5px solid lightblue', // Border for edit indication
            boxSizing: 'border-box',         // Ensures the border doesn’t alter the size
            width: `${element.width}%`,
            height: `${element.height}%`,
            position: 'absolute',
            top: `${element.y}%`,
            left: `${element.x}%`,
            zIndex: index
          }}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        >
          <iframe
            src={`${element.url}${element.autoplay ? (element.url.includes('?') ? '&' : '?') + 'autoplay=1' : ''}`}
            style={{
              ...commonStyle,
              width: '100%',  
              height: '100%',        
            }}
            allow="autoplay; encrypted-media"
            allowFullScreen          
          />
        </div>
      )

    case 'code':
      const detectedLanguage = hljs.highlightAuto(element.code).language || 'plaintext';
      return (
        <div
          style={{
            ...commonStyle,
            width: `${element.width}%`,
            height: `${element.height}%`,
            overflow: 'auto',
            border: '1px solid lightgrey',
            overflow: 'hidden',
            wordWrap: 'break-word',
            fontSize: `${element.fontSize}em`,
          }}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        >
          <SyntaxHighlighter language={detectedLanguage} style={solarizedlight} showLineNumbers wrapLongLines>
            {element.code}
          </SyntaxHighlighter>
        </div>
      );
    
    default:
      return null;
  }
};

export default React.memo(RenderElement);
