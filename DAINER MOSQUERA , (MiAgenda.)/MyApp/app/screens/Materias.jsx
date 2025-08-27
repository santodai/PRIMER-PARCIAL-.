import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import {
  List,
  Badge,
  Searchbar,
  SegmentedButtons,
  Surface,
  Text,
  ActivityIndicator
} from 'react-native-paper';
import { AppContext } from '../context/Contexion';

export default function MateriasScreen() {
  const { tareas } = React.useContext(AppContext);

  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todas');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setCargando(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const materiasUnicas = Array.from(new Set(tareas.map(t => t.materia))).filter(m =>
    m.toLowerCase().includes(busqueda.toLowerCase())
  );

  const filtrarTareas = (materia) => {
    const tareasMateria = tareas.filter(t => t.materia === materia);
    if (filtro === 'pendientes') {
      return tareasMateria.filter(t => !t.completada).length;
    } else if (filtro === 'completadas') {
      return tareasMateria.filter(t => t.completada).length;
    }
    return tareasMateria.length;
  };

  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator animating={true} size="large" />
        <Text style={{ marginTop: 12 }}>Cargando materias...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Searchbar
        placeholder="Buscar materia..."
        value={busqueda}
        onChangeText={setBusqueda}
        style={{ marginBottom: 12, borderRadius: 16 }}
      />

      <SegmentedButtons
        value={filtro}
        onValueChange={setFiltro}
        buttons={[
          { value: 'todas', label: 'Todas' },
          { value: 'pendientes', label: 'Pendientes' },
          { value: 'completadas', label: 'Completadas' },
        ]}
        style={{ marginBottom: 12 }}
      />

      <Surface style={{ borderRadius: 12, padding: 8 }} elevation={1}>
        <List.Section>
          <List.Subheader>Materias agendadas</List.Subheader>
          {materiasUnicas.length > 0 ? (
            materiasUnicas.map((m, idx) => (
              <List.Item
                key={idx}
                title={m}
                description={`${filtrarTareas(m)} tareas`}
                left={() => <List.Icon icon="folder" />}
                right={() => (
                  <Badge style={{ alignSelf: 'center', marginRight: 12 }}>
                    {idx + 1}
                  </Badge>
                )}
              />
            ))
          ) : (
            <Text style={{ textAlign: 'center', marginTop: 16 }}>
              No se encontraron materias
            </Text>
          )}
        </List.Section>
      </Surface>
    </View>
  );
}
