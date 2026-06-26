import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import Cabecalho from './src/components/Cabecalho';
import Conteudo from './src/components/Conteudo';
import Rodape from './src/components/Rodape';

export default function App() {
  return (
    <SafeAreaView style={estilos.containerPrincipal}>
      <ScrollView>
        <Cabecalho />
        <Conteudo />
      </ScrollView>
      <Rodape />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});