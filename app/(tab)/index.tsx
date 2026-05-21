import { Stack } from 'expo-router'
import React, { useState } from 'react'
import { View } from 'react-native'
import ExploreHeader from '../../components/ExploreHeader'
import Listing from ".../../components/Listing"

// import ListingsBottomSheet from '../../components/ListingsBottomSheet'
// import ListingsMap from '../../components/ListingsMap'
const Page = () => {
  // const items = useMemo(() => listingsData as any, []);
  // const getoItems = useMemo(() => listingsDataGeo, []);
  const [category, setCategory] = useState<string>('Tiny homes');
  const onDataChanged = (category: string) => {
    console.log(category);
    setCategory(category);
  };

  return (
    <View style={{ flex: 1, marginTop: 80 }}>
      {/* Define pour custom header */}
      <Stack.Screen
        options={{
          header: () => <ExploreHeader onCategoryChanged={onDataChanged} />,
        }}
      />
      {/* <ListingsMap listings={getoItems} />
      <ListingsBottomSheet listings={items} category={category} /> */}
    </View>
  )
}

export default Page