import React, { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import hljs from 'highlight.js';
import { Rnd } from 'react-rnd';

const RenderElement = ({ element, index, onEdit, onDelete, handleSaveElement, slideRef }) => {
  const [selected, setSelected] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 0, height: 0 });
  const elementRef = useRef(null);
  const tapTimeoutRef = useRef(null);
  const longPressTimeoutRef = useRef(null);

  const getParentDimensions = () => {
    if (slideRef && slideRef.current) {
      const rect = slideRef.current.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    }
    return { width: window.innerWidth, height: window.innerHeight };
  };

  useEffect(() => {
    const parentDimensions = getParentDimensions();
    setPosition({
      x: (element.x / 100) * parentDimensions.width,
      y: (element.y / 100) * parentDimensions.height,
    });
    setSize({
      width: (element.width / 100) * parentDimensions.width,
      height: (element.height / 100) * parentDimensions.height,
    });
  }, []);

  const commonStyle = {
    zIndex: index + 1,
  };

  const handleClick = (e) => {
    e.stopPropagation();
    setSelected(true);
  };

  useEffect(() => {
    document.addEventListener('mousedown', () => { setSelected(false); });
    return () => {
      document.removeEventListener('mousedown', () => { setSelected(false); });
    };
  }, []);

  const handleDoubleClick = () => {
    onEdit(index, element.type);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onDelete(index);
  };

  const handleDragStop = (e, d) => {
    setPosition({ x: d.x, y: d.y });
    handleSaveElement(
      {
        ...element,
        x: (d.x / getParentDimensions().width) * 100,
        y: (d.y / getParentDimensions().height) * 100,
      },
      index
    );
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    // Parameters that aren't used are provided by react-rnd and may be useful in certain scenarios
    const newWidth = ref.offsetWidth;
    const newHeight = ref.offsetHeight;
    setSize({ width: newWidth, height: newHeight });
    setPosition({ x: position.x, y: position.y });

    handleSaveElement(
      {
        ...element,
        x: (position.x / getParentDimensions().width) * 100,
        y: (position.y / getParentDimensions().height) * 100,
        width: (newWidth / getParentDimensions().width) * 100,
        height: (newHeight / getParentDimensions().height) * 100,
      },
      index
    );
  };

    // Touch events for mobile
    const handleTouchStart = (e) => {
      // Start a timeout for long press (right-click)
      longPressTimeoutRef.current = setTimeout(() => {
        handleContextMenu(e);
      }, 3000);
  
      // Detect double-tap
      if (tapTimeoutRef.current) {
        clearTimeout(tapTimeoutRef.current);
        tapTimeoutRef.current = null;
        handleDoubleClick();
      } else {
        // Otherwise, it's a single tap, set a timeout to recognize a double-tap
        tapTimeoutRef.current = setTimeout(() => {
          handleClick(e);
          tapTimeoutRef.current = null;
        }, 300); // 300 ms delay to detect double-tap
      }
    };
  
    const handleTouchEnd = () => {
      // Clear the long-press timeout if touch ends before it triggers
      if (longPressTimeoutRef.current) {
        clearTimeout(longPressTimeoutRef.current);
        longPressTimeoutRef.current = null;
      }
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
            position={position}
            size={size}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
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
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}      
            ref={elementRef}
          >
            {element.text}
            {renderCornerMarkers()}
          </Rnd>
        );

      case 'image':
        return (
          <Rnd
            position={position}
            size={size}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            bounds="parent"
            style={{
              ...commonStyle,
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}   
            ref={elementRef}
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
            position={position}
            size={size}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            bounds="parent"
            style={{
              ...commonStyle,
              border: '10px solid #D3D3D3',
              cursor: 'move',
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}   
            ref={elementRef}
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
            position={position}
            size={size}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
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
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}   
            ref={elementRef}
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
