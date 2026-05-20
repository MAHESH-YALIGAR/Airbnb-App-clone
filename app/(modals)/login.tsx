import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = () => {
    // Add email auth logic here
    console.log('Logging in with:', email, password);
  };

  const handleSocialLogin = (platform) => {
    // Add social auth logic here
    console.log(`Logging in with ${platform}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          className="px-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Text className="text-3xl font-bold text-slate-800 text-center mb-8">
            Welcome Back
          </Text>

          {/* Input Fields */}
          <View className="space-y-4 mb-4">
            <TextInput
              className="h-14 border border-slate-200 rounded-xl px-4 text-base bg-slate-50 text-slate-900"
              placeholder="Email"
              placeholderTextColor="#94a3b8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TextInput
              className="h-14 border border-slate-200 rounded-xl px-4 text-base bg-slate-50 text-slate-900"
              placeholder="Password"
              placeholderTextColor="#94a3b8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Primary Continue Button */}
          <TouchableOpacity 
            onPress={handleEmailLogin}
            className="bg-blue-600 h-14 rounded-xl justify-center items-center mt-2 active:bg-blue-700"
            activeOpacity={0.8}
          >
            <Text className="text-white text-base font-semibold">
              Continue
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center my-8">
            <View className="flex-1 h-px bg-slate-200" />
            <Text className="mx-4 text-slate-400 text-sm font-medium">
              or continue with
            </Text>
            <View className="flex-1 h-px bg-slate-200" />
          </View>

          {/* Social Buttons */}
          <View className="space-y-3">
            {/* Google */}
            <TouchableOpacity 
              onPress={() => handleSocialLogin('Google')}
              className="h-14 rounded-xl justify-center items-center border border-slate-200 bg-white active:bg-slate-50"
              activeOpacity={0.7}
            >
              <Text className="text-slate-700 text-base font-medium">
                Continue with Google
              </Text>
            </TouchableOpacity>

            {/* Apple */}
            <TouchableOpacity 
              onPress={() => handleSocialLogin('Apple')}
              className="h-14 rounded-xl justify-center items-center bg-black active:opacity-90"
              activeOpacity={0.9}
            >
              <Text className="text-white text-base font-medium">
                Continue with Apple
              </Text>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity 
              onPress={() => handleSocialLogin('Facebook')}
              className="h-14 rounded-xl justify-center items-center bg-[#1877F2] active:opacity-90"
              activeOpacity={0.9}
            >
              <Text className="text-white text-base font-medium">
                Continue with Facebook
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
