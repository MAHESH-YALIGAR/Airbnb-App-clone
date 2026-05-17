import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const Page = () => {
    return (
        <View>
            <Link href="/(modals)/login"><Text>login</Text></Link>
            <Link href="/(modals)/booking"><Text>booking</Text></Link>
            <Link href={{ pathname: '/listing/[id]', params: { id: '123' } }}><Text>listing</Text></Link>
        </View>
    )
}

export default Page