import { useAuth } from '@clerk/clerk-expo';
import { Link } from 'expo-router';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Button } from 'react-native-elements';

const Profile = () => {
    // 1. Destructure the signOut function along with loading/signing states
    const { isLoaded, isSignedIn, signOut } = useAuth();

    // 2. Prevent UI flickering or crashes while Clerk is initializing
    if (!isLoaded) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, padding: 20 }}>
            {/* 3. Show Login button if user is not signed in */}
            {!isSignedIn && (
                <Link href="/(modals)/login" asChild>
                    <Button title="Login" />
                </Link>
            )}

            {/* 4. Show Logout button with working signOut function if signed in */}
            {isSignedIn && (
                <Button title="Logout" onPress={() => signOut()} />
            )}
        </View>
    );
};

export default Profile;
