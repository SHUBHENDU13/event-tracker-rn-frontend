
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {Provider} from 'react-redux'
import {store} from './store/store'

import SplashScreen from './screens/SplashScreen';
import { useEffect, useState } from 'react';
import * as Font from 'expo-font'

import colors from './constants/colors';
import AppNavigator from './navigation/AppNavigator';

export default function App() {

    const [showSplash, setShowSplash] = useState(true);

    // loading fonts
    // loadFonts();

    useEffect(() => {
      const prepare = async () => {
        try {
          await Font.loadAsync({
            "black": require("./assets/fonts/Roboto-Black.ttf"),
            "blackItalic": require("./assets/fonts/Roboto-BlackItalic.ttf"),
            "bold": require("./assets/fonts/Roboto-Bold.ttf"),
            "boldItalic": require("./assets/fonts/Roboto-BoldItalic.ttf"),
            "italic": require("./assets/fonts/Roboto-Italic.ttf"),
            "light": require("./assets/fonts/Roboto-Light.ttf"),
            "lightItalic": require("./assets/fonts/Roboto-LightItalic.ttf"),
            "medium": require("./assets/fonts/Roboto-Medium.ttf"),
            "mediumItalic": require("./assets/fonts/Roboto-MediumItalic.ttf"),
            "regular": require("./assets/fonts/Roboto-Regular.ttf"),
            "thin": require("./assets/fonts/Roboto-Thin.ttf"),
            "thinItalic": require("./assets/fonts/Roboto-ThinItalic.ttf"),
            })
          } 
          catch (error) {
            console.log(error);
        }
      }
      prepare();
    }, [])

    // timeout for keeping splash screen for 3 sec as loading font is fast
    setTimeout(() => {
      setShowSplash(false);
    }, 3000)

    return (
      <GestureHandlerRootView style={{flex: 1, backgroundColor: colors.nearlyBlack}}>
      {
        showSplash ? 
        <SplashScreen/> : 
        <Provider store={store}>
          <SafeAreaProvider>
            <SafeAreaView edges={['left', 'right', 'bottom']} style={{flex: 1}}>
              <AppNavigator/>
            </SafeAreaView>
          </SafeAreaProvider>
        </Provider>
      }
      </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
