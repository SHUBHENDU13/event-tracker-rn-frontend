import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'

const AppActions = props => {

    const {actionName, onPress} = props

    return (
        <TouchableOpacity 
            style={styles.container}
            onPress={onPress}
            >
            <Text style={styles.text}>{actionName}</Text>
        </TouchableOpacity>
    )
}

export default AppActions

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.darkGrey,
        marginVertical: 5,
        paddingVertical: 10,
        paddingHorizontal: 7,
        borderRadius: 5
    },
    text: {
        color: colors.white,
        fontFamily: 'medium',
        fontSize: 18
    }
})