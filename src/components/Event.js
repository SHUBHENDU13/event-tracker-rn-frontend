import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import colors from '../constants/colors'
import { useNavigation } from '@react-navigation/native';

const Event = props => {

    const navigation = useNavigation();

    const {_id, title, artist, city, date, description, duration, name, organizer, place, state, thumbnail} = props

    const handleEventPress = props => {
        navigation.navigate('EventScreen',{
            _id, title, artist, city, date, description, duration, name, organizer, place, state, thumbnail
          });
    }

    return (
        <TouchableOpacity 
            style={styles.container}
            onPress={handleEventPress}
            >
            <Image source={{uri: thumbnail}} style={styles.thumbnailImage}/>
            <View style={styles.eventDescription}>
                <Text style={styles.eventHeader}>{name}</Text>
                <Text style={styles.eventHeader}>{artist}</Text>
                <Text style={styles.eventHeader} numberOfLines={1}>{description}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default Event

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.darkGrey,
        marginVertical: 5,
        paddingVertical: 5,
        borderRadius: 5,
        width: '100%',
        maxWidth: 400, 
        elevation: 1,
        shadowColor: 'white',
        shadowOffset: 0.3
    },
    thumbnailImage: {
        height: 100,
        width: '100%',
        resizeMode: 'cover',
    },
    eventDescription: {
        backgroundColor: colors.lightGrey,
        borderRadius: 5,
        padding: 5,
        color: colors.red
    },
    eventHeader: {
        fontFamily: 'medium'
    }
})