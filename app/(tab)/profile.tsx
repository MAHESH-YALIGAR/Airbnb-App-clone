import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const Profile = () => {
    return (
        <View>
            <Text>Profile</Text>
            <Link href="/(modals)/login">
                <Text>Login</Text>
            </Link>
        </View>
    )
}

export default Profile