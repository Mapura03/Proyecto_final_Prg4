import React from 'react';

const Modal = ({ isOpen, onClose, player, darkMode }) => {
  if (!isOpen || !player) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        animation: 'fadeIn 0.3s ease'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: darkMode ? '#2a2a3e' : '#ffffff',
          borderRadius: '12px',
          padding: '30px',
          maxWidth: '500px',
          width: '90%',
          position: 'relative',
          color: darkMode ? '#fff' : '#000',
          animation: 'slideIn 0.3s ease',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            color: darkMode ? '#fff' : '#000',
            fontSize: '24px',
            cursor: 'pointer',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = darkMode ? '#444' : '#f0f0f0'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          ✕
        </button>
        
        <h2 style={{ 
          marginTop: 0, 
          color: '#ff9500',
          fontSize: '28px',
          marginBottom: '20px'
        }}>
          #{player.number} {player.name}
        </h2>
        
        <div style={{ 
          marginTop: '20px',
          display: 'grid',
          gap: '15px'
        }}>
          <div style={{
            padding: '15px',
            backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
            borderRadius: '8px'
          }}>
            <strong style={{ color: '#ff9500' }}>Equipo:</strong>
            <div style={{ marginTop: '5px', fontSize: '16px' }}>{player.team}</div>
          </div>
          
          <div style={{
            padding: '15px',
            backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
            borderRadius: '8px'
          }}>
            <strong style={{ color: '#ff9500' }}>Posición:</strong>
            <div style={{ marginTop: '5px', fontSize: '16px' }}>{player.position}</div>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px'
          }}>
            <div style={{
              padding: '15px',
              backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#4fc3f7', display: 'block', marginBottom: '8px' }}>Puntos</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{player.points}</div>
            </div>
            
            <div style={{
              padding: '15px',
              backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#66bb6a', display: 'block', marginBottom: '8px' }}>Rebotes</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{player.rebounds}</div>
            </div>
            
            <div style={{
              padding: '15px',
              backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#ffa726', display: 'block', marginBottom: '8px' }}>Asistencias</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{player.assists}</div>
            </div>
            
            <div style={{
              padding: '15px',
              backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#ff9500', display: 'block', marginBottom: '8px' }}>Eficiencia</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{player.efficiency}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;