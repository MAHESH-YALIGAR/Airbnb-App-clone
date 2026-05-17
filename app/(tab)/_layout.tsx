import { Tabs } from 'expo-router';
import React from 'react';
const layout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            {/* <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => (<Ionicons name="home" size={size} color={color} />) }} />
            <Tabs.Screen name="explore" options={{ title: "Explore", tabBarIcon: ({ color, size }) => (<Ionicons name="search" size={size} color={color} />) }} />
            <Tabs.Screen name="wishlists" options={{ title: "Wishlists", tabBarIcon: ({ color, size }) => (<Ionicons name="heart" size={size} color={color} />) }} />
            <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color, size }) => (<Ionicons name="person" size={size} color={color} />) }} />
            <Tabs.Screen name="inbox" options={{ title: "Inbox", tabBarIcon: ({ color, size }) => (<Ionicons name="mail" size={size} color={color} />) }} />*/}
        </Tabs>
    )
}

export default layout