import { View, Text, Image, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { exercise } = route.params;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://via.placeholder.com/300' }}
        style={styles.image}
      />

      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.desc}>{exercise.desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 15
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  desc: {
    fontSize: 16,
    color: 'gray',
    marginTop: 10
  }
});