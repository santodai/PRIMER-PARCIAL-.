import React, { useState } from 'react';
import { View } from 'react-native';
import { Dialog, Portal, Searchbar, Divider, Text, SegmentedButtons, Chip, Switch, TouchableRipple, List } from 'react-native-paper';
import { AppContext } from '../context/Contexion';

export default function NuevaTareaDialog({ visible, onClose }) {
  const { agregarTarea, setSnackbar } = React.useContext(AppContext);
  const [form, setForm] = useState({ nombre: '', fecha: '', materia: 'Examen', completado: false });

  const handleGuardar = () => {
    if (!form.nombre || !form.fecha) {
      setSnackbar({ visible: true, text: 'Completa nombre y fecha.' });
      return;
    }
    agregarTarea(form);
    setForm({ nombre: '', fecha: '', materia: 'Examen', completado: false });
    onClose();
    setSnackbar({ visible: true, text: 'Tarea guardada exitosamente' });
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onClose}>
        <Dialog.Title>Nueva tarea</Dialog.Title>
        <Dialog.Content>
          <List.Section>
            <List.Subheader>Datos</List.Subheader>
            <Searchbar placeholder="Nombre de la tarea" value={form.nombre} onChangeText={(v) => setForm(prev => ({ ...prev, nombre: v }))} />
            <Divider style={{ marginVertical: 8 }} />
            <Searchbar placeholder="Fecha (ej. 15 ago.)" value={form.fecha} onChangeText={(v) => setForm(prev => ({ ...prev, fecha: v }))} />
            <Divider style={{ marginVertical: 8 }} />
            <Text>Tipo de tarea</Text>
            <SegmentedButtons
              value={form.materia}
              onValueChange={(v) => setForm(prev => ({ ...prev, materia: v }))}
              buttons={[
                { value: 'Examen', label: 'Examen' },
                { value: 'Trabajo', label: 'Trabajo' },
                { value: 'Lectura', label: 'Lectura' },
              ]}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
              <Chip icon={form.completado ? 'check-circle' : 'progress-clock'} compact>
                {form.completado ? 'Completada' : 'Pendiente'}
              </Chip>
              <Switch value={form.completado} onValueChange={(v) => setForm(prev => ({ ...prev, completado: v }))} />
            </View>
          </List.Section>
        </Dialog.Content>
        <Dialog.Actions>
          <TouchableRipple onPress={onClose}><Text>Cancelar</Text></TouchableRipple>
          <TouchableRipple onPress={handleGuardar}><Text>Guardar</Text></TouchableRipple>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
