import React from 'react';
import { View, Text, Image, ScrollView, Pressable, Dimensions } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeftIcon, 
  MapPinIcon, 
  ClockIcon, 
  SparklesIcon, 
  TicketIcon, 
  LightbulbIcon, 
  CircleCheckBigIcon,
  SunIcon, CloudRainIcon, ThermometerIcon, ShirtIcon, 
  Thermometer,
  ThermometerSun
} from 'lucide-react-native';
import { GuideStackParamList } from '../navigation/GuideStack';

const { width } = Dimensions.get('window');

const GuideDetail = () => {
  const route = useRoute<RouteProp<GuideStackParamList, 'GuideDetail'>>();
  const navigation = useNavigation();
  const { place } = route.params;

  return (
    <View className="flex-1 bg-white">
      {/* 1. Transparent Header */}
      <SafeAreaView className="absolute z-10 top-0 left-0 right-0">
        <View className="flex-row justify-between px-4 mt-2">
          <Pressable 
            onPress={() => navigation.goBack()}
            className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full items-center justify-center border border-white/30"
          >
            <ChevronLeftIcon size={24} color="white" />
          </Pressable>
          <View className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full items-center justify-center border border-white/30">
            <SparklesIcon size={20} color="white" />
          </View>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 160 }}>
        {/* 2. Hero Image */}
        <View className="relative">
          <Image source={{ uri: place.image }} className="w-full h-[500px]" resizeMode="cover" />
          <View className="absolute bottom-0 left-0 right-0 h-40 bg-white" style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40 }} />
        </View>

        {/* 3. Main Content Container */}
        <View className="px-6 -mt-32">
          {/* Title Card */}
          <View className="bg-white rounded-[32px] p-6 shadow-xl shadow-slate-200 border border-slate-50">
            <View className="flex-row justify-between items-center mb-2">
              <View className="bg-blue-100 px-3 py-1 rounded-full">
                <Text className="text-blue-600 font-bold text-[10px] uppercase tracking-tighter">{place.attributes.type}</Text>
              </View>
              <View className="flex-row items-center">
                <ClockIcon size={14} color="#64748b" />
                <Text className="text-slate-500 ml-1 text-xs font-medium">{place.attributes.bestTime}</Text>
              </View>
            </View>
            <Text className="text-4xl font-black text-slate-900 mb-2">{place.name}</Text>
            <View className="flex-row items-center">
              <MapPinIcon size={16} color="#3b82f6" />
              <Text className="text-slate-400 ml-1 font-semibold">{place.attributes.location}</Text>
            </View>
          </View>

          {/* About Section */}
          <View className="mt-8">
            <Text className="text-xl font-bold text-slate-900">The Vibe</Text>
            <Text className="text-slate-500 mt-2 text-base leading-6 font-medium">
              {place.description}
            </Text>
          </View>

          {/*3-Day Itinerary */}
          <View className="mt-10">
            <View className="flex-row items-center mb-6">
              <SparklesIcon size={22} color="#3b82f6" />
              <Text className="text-2xl font-black text-slate-900 ml-2">Daily Plan</Text>
            </View>

            {place.attributes.itinerary.map((day, idx) => (
              <View key={idx} className="mb-8 flex-row">
                <View className="items-center mr-4">
                  <View className="w-10 h-10 bg-slate-900 rounded-full items-center justify-center z-10">
                    <Text className="text-white font-bold">{day.day}</Text>
                  </View>
                  {idx !== place.attributes.itinerary.length - 1 && <View className="w-[2px] h-full bg-slate-100 absolute top-10" />}
                </View>
                <View className="flex-1 pt-1">
                  <Text className="text-lg font-bold text-slate-900 mb-3">{day.title}</Text>
                  {day.activities.map((task, i) => (
                    <View key={i} className="flex-row items-center mb-3 bg-slate-50 p-3 rounded-2xl">
                      <CircleCheckBigIcon size={18} color="#3b82f6" />
                      <Text className="text-slate-600 ml-3 font-medium">{task}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>

          {/* 4. Weather & Packing Widget */}
          <View className="">
            <View className='flex-row items-start justify-start'>

              <Text className="text-xl font-black text-slate-900 mb-4">Climate Pulse</Text>
              <ThermometerSun />
            </View>

            <View className="bg-orange-50/50 rounded-[32px] p-6 border border-orange-100 flex-row justify-between items-center">
              {/* Temperature Data */}
              <View>
                <View className="flex-row items-center">
                  <SunIcon size={20} color="#f97316" />
                  <Text className="ml-2 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    Avg. during {place.attributes.bestTime}
                  </Text>
                </View>

                <View className="flex-row items-baseline mt-1">
                  <Text className="text-4xl font-black text-slate-900">22°</Text>
                  <Text className="text-xl font-bold text-slate-400 ml-1">/ 14°C</Text>
                </View>
              </View>

              {/* Vertical Divider */}
              <View className="h-12 w-[1px] bg-orange-200" />

              {/* AI Packing Recommendation */}
              <View className="items-center">
                <View className="bg-white p-2 rounded-full shadow-sm mb-1">
                  <ShirtIcon size={20} color="#f97316" />
                </View>
                <Text className="text-[10px] font-bold text-slate-900">Light Jacket</Text>
                <Text className="text-[9px] text-slate-500 uppercase">Required</Text>
              </View>
            </View>

            {/* Seasonal Tip */}
            <View className="flex-row items-center mt-3 ml-2">
              <CloudRainIcon size={14} color="#64748b" />
              <Text className="text-slate-500 text-xs ml-2 font-medium">
                Expect light showers. Our AI suggests bringing a compact umbrella.
              </Text>
            </View>
          </View>

          {/* 5. Logistics (Fees & Tips) */}
          <View className="mt-4">
            <Text className="text-2xl font-black text-slate-900 mb-6">Logistics & Tips</Text>
            <View className="flex-row flex-wrap justify-between">
              {place.attributes.sightDetails.map((sight, i) => (
                <View key={i} className="w-full bg-blue-50/50 rounded-3xl p-5 border border-blue-100 mb-4">
                  <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-lg font-bold text-slate-900">{sight.name}</Text>
                    <View className="flex-row items-center bg-green-100 px-3 py-1 rounded-full">
                      <TicketIcon size={12} color="#16a34a" />
                      <Text className="text-green-700 font-bold text-xs ml-1">{sight.fee}</Text>
                    </View>
                  </View>
                  <View className="flex-row items-start bg-white/60 p-3 rounded-2xl">
                    <LightbulbIcon size={16} color="#eab308" />
                    <Text className="text-slate-500 text-xs ml-2 italic leading-4 flex-1">
                      {sight.tip}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      
    </View>
  );
};

export default GuideDetail;