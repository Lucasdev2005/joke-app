import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

import axios from 'axios';
import { useEffect, useState } from 'react';

export default function HomeScreen() {
    const [joke, setJoke] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Função para buscar a piada
  const fetchJoke = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
      setJoke(response.data);
    } catch (error) {
      console.log('Erro ao buscar piada:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Piada Aleatória</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : joke ? (
        <View style={styles.jokeContainer}>
          <Text style={styles.setup}>{joke.setup}</Text>
          <Text style={styles.punchline}>{joke.punchline}</Text>
        </View>
      ) : (
        <Text>Nenhuma piada carregada.</Text>
      )}

      <Button title="Nova Piada" onPress={fetchJoke} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff', // fundo branco garante contraste
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: '#000', // título preto
  },
  jokeContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  setup: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333', // cor do texto da piada
  },
  punchline: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000', // cor do punchline
  },
});