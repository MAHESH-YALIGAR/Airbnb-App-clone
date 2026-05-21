import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Main Stack Navigation Configuration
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
            <Stack.Screen
                name="(tab)"
                options={{
                    headerShown: false
                }}
            />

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

            <Stack.Screen name='listing/[id]' options={{ headerTitle: '' }} />
        </Stack>
    );
};

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <StackLayout />
        </GestureHandlerRootView>
    );
}
