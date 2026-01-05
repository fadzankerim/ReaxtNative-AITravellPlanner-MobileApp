import React from 'react';
import { Platform, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {  BookImage, CircleUserRound, HomeIcon } from 'lucide-react-native';

import ProfileScreen from '../screens/ProfileScreen';
import HomeStack from './HomeStack';
import GuideScreen from '../screens/GuideScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator 
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#3b82f6", // tailwind blue-500
        tabBarInactiveTintColor: "#94a3b8", // tailwind slate-400
        tabBarLabelStyle: {      
          fontSize: 11,
          fontWeight: '600',
          marginBottom: Platform.OS === 'ios' ? 0 : 10,
        },
        tabBarStyle: {
          // Using a style object for the container positioning
          position: 'absolute',
          bottom: 30,
          marginHorizontal: 24,
          height: 70,
          borderRadius: 24,
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          // Shadow for depth
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          elevation: 8,
          paddingTop: 12,
        }
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View className={`p-2 rounded-full ${focused ? 'bg-blue-50' : ''}`}>
              <HomeIcon color={color} size={24} strokeWidth={focused ? 3 : 2} />
            </View>
          )
        }} 
      />

      <Tab.Screen 
        name="Guide" 
        component={GuideScreen}
        options={{
          tabBarLabel: 'Guide',
          tabBarIcon: ({ color, focused }) => (
            <View className={`p-2 rounded-full ${focused ? 'bg-blue-50' : ''}`}>
              <BookImage color={color} size={24} strokeWidth={focused ? 3 : 2} />
            </View>
          )
        }} 
      />

      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View className={`p-2 rounded-full ${focused ? 'bg-blue-50' : ''}`}>
              <CircleUserRound  color={color} size={24} strokeWidth={focused ? 3 : 2} />
            </View>
          )
        }} 
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;