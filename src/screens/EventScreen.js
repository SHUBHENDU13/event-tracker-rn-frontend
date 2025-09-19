import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState} from 'react'
import PageContainer from '../components/PageContainer'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useDispatch, useSelector } from 'react-redux'
import { setWishlist } from '../store/wishlistSlice'

import colors from '../constants/colors'
import { ScrollView } from 'react-native-gesture-handler'
// import { Feather, Ionicons, AntDesign } from '@expo/vector-icons'
import { FontAwesome } from "@react-native-vector-icons/fontawesome";
import { FontAwesome5 } from "@react-native-vector-icons/fontawesome5";
import { Feather } from "@react-native-vector-icons/feather";
import { AntDesign } from "@react-native-vector-icons/ant-design";

import { BASE_URL } from '../constants/connection';

const EventScreen = ({ route, navigation }) => {

    const dispatch = useDispatch();

    const {_id, title, artist, city, date, description, duration, name, organizer, place, state, thumbnail} = route.params
    
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
    });

    const [isWishlisted, setIsWishlisted] = useState(false)

    const jwtToken = useSelector(state => state.auth.token)

    const userData = useSelector(state => state.auth.userData)
    console.log('user data from state: ', userData);
    const wishlistEvents = useSelector(state => state.wishlist.events)
    console.log('wishlist data from state: ',wishlistEvents);

    // setting the isWishlisted state according to users wishlist from redux state
    useEffect(() => {
        const isInWishlist = wishlistEvents.find(event => event._id === _id);
        if (isInWishlist) {
            setIsWishlisted(true);
        }
    }, [wishlistEvents, _id]);

    // go back function
    const handleGoBack = () => {
        navigation.goBack();
    }

    // handling wishlist press button
    const handleWishlist = async () => {
        console.log('wishllst pressed...');
        try {
            const bearerToken = 'Bearer ' + jwtToken;

            if(!isWishlisted){
                // add to wishlist
                console.log('calling add to wishlist');
                
                const response = await fetch(`${BASE_URL}/event/wishlist/add`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': bearerToken
                    },
                    body: JSON.stringify({
                        userId: userData.userData._id,
                        eventId: _id
                    })
                })
                const responseData = await response.json();

                dispatch(setWishlist({
                    email: userData.userData.email,
                    events: responseData.events
                }))
                if(responseData.status === 'success'){
                    setIsWishlisted(true)
                }
            } else {
                // remove from wishlist
                console.log('calling remove from wishlist');
                
                const response = await fetch(`${BASE_URL}/event/wishlist/remove`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': bearerToken
                    },
                    body: JSON.stringify({
                        userId: userData.userData._id,
                        eventId: _id
                    })
                })
                const responseData = await response.json();               
                
                dispatch(setWishlist({
                    email: userData.userData.email,
                    events: responseData.events
                }))
                if(responseData.status === 'success'){
                    setIsWishlisted(false)
                }
            }
        } catch (error) {
            console.log(error);
            
        }

        // setIsWishlisted(prev => !prev)
        // console.log(userData);
    }

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <ScrollView>
                <PageContainer style={{padding: 0}}>
                    <View style={styles.imageContainer}>
                        <TouchableOpacity 
                            onPress={handleGoBack}
                            style={styles.backButton}
                            >
                            <Feather name="chevron-left" size={24} color="white" />
                        </TouchableOpacity>
                        <TouchableOpacity 
                            onPress={handleWishlist}
                            style={{...styles.wishlistButton, }}
                            >
                                {isWishlisted ? (
                                        <AntDesign name="heart" size={24} color="red" />  // Filled red heart
                                    ) : (
                                        <Feather name="heart" size={24} color={"white"} />  // Outline heart
                                    )}
                            {/* <Feather name="heart" size={24} color={isWishlisted ? "red" : "white"} /> */}
                        </TouchableOpacity>
                        <Image source={{uri: thumbnail}} style={styles.image}/>
                    </View>
                    <View style={styles.eventDescription}>
                        <Text style={{...styles.eventTitle, }}>{name}</Text>
                        <Text style={{...styles.artist, ...styles.textStyle}}>{artist}</Text>
                        <Text style={{...styles.description, ...styles.textStyle, fontFamily: 'italic'}} numberOfLines={2}>{description}</Text>
                        <Text style={{...styles.description, ...styles.textStyle}} numberOfLines={2}>Venue: {place}, {city}, {state}</Text>
                        <Text style={{...styles.description, ...styles.textStyle}} numberOfLines={2}>Date: {formattedDate}</Text>
                        <Text style={{...styles.description, ...styles.textStyle}} numberOfLines={2}>Duration: {duration}</Text>
                        <Text style={{...styles.description, ...styles.textStyle}} numberOfLines={2}>Organizer: {organizer}</Text>
                    </View>
                </PageContainer>
            </ScrollView>
        </SafeAreaView>
    )
}

export default EventScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.nearlyBlack,
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: 600, // Adjust as needed
        marginBottom: 0, // Remove margin to let image flush to top
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: 'red',
        marginTop: 10
    },
    image: {
        height: '100%',
        width: '100%',
        resizeMode: 'cover',
        borderRadius: 5
    },
    backButton: {
        position: 'absolute',
        top: 16, // adjust for SafeArea if needed
        left: 16,
        zIndex: 10,
        backgroundColor: 'rgba(6, 6, 6, 0.6)', // Optional for better contrast
        borderRadius: 24,
        padding: 5,
    },
    wishlistButton: {
        position: 'absolute',
        top: 16, // adjust for SafeArea if needed
        right: 16,
        zIndex: 10,
        backgroundColor: 'rgba(6, 6, 6, 0.6)', // Optional for better contrast
        borderRadius: 24,
        padding: 5,
    },
    textStyle: {
        paddingVertical: 3
    },
    eventDescription: {
        marginTop: 10,
        backgroundColor: colors.dullOrange,
        borderRadius: 5,
        paddingHorizontal: 5,
        paddingVertical: 10,
        marginBottom: 20
    },
    eventTitle: {
        fontSize: 24,
        fontFamily: 'bold',
        color: colors.nearlyBlack,
        letterSpacing: 0.3,
    },
    artist: {
        fontSize: 18,
        fontFamily: 'medium',
        color: colors.textWhite,
        letterSpacing: 0.3
    },
    description: {
        fontSize: 16,
        fontFamily: 'regular',
        color: colors.textWhite,
        letterSpacing: 0.3
    }
})