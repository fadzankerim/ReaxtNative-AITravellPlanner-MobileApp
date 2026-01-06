import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import { Place } from './GuideStack';


export type HomeStackParamList = {
  HomeMain:undefined;
  NewTrip:undefined;
  PlanTrip:{trip:any};
  GuideDetail:{place:Place}
}
const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStack = () => {

  return (
    <Stack.Navigator screenOptions={{
      headerShown:false
    }}>
      <Stack.Screen name='HomeMain' component={HomeScreen}/>
    </Stack.Navigator>    
  )
}

export default HomeStack

const styles = StyleSheet.create({})