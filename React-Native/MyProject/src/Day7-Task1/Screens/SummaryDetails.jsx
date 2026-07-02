import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Card, Text } from 'react-native-paper';

export default function SummaryDetails({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Card mode="elevated">
        <Card.Content>
          <Text variant="titleLarge">{item.title}</Text>
          <Text variant="bodyMedium">Value: {item.value} {item.unit}</Text>
          <Text variant="bodyMedium">Target: {item.target} {item.unit}</Text>
          <Text variant="bodyMedium">Progress: {item.progress * 100}%</Text>
          <Text variant="bodyMedium">Updated: {item.lastUpdated}</Text>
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
