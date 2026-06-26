import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ItemNoticia(props) {
  // Identificando e recebendo os parâmetros passados
  let titulo = props.titulo;
  let manchete = props.manchete;
  let data = props.data;
  let imagem = props.imagem;

  return (
    <View style={estilos.cartaoNoticia}>
      <View style={estilos.areaTexto}>
        <Text style={estilos.titulo}>{titulo}</Text>
        <Text style={estilos.manchete}>{manchete}</Text>
        <Text style={estilos.data}>{data}</Text>
      </View>
      
      <View style={estilos.areaImagem}>
        <Image source={{ uri: imagem }} style={estilos.imagemIlustrativa} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartaoNoticia: {
    flexDirection: 'row', // Coloca texto de um lado e imagem do outro
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Sombra no Android
  },
  areaTexto: {
    flex: 3,
    paddingRight: 10,
  },
  titulo: {
    color: '#CC0000',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  manchete: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  data: {
    fontSize: 12,
    color: '#999',
  },
  areaImagem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  imagemIlustrativa: {
    width: 60,
    height: 60,
    borderRadius: 5,
  }
});