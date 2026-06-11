
import listingsData from  "@/assets/data/airbnb-listings.json"
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useNavigation } from 'expo-router';import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, Share } from 'react-native';


import Animated, {
  SlideInDown,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from "react-native-reanimated";
import Color from '@/constants/Color';

const { width } = Dimensions.get('window');
const IMG_HEIGHT = 300;
const DetailPage = () => {
    // Correct destructuring using curly braces {} instead of parentheses ()
    const { id } = useLocalSearchParams();
     const listing = (listingsData as any[]).find((item) => item.id === id);
  const navigation = useNavigation();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();

  const shareListing = async () => {
    try {
      await Share.share({
        title: listing.name,
        url: listing.listing_url,
      });
    } catch (err) {
      console.log(err);
    }
  };
    return (
        <View>
            <Text>DetailPage ID: {id} </Text>
        </View>
    );
};

export default DetailPage; // Remember to export your component
