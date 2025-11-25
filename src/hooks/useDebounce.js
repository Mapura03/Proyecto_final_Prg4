import { useState, useEffect } from 'react';

/**
 * Hook personalizado para implementar debounce
 * @param {any} value - El valor a aplicar debounce
 * @param {number} delay - El retraso en milisegundos (default: 300ms)
 * @returns {any} - El valor con debounce aplicado
 */
export const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Establecer un timeout para actualizar el valor después del delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancelar el timeout si el valor cambia antes de que se cumpla el delay
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;