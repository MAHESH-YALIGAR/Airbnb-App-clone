import { Button } from '@react-navigation/elements'
import { Link } from 'expo-router'
import React from 'react'
import { View, Text } from 'react-native'
import { useAuth } from '@clerk/clerk-expo'

const profile = () => {
    const { signOut, isSignedIn } = useAuth()
    return (
        <View>
            <Button title="Logout" onPress={() => signOut()} />
            {!isSignedIn && (
                <Link href={('/(modals)/login')}>
                    <Text>Login</Text>
                </Link>
            )}
        </View>
    )
}

export default profile