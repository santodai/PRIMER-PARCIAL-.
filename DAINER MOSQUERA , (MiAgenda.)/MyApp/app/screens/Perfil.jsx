import React, { useState, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Avatar,
  List,
  Text,
  TextInput,
  TouchableRipple,
  Surface,
  Switch,
  Chip
} from 'react-native-paper';
import { AppContext } from '../context/Contexion';

const temaClaro = {
  fondo: '#f9f9f9',
  primario: '#6200ee',
  secundario: '#03dac6',
  textoPrimario: '#000000',
  textoSecundario: '#666666',
  superficie: '#ffffff',
  peligro: '#e53935',
};

const temaOscuro = {
  fondo: '#121212',
  primario: '#bb86fc',
  secundario: '#03dac6',
  textoPrimario: '#ffffff',
  textoSecundario: '#cccccc',
  superficie: '#1e1e1e',
  peligro: '#cf6679',
};

export default function PantallaPerfil() {
  const { perfil, setPerfil } = useContext(AppContext);

  const [estaEditando, setEstaEditando] = useState(false);
  const [perfilTemporal, setPerfilTemporal] = useState(perfil);
  const [tieneNotificaciones, setTieneNotificaciones] = useState(true);
  const [esModoOscuro, setEsModoOscuro] = useState(false);

  const coloresTema = esModoOscuro ? temaOscuro : temaClaro;

  const manejarGuardar = () => {
    setPerfil(perfilTemporal);
    setEstaEditando(false);
  };

  return (
    <View style={[styles.contenedor, { backgroundColor: coloresTema.fondo }]}>
      <View style={styles.encabezado}>
        <Avatar.Text
          label={obtenerIniciales(perfil.nombre)}
          size={80}
          style={{ backgroundColor: coloresTema.primario }}
        />
        <Text
          variant="titleMedium"
          style={[styles.nombre, { color: coloresTema.textoPrimario }]}
        >
          {perfil.nombre}
        </Text>
        <View style={styles.chips}>
          <Chip
            icon="check"
            style={[styles.chip, { backgroundColor: coloresTema.secundario }]}
            textStyle={{ color: coloresTema.textoPrimario }}
          >
            Activo
          </Chip>
          <Chip icon="school" style={styles.chip}>
            Estudiante 
          </Chip>
        </View>
      </View>

      <Surface
        style={[styles.superficie, { backgroundColor: coloresTema.superficie }]}
        elevation={2}
      >
        {estaEditando ? (
          <>
            <TextInput
              label="Nombre"
              mode="outlined"
              value={perfilTemporal.nombre}
              onChangeText={(txt) => setPerfilTemporal({ ...perfilTemporal, nombre: txt })}
              left={<TextInput.Icon icon="account" />}
              style={styles.input}
            />
            <TextInput
              label="Carrera"
              mode="outlined"
              value={perfilTemporal.carrera}
              onChangeText={(txt) => setPerfilTemporal({ ...perfilTemporal, carrera: txt })}
              left={<TextInput.Icon icon="school" />}
              style={styles.input}
            />
            <TextInput
              label="Semestre"
              mode="outlined"
              value={perfilTemporal.semestre}
              onChangeText={(txt) => setPerfilTemporal({ ...perfilTemporal, semestre: txt })}
              left={<TextInput.Icon icon="calendar" />}
              style={styles.input}
            />
            <TextInput
              label="Correo"
              mode="outlined"
              value={perfilTemporal.correo}
              onChangeText={(txt) => setPerfilTemporal({ ...perfilTemporal, correo: txt })}
              left={<TextInput.Icon icon="email" />}
              style={styles.input}
            />
            <View style={styles.botones}>
              <TouchableRipple
                style={[styles.botonCancelar, { backgroundColor: coloresTema.peligro }]}
                onPress={() => setEstaEditando(false)}
              >
                <Text style={styles.textoBoton}>Cancelar</Text>
              </TouchableRipple>
              <TouchableRipple
                style={[styles.botonGuardar, { backgroundColor: coloresTema.primario }]}
                onPress={manejarGuardar}
              >
                <Text style={styles.textoBoton}>Guardar</Text>
              </TouchableRipple>
            </View>
          </>
        ) : (
          <>
            <List.Item
              title="Carrera"
              description={perfil.carrera}
              titleStyle={{ color: coloresTema.textoPrimario }}
              descriptionStyle={{ color: coloresTema.textoSecundario }}
              left={() => <List.Icon icon="school" />}
            />
            <List.Item
              title="Semestre"
              description={perfil.semestre}
              titleStyle={{ color: coloresTema.textoPrimario }}
              descriptionStyle={{ color: coloresTema.textoSecundario }}
              left={() => <List.Icon icon="calendar" />}
            />
            <List.Item
              title="Correo"
              description={perfil.correo}
              titleStyle={{ color: coloresTema.textoPrimario }}
              descriptionStyle={{ color: coloresTema.textoSecundario }}
              left={() => <List.Icon icon="email" />}
            />
            <List.Item
              title="Notificaciones"
              titleStyle={{ color: coloresTema.textoPrimario }}
              left={() => <List.Icon icon="bell" />}
              right={() => (
                <Switch
                  value={tieneNotificaciones}
                  onValueChange={setTieneNotificaciones}
                  color={coloresTema.primario}
                />
              )}
            />
            <List.Item
              title="Modo oscuro"
              titleStyle={{ color: coloresTema.textoPrimario }}
              left={() => <List.Icon icon="theme-light-dark" />}
              right={() => (
                <Switch
                  value={esModoOscuro}
                  onValueChange={setEsModoOscuro}
                  color={coloresTema.primario}
                />
              )}
            />
            <TouchableRipple
              style={[styles.botonEditar, { backgroundColor: coloresTema.primario }]}
              onPress={() => setEstaEditando(true)}
            >
              <Text style={styles.textoBoton}>Editar</Text>
            </TouchableRipple>
          </>
        )}
      </Surface>
    </View>
  );
}

function obtenerIniciales(txt) {
  const partes = txt.split(' ').filter(Boolean);
  return (partes[0]?.[0] || 'U') + (partes[1]?.[0] || 'S');
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  encabezado: { alignItems: 'center', marginBottom: 12 },
  nombre: { marginTop: 8, fontWeight: 'bold', fontSize: 18 },
  chips: { flexDirection: 'row', marginTop: 8 },
  chip: { marginHorizontal: 4 },
  superficie: { borderRadius: 16, padding: 16 },
  input: { marginBottom: 12 },
  botones: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  botonCancelar: { padding: 8, marginRight: 12, borderRadius: 8 },
  botonGuardar: { padding: 8, borderRadius: 8 },
  botonEditar: { alignSelf: 'flex-end', marginTop: 8, padding: 6, borderRadius: 8 },
  textoBoton: { color: 'white', fontWeight: 'bold' },
});
