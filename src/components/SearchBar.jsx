import React from 'react';

const SearchBar = ({ value, onChange, onClear, resultsCount, darkMode }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escribe un nombre o equipo..."
          style={{
            width: '100%',
            padding: '12px 40px 12px 40px',
            fontSize: '15px',
            border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
            borderRadius: '8px',
            backgroundColor: darkMode ? '#2a2a3e' : '#fff',
            color: darkMode ? '#fff' : '#000',
            outline: 'none',
            transition: 'all 0.3s',
            boxSizing: 'border-box'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#ff9500';
            e.target.style.boxShadow = '0 0 0 3px rgba(255, 149, 0, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = darkMode ? '#444' : '#ddd';
            e.target.style.boxShadow = 'none';
          }}
        />
        
        {/* Icono de búsqueda */}
        <span 
          style={{ 
            position: 'absolute', 
            left: '12px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            color: '#ff9500',
            fontSize: '18px',
            pointerEvents: 'none'
          }}
        >
          🔍
        </span>
        
        {/* Botón para limpiar */}
        {value && (
          <button
            onClick={onClear}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: darkMode ? '#fff' : '#666',
              cursor: 'pointer',
              fontSize: '18px',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = darkMode ? '#444' : '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            ✕
          </button>
        )}
      </div>
      
      {/* Contador de resultados */}
      {value && (
        <div 
          style={{ 
            marginTop: '8px', 
            color: darkMode ? '#aaa' : '#666', 
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {resultsCount === 0 ? (
            <span style={{ color: '#ff5555' }}>
              ❌ No se encontraron resultados
            </span>
          ) : (
            <span style={{ color: '#66bb6a' }}>
              ✓ Mostrando {resultsCount} resultado{resultsCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;