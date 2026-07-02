import { StyleSheet, Text, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import React from 'react'

export default function Login({ navigation}) {
  return (
    <View style={styles.container}>
      <TextInput
        label='Username'
        mode='outlined'
      />
      <TextInput
        label='Password'
        mode='outlined'
        secureTextEntry={true}
      />
      <Button
        mode='contained'
        onPress={() => navigation.navigate('Home')}
      >
        Login
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 20,
    marginTop: 20,
    gap: 20,
  },
})