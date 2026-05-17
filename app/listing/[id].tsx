
import { useLocalSearchParams } from 'expo-router'; // Correct import path
import React from 'react';
import { Text, View } from 'react-native';

const Page = () => {
    // Correct destructuring using curly braces {} instead of parentheses ()
    const { id } = useLocalSearchParams();

    return (
        <View>
            <Text>Page ID: {id} </Text>
        </View>
    );
};

export default Page; // Remember to export your component
