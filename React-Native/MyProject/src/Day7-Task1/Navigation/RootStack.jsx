import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../Screens/Login';
import HomeTabs from './HomeTabs';
import ActivitiesDetails from '../Screens/ActivitiesDetails';
import SummaryDetails from '../Screens/SummaryDetails';

const Stack = createNativeStackNavigator();
export default function RootStack() {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={HomeTabs} />
        <Stack.Screen name="Activities Details" component={ActivitiesDetails} />
        <Stack.Screen name="Summary Details" component={SummaryDetails} />
    </Stack.Navigator>
  )
}