import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import PageContainer from '../components/PageContainer'
import Event from '../components/Event'
import colors from '../constants/colors'
import { useSelector } from 'react-redux'
import { ScrollView } from 'react-native-gesture-handler'
import { BASE_URL } from '../constants/connection'

const ExploreScreen = () => {

  const [eventData, setEventData] = useState([]); 

  useEffect(() => {
    const fetchEvents = async () => {
        try {
          const response = await fetch(`${BASE_URL}/event`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          })
          const data = await response.json()
          console.log(data);
          setEventData(data.events); 
      } catch (error) {
        console.log('Fetch event data failed', error);
      }
    } 
    fetchEvents();
  }, [])
  return (
    <SafeAreaView style={styles.safeArea}>
      <PageContainer style={styles.container}>
        <Text style={styles.headerText}>Nearby events</Text>
        <FlatList 
          data={eventData}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Event
              {...item}
            />
          )}
        />
      </PageContainer>
    </SafeAreaView>
  )
}

export default ExploreScreen

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.nearlyBlack,
  },
  container: {
    backgroundColor: colors.nearlyBlack,
    paddingHorizontal: 5,
  },
  headerText: {
    color: colors.white,
    fontFamily: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  eventTextStyle: {
    color: 'black'
  }
})