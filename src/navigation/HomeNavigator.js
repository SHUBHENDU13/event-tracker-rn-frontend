import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyListScreen from '../screens/MyListScreen';
import ExploreScreen from '../screens/ExploreScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Feather, Ionicons } from '@expo/vector-icons';
import { FontAwesome } from "@react-native-vector-icons/fontawesome";
import { FontAwesome5 } from "@react-native-vector-icons/fontawesome5";
import { Feather } from "@react-native-vector-icons/feather";
import EventScreen from '../screens/EventScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../constants/colors';
import AboutScreen from '../screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = ({hydrateData}) => {
  return (
    <Tab.Navigator 
    screenOptions={{
      headerShown: true,           // Show the header
      headerTitle: '',             // No title
      headerStyle: {
        backgroundColor: colors.nearlyBlack,  // Match your app background
        height: 60,                // Make it smaller (default is around 90-100)
        elevation: 0,              // Remove shadow on Android
        shadowOpacity: 0,          // Remove shadow on iOS
      },
      headerTitleStyle: {
        fontSize: 1,               // Ensure no text shows
      }
    }}
    >
      <Tab.Screen 
        name='MyList' 
        component={MyListScreen} 
        options={{
        tabBarLabel: 'My List',
        tabBarIcon: ({color, size}) => (
          <Feather name="list" size={size} color={color} />
        )     
      }}/>
      <Tab.Screen name='Explore' component={ExploreScreen} options={{
        tabBarLabel: 'Explore',
        tabBarIcon: ({color, size}) => (
          <Feather name="search" size={size} color={color} />
        )
      }}/>
      <Tab.Screen name='Settings' options={{
        tabBarLabel: 'Settings',
        tabBarIcon: ({color, size}) => (
          <Feather name="settings" size={size} color={color} />
        )
      }}>
        {(props) => <SettingsScreen {...props} hydrateData={hydrateData} />}
      </Tab.Screen>
    </Tab.Navigator>
  )
}

const HomeNavigator = ({hydrateData}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs">
        {(props) => <TabNavigator {...props} hydrateData={hydrateData} />}
      </Stack.Screen>
      <Stack.Screen name='EventScreen' component={EventScreen} />
      <Stack.Screen name='AboutScreen' component={AboutScreen}/>
    </Stack.Navigator>
  ) 
}

export default HomeNavigator

