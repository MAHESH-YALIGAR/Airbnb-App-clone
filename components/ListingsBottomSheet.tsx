import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Color';
import Listing from './Listing';

interface ListingsBottomSheetProps {
  listings: any[];
  category: string;
}

// Simplified bottom sheet wrapper for our Listing component
const ListingsBottomSheet = ({ listings, category }: ListingsBottomSheetProps) => {
  const [refresh, setRefresh] = useState<number>(0);

  const onShowMap = () => {
    setRefresh(refresh + 1);
  };

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, marginBottom: 80 }}>
        <Listing listing={listings} refresh={refresh} category={category} />
      </View>
      <View style={styles.absoluteView}>
        <Link href="/listing/map" asChild>
          <TouchableOpacity onPress={onShowMap} style={styles.btn}>
            <Text style={{ fontFamily: 'mon-sb', color: '#fff' }}>
              Map
            </Text>

            <Ionicons
              name="map"
              size={20}
              style={{ marginLeft: 10 }}
              color="#fff"
            />
          </TouchableOpacity>
        </Link>
      </View>
    </View >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },
  absoluteView: {
    position: 'absolute',
    bottom: 30,
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
  },
  btn: {
    backgroundColor: Colors.dark,
    padding: 14,
    height: 50,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
});

export default ListingsBottomSheet;