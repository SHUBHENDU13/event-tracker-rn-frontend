import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const SubmitButton = props => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.buttonStyle}
        onPress={props.onPress}>
        <Text>{props.title}</Text>
      </TouchableOpacity>
    </View>
  )
}

export default SubmitButton

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 10,
    marginVertical: 10
  },
  buttonStyle: {
    backgroundColor: 'white',
    height: 40,
    borderRadius: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.9
  }
})