import React from 'react';

const MockQRCode = ({ value, size = 200 }) => {
  // Generate a deterministic pattern based on the input value
  const generatePattern = (value) => {
    const seed = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const pattern = [];
    
    // Create a 7x7 grid (typical QR code has positioning markers)
    for (let i = 0; i < 7; i++) {
      const row = [];
      for (let j = 0; j < 7; j++) {
        // Create positioning markers in corners (3x3)
        if ((i < 3 && j < 3) || (i < 3 && j >= 4) || (i >= 4 && j < 3)) {
          if (i === 1 && j === 1 || i === 1 && j === 5 || i === 5 && j === 1) {
            row.push(1); // Inner square of positioning markers
          } else if (i === 0 || i === 2 || i === 4 || i === 6 || j === 0 || j === 2 || j === 4 || j === 6) {
            row.push(1); // Outer frame of positioning markers
          } else {
            row.push(0);
          }
        } else {
          // Use the seed to generate a pseudo-random pattern for the data area
          const cellSeed = (seed + i * 7 + j) % 100;
          row.push(cellSeed % 2 === 0 ? 1 : 0);
        }
      }
      pattern.push(row);
    }
    return pattern;
  };

  const pattern = generatePattern(value);
  const cellSize = size / pattern.length;

  return (
    <div 
      className="inline-block border-4 border-gray-300 p-4 bg-white" 
      style={{ width: size + 32, height: size + 32 }}
    >
      <div style={{ width: size, height: size }}>
        {pattern.map((row, i) => (
          <div key={i} style={{ display: 'flex' }}>
            {row.map((cell, j) => (
              <div 
                key={j} 
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: cell ? 'black' : 'white'
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="text-center mt-2 text-xs text-gray-500">
        {value}
      </div>
    </div>
  );
};

export default MockQRCode;