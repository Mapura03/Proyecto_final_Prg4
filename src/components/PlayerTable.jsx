import React from 'react';
import PlayerRow from './PlayerRow';

const PlayerTable = ({ 
  players, 
  onRowClick, 
  onSort, 
  sortConfig, 
  darkMode, 
  rowColors,
  favorites,
  onToggleFavorite
}) => {
  const getSortIcon = (key) => {
    if (sortConfig.key !== key || sortConfig.direction === 'none') return '';
    return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
  };

  const thStyle = {
    padding: '12px',
    textAlign: 'left',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    userSelect: 'none',
    backgroundColor: darkMode ? '#0f3460' : '#e0e0e0',
    color: darkMode ? '#fff' : '#000',
    transition: 'background-color 0.2s',
    whiteSpace: 'nowrap'
  };

  const headerHoverStyle = (e, isHovering) => {
    if (isHovering) {
      e.target.style.backgroundColor = darkMode ? '#1a4d7a' : '#d0d0d0';
    } else {
      e.target.style.backgroundColor = darkMode ? '#0f3460' : '#e0e0e0';
    }
  };

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse',
        backgroundColor: darkMode ? '#16213e' : '#fff'
      }}>
        <thead>
          <tr>
            <th style={{...thStyle, cursor: 'default'}}>
              FAV ⭐
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('number')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              #{getSortIcon('number')}
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('name')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              JUGADOR{getSortIcon('name')}
            </th>
            <th style={{...thStyle, cursor: 'default'}}>
              EQUIPO
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('position')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              POSICIÓN{getSortIcon('position')}
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('points')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              PTS{getSortIcon('points')}
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('rebounds')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              REB{getSortIcon('rebounds')}
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('assists')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              AST{getSortIcon('assists')}
            </th>
            <th 
              style={thStyle}
              onClick={() => onSort('efficiency')}
              onMouseEnter={(e) => headerHoverStyle(e, true)}
              onMouseLeave={(e) => headerHoverStyle(e, false)}
            >
              EFICIENCIA{getSortIcon('efficiency')}
            </th>
          </tr>
        </thead>
        <tbody>
          {players.length === 0 ? (
            <tr>
              <td 
                colSpan="9" 
                style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: darkMode ? '#aaa' : '#666',
                  fontSize: '16px'
                }}
              >
                No se encontraron jugadores que coincidan con tu búsqueda 🔍
              </td>
            </tr>
          ) : (
            players.map((player, idx) => (
              <PlayerRow
                key={player.id}
                player={player}
                index={idx}
                onClick={() => onRowClick(player)}
                isFavorite={favorites.includes(player.id)}
                onToggleFavorite={onToggleFavorite}
                darkMode={darkMode}
                colorClass={rowColors}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PlayerTable;