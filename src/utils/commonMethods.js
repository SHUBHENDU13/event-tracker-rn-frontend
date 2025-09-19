import * as SecureStore from 'expo-secure-store';
import { authenticate, logout } from '../store/authSlice';

import { BASE_URL } from '../constants/connection';

export const hydrateData = async ({setToken, setIsLoading, dispatch}) => {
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