import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Card, Text } from 'react-native-paper';

export default function ActivitiesDetails({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Card mode="elevated">
        <Card.Content>
          <Text variant="titleLarge">{item.name}</Text>
          <Text variant="bodyMedium">Category: {item.category}</Text>
          <Text variant="bodyMedium">Intensity: {item.intensity}</Text>
          <Text variant="bodyMedium">Duration: {item.defaultDuration}</Text>
          <Text variant="bodyMedium">Calories/Min: {item.caloriesBurnedPerMin}</Text>
          <Text variant="bodyMedium">Description: {item.description}</Text>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
});
