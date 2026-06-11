import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect } from 'react';
import {
  FlatList,
  Image,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  listing: any[] | { features?: any[] };
  refresh?: number;
  category?: string;
}

const Listing = ({ listing = [], refresh, category }: Props) => {
  // Normalize GeoJSON data
  const normalizedListing = Array.isArray(listing)
    ? listing.map((item: any) =>
        item.properties
          ? {
              id: item.properties.id,
              ...item.properties,
            }
          : item
      )
    : Array.isArray(listing?.features)
    ? listing.features.map((f: any) => ({
        id: f.properties.id,
        ...f.properties,
      }))
    : [];

  const categoryLower = (category || '').toLowerCase();

  const matchesCategory = (item: any) => {
    if (!category || categoryLower === '') return true;

    if (categoryLower === 'trending') {
      return Number(item.review_scores_rating || 0) >= 90;
    }

    const searchText = [
      item.name,
      item.description,
      item.room_type,
      item.property_type,
      item.neighbourhood,
      item.city,
      item.state,
      item.country,
      Array.isArray(item.amenities)
        ? item.amenities.join(' ')
        : item.amenities,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchText.includes(categoryLower);
  };

  const filteredListings = normalizedListing.filter(matchesCategory);

  useEffect(() => {
    console.log('Selected Category:', category);
    console.log('Total Listings:', normalizedListing.length);
    console.log('Filtered Listings:', filteredListings.length);

    if (normalizedListing.length > 0) {
      console.log(
        'First Item:',
        JSON.stringify(normalizedListing[0], null, 2)
      );
    }
  }, [category, refresh]);

  const renderRow: ListRenderItem<any> = ({ item }) => {
    const imageUrl =
      item.medium_url ||
      item.xl_picture_url ||
      item.thumbnail_url ||
      null;

    const rating = item.review_scores_rating
      ? (Number(item.review_scores_rating) / 20).toFixed(1)
      : 'N/A';

    const price = item.price ?? 0;

    const name = item.name || 'Listing';

    const roomType = item.room_type || 'Room';

    return (
      <Link href={`/listing/${item.id}`} asChild>
        <TouchableOpacity activeOpacity={0.8}>
          <View style={styles.listing}>
            <View style={{ position: 'relative' }}>
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.noImage}>
                  <Text>No Image</Text>
                </View>
              )}

              <TouchableOpacity style={styles.heart}>
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
              <View style={styles.titleRow}>
                <Text style={styles.name} numberOfLines={2}>
                  {name}
                </Text>

                <View style={styles.ratingRow}>
                  <Ionicons
                    name="star"
                    size={16}
                    color="#000"
                  />
                  <Text style={styles.rating}>{rating}</Text>
                </View>
              </View>

              <Text style={styles.roomType}>
                {roomType}
              </Text>

              <View style={styles.priceRow}>
                <Text style={styles.price}>
                  €{price}
                </Text>

                <Text style={styles.nightText}>
                  night
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Link>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredListings}
        renderItem={renderRow}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={
          <Text style={styles.info}>
            {filteredListings.length} homes
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Listing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  info: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 10,
  },

  listing: {
    marginHorizontal: 16,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',

    elevation: 3,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  image: {
    width: '100%',
    height: 240,
  },

  noImage: {
    width: '100%',
    height: 240,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: 8,
    borderRadius: 20,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },

  rating: {
    marginLeft: 4,
    fontWeight: 'bold',
  },

  roomType: {
    color: '#666',
    marginTop: 4,
  },

  priceRow: {
    flexDirection: 'row',
    marginTop: 8,
  },

  price: {
    fontWeight: 'bold',
  },

  nightText: {
    marginLeft: 4,
    color: '#666',
  },
});