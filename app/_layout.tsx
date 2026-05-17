import { ClerkLoaded, ClerkProvider } from '@clerk/expo';
import { Stack, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

// 1. Create a valid custom tokenCache object for Clerk using SecureStore
const tokenCache = {
    async getToken(key) {
        try {
            const item = await SecureStore.getItemAsync(key);
            return item;
        } catch (error) {
            console.error("Clerk token fetch error:", error);
            await SecureStore.deleteItemAsync(key);
            return null;
        }
    },
    async saveToken(key, value) {
        try {
            return await SecureStore.setItemAsync(key, value);
        } catch (error) {
            console.error("Clerk token save error:", error);
        }
    },
};

const publishableKey = "pk_test_ZXF1YWwtZG92ZS0xMC5jbGVyay5hY2NvdW50cy5kZXYk";

// 2. Main Stack Navigation Configuration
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

// 3. Export the globally wrapped application
export default function RootLayout() {
    return (
        <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
            <ClerkLoaded>
                <StackLayout />
            </ClerkLoaded>
        </ClerkProvider>
    );
}
