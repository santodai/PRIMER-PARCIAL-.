import * as React from 'react';
import { Provider as PaperProvider, FAB, Snackbar, Portal, Appbar, Badge, Tooltip } from 'react-native-paper';
import { AppProvider } from './context/Contexion';
import InicioScreen from './screens/Inicio';
import MateriasScreen from './screens/Materias';
import PerfilScreen from './screens/Perfil';
import DrawerMenu from './components/Menu';
import NuevaTareaDialog from './components/NuevaTarea';
import { View, PanResponder } from 'react-native';
import { BottomNavigation } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider>
      <AppProvider>
        <MainNavigator />
      </AppProvider>
    </PaperProvider>
  );
}

function MainNavigator() {
  const { pendientes, snackbar, setSnackbar } = React.useContext(require('./context/Contexion').AppContext);
  const [index, setIndex] = React.useState(0);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [dialogVisible, setDialogVisible] = React.useState(false);

  const [fabPosition, setFabPosition] = React.useState({ x: 300, y: 555});

  
  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        setFabPosition({
          x: fabPosition.x + gestureState.dx,
          y: fabPosition.y + gestureState.dy,
        });
      },
      onPanResponderRelease: () => {},
    })
  ).current;

  const routes = [
    { key: 'inicio', title: 'Inicio', focusedIcon: 'home', unfocusedIcon: 'home-outline' },
    { key: 'materias', title: 'Materias', focusedIcon: 'book', unfocusedIcon: 'book-outline' },
    { key: 'perfil', title: 'Perfil', focusedIcon: 'account', unfocusedIcon: 'account-outline' },
  ];

  const renderScene = BottomNavigation.SceneMap({
    inicio: InicioScreen,
    materias: MateriasScreen,
    perfil: PerfilScreen,
  });

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header elevated>
        <Appbar.Action icon="menu" onPress={() => setDrawerOpen(true)} />
        <Appbar.Content title="MiAgenda " subtitle={routes[index].title} />
        <View style={{ marginRight: 8 }}>
          <Tooltip title="Pendientes">
            <View>
              <Appbar.Action
                icon="bell"
                onPress={() => setSnackbar({ visible: true, text: `Tienes ${pendientes} tareas pendientes.` })}
              />
              {pendientes > 0 && (
                <Badge style={{ position: 'absolute', top: 2, right: 2 }} size={16}>
                  {pendientes}
                </Badge>
              )}
            </View>
          </Tooltip>
        </View>
      </Appbar.Header>

      <BottomNavigation navigationState={{ index, routes }} onIndexChange={setIndex} renderScene={renderScene} />

      <Portal>
        <View
          {...panResponder.panHandlers}
          style={{
            position: 'absolute',
            left: fabPosition.x,
            top: fabPosition.y,
          }}
        >
          <FAB icon="plus" onPress={() => setDialogVisible(true)} />
        </View>
      </Portal>

      <DrawerMenu
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={(idx) => {
          setIndex(idx);
          setDrawerOpen(false);
        }}
      />

      <NuevaTareaDialog visible={dialogVisible} onClose={() => setDialogVisible(false)} />

      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ visible: false, text: '' })}
        duration={2000}
      >
        {snackbar.text}
      </Snackbar>
    </View>
  );
}
