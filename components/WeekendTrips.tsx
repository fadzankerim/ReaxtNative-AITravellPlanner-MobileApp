import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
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
    <View className="mt-8">
      {/* Section Header */}
      <View className="flex-row justify-between items-end px-2 mb-4">
        <View>
          <Text className="text-2xl font-black text-slate-900 leading-7">Weekend Getaways</Text>
          <Text className="text-slate-400 font-medium text-sm">Perfect 2-3 day escapes</Text>
        </View>
        <Pressable>
          <Text className="text-blue-600 font-bold text-xs uppercase tracking-widest">See All</Text>
        </Pressable>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 10, paddingRight: 8 }}
        snapToInterval={176} // Card width (160) + margin (16)
        decelerationRate="fast"
      >
        {weekends.map((weekend, index) => {
          // Splitting name: "Annecy, France" -> ["Annecy", "France"]
          const [location, country] = weekend.name.split(', ');

          return (
            <Pressable key={index} className="mr-4 w-40">
              <View className="relative shadow-sm shadow-black/10">
                <Image 
                  className="w-40 h-56 rounded-[28px]" 
                  source={{ uri: weekend.image }} 
                  resizeMode="cover"
                />
                
                {/* Text Overlay */}
                <View className="absolute bottom-5 left-4 right-2">
                  <Text 
                    className="text-white font-black text-lg leading-tight"
                    style={{ 
                      textShadowColor: 'rgba(0, 0, 0, 0.6)', 
                      textShadowOffset: { width: 0, height: 1 }, 
                      textShadowRadius: 8 
                    }}
                  >
                    {location}
                  </Text>
                  <Text 
                    className="text-white/90 font-medium text-[10px] uppercase tracking-wider"
                    style={{ 
                      textShadowColor: 'rgba(0, 0, 0, 0.6)', 
                      textShadowOffset: { width: 0, height: 1 }, 
                      textShadowRadius: 8 
                    }}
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

export default WeekendTrips

const styles = StyleSheet.create({})