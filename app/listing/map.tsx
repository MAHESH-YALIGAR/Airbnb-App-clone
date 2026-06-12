import listingsDataGeo from '@/assets/data/airbnb-listings.geo.json';
import ListingsMap from '@/components/ListingsMap';
import React from 'react';

export default function MapPage() {
  return (
    <ListingsMap listings={listingsDataGeo} />
  );
}