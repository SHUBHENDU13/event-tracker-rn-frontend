import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import PageContainer from '../components/PageContainer';
import { Feather } from "@react-native-vector-icons/feather";
import colors from '../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context'

const AboutScreen = ({navigation}) => {

    const handleGoBack = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <PageContainer style={{ padding: 0}}>
                <TouchableOpacity 
                    onPress={handleGoBack}
                    style={styles.backButton}
                    >
                    <Feather name="chevron-left" size={24} color="white" />
                </TouchableOpacity>
                <View style={styles.aboutScreenContent}>
                    <Text style={{color: 'white'}}>AboutScreen</Text>
                </View>
            </PageContainer>
        </SafeAreaView>
    )
}

export default AboutScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.nearlyBlack,
    },
    backButton: {
        position: 'absolute',
        top: 16, // adjust for SafeArea if needed
        left: 16,
        zIndex: 10,
        borderRadius: 24,
        padding: 5,
    },
    aboutScreenContent: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center'
    }
})