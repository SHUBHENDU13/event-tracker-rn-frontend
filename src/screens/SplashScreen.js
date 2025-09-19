import { StyleSheet, Text, View, ImageBackground } from 'react-native'
import React from 'react'

const SplashScreen = () => {
  return (
    <ImageBackground 
        style={styles.container}
        source={require('../assets/images/app-background.jpg')}
        resizeMode='cover'>
            <View style={styles.textWrapper}>
                <Text style={styles.splashText}>Welcome</Text>
            </View>
    </ImageBackground>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    textWrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    splashText: {
        color: 'white',
        fontSize: 36,
        fontFamily: 'medium',
        opacity: 0.5
    }
})