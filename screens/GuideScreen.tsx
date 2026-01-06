import React from 'react';
import { ScrollView, Text, View, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPinIcon, CalendarIcon, ChevronRightIcon } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { GuideStackParamList } from '../navigation/GuideStack';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';

const places = [
  {
    id: "1",
    name: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800",
    description: "The capital of France, famous for art, fashion, and iconic landmarks.",
    attributes: {
      location: "Paris, France",
      type: "City",
      bestTime: "April to June",
      attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame"],
      itinerary: [
        { day: 1, title: "Iconic Landmarks", activities: ["Climb the Eiffel Tower", "Picnic at Champ de Mars", "Arc de Triomphe at Sunset"] },
        { day: 2, title: "Art & Culture", activities: ["Louvre Museum (Morning)", "Tuileries Garden Walk", "Dinner in Le Marais"] },
        { day: 3, title: "Bohemian Vibes", activities: ["Explore Montmartre", "Sacre-Coeur Views", "Seine River Night Cruise"] }
      ],
      sightDetails: [
        { name: "Louvre", fee: "€22", tip: "Closed on Tuesdays. Enter via the Carrousel entrance to skip the main pyramid line." },
        { name: "Eiffel Tower", fee: "€29", tip: "Book 2 months in advance or try for 9 PM tickets for a sparkling view." }
      ]
    }
  },
  {
    id: "2",
    name: "Rome",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800",
    description: "The Eternal City, filled with ancient history and Roman architecture.",
    attributes: {
      location: "Rome, Italy",
      type: "City",
      bestTime: "April to June",
      attractions: ["Colosseum", "Roman Forum", "Trevi Fountain"],
      itinerary: [
        { day: 1, title: "Ancient Empire", activities: ["Colosseum Guided Tour", "Roman Forum Walk", "Sunset at Palatine Hill"] },
        { day: 2, title: "Vatican & Piazzas", activities: ["Vatican Museums", "St. Peter's Basilica", "Evening at Piazza Navona"] },
        { day: 3, title: "Fountains & Pasta", activities: ["Trevi Fountain", "Pantheon Visit", "Trastevere Food Tour"] }
      ],
      sightDetails: [
        { name: "Colosseum", fee: "€18", tip: "Your ticket includes the Forum; start at the Forum entrance for shorter security queues." },
        { name: "Vatican", fee: "€20", tip: "Strict dress code: shoulders and knees must be covered." }
      ]
    }
  },
  {
    id: "6",
    name: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800",
    description: "Japan’s capital blending traditional culture with cutting-edge technology.",
    attributes: {
      location: "Tokyo, Japan",
      type: "City",
      bestTime: "March to May",
      attractions: ["Shibuya Crossing", "Tokyo Tower", "Senso-ji Temple"],
      itinerary: [
        { day: 1, title: "Neon & Heights", activities: ["Shibuya Crossing", "Harajuku Street Food", "Shibuya Sky Observatory"] },
        { day: 2, title: "Tradition", activities: ["Asakusa Senso-ji Temple", "Sumida River Walk", "Ueno Park Museums"] },
        { day: 3, title: "Electronic City", activities: ["Akihabara Tech Exploration", "TeamLab Borderless", "Shinjuku Golden Gai Dinner"] }
      ],
      sightDetails: [
        { name: "TeamLab", fee: "¥3,800", tip: "Book 3 weeks ahead. Wear shorts as some rooms have knee-deep water." },
        { name: "Tokyo Tower", fee: "¥1,200", tip: "Visit at dusk to see the city lights begin to glow." }
      ]
    }
  },
  {
    id: "8",
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800",
    description: "A futuristic desert city known for luxury and modern architecture.",
    attributes: {
      location: "Dubai, UAE",
      type: "City",
      bestTime: "Nov to March",
      attractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah"],
      itinerary: [
        { day: 1, title: "Modern Marvels", activities: ["Burj Khalifa Top Floor", "Dubai Fountain Show", "Dubai Mall Aquarium"] },
        { day: 2, title: "Desert & Culture", activities: ["Morning Desert Safari", "Old Dubai Gold Souk", "Abra Boat Ride"] },
        { day: 3, title: "Beach & Palm", activities: ["Palm Jumeirah Boardwalk", "Atlantis Waterpark", "JBR Beach Sunset"] }
      ],
      sightDetails: [
        { name: "Burj Khalifa", fee: "AED 179", tip: "Prime hour (sunset) is double price. Go at 4 PM to see day and night views." },
        { name: "Desert Safari", fee: "AED 150", tip: "Bring a light jacket; the desert temperature drops significantly after dark." }
      ]
    }
  }
];

const GuideScreen = () => {

  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Header */}
        <View className="px-6 py-6">
          <Text className="text-3xl font-black text-slate-900">Explore</Text>
          <Text className="text-slate-500 text-lg">Curated by our AI for you</Text>
        </View>

        {/* Places List */}
        <View className="px-6 space-y-8">
          {places.map((place) => (
            <Pressable key={place.id} className="active:opacity-95"
             onPress={() => navigation.navigate('GuideDetail',{place})}
            >
              <View className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-md mb-2">
                
                {/* Large Image Header */}
                <Image 
                  source={{ uri: place.image }} 
                  className="w-full h-64" 
                  resizeMode="cover" 
                />

                {/* Content Overlay/Section */}
                <View className="p-5">
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-2xl font-bold text-slate-900">{place.name}</Text>
                    <View className="bg-blue-50 px-3 py-1 rounded-full">
                      <Text className="text-blue-600 font-bold text-xs uppercase tracking-widest">
                        {place.attributes.type}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center mb-3">
                    <MapPinIcon size={14} color="#64748b" />
                    <Text className="text-slate-500 ml-1 text-sm font-medium">
                      {place.attributes.location}
                    </Text>
                  </View>

                  <Text className="text-slate-600 leading-5 mb-4">
                    {place.description}
                  </Text>

                  {/* Attributes Row */}
                  <View className="flex-row bg-slate-50 p-4 rounded-2xl justify-between mb-4">
                    <View className="flex-row items-center">
                      <CalendarIcon size={16} color="#3b82f6" />
                      <View className="ml-2">
                        <Text className="text-[10px] text-slate-400 font-bold uppercase">Best Time</Text>
                        <Text className="text-xs text-slate-700 font-semibold">{place.attributes.bestTime}</Text>
                      </View>
                    </View>
                    <View className="h-full w-[1px] bg-slate-200" />
                    <View>
                      <Text className="text-[10px] text-slate-400 font-bold uppercase">Must See</Text>
                      <Text className="text-xs text-slate-700 font-semibold">
                        {place.attributes.attractions[0]} & more
                      </Text>
                    </View>
                  </View>

                  {/* Action Button */}
                  <View className="flex-row justify-between items-center">
                    <View className="flex-row">
                      {place.attributes.attractions.slice(0, 2).map((tag, i) => (
                        <View key={i} className="mr-2 px-2 py-1 bg-slate-100 rounded-md">
                          <Text className="text-[10px] text-slate-500">#{tag.replace(/\s+/g, '')}</Text>
                        </View>
                      ))}
                    </View>
                    <View className="bg-slate-900 rounded-full p-2">
                      <ChevronRightIcon size={20} color="white" />
                    </View>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GuideScreen;