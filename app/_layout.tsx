import { ClerkLoaded, ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
    throw new Error('Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env');
}

// 1. Create the navigation layout component
const StackLayout = () => {
    const router = useRouter();

    return (
        <Stack
            screenOptions={{
                headerTitleStyle: {
                    fontWeight: 'bold',
                    fontSize: 18,
                    color: '#000',
                },
                headerTintColor: '#007AFF',
            }}
        >
            {/* Main Tab Navigation */}
            <Stack.Screen
                name="(tab)"
                options={{
                    headerShown: false
                }}
            />

            {/* Login Modal Screen */}
            <Stack.Screen
                name="(modals)/login"
                options={{
                    presentation: 'modal',
                    title: 'Login or Sign In',
                    headerShown: true,
                    headerTitleAlign: 'center',
                    headerStyle: {
                        backgroundColor: '#fff',
                    },
                    headerLeft: () => (
                        <TouchableOpacity onPress={() => router.back()} style={{ paddingLeft: 10 }}>
                            <Text style={{ color: '#007AFF', fontSize: 16 }}>Close</Text>
                        </TouchableOpacity>
                    ),
                }}
            />

            {/* Dynamic Listing Screen */}
            <Stack.Screen name='listing/[id]' options={{ headerTitle: '' }} />
        </Stack>
    );
};

// 2. Export the globally wrapped component as default
export default function RootLayout() {
    return (
        <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
            <ClerkLoaded>
                <StackLayout />
            </ClerkLoaded>
        </ClerkProvider>
    );
}
