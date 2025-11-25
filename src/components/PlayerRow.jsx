import React from 'react';

const PlayerRow = ({ 
  player, 
  index, 
  onClick, 
  isFavorite, 
  onToggleFavorite, 
  darkMode, 
  colorClass 
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const getRowColor = () => {
    if (isHovered) return darkMode ? '#2a2a3e' : '#f0f0f0';
    if (colorClass === 'par' && index % 2 === 0) return darkMode ? '#1e3a5f' : '#e3f2fd';
    if (colorClass === 'impar' && index % 2 !== 0) return darkMode ? '#3a2a1e' : '#fff3e0';
    return 'transparent';
  };

  const tdStyle = {
    padding: '12px',
    borderBottom: `1px solid ${darkMode ? '#333' : '#e0e0e0'}`,
    fontSize: '14px',
    transition: 'background-color 0.2s'
  };

  return (
    <tr
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: getRowColor(),
        cursor: 'pointer',
        transition: 'background-color 0.2s'
      }}
    >
      {/* Columna de Favorito */}
      <td style={tdStyle}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(player.id);
          }}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            color: isFavorite ? '#ff9500' : '#555',
            transition: 'transform 0.2s, color 0.2s',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
          }}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </td>

      {/* Número */}
      <td style={{...tdStyle, fontWeight: 'bold', color: '#ff9500'}}>
        {player.number}
      </td>

      {/* Nombre */}
      <td style={{...tdStyle, fontWeight: '500'}}>
        {player.name}
      </td>

      {/* Equipo */}
      <td style={tdStyle}>
        {player.team}
      </td>

      {/* Posición */}
      <td style={tdStyle}>
        <span style={{
          padding: '4px 8px',
          backgroundColor: darkMode ? '#1a1a2e' : '#f0f0f0',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: '500'
        }}>
          {player.position}
        </span>
      </td>

      {/* Puntos */}
      <td style={{...tdStyle, fontWeight: 'bold', color: '#4fc3f7'}}>
        {player.points}
      </td>

      {/* Rebotes */}
      <td style={{...tdStyle, fontWeight: 'bold', color: '#66bb6a'}}>
        {player.rebounds}
      </td>

      {/* Asistencias */}
      <td style={{...tdStyle, fontWeight: 'bold', color: '#ffa726'}}>
        {player.assists}
      </td>

      {/* Eficiencia */}
      <td style={{...tdStyle, fontWeight: 'bold', color: '#ff9500'}}>
        {player.efficiency}
      </td>
    </tr>
  );
};

export default PlayerRow;