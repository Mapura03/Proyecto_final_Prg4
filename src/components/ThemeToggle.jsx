import React from 'react';

const ThemeToggle = ({ darkMode, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      style={{
        padding: '12px 24px',
        backgroundColor: darkMode ? '#ff9500' : '#4a4a6e',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.3s',
        boxShadow: darkMode 
          ? '0 4px 12px rgba(255, 149, 0, 0.3)' 
          : '0 4px 12px rgba(74, 74, 110, 0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = darkMode 
          ? '0 6px 16px rgba(255, 149, 0, 0.4)' 
          : '0 6px 16px rgba(74, 74, 110, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = darkMode 
          ? '0 4px 12px rgba(255, 149, 0, 0.3)' 
          : '0 4px 12px rgba(74, 74, 110, 0.3)';
      }}
    >
      <span style={{ fontSize: '18px' }}>
        {darkMode ? '☀️' : '🌙'}
      </span>
      <span>
        {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
      </span>
    </button>
  );
};

export default ThemeToggle;