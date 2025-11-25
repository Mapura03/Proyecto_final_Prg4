import React, { useState, useEffect, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import SearchHistory from './components/SearchHistory';
import StatsPanel from './components/StatsPanel';
import PlayerTable from './components/PlayerTable';
import Pagination from './components/Pagination';
import Modal from './components/Modal';
import ThemeToggle from './components/ThemeToggle';
import playersData from './data/players.json';
import './styles/main.css';
import './styles/App.css';

function App() {
  // Estados principales
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [history, setHistory] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'none' });
  const [darkMode, setDarkMode] = useState(true);
  const [rowColors, setRowColors] = useState('none');
  const [favorites, setFavorites] = useState([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // Debounce para búsqueda (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Guardar historial de búsquedas (últimas 5)
  useEffect(() => {
    if (debouncedSearch && debouncedSearch.length > 2) {
      setHistory((prev) => {
        const updated = [debouncedSearch, ...prev.filter((s) => s !== debouncedSearch)];
        return updated.slice(0, 5);
      });
    }
  }, [debouncedSearch]);

  // LocalStorage para modo oscuro
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      setDarkMode(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // LocalStorage para favoritos
  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Filtrar y ordenar jugadores
  const filteredPlayers = useMemo(() => {
    let result = playersData.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    // Filtrar solo favoritos si está activado
    if (showOnlyFavorites) {
      result = result.filter((p) => favorites.includes(p.id));
    }

    // Aplicar ordenamiento
    if (sortConfig.key && sortConfig.direction !== 'none') {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (sortConfig.direction === 'asc') {
          return aVal > bVal ? 1 : -1;
        }
        return aVal < bVal ? 1 : -1;
      });
    }

    return result;
  }, [debouncedSearch, sortConfig, showOnlyFavorites, favorites]);

  // Reset página cuando cambia el filtro
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, showOnlyFavorites]);

  // Paginación
  const totalPages = Math.ceil(filteredPlayers.length / itemsPerPage);
  const paginatedPlayers = filteredPlayers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Estadísticas con useMemo
  const stats = useMemo(() => {
    return {
      total: filteredPlayers.length,
      avgPoints: (
        filteredPlayers.reduce((acc, p) => acc + p.points, 0) / filteredPlayers.length || 0
      ).toFixed(1),
      avgRebounds: (
        filteredPlayers.reduce((acc, p) => acc + p.rebounds, 0) / filteredPlayers.length || 0
      ).toFixed(1),
      topScorer: filteredPlayers.reduce(
        (max, p) => (p.points > (max?.points || 0) ? p : max),
        null
      ),
    };
  }, [filteredPlayers]);

  // Manejadores de eventos
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, direction: 'asc' };
      if (prev.direction === 'asc') return { key, direction: 'desc' };
      return { key: null, direction: 'none' };
    });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const handleSearchClear = () => {
    setSearch('');
    setDebouncedSearch('');
  };

  const handleSearchSelect = (term) => {
    setSearch(term);
    setDebouncedSearch(term);
  };

  const handleHistoryClear = () => {
    setHistory([]);
  };

  return (
    <div
      className={`app-container ${darkMode ? 'dark' : 'light'}`}
      style={{
        minHeight: '100vh',
        backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5',
        color: darkMode ? '#fff' : '#000',
        padding: '20px',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Estilos de animación */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(-50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      <div className="app-content" style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div className="app-header">
          <div className="app-header__title-section">
            <div className="app-header__breadcrumb">TOP CLUB / BASKETBALL</div>
            <h1 className="app-header__title">Central de Rendimiento</h1>
            <p className="app-header__subtitle">
              Administra convocatorias, analiza métricas clave y mantén la intensidad de juego en cada partido.
            </p>
          </div>
          <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>

        {/* Panel de estadísticas */}
        <StatsPanel stats={stats} darkMode={darkMode} />

        {/* Tarjeta principal */}
        <div
          className={`content-card ${darkMode ? 'dark' : 'light'}`}
          style={{
            backgroundColor: darkMode ? '#16213e' : '#fff',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: `1px solid ${darkMode ? '#2a2a3e' : '#e0e0e0'}`,
          }}
        >
          {/* Sección de búsqueda */}
          <div className="controls-section">
            <div className="controls-section__label">BUSCAR JUGADORES</div>
            <SearchBar
              value={search}
              onChange={setSearch}
              onClear={handleSearchClear}
              resultsCount={filteredPlayers.length}
              darkMode={darkMode}
            />
            <SearchHistory
              history={history}
              onSelectSearch={handleSearchSelect}
              onClearHistory={handleHistoryClear}
              darkMode={darkMode}
            />
          </div>

          {/* Botones de control */}
          <div className="controls-section">
            <div className="controls-section__buttons">
              <button
                onClick={() => setRowColors('pares')}
                className={`control-button ${darkMode ? 'dark' : 'light'} ${
                  rowColors === 'pares' ? 'active' : ''
                }`}
              >
                🎨 Pintar Pares
              </button>
              <button
                onClick={() => setRowColors('impares')}
                className={`control-button ${darkMode ? 'dark' : 'light'} ${
                  rowColors === 'impares' ? 'active' : ''
                }`}
              >
                🎨 Pintar Impares
              </button>
              <button
                onClick={() => setRowColors('none')}
                className={`control-button ${darkMode ? 'dark' : 'light'} ${
                  rowColors === 'none' ? 'active' : ''
                }`}
              >
                🧹 Limpiar Colores
              </button>
              <button
                onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                className={`control-button ${darkMode ? 'dark' : 'light'} ${
                  showOnlyFavorites ? 'active' : ''
                }`}
              >
                ⭐ {showOnlyFavorites ? 'Mostrar Todos' : 'Solo Favoritos'} ({favorites.length})
              </button>
            </div>
          </div>

          {/* Tabla de jugadores */}
          <PlayerTable
            players={paginatedPlayers}
            onRowClick={setSelectedPlayer}
            onSort={handleSort}
            sortConfig={sortConfig}
            darkMode={darkMode}
            rowColors={rowColors}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />

          {/* Paginación */}
          {filteredPlayers.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              itemsPerPage={itemsPerPage}
              onItemsPerPageChange={handleItemsPerPageChange}
              totalItems={filteredPlayers.length}
              darkMode={darkMode}
            />
          )}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={selectedPlayer !== null}
        onClose={() => setSelectedPlayer(null)}
        player={selectedPlayer}
        darkMode={darkMode}
      />
    </div>
  );
}

export default App;