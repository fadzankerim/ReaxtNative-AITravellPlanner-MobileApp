import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Weekend = {
    name:string;
    image:string;
}

const weekends: Weekend[] = [
    {
        name: "Annecy, France",
        image: "https://images.unsplash.com/photo-1549144511-f099e773c147"
    },
    {
        name: "Northumberland, UK",
        image: "https://images.unsplash.com/photo-1503394144415-46f488661647"
    },
    {
        name: "Slovenian Alps",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
        name: "Porto Covo, Portugal",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401"
    },
    {
        name: "Reykjavik, Iceland",
        image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae"
    }
]

const WeekendTrips = () => {
  return (
    <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
            {weekends?.map((weekend,index) => (
                <View key={index} className='mr-4 relative'>
                    <Image className='w-40 h-52 rounded-2xl' source={{uri:weekend.image}}/>
                    <View className='absolute bottom-0 left-0 right-0 h-14 rounded-b-2xl justify-center flex-1 items-center'>
                        <Text className=' text-white font-bold text-md'>{weekend.name}</Text>
                    </View>
                </View>
            ))}
        </ScrollView>
    </View>
  )
}

export default WeekendTrips

const styles = StyleSheet.create({})