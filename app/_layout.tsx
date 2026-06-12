import ModalHeaderText from '@/components/ModalHeaderText';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
// Main Stack Navigation Configuration
import Colors from '@/constants/Color';
import { Ionicons } from '@expo/vector-icons';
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
            <Stack.Screen name='listing/map' options={{ headerTitle: '' }} />
           
              <Stack.Screen
        name="(modals)/booking"
        options={{
          presentation: 'transparentModal',
          animation: 'fade',
          headerTransparent: true,
          headerTitle: (props) => <ModalHeaderText />,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                backgroundColor: '#fff',
                borderColor: Colors.grey,
                borderRadius: 20,
                borderWidth: 1,
                padding: 4,
              }}>
              <Ionicons name="close-outline" size={22} />
            </TouchableOpacity>
          ),
        }}
      />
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
