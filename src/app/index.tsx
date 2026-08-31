import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [nombre, setNombre] = useState('');
  const [avion, setAvion] = useState('');
  const [modelo, setModelo] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [paraLlevar, setParaLlevar] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [resultado, setResultado] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [vista, setVista] = useState('inicio');

  const setResultados = (mensaje: string) => {
    setResultado(mensaje);
  };

  const realizarPedido = () => {
    if (nombre.trim() === '' || avion.trim() === '' || modelo.trim() === '') {
      setResultados('Debes completar todos los campos del pedido.');
      return;
    }

    setProcesando(true);
    setResultado('');

    setTimeout(() => {
      setProcesando(false);
      const entrega = paraLlevar ? 'Entrega inmediata en hangar' : 'Reserva con asistencia especializada';
      const resumen = [
        `Cliente: ${nombre}`,
        `Tipo de aeronave: ${avion}`,
        `Modelo: ${modelo}`,
        `Cantidad: ${cantidad || '1'}`,
        `Servicio: ${entrega}`,
      ].join('\n');

      setResultado(resumen);
      setModalVisible(true);
    }, 1200);
  };

  const abrirCatalogo = () => {
    setVista('catalogo');
    setResultados('Catálogo disponible: Cessna 172, Piper Malibu, Tecnam P2006T y Cirrus SR22.');
  };

  const abrirContacto = () => {
    setVista('contacto');
    setResultados('Contacto: ventas@aeroelite.com • +57 300 123 4567');
  };

  const abrirMenu = () => {
    setVista('inicio');
    setResultados('Bienvenido a AeroElite, tu tienda de aviones y avionetas.');
  };

  return (
    <KeyboardAvoidingView
      style={styles.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.contenido}>
        <View style={styles.header}>
          <Text style={styles.logo}>✈️</Text>
          <Text style={styles.titulo}>AeroElite</Text>
          <Text style={styles.subtitulo}>Tu tienda de aviones y avionetas</Text>
        </View>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
          }}
          style={styles.imagen}
        />

        <Text style={styles.tituloFormulario}>Reserva tu aeronave</Text>
        <Text style={styles.descripcionFormulario}>
          Elige el modelo que mejor se adapte a tus vuelos y necesidades.
        </Text>

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          placeholderTextColor="#9E9E9E"
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.label}>Tipo de aeronave</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Avioneta, Ejecutivo, Turbina"
          placeholderTextColor="#9E9E9E"
          value={avion}
          onChangeText={setAvion}
        />

        <Text style={styles.label}>Modelo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Cessna 172, SR22"
          placeholderTextColor="#9E9E9E"
          value={modelo}
          onChangeText={setModelo}
        />

        <Text style={styles.label}>Cantidad</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. 1"
          placeholderTextColor="#9E9E9E"
          value={cantidad}
          onChangeText={setCantidad}
          keyboardType="numeric"
        />

        <View style={styles.filaSwitch}>
          <View>
            <Text style={styles.switchTitulo}>Entrega inmediata</Text>
            <Text style={styles.switchDescripcion}>Activa si quieres revisión y entrega rápida.</Text>
          </View>

          <Switch value={paraLlevar} onValueChange={setParaLlevar} />
        </View>

        <View style={styles.botonesContainer}>
          <Pressable style={styles.boton} onPress={abrirMenu}>
            <Text style={styles.botonTexto}>Menú</Text>
          </Pressable>

          <Pressable style={styles.boton} onPress={abrirCatalogo}>
            <Text style={styles.botonTexto}>Catálogo</Text>
          </Pressable>

          <Pressable style={styles.boton} onPress={abrirContacto}>
            <Text style={styles.botonTexto}>Contacto</Text>
          </Pressable>
        </View>

        <Pressable style={styles.botonPrincipal} onPress={realizarPedido}>
          <Text style={styles.botonTexto}>Reservar aeronave</Text>
        </Pressable>

        {procesando && (
          <View style={styles.cargando}>
            <ActivityIndicator size="large" color="#0f4c81" />
            <Text style={styles.cargandoTexto}>Procesando reserva...</Text>
          </View>
        )}

        {resultado !== '' && (
          <View style={styles.resultado}>
            <Text style={styles.resultadoTitulo}>Resumen de la solicitud</Text>
            <Text style={styles.resultadoTexto}>{resultado}</Text>
          </View>
        )}
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalFondo}>
          <View style={styles.modalContenido}>
            <Text style={styles.modalIcono}>✈️</Text>
            <Text style={styles.modalTitulo}>¡Reserva confirmada!</Text>
            <Text style={styles.modalTexto}>Gracias {nombre || 'cliente'}.</Text>
            <Text style={styles.modalTexto}>Tu solicitud para {avion || 'aeronave'} está siendo atendida.</Text>

            <Pressable style={styles.modalBoton} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalBotonTexto}>Entendido</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#edf4fb',
  },
  contenido: {
    padding: 22,
    paddingTop: 45,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 42,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#123b63',
  },
  subtitulo: {
    fontSize: 16,
    color: '#597493',
    marginTop: 6,
  },
  imagen: {
    width: '100%',
    height: 220,
    borderRadius: 18,
    marginBottom: 22,
  },
  tituloFormulario: {
    fontSize: 26,
    fontWeight: '700',
    color: '#123b63',
    marginBottom: 6,
  },
  descripcionFormulario: {
    fontSize: 15,
    color: '#4d647b',
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1d3d5c',
    marginTop: 12,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cfe0f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1a2d3d',
  },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f7fbff',
    borderRadius: 12,
    padding: 14,
    marginTop: 18,
    marginBottom: 18,
  },
  switchTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#123b63',
  },
  switchDescripcion: {
    fontSize: 12,
    color: '#627792',
    marginTop: 4,
  },
  botonesContainer: {
    marginTop: 10,
    marginBottom: 16,
    gap: 10,
  },
  boton: {
    backgroundColor: '#0f4c81',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginVertical: 4,
  },
  botonPrincipal: {
    backgroundColor: '#1c7ed6',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 18,
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '700',
  },
  cargando: {
    marginTop: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
  },
  cargandoTexto: {
    marginTop: 10,
    color: '#204a73',
    fontWeight: '600',
  },
  resultado: {
    backgroundColor: '#dfeeff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  resultadoTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#123b63',
    marginBottom: 8,
  },
  resultadoTexto: {
    color: '#234a6c',
    fontSize: 14,
    lineHeight: 22,
  },
  modalFondo: {
    flex: 1,
    backgroundColor: 'rgba(10, 15, 24, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContenido: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
  },
  modalIcono: {
    fontSize: 38,
    marginBottom: 8,
  },
  modalTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#123b63',
    marginBottom: 10,
  },
  modalTexto: {
    fontSize: 15,
    color: '#4d647b',
    textAlign: 'center',
    marginBottom: 4,
  },
  modalBoton: {
    marginTop: 20,
    backgroundColor: '#1c7ed6',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 22,
    width: '100%',
  },
  modalBotonTexto: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '700',
  },
});