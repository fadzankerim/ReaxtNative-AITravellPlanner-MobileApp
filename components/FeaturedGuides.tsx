import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'


type Guide = {
  place:string;
  description: string;
  image: string;
  user:{
    name:string;
    avatar:string;
    views: number;
  }
}


const guides: Guide[] = [
  {
    place: "Santorini, Greece",
    description: "Experience the iconic blue domes and breathtaking sunsets of Oia. A perfect blend of history, luxury, and Mediterranean charm.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
    user: {
      name: "Elena Pappas",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      views: 12400
    }
  },
  {
    place: "Kyoto, Japan",
    description: "Walk through the thousand vermilion torii gates at Fushimi Inari and discover the serene beauty of Arashiyama’s bamboo groves.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
    user: {
      name: "Kenji Sato",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      views: 8900
    }
  },
  {
    place: "Serengeti, Tanzania",
    description: "Witness the Great Migration and the raw beauty of the African savannah. An unparalleled adventure for wildlife lovers.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801",
    user: {
      name: "Marcus Thorne",
      avatar: "https://randomuser.me/api/portraits/men/11.jpg",
      views: 15600
    }
  },
  {
    place: "Banff, Canada",
    description: "Crystal clear turquoise lakes surrounded by the majestic snow-capped peaks of the Canadian Rockies. A hiker's paradise.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    user: {
      name: "Sarah Miller",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      views: 5200
    }
  }
];


const FeaturedGuides = () => {
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        {guides?.map((guide, index) => (
          <View key={index} className='w-64 mr-4 rounded-2xl overflow-hidden bg-white shadow-xl'>
            <Image className='w-full h-40' resizeMode='cover' source={{uri: guide.image}}/>

            <View className='py-3'>
              <Text className='text-base font-bold text-gray-900'>{guide.place}</Text>
              <Text className='text-xs text-gary-600 bg-gray-100 rounded-lg px-1 py-1 mt-2'>{guide.description}</Text>
              <View className='flex-row items-center mt-4'>

                <Image className='w-8 h-8 rounded-full mr-2' source={{uri:guide.user.avatar}}/>
                <View className='flex-1'>
                  <Text className='text-sm font-medium text-gray-900'>{guide.user.name}</Text>
                  <Text className='text-[11px]  text-gray-500'>{guide.user.views}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default FeaturedGuides

const styles = StyleSheet.create({})