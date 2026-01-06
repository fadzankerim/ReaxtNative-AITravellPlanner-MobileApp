import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { EyeIcon } from 'lucide-react-native';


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
  // Helper to format views (e.g., 12400 -> 12.4k)
  const formatViews = (num: number) => {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num;
  };

  return (
    <View className="mt-1">
      <View className="flex-row justify-between items-center px-4 mb-4">
        <Text className="text-2xl font-black text-slate-900 tracking-tight">
          Featured Guides
        </Text>
        <Pressable>
          <Text className="text-blue-600 font-bold text-xs uppercase tracking-widest">See all</Text>
        </Pressable>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 15, paddingRight: 8 }}
        snapToInterval={280} // Makes it feel "snappy"
        decelerationRate="fast"
      >
        {guides.map((guide, index) => (
          <Pressable 
            key={index} 
            className="w-[260px] mr-5 bg-white rounded-[32px] overflow-hidden shadow-xl shadow-slate-200 border border-slate-100"
          >
            {/* Image Section with "Views" Badge */}
            <View className="relative">
              <Image 
                className="w-full h-44" 
                source={{ uri: guide.image }} 
                resizeMode="cover" 
              />
              <View className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full flex-row items-center">
                <EyeIcon size={12} color="white" />
                <Text className="text-[10px] text-white font-bold ml-1">
                  {formatViews(guide.user.views)}
                </Text>
              </View>
            </View>

            {/* Content Section */}
            <View className="p-4">
              <Text className="text-lg font-black text-slate-900" numberOfLines={1}>
                {guide.place}
              </Text>
              
              <Text 
                className="text-slate-500 text-xs mt-1 leading-4" 
                numberOfLines={2}
              >
                {guide.description}
              </Text>

              {/* User Section */}
              <View className="flex-row items-center mt-4 pt-3 border-t border-slate-50">
                <Image 
                  className="w-8 h-8 rounded-full bg-slate-200" 
                  source={{ uri: guide.user.avatar }} 
                />
                <View className="ml-2">
                  <Text className="text-xs font-bold text-slate-900">
                    {guide.user.name}
                  </Text>
                  <Text className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                    Travel Expert
                  </Text>
                </View>
                
                {/* Minimal Arrow for "Open" */}
                <View className="ml-auto bg-slate-100 p-1.5 rounded-full">
                   <Text className="text-[10px]">↗</Text>
                </View>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default FeaturedGuides;