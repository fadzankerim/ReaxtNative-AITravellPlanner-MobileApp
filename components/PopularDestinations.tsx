import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MapPinIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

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
    <View className="mt-6">
      <View className="flex-row justify-between items-end px-2 mb-4">
        <View>
          <Text className="text-2xl font-black text-slate-900 leading-7">Popular</Text>
          <Text className="text-slate-400 font-medium text-sm">Top destinations for you</Text>
        </View>
        <Pressable>
          <Text className="text-blue-600 font-bold text-xs uppercase tracking-widest">See All</Text>
        </Pressable>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 10, paddingRight: 8 }}
        snapToInterval={176} // w-40 (160) + mr-4 (16)
        decelerationRate="fast"
      >
        {destinations.map((destination, index) => {
          // Splitting name: "Kyoto, Japan" -> ["Kyoto", "Japan"]
          const [city, country] = destination.name.split(', ');

          return (
            <Pressable key={index} className="mr-4 w-40">
              <View className="relative shadow-sm shadow-black/20">
                <Image 
                  className="w-40 h-56 rounded-[28px]" 
                  source={{ uri: destination.image }} 
                  resizeMode="cover"
                />
                
                {/* Text Container aligned to bottom-left */}
                <View className="absolute bottom-5 left-4 right-2">
                  <Text 
                    className="text-white font-black text-xl leading-tight"
                    style={{ textShadowColor: 'rgba(0, 0, 0, 0.75)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 10 }}
                  >
                    {city}
                  </Text>
                  <Text 
                    className="text-white/90 font-medium text-xs"
                    style={{ textShadowColor: 'rgba(0, 0, 0, 0.75)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 10 }}
                  >
                    {country}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default PopularDestinations

const styles = StyleSheet.create({})