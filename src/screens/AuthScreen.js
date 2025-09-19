import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import PageContainer from '../components/PageContainer'
import { ScrollView } from 'react-native-gesture-handler'
import SignInForm from './SignInForm'
import SignUpForm from './SignUpForm'
import colors from '../constants/colors'

const AuthScreen = ({hydrateData}) => {

    const [isSignUp, setIsSignUp] = useState(false);

    console.log('in auth screen...');

    return (
        <SafeAreaView style={styles.container}>
            <PageContainer>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'height' : undefined}
                    keyboardVerticalOffset={100}
                    style={styles.keyboardAvoidingView}
                    >
                    <ScrollView>
                        {isSignUp ? <SignUpForm hydrateData={hydrateData}/> : <SignInForm hydrateData={hydrateData}/>}
                        <TouchableOpacity
                            onPress={() => setIsSignUp(prevState => !prevState)}
                            style={styles.linkContainer}
                            >
                            <Text style={styles.linkText}>{`Go to ${isSignUp ? 'Sign In' : 'Sign Up'}`}</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </KeyboardAvoidingView>
            </PageContainer>
        </SafeAreaView>
    )
}

export default AuthScreen

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    keyboardAvoidingView: {
        flex: 1,
        justifyContent: 'center'
    }, 
    linkContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 15
    },
    linkText: {
        color: colors.white,
        fontFamily: 'medium',
        fontSize: 16,
        letterSpacing: 0.3
    }
})