import React from 'react';

const SearchHistory = ({ history, onSelectSearch, onClearHistory, darkMode }) => {
  if (history.length === 0) return null;

  return (
    <div style={{ marginBottom: '15px' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '10px' 
      }}>
        <span style={{ 
          color: darkMode ? '#aaa' : '#666', 
          fontSize: '12px',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}>
          📜 HISTORIAL DE BÚSQUEDA
        </span>
        <button
          onClick={onClearHistory}
          style={{
            padding: '6px 12px',
            backgroundColor: '#ff5555',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 'bold',
            transition: 'all 0.2s',
            boxShadow: '0 2px 4px rgba(255, 85, 85, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#ff3333';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 8px rgba(255, 85, 85, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#ff5555';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 2px 4px rgba(255, 85, 85, 0.3)';
          }}
        >
          🗑️ Limpiar
        </button>
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        flexWrap: 'wrap' 
      }}>
        {history.map((term, idx) => (
          <button
            key={idx}
            onClick={() => onSelectSearch(term)}
            style={{
              padding: '8px 14px',
              backgroundColor: darkMode ? '#2a2a3e' : '#f5f5f5',
              color: '#ff9500',
              border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#ff9500';
              e.target.style.color = '#fff';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 8px rgba(255, 149, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = darkMode ? '#2a2a3e' : '#f5f5f5';
              e.target.style.color = '#ff9500';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <span style={{ fontSize: '12px' }}>🔍</span>
            {term}
          </button>
        ))}
      </div>
      
      <div style={{
        marginTop: '8px',
        fontSize: '11px',
        color: darkMode ? '#666' : '#999',
        fontStyle: 'italic'
      }}>
        💡 Haz clic en cualquier término para buscarlo nuevamente
      </div>
    </div>
  );
};

export default SearchHistory;