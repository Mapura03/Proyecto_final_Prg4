import React from 'react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  itemsPerPage, 
  onItemsPerPageChange, 
  totalItems,
  darkMode 
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const paginationButtonStyle = (disabled, isActive = false) => ({
    padding: '8px 14px',
    backgroundColor: isActive ? '#ff9500' : (disabled ? (darkMode ? '#1a1a2e' : '#e0e0e0') : (darkMode ? '#2a2a3e' : '#fff')),
    color: disabled ? '#555' : (isActive ? '#fff' : (darkMode ? '#fff' : '#000')),
    border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
    borderRadius: '6px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '14px',
    fontWeight: isActive ? 'bold' : 'normal',
    transition: 'all 0.2s',
    minWidth: '40px'
  });

  // Generar números de página visibles
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i);
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i);
        }
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginTop: '20px', 
      flexWrap: 'wrap', 
      gap: '15px',
      padding: '15px 0',
      borderTop: `1px solid ${darkMode ? '#333' : '#e0e0e0'}`
    }}>
      {/* Información de registros */}
      <div style={{ 
        color: darkMode ? '#aaa' : '#666', 
        fontSize: '14px',
        fontWeight: '500'
      }}>
        Mostrando {startItem}-{endItem} de {totalItems} registros
      </div>
      
      {/* Controles de paginación */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        alignItems: 'center', 
        flexWrap: 'wrap' 
      }}>
        {/* Selector de elementos por página */}
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          style={{
            padding: '8px 12px',
            backgroundColor: darkMode ? '#2a2a3e' : '#fff',
            color: darkMode ? '#fff' : '#000',
            border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            outline: 'none'
          }}
        >
          <option value={5}>5 por página</option>
          <option value={10}>10 por página</option>
          <option value={20}>20 por página</option>
        </select>
        
        {/* Botón Primera */}
        <button 
          onClick={() => onPageChange(1)} 
          disabled={currentPage === 1} 
          style={paginationButtonStyle(currentPage === 1)}
        >
          Primera
        </button>
        
        {/* Botón Anterior */}
        <button 
          onClick={() => onPageChange(currentPage - 1)} 
          disabled={currentPage === 1} 
          style={paginationButtonStyle(currentPage === 1)}
        >
          ← Anterior
        </button>
        
        {/* Números de página */}
        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={paginationButtonStyle(false, currentPage === page)}
          >
            {page}
          </button>
        ))}
        
        {/* Botón Siguiente */}
        <button 
          onClick={() => onPageChange(currentPage + 1)} 
          disabled={currentPage === totalPages} 
          style={paginationButtonStyle(currentPage === totalPages)}
        >
          Siguiente →
        </button>
        
        {/* Botón Última */}
        <button 
          onClick={() => onPageChange(totalPages)} 
          disabled={currentPage === totalPages} 
          style={paginationButtonStyle(currentPage === totalPages)}
        >
          Última
        </button>
      </div>
    </div>
  );
};

export default Pagination;