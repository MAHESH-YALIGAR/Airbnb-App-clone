import { Text, View } from 'react-native';
// import { defaultStyles } from '@/constants/Styles';
import { useEffect } from 'react';
// import { BottomSheetFlatList, BottomSheetFlatListMethods } from '@gorhom/bottom-sheet';


interface Props{
  listing:any[];
  refresh:number;
  category:string;

}


const Listings=({listing,refresh,category}:Props)=>{
useEffect(()=>{
  console.log('RELOAD LISTING',listing.length)
},[category])
}


const Listing = () => {
  return (
    <View>
      <Text>Listing</Text>
    </View>
  )
}

export default Listing