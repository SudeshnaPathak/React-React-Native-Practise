import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import RootStack from './Navigation/RootStack'

export default function App() {
  return (
    <NavigationContainer>
        <RootStack />
    </NavigationContainer>
  )
}