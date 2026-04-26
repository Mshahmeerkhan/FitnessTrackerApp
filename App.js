import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddExerciseScreen from './Screens/AddExerciseScreen';
import DetailScreen from './Screens/DetailScreen';
import HomeScreen from './Screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        
        <Stack.Screen name="Details" component={DetailScreen} />
        <Stack.Screen name="Add Exercise" component={AddExerciseScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}