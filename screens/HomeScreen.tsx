import { Image, ScrollView, ScrollViewBase, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { CalendarSearch } from 'lucide-react-native'
import FeaturedGuides from '../components/FeaturedGuides'
import PopularDestinations from '../components/PopularDestinations'
import WeekendTrips from '../components/WeekendTrips'


export type HomeStackParamList = {
  HomeMain: undefined;
  NewTrip: undefined;
  PlanTrip:{trip:any};
  AIchat:undefined;
  MapScreen:undefined;
}

export type TabNavigatorParamList = {
  Home:undefined;
  Guides:undefined;
  Profile:undefined;
}

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList  & TabNavigatorParamList>

const HomeScreen = () => {

  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className='px-4 pt-4 pb-2 flex-row justify-between items-center'>
          <Image 
            source={require('../assets/Logo.png')}
            className="w-48 h-24 -mt-3 -ml-10" 
            style={{ transform: [{ scale: 2.0 }] }} 
            resizeMode="contain"
          />
          <View className='flex-row items-center space-x-3'>
            <TouchableOpacity className='p-2 bg-gray-100 rounded-full'>
              <Text className='text-lg'>
                <CalendarSearch/>
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className='bg-blue-600 px-3 py-1 rounded-full'>
              <Text className='text-sm font-bold text-white'>Pro</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className=' border-b border-gray-200 mx-3'/>


      <View className='px-5 relative'>
        <Image
          source={require('../assets/homeP.png')}
          className='w-full h-80 rounded-xxl'
          resizeMode='cover'  
        />
        <View className="px-6 mt-2 absolute inset-0 flex items-center justify-center">
          <Text className="text-[34px] font-black text-slate-900">
          Start your{"\n"}
          <Text className="text-blue-700">adventure</Text>
        </Text>

        <TouchableOpacity className='bg-blue-600 rounded-full p-2 flex items-center justify-center mt-4'>
          <Text className="text-white font-bold">
          Plan a trip
        </Text>
        </TouchableOpacity>

        </View>
      </View>

      <View className='p-4'>
        <Text className='text-2xl font-semibold mb-4'>
          Featured guides from useres
        </Text>
        <FeaturedGuides/>
      </View>

      <View className='p-4'>
        <Text className='text-2xl font-semibold mb-4'>
          Popular Destinations
        </Text>
        <PopularDestinations/>
      </View>

      <View className='p-4'>
        <Text className='text-2xl font-semibold mb-4'>
          Weekend Trips
        </Text>
        <WeekendTrips/>
      </View>
      

      {/* 3. Your "New Trip" Card will go here */}
      <View className="px-6 mt-10">
         {/* We can build a nice AI prompt button here */}
      </View>

      {/* Bottom Spacer so content doesn't hide behind the Tab Bar */}
      <View className="h-32" />
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})