import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/Homescreen';
import CourseScreen from './screens/CourseScreen';
import StudentsScreen from './screens/StudentsScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Universidade Explorer' }}
        />
        <Stack.Screen
          name="Course"
          component={CourseScreen}
          options={{ title: 'Detalhes do Curso' }}
        />
        <Stack.Screen
          name="Students"
          component={StudentsScreen}
          options={{ title: 'Estudantes' }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Perfil Estudante' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
