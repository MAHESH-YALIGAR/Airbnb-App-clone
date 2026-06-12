import React, { memo, useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import MapView from 'react-native-map-clustering';
import { Marker } from 'react-native-maps';

import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';

import Colors from '@/constants/Color';
import { defaultStyles } from '@/constants/Styles';

interface Props {
  listings: {
    features?: any[];
  };
}

const INITIAL_REGION = {
  latitude: 52.52,
  longitude: 13.40,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

const ListingsMap = memo(({ listings }: Props) => {
  const router = useRouter();
  const mapRef = useRef<any>(null);

  useEffect(() => {
    console.log('Listings Received:', listings);

    if (listings?.features?.length > 0) {
      console.log(
        'First Listing:',
        JSON.stringify(listings.features[0], null, 2)
      );
    }

    setTimeout(() => {
      onLocateMe();
    }, 1000);
  }, []);

  const onMarkerSelected = (item: any) => {
    const id = item?.properties?.id;

    console.log('Selected ID:', id);

    if (!id) return;

    router.push(`/listing/${id}`);
  };

  const onLocateMe = async () => {
    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      console.log('Location Status:', status);

      if (status !== 'granted') {
        return;
      }

      const location =
        await Location.getCurrentPositionAsync({});

      console.log('User Location:', location.coords);

      const region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 1,
        longitudeDelta: 1,
      };

      mapRef.current?.animateToRegion(region, 1000);
    } catch (error) {
      console.log('Location Error:', error);
    }
  };

  const renderCluster = (cluster: any) => {
    const { id, geometry, onPress, properties } = cluster;

    return (
      <Marker
        key={`cluster-${id}`}
        coordinate={{
          latitude: geometry.coordinates[1],
          longitude: geometry.coordinates[0],
        }}
        onPress={onPress}
      >
        <View style={styles.marker}>
          <Text style={styles.clusterText}>
            {properties.point_count}
          </Text>
        </View>
      </Marker>
    );
  };

  return (
    <View style={defaultStyles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        initialRegion={INITIAL_REGION}
        animationEnabled={false}
        clusterColor="#ffffff"
        clusterTextColor="#000000"
        clusterFontFamily="mon-sb"
        renderCluster={renderCluster}
      >
        {listings?.features?.map((item: any) => {
          const latitude = Number(
            item?.properties?.latitude
          );

          const longitude = Number(
            item?.properties?.longitude
          );

          const id = item?.properties?.id;

          if (!latitude || !longitude) {
            return null;
          }

          return (
            <Marker
              key={id}
              coordinate={{
                latitude,
                longitude,
              }}
              onPress={() => onMarkerSelected(item)}
            >
              <View
                style={[
                  styles.marker,
                  {
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                  },
                ]}
              >
                <Text style={styles.markerText}>
                  € {item.properties.price}
                </Text>
              </View>
            </Marker>
          );
        })}
      </MapView>

      <TouchableOpacity
        style={styles.locateBtn}
        onPress={onLocateMe}
      >
        <Ionicons
          name="navigate"
          size={24}
          color={Colors.dark}
        />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  marker: {
    paddingVertical: 10,
    paddingHorizontal: 14,

    backgroundColor: '#ffffff',

    borderRadius: 20,

    borderWidth: 2,
    borderColor: '#000',

    elevation: 8,

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  markerText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'mon-sb',
  },

  clusterText: {
    color: '#000',
    textAlign: 'center',

    fontSize: 20,
    fontWeight: 'bold',

    fontFamily: 'mon-sb',
  },

  locateBtn: {
    position: 'absolute',
    top: 70,
    right: 20,

    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,

    elevation: 2,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 1,
      height: 10,
    },
  },
});

export default ListingsMap;