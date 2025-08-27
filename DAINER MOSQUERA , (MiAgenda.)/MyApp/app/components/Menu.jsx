import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { List, Surface, TouchableRipple } from 'react-native-paper';

export default function DrawerMenu({ visible, onClose, onNavigate }) {
  if (!visible) return null;
  return (
    <>
      <TouchableRipple style={styles.backdrop} onPress={onClose}>
        <View />
      </TouchableRipple>
      <Surface style={[styles.drawer]} elevation={4}>
        <List.Section>
          <List.Subheader>Menú</List.Subheader>
          <List.Item title="Inicio" left={() => <List.Icon icon="home" />} onPress={() => onNavigate(0)} />
          <List.Item title="Materias" left={() => <List.Icon icon="book" />} onPress={() => onNavigate(1)} />
          <List.Item title="Perfil" left={() => <List.Icon icon="account" />} onPress={() => onNavigate(2)} />
        </List.Section>
      </Surface>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.25)' },
  drawer: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 56 : 64,
    left: 0,
    bottom: 0,
    width: 280,
    backgroundColor: 'white',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: 6,
  },
});
