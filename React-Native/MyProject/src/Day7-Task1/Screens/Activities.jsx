import { FlatList, StyleSheet, View } from 'react-native';
import React from 'react';
import { activities } from '../Data';
import { Card, Button, Text } from 'react-native-paper';

export default function Activities({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Card mode="elevated">
            <Card.Content>
              <Text variant="titleLarge">{item.name}</Text>
              <Text variant="bodyMedium">{item.category}</Text>
              <Text variant="bodyMedium">{item.intensity}</Text>
            </Card.Content>
            <Card.Actions>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('Activities Details', { item: item })}
              >
                View Details
              </Button>
            </Card.Actions>
          </Card>
        )} 
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 16,
  }
});
