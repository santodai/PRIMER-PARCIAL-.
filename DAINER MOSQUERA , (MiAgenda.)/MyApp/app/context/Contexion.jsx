import React, { createContext, useState, useMemo } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tareas, setTareas] = useState([

    
    
  ]);

  const [perfil, setPerfil] = useState({
    nombre: 'Dai Santos',
    carrera: 'Ingeniería Telecomunicacines e informatica ',
    semestre: 'Septimo',
    correo: 'daisantos@gmail.com',
  });

  const [snackbar, setSnackbar] = useState({ visible: false, text: '' });

  const pendientes = useMemo(() => tareas.filter(t => !t.completado).length, [tareas]);

  const toggleCompletado = (id) => {
    setTareas(prev => prev.map(t => (t.id === id ? { ...t, completado: !t.completado } : t)));
  };

  const agregarTarea = (tarea) => {
    setTareas(prev => [...prev, { ...tarea, id: Date.now().toString() }]);
  };

  return (
    <AppContext.Provider value={{ tareas, setTareas, perfil, setPerfil, snackbar, setSnackbar, pendientes, toggleCompletado, agregarTarea }}>
      {children}
    </AppContext.Provider>
  );
};
