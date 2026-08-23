import { Link } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';


const SignUp = () => {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">
                Sign Up
            </Text>
            <Link href="/(auth)/sign-up">Sign in</Link>
        </View>
    );
}

export default SignUp;