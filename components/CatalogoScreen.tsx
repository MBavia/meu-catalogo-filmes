import React from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, Image } from 'react-native';
import filmes from '../catalogo.json';

// Pega a largura da tela para calcular o tamanho dos cards
const screenWidth = Dimensions.get('window').width;
const cardMargin = 55; // Margem entre os cards
const numColumns = 2; // Queremos 2 cards por linha
// Aumentamos a margem para deixar os cards um pouco menores
const cardWidth = (screenWidth - cardMargin * (numColumns + 1)) / numColumns; 

// Define a estrutura dos dados para o TypeScript
interface Filme {
  id: number;
  titulo: string;
  subtitulo: string;
  ano: number;
  imagem: string; // Adicionamos a nova chave
}

// Cores vibrantes para os toques de cor em cada card
const coresToque = ['#FF6B6B', '#48C9B0', '#F7DC6F', '#AF7AC5', '#5DADE2']; 

export default function CatalogoScreen() {
  const renderItem = ({ item, index }: { item: Filme; index: number }) => (
    // Esta é a View que representa o seu card.
    // É aqui dentro que você deve colocar a imagem e os textos.
    <View style={[styles.card, { borderColor: coresToque[index % coresToque.length] }]}>
      
      {/* A tag <Image> deve vir aqui, antes dos textos.
        Ela será o primeiro elemento do card, aparecendo no topo. 
      */}
      <Image
        source={{ uri: item.imagem }}
        style={styles.cardImage}
      />
      
      {/* E aqui vem a View que contém os textos (título, subtítulo, etc.).
        Ela fica abaixo da imagem.
      */}
      <View style={styles.textContainer}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.subtitulo}>{item.subtitulo}</Text>
        <Text style={styles.ano}>{item.ano}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Meu Catálogo de Filmes</Text>
      <FlatList
        data={filmes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1C',
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#E0E0E0',
  },
  listContainer: {
    paddingHorizontal: cardMargin,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: cardMargin,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#2C2C2C',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#444',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 8,
  },
  cardImage: {
    width: '100%',
    height: cardWidth, // Garante que a imagem tenha uma altura definida (quadrada em relação à largura do card)
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textContainer: {
    padding: 10,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F0F0F0',
  },
  subtitulo: {
    fontSize: 12,
    color: '#B0B0B0',
    marginTop: 2,
  },
  ano: {
    fontSize: 11,
    color: '#909090',
    marginTop: 5,
  },
});