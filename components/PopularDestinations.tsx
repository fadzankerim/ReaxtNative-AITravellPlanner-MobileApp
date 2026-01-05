import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Destination = {
    name:string;
    image:string;
}


const destinations: Destination[] = [
    {
        name: "Kyoto, Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
    },
    {
        name: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff"
    },
    {
        name: "Banff, Canada",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
        name: "Tanzania (Safari)",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801"
    },
    {
        name: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    }
];

const PopularDestinations = () => {
  return (
    <View className='mt-2'>
      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        {destinations?.map((destination,index) => (
            <View key={index} className='mr-4 relative'>
                <Image className='w-40 h-52 rounded-2xl' source={{uri:destination.image}}/>
                <View className='absolute bottom-0 left-0 right-0 h-14 rounded-b-2xl justify-center flex items-center'>
                    <Text className=' text-white font-bold text-md'>{destination.name}</Text>
                </View>
            </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default PopularDestinations

const styles = StyleSheet.create({})