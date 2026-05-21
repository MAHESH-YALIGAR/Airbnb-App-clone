import { Stack } from 'expo-router';
import React, { useMemo, useState } from 'react'; // Added useMemo import
import { View } from 'react-native';
import ExploreHeader from '../../components/ExploreHeader';
import Listing from "../../components/Listing";

// 1. Import your JSON listing files (Adjust paths if your constants folder is elsewhere)
import listingsData from '../../constants/airbnb.listing.json';
import listingsDataGeo from '../../constants/airbnb.listing.geo.json';

// Uncomment these when you are ready to use your Map and BottomSheet components
// import ListingsBottomSheet from '../../components/ListingsBottomSheet';
// import ListingsMap from '../../components/ListingsMap';

const Page = () => {
  // 2. Safely type-cast and memoize your data to prevent accidental re-runs
  const items = useMemo(() => listingsData, []);
  const geoItems = useMemo(() => listingsDataGeo, []); // Fixed typo from 'getoItems'

  const [category, setCategory] = useState<string>('Tiny homes');

  const onDataChanged = (category: string) => {
    console.log("Selected Category:", category);
    setCategory(category);
  };

  return (
    // 3. Removed hardcoded marginTop to let Stack.Screen handle the header layout safely
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      
      {/* Define your custom header layout */}
      <Stack.Screen
        options={{
          header: () => <ExploreHeader onCategoryChanged={onDataChanged} />,
        }}
      />

      {/* 4. Pass the real 'items' array instead of an empty array '[]' */}
      <Listing category={category} refresh={0} listing={items} />

      {/* Uncomment these layouts when you are ready to implement Map and Bottom Sheet views */}
      {/* 
      <ListingsMap listings={geoItems} />
      <ListingsBottomSheet listings={items} category={category} /> 
      */}
    </View>
  );
};

export default Page;
