import React, { useState, useEffect } from 'react';

const ColorBlock = () => {
  const [color, setColor] = useState('#808080');

  const generateRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, '0');
    setColor(randomHex);
  };

  useEffect(() => {
    console.log(`Новий згенерований колір: ${color}`);
  }, [color]);

  const blockStyle = {
    width: '250px',
    height: '250px',
    backgroundColor: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '20px auto',
    borderRadius: '15px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    color: '#fff',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textShadow: '1px 1px 5px rgba(0,0,0,0.5)',
    fontFamily: 'monospace'
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <div style={blockStyle}>
        {color.toUpperCase()}
      </div>
      
      <button 
        onClick={generateRandomColor}
        style={{
          padding: '12px 24px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: '#282c34',
          color: 'white',
          border: '2px solid white',
          borderRadius: '8px',
          transition: 'transform 0.1s'
        }}
        onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
        onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
      >
        Згенерувати колір
      </button>
    </div>
  );
};

export default ColorBlock;