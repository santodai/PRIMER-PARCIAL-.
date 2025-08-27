import React from 'react';
import { List, Surface, Avatar, Chip, Text, IconButton, Badge, TouchableRipple } from 'react-native-paper';
import { View, StyleSheet } from 'react-native';
import { AppContext } from '../context/Contexion';

export default function InicioScreen() {
  const { tareas, toggleCompletado } = React.useContext(AppContext);
  return (
    <List.Section>
      <List.Subheader>Mis tareas</List.Subheader>
      {tareas.map((item) => (
        <Surface key={item.id} style={styles.card} elevation={1}>
          <TouchableRipple onPress={() => toggleCompletado(item.id)}>
            <View style={styles.cardRow}>
              <Avatar.Text label={iniciales(item.nombre)} size={40} style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <View style={styles.cardHeader}>
                  <Text variant="titleSmall" style={[item.completado && styles.tituloCompletado]}>
                    {item.nombre}
                  </Text>
                  <Chip compact icon={item.completado ? 'check' : 'progress-clock'}>
                    {item.completado ? 'Hecha' : 'Pendiente'}
                  </Chip>
                </View>
                <Text variant="bodySmall" style={{ opacity: 0.8 }}>{item.fecha} – {item.materia}</Text>
                <View style={styles.metaRow}>
                  <IconButton size={18} icon="pencil" onPress={() => {}} />
                  <IconButton size={18} icon="delete" onPress={() => {}} />
                  <Badge>{item.id}</Badge>
                </View>
              </View>
            </View>
          </TouchableRipple>
        </Surface>
      ))}
    </List.Section>
  );
}

function iniciales(txt) {
  const parts = txt.split(' ').filter(Boolean);
  return (parts[0]?.[0] || 'U') + (parts[1]?.[0] || 'S');
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 12, marginVertical: 6, borderRadius: 16, overflow: 'hidden' },
  cardRow: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tituloCompletado: { textDecorationLine: 'line-through', opacity: 0.6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
});
