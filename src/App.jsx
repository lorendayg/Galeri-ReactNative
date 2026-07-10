import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableHighlight, View,
  ScrollView,TextInput} from 'react-native';
import { Image } from 'react-native';
import  img01  from '../assets/img01.jpg';
import  img02  from '../assets/img02.jpg';
import  img03  from '../assets/img03.jpg';
import  img04  from '../assets/img04.jpeg';
import  img05  from '../assets/img05.jpg';
import  img06  from '../assets/img06.jpg';
import  img07  from '../assets/img07.jpg';
import  img08  from '../assets/img08.jpg';
import  img09  from '../assets/img09.jpg';
import  img10  from '../assets/img10.jpg';
import {  useRef, useState } from 'react';
import {Feather} from '@expo/vector-icons';
const App = () =>  {
  const[contador,setContador] = useState(0);
  const[icono,setIcono]= useState(true)
  const[url,setUrl] = useState('');
  const[color,setColor] = useState('');
  const[titulo,setTitulo] = useState('');
  const refIntervalo= useRef(null);
  const play = () =>{
    if(refIntervalo.current) return;
    refIntervalo.current = setInterval(()=>{
      setContador(estado => (estado+1) % imagenes.length)
    },200);
  }
  const pause = () =>{
    clearInterval(refIntervalo.current);
    refIntervalo.current =null;
  }
  const reproduccion = () =>{
    setIcono(!icono);
    if(icono){
      play();
    }else{
      pause();
    }
  }
  const [imagenes,setImagenes]= useState([
    { img: img01,
      color: '#9dff80',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Charlin Corral',
    },
    { img: img02, 
      color: '#e7ff5fd8',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Jackelin Ovalle' },
    { img: img03, 
      color: '#f3ff51c5',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Jana Gutierrez' },
    { img: img04, 
      color: '#5a65fcb0',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Kiana Palacios' },
    { img: img05, 
      color: '#ff50d9',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Kenti Robles' },
    { img: img06, 
      color: '#33ff88',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Alicia Cervantez' },
    { img: img07, 
      color: '#ff7433',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Rebeca Bernal' },
    { img: img08, 
      color: '#ff5b9f',
      titulo1:'Seleccion Mexicana Femenil',
    titulo:'Cecilia Santiago' },
    { img: img09, 
      color: '#d95cffbe',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Tatiana Flores'
     },
    { img: img10, 
      color: '#9f55ff',
      titulo1:'Seleccion Mexicana Femenil',
      titulo:'Scarlet Camberos' },
]);

  const cambio = () => {
    if (contador + 1 >= imagenes.length) {
      setContador(0);
    } else {
      setContador(contador + 1);
    }
  };

  const regresar = () => {
    if (contador - 1 < 0) {
      setContador(imagenes.length - 1);
    } else {
      setContador(contador - 1);
    }
  };

 const agregarImagen = () => {
  if (!url || !color || !titulo) {
    alert('Completa todos los campos');
    return;
  }

  const nuevaImagen = {
    img: { uri: url },
    color: color,
    titulo1: 'Seleccion Mexicana Femenil',
    titulo: titulo,
  };

  setImagenes([...imagenes, nuevaImagen]);

  setUrl('');
  setColor('');
  setTitulo('');
};
const actualizarImagen = () => {

  const copia = [...imagenes];

  if (url !== '') {
    copia[contador].img = { uri: url };
  }

  if (color !== '') {
    copia[contador].color = color;
  }

  if (titulo !== '') {
    copia[contador].titulo = titulo;
  }

  setImagenes(copia);

  setUrl('');
  setColor('');
  setTitulo('');
}
const eliminarImagen =() =>{
  const copia = [...imagenes]
  copia.splice(contador,1)
   setImagenes(copia)

   if (contador >= copia.length) {
    setContador(copia.length - 1);
  }

}


  return (
      <ScrollView contentContainerStyle={[styles.container,{backgroundColor:imagenes[contador].color}]}>
      <StatusBar style="auto" />
      <Text style={styles.titulo1}>
        {imagenes[contador].titulo1}
      </Text>
      <View style={styles.contenedorImg} >
        <Image style={styles.img} source={imagenes[contador].img}/>
      </View>
      <Text style={styles.titulo}>
        {imagenes[contador].titulo}
      </Text>
      
      <Text style={styles.contadorImagen}>
        {contador + 1} / {imagenes.length}
      </Text>
      
      <View style={styles.contenedorBotones}>
        <TouchableHighlight style={styles.btn2} onPress={() => regresar()}>
          <Text style={{color:'#000000'}}>
            <Feather name='arrow-left' size='50'/> 
          </Text>
        </TouchableHighlight>

        <TouchableHighlight style={styles.btn3} onPress={reproduccion}>
          <Text style={{color:'#000000'}}>
            {icono ? (
            <Feather name='pause' size='50'/>
            ):( 
            <Feather name='play' size='50'/>)}
          </Text>
        </TouchableHighlight>

        <TouchableHighlight style={styles.btn} onPress={() => cambio()}>
          <Text style={{color:'#000000'}}>
           <Feather name='arrow-right' size='50'/> 
          </Text>
        </TouchableHighlight>
      </View>
      <View style={{ width: 300, marginTop: 20 }}>
        
      <View style={{ width: 300, marginTop: 20 }}>
          
          <TextInput
            placeholder="URL de la imagen"
            value={url}
            onChangeText={setUrl}
            style={styles.input}
          />

          <TextInput
            placeholder="Color de fondo (#ff0000)"
            value={color}
            onChangeText={setColor}
            style={styles.input}
          />

          <TextInput
            placeholder="Título"
            value={titulo}
            onChangeText={setTitulo}
            style={styles.input}
          />
        </View>
      </View>
      <View style={styles.botonesAcciones}>

        <TouchableHighlight
          style={styles.btnA}
          onPress={agregarImagen}>
          <Text style={{ color: '#fff' }}>
            Agregar
          </Text>
        </TouchableHighlight>

        <TouchableHighlight
          style={styles.btnA}
          onPress={actualizarImagen}>
          <Text style={{ color: '#fff' }}>
            Actualizar
          </Text>
        </TouchableHighlight>

        <TouchableHighlight
          style={styles.btnA}
          onPress={eliminarImagen}>
          <Text style={{ color: '#fff' }}>
            Eliminar
          </Text>
        </TouchableHighlight>

</View>
      
      </ScrollView> 
  );
}
export default App;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenedorImg:{
    backgroundColor:'#54fa44',
    width:300,
    height:200,
    borderRadius:3,
    borderColor:'#000000',
    overflow:'hidden',
    marginBottom:10
  },
  img:{
    width:'100%',
    height:'100%'
  },
  btn: {
    backgroundColor: '#f70000',
    padding: 15,
    borderRadius: 25,
    marginTop: 22,
  },
  btnA: {
  backgroundColor: '#030303',
  padding: 10,
  borderRadius: 25,
  },
  btn2: {
    backgroundColor: '#05a300ce',
    padding: 16,
    borderRadius: 25,
    marginTop: 22,
  },
  btn3: {
    backgroundColor: '#ffffffce',
    padding: 16,
    borderRadius: 25,
    marginTop: 22,
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  titulo1: {
    backgroundColor: '#ff1111',
    color: '#ffefef',
    fontSize: 20,
    fontWeight: 'bold',
    paddingVertical: 5,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 10,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3, 
  },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent:'space-between',
    width: 149,
    marginTop: 5,
  },
  contadorImagen: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#09cf2a',
    marginTop: 1,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 0,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 8,
  },
  botonesAcciones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 230,
    marginTop: 20,
  },
});
