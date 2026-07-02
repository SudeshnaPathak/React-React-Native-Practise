import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../Screens/Dashboard';
import Activities from '../Screens/Activities';
import Profile from '../Screens/Profile';

const Tabs = createBottomTabNavigator();
export default function HomeTabs() {
  return (
   <Tabs.Navigator>
    <Tabs.Screen name='Dashboard' component={Dashboard} />
    <Tabs.Screen name='Activities' component={Activities} />
    <Tabs.Screen name='Profile' component={Profile} />
   </Tabs.Navigator>
  )
}