import { FlatList, StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import PageContainer from '../components/PageContainer'
import Event from '../components/Event'
import colors from '../constants/colors'
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from '../constants/connection'
import { setWishlist } from '../store/wishlistSlice'

const emptyWishlistImage = require('../assets/images/empty-wishlist-image-removebg-preview.png');

const MyListScreen = () => {

  const dispatch = useDispatch();

  const [eventData, setEventData] = useState([]); 

  const userData = useSelector(state => state.auth.userData)
  const wishlistEvents = useSelector(state => state.wishlist.events)
  console.log('wishlist events from state: ', wishlistEvents);
  
  useEffect(() => {
    console.log('fetching wishlist events from db in my list screen');
      const fetchEvents = async () => {
        try {
          const response = await fetch(`${BASE_URL}/event/wishlist?email=${userData.userData.email}`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          })
          const data = await response.json()
          setEventData(data.events); 
          
          const userEmail = userData.userData.email;
          const events = data.events;
          console.log('user email: ', userEmail);
          console.log('user events: ', events);
          
          // dispatch(setWishlist({
          //   email: userEmail,
          //   events
          // }))
          if (userEmail && Array.isArray(events)) {
            console.log('dispatching action ....');
            
            dispatch(setWishlist({ email: userEmail, events }));
          } else {
            console.log("Dispatch payload invalid:", { userEmail, events });
          }
          
        } catch (error) {
          console.log('Fetch event data failed', error);
        }
      } 
      fetchEvents();
  }, [])

  useEffect(() => {
    console.log('fetching wishlist events from redux state');
    setEventData(wishlistEvents)
  }, [wishlistEvents])

  return (
    <PageContainer style={styles.container}>
      <Text style={styles.headerText}>My List</Text>
      {
        eventData && eventData.length > 0 ? 
          <FlatList 
            data={eventData}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <Event
                {...item}
              />
            )}
          /> : 
          <View style={styles.emptyWishlistContainer}>
            <Image source={emptyWishlistImage} style={styles.imageStyle}/>
            <Text style={styles.emptyListText}>You should explore</Text>
          </View>
      }
    </PageContainer>
  )
}

export default MyListScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.nearlyBlack,
    paddingHorizontal: 5
  },
  headerText: {
    color: colors.white,
    fontFamily: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  eventTextStyle: {
    color: 'black'
  },
  emptyWishlistContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
    width: 200,
    resizeMode: 'contain',
  },
  emptyListText: {
    color: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'bold',
    fontSize: 24,
    marginTop: 5
  }
})