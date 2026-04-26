
import { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [exercises, setExercises] = useState([
    { id: '1', name: 'Push Ups', desc: 'Upper body workout' },
    { id: '2', name: 'Squats', desc: 'Leg workout' }
  ]);

  const [quote, setQuote] = useState('');

  useEffect(() => {
  fetch('https://zenquotes.io/api/random')
    .then(res => res.json())
    .then(data => {
      setQuote(data[0].q); // important
    })
    .catch(err => console.log(err));
}, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>💪 Fitness Tracker</Text>

      {quote ? (
  <Text style={styles.quote}>"{quote}"</Text>
) : (
  <Text style={styles.quote}>Loading motivation...</Text>
)}

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', { exercise: item })
            }
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('Add Exercise', { setExercises })
        }
      >
        <Text style={styles.buttonText}>+ Add Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f7fa'
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10
  },
  quote: {
    fontStyle: 'italic',
    marginBottom: 15,
    color: '#555'
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3
  },
  title: {
    fontSize: 18,
    fontWeight: '600'
  },
  desc: {
    color: 'gray',
    marginTop: 5
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});