import { StyleSheet, Text, View } from 'react-native'
import React, { use, useEffect, useState } from 'react'
import TabNavigator from './src/navigations/TabNavigator';
import { Stack } from './src/navigations/navigations.config';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from './src/screens/Splash';

const App = () => {
  const [splashActive, setSplashActive] = useState(true);
  
  useEffect(() => {
    setTimeout(() => {
      setSplashActive(false);
    }, 3000); 
  }, []);

  if (splashActive) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>

  )
}

export default App;

const styles = StyleSheet.create({})