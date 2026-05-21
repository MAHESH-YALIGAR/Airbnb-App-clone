import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router'; // Added missing import
import React, { useEffect } from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Define the shape of a single item for TypeScript type safety
interface ListingItem {
  id: string;
  name: string;
  description: string;
  xl_picture_url: string;
  price: number;
  review_scores_rating: number;
  room_type: string;
  category: string;
}

interface Props {
  listing: any[] | { features?: any[] };
  refresh?: number;
  category?: string;
}

const Listing = ({ listing = [], refresh, category }: Props) => {

  // 1. Normalize data structure gracefully if it's geojson or standard array
  const normalizedListing = Array.isArray(listing)
    ? listing
    : Array.isArray(listing?.features)
      ? listing.features.map(f => ({ id: f.id, ...f.properties })) // Map properties flat
      : [];

  // 2. Filter listings to only show the category selected in the header
  const categoryLower = (category || '').toString().toLowerCase();

  const matchesCategory = (item: any) => {
    if (!category || categoryLower === '') return true;

    // Special-case 'Trending' to show highly-rated items
    if (categoryLower === 'trending') {
      const rating = Number(item.review_scores_rating ?? item.review_scores_rating) || 0;
      return rating >= 90;
    }

    // Build a searchable string from common fields
    const fields = [
      item.name,
      item.description,
      item.room_type,
      item.property_type,
      item.neighborhood,
      item.neighbourhood,
      item.city,
      item.state,
      item.country,
      Array.isArray(item.amenities) ? item.amenities.join(' ') : item.amenities,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return fields.indexOf(categoryLower) !== -1;
  };

  const filteredListings = normalizedListing.filter(matchesCategory);

  useEffect(() => {
    console.log('RELOAD LISTING', filteredListings.length, { category, refresh });
  }, [category, refresh, filteredListings]);

  // 3. Render function for each individual listing item card
  // Render one listing row for the FlatList
  const renderRow: ListRenderItem<any> = ({ item }) => (
    <Link href={`/listing/${item.id}`} asChild>
      <TouchableOpacity>
        <Animated.View style={styles.listing} entering={FadeInRight} exiting={FadeOutLeft}>
          <Animated.Image source={{ uri: item.medium_url }} style={styles.image} />
          <TouchableOpacity style={{ position: 'absolute', right: 30, top: 30 }}>
            <Ionicons name="heart-outline" size={24} color="#000" />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontFamily: 'mon-sb' }}>{item.name}</Text>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              <Ionicons name="star" size={16} />
              <Text style={{ fontFamily: 'mon-sb' }}>{item.review_scores_rating / 20}</Text>
            </View>
          </View>
          <Text style={{ fontFamily: 'mon' }}>{item.room_type}</Text>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            <Text style={{ fontFamily: 'mon-sb' }}>€ {item.price}</Text>
            <Text style={{ fontFamily: 'mon' }}>night</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredListings} // Changed from items to filteredListings
        renderItem={renderRow}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.info}>{filteredListings.length} homes</Text>}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
};

// 4. Added styling sheet to keep look clean and closely resembling Airbnb
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  info: {
    textAlign: 'center',
    fontFamily: 'mon-sb',
    fontSize: 16,
    marginVertical: 10,
    fontWeight: '700'
  },
  card: {
    padding: 16,
    gap: 10,
    marginVertical: 8,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 10,
    backgroundColor: '#fd5c63'
  },
  heartIcon: {
    position: 'absolute',
    right: 30,
    top: 30,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    width: '80%'
  },
  rating: {
    fontSize: 14,
  },
  roomType: {
    color: '#5e5e5e'
  },
  price: {
    fontWeight: 'bold'
  }
});

export default Listing;
