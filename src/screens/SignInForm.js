import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import * as SecureStore from 'expo-secure-store';

import Input from '../components/Input'
// import { FontAwesome, FontAwesome5, Feather } from '@expo/vector-icons'
// import { Feather } from '@expo/vector-icons'
// import { FontAwesome } from "@react-native-vector-icons/fontawesome";
// import { FontAwesome5 } from "@react-native-vector-icons/fontawesome5";
// import { Feather } from "@react-native-vector-icons/feather";
import SubmitButton from '../components/SubmitButton'

import { useDispatch, useSelector } from 'react-redux';
import { authenticate } from '../store/authSlice'; 

import { BASE_URL } from '../constants/connection';

const initialValue = {
  email: "",
  password: ""
}

const SignInForm = ({hydrateData}) => {

  // console.log('in sign in form...');

  const dispatch = useDispatch()

  const [user, setUser] = useState(initialValue)

  const handleInputChange = (field, value) => {
      setUser(prevUser => ({...prevUser, [field]: value}))
  }

  const handleSubmit = async () => {
    try {
        const response = await fetch(`${BASE_URL}/auth/login`,{
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(user)
        })
        const data = await response.json()
        console.log('login success', data);
        if(data.token){
          await SecureStore.setItemAsync('jwt_token', data.token);
        }
        // console.log('signin: token', data.token);
        // console.log('signin: user', data.data);
        
        dispatch(authenticate({
          token: data.token,
          userData: data.data
        }))

        if(hydrateData){
          hydrateData();
        }
    } catch (error) {
        console.log(error);
    }
  }

  return (
    // <ImageBackground
    //     source={require('../assets/images/app-background.jpg')}
    //     resizeMethod='cover'
    //     style={styles.backgrondImage}
    // >
    <View style={styles.screen}>
        <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/images/app-background.jpg')}
              style={styles.logo}
              resizeMode='contain'/>
        </View>
        <View style={styles.container}>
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
            title='Sign In'
            onPress={handleSubmit}
          />
        </View>
      </View>
    // </ImageBackground>
  )
}

export default SignInForm

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
  },
  backgrondImage: {
    flex: 1,
    height: 800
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