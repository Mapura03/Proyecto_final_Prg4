import React from 'react';

const StatsPanel = ({ stats, darkMode }) => {
  const statCardStyle = (color) => ({
    backgroundColor: darkMode ? '#2a2a3e' : '#fff',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
    border: `1px solid ${darkMode ? '#333' : '#e0e0e0'}`,
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'default'
  });

  const statLabelStyle = {
    fontSize: '12px',
    color: darkMode ? '#aaa' : '#666',
    marginBottom: '8px',
    fontWeight: 'bold',
    letterSpacing: '0.5px'
  };

  const statValueStyle = (color) => ({
    fontSize: '32px',
    fontWeight: 'bold',
    color: color,
    lineHeight: '1'
  });

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = darkMode 
      ? '0 8px 16px rgba(0, 0, 0, 0.3)' 
      : '0 8px 16px rgba(0, 0, 0, 0.1)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '15px',
      marginBottom: '20px'
    }}>
      {/* Total de jugadores */}
      <div 
        style={statCardStyle('#ff9500')}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div style={statLabelStyle}>
          👥 JUGADORES EN TABLA
        </div>
        <div style={statValueStyle('#ff9500')}>
          {stats.total}
        </div>
      </div>

      {/* Promedio de puntos */}
      <div 
        style={statCardStyle('#4fc3f7')}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div style={statLabelStyle}>
          🏀 PROMEDIO DE PUNTOS
        </div>
        <div style={statValueStyle('#4fc3f7')}>
          {stats.avgPoints}
        </div>
        <div style={{ 
          fontSize: '11px', 
          color: darkMode ? '#666' : '#999', 
          marginTop: '5px' 
        }}>
          pts por jugador
        </div>
      </div>

      {/* Promedio de rebotes */}
      <div 
        style={statCardStyle('#66bb6a')}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div style={statLabelStyle}>
          🔄 PROMEDIO DE REBOTES
        </div>
        <div style={statValueStyle('#66bb6a')}>
          {stats.avgRebounds}
        </div>
        <div style={{ 
          fontSize: '11px', 
          color: darkMode ? '#666' : '#999', 
          marginTop: '5px' 
        }}>
          reb por jugador
        </div>
      </div>

      {/* Máximo anotador */}
      <div 
        style={statCardStyle('#ffa726')}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div style={statLabelStyle}>
          ⭐ MÁXIMO ANOTADOR
        </div>
        {stats.topScorer ? (
          <>
            <div style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#ff9500',
              marginBottom: '5px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {stats.topScorer.name}
            </div>
            <div style={{ 
              fontSize: '24px', 
              fontWeight: 'bold',
              color: '#ffa726'
            }}>
              {stats.topScorer.points} pts
            </div>
            <div style={{ 
              fontSize: '11px', 
              color: darkMode ? '#666' : '#999', 
              marginTop: '5px' 
            }}>
              #{stats.topScorer.number} • {stats.topScorer.position}
            </div>
          </>
        ) : (
          <div style={{ 
            fontSize: '16px', 
            color: darkMode ? '#666' : '#999' 
          }}>
            N/A
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsPanel;