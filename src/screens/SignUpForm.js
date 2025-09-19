import { StyleSheet, Text, View, Image, Alert } from 'react-native'
import React, { useState } from 'react'
import * as SecureStore from 'expo-secure-store';
import { useDispatch } from 'react-redux';

import { authenticate } from '../store/authSlice'; 

import Input from '../components/Input'
// import { FontAwesome, FontAwesome5, Feather } from '@expo/vector-icons'
// import { FontAwesome } from "@react-native-vector-icons/fontawesome";
// import { FontAwesome5 } from "@react-native-vector-icons/fontawesome5";
// import { Feather } from "@react-native-vector-icons/feather";
import SubmitButton from '../components/SubmitButton'
import colors from '../constants/colors';

import { BASE_URL } from '../constants/connection';

const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    password: ""
}

const SignUpForm = ({hydrateData}) => {

    console.log('in sign up form...');
  
    const [user, setUser] = useState(initialState);
    const [errorMsg, setErrorMsg] = useState();

    const dispatch = useDispatch()

    const handleInputChange = (field, value) => {
      setUser(prevUser => ({...prevUser, [field]: value}))
    }

    const handleLogin = async (email, password) => {
      try {
        console.log('logging in from sign up form');
        const response = await fetch(`${BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        console.log('user data sign up form: DATA: ', data);
        
        if (data.token) {
          await SecureStore.setItemAsync('jwt_token', data.token);
          dispatch(authenticate({ token: data.token, userData: data.user }));

          // Navigate to home screen here if needed
        }
        if(hydrateData){
          hydrateData();
        }
      } catch (error) {
        console.error('Login after signup failed:', error);
      }
    };
    
    const handleSubmit = async () => {
      try {
        const response = await fetch(`${BASE_URL}/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(user),
        });
        const signupData = await response.json();
        console.log('logging sign up res data: ', signupData);
        
        if (signupData.status) { // or check suitable success flag
          // Call login now
          await handleLogin(user.email, user.password);
        } else {
          // Handle signup error
          console.error('Signup failed:', signupData.error);
          const errorMsg = signupData.error;
          setErrorMsg(signupData.error);
        }
      } catch (error) {
        console.error('Signup failed:', error);
      }
    };    

    // const handleSubmit = async () => {
    //   console.log('submit pressed');
      
    //   try {
    //     const response = await fetch(`${BASE_URL}/auth/signup`, {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json'
    //       },
    //       body: JSON.stringify(user)
    //     });
  
    //     const data = await response.json();
    //     console.log('Signup success:', data);
    //     // Handle navigation or feedback here
    //   } catch (error) {
    //     console.error('Signup failed:', error);
    //   }
    // };

    return (
      <View style={styles.screen}>
        <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/images/app-background.jpg')}
              style={styles.logo}
              resizeMode='contain'/>
        </View>
        <View style={styles.container}>
          <Input 
            id = 'firstName'
            placeholder='First Name'
            fieldHeader='First Name'
            icon='user-o'
            iconPack='Feather'
            style={{borderRadius: 10}}
            onChangeText={text => handleInputChange('firstName', text)}
          />
          <Input 
            id = 'lastName'
            placeholder='Last Name'
            fieldHeader='Last Name'
            icon='user-o'
            iconPack='Feather'
            style={{borderRadius: 10}}
            onChangeText={text => handleInputChange('lastName', text)}
          />
          <Input 
            id = 'email'
            placeholder='Email'
            fieldHeader='Email'
            icon='mail'
            iconPack='Feather'
            style={{borderRadius: 10}}
            onChangeText={text => handleInputChange('email', text)}
          />
          <Input 
            id = 'password'
            placeholder='Password'
            fieldHeader='Password'
            icon='key'
            iconPack='Feather'
            style={{borderRadius: 10}}
            onChangeText={text => handleInputChange('password', text)}
          />
          <SubmitButton
            onPress={handleSubmit}
            title="Sign Up" 
          />
          {
            errorMsg && <Text style={{color: colors.red}}>User already signed up</Text>
          }
        </View>
      </View>
    )
}

export default SignUpForm

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,          // Pushes logo down from the top
    marginBottom: 40,       // Space between logo and inputs
  },
  logo: {
    width: 100,
    height: 100,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start', // Inputs begin at the top of this container
    alignItems: 'center',
    paddingHorizontal: 24,
  }
})
