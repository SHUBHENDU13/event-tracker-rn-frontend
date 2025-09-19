import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import * as SecureStore from 'expo-secure-store';

import PageContainer from '../components/PageContainer'
import colors from '../constants/colors'
import AppActions from '../components/AppActions'
import { logout } from '../store/authSlice'
import { clearWishlist } from '../store/wishlistSlice'
import { useNavigation } from '@react-navigation/native';

const SettingsScreen = ({hydrateData}) => {

    const dispatch = useDispatch();

    const navigation = useNavigation();

    const token = useSelector(state => state.auth.token)
    const userData = useSelector(state => state.auth.userData)

    // const handleLogout = async () => {
    //     console.log('logout pressed...');
    //     await SecureStore.deleteItemAsync('jwt_token');
    //     dispatch(logout());
    //   };

    const handleLogout = async () => {
        try {
            // Clear token from SecureStore
            await SecureStore.deleteItemAsync('jwt_token');
            
            // Dispatch logout action to clear Redux state
            dispatch(clearWishlist())
            dispatch(logout());
            if(hydrateData){
                hydrateData();
            }
        } catch (error) {
            console.error('Error during logout:', error);
            // Still dispatch logout even if SecureStore fails
            dispatch(logout());
        }
    };

    const handleAboutMe = () => {
        console.log('About clicked');
        navigation.push('AboutScreen')
    }

    return (
        <PageContainer style={styles.container}>
            <Text style={styles.headerText}>Settings</Text>
            <AppActions 
                actionName='Logout'
                onPress={() => handleLogout()}
            />
            <AppActions 
                actionName='About Me'
                onPress={() => handleAboutMe()}
            />
        </PageContainer>
    )
}

export default SettingsScreen

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.nearlyBlack,
        paddingHorizontal: 5
    },
    headerText: {
        color: colors.white,
        fontFamily: 'bold',
        fontSize: 18,
        paddingBottom: 10,
    }
})