import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Button, Card, Text } from 'react-native-paper'
import { profile } from '../Data'

export default function Profile({ navigation}) {
  return (
    <View style={styles.container}>
      <Card mode="elevated">
        <Card.Content>
          <Text variant="titleLarge">{profile.name}</Text>
          <Text variant="bodyMedium">Age: {profile.age}</Text>
          <Text variant="bodyMedium">Weight: {profile.weight} kg</Text>
          <Text variant="bodyMedium">Height: {profile.height} cm</Text>
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            onPress={() => {navigation.navigate('Login')}}
            >
              Logout
            </Button>
        </Card.Actions>
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  }
})