import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import HomeNavigator from './HomeNavigator';
import AuthScreen from '../screens/AuthScreen';
import * as SecureStore from 'expo-secure-store';
import { authenticate, logout } from '../store/authSlice';
import { ActivityIndicator, ImageBackground, View } from 'react-native';
import { BASE_URL } from '../constants/connection';

const AppNavigator = () => {

  // const token = true;
  const dispatch = useDispatch();
  // const token = useSelector(state => state.auth.token);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState(null);


  const hydrateData = async () => {
    try {
      console.log('fetching token from store...');
      
      const storedToken = await SecureStore.getItemAsync('jwt_token');

      console.log('Token from store: ', storedToken);
      
      if(storedToken){
        const bearerToken = 'Bearer ' + storedToken;
        const response = await fetch(`${BASE_URL}/user/userDetails`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': bearerToken
          } 
        })
        if (response.ok) {
          const userData = await response.json();
          console.log('User details: ', userData);
          
          setToken(storedToken);
          dispatch(authenticate({ token: storedToken, userData }));
        } else {
          console.log('Token validation failed, removing stored token');
          await SecureStore.deleteItemAsync('jwt_token');
        }
      } else {
        console.log('Token not found in storage');
        setToken(null)
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    hydrateData();
  }, [dispatch]);

  if (isLoading) {
    return (
      <ImageBackground
        source={require('../assets/images/app-background.jpg')}
        resizeMethod='cover'
        style={{flex: 1}}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
        source={require('../assets/images/app-background.jpg')}
        resizeMethod='cover'
        style={{flex: 1}}
    >
        <NavigationContainer>
          {token !== null && token !== undefined ? <HomeNavigator hydrateData={hydrateData}/> : <AuthScreen hydrateData={hydrateData}/>}
        </NavigationContainer>
    </ImageBackground>
  );
};

export default AppNavigator;
