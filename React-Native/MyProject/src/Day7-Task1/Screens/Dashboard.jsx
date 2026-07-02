import { FlatList, StyleSheet, View } from 'react-native';
import React from 'react';
import { summaryCards } from '../Data';
import { Card, Button, Text } from 'react-native-paper';

export default function Dashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={summaryCards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Card mode="elevated">
            <Card.Content>
              <Text variant="titleLarge">{item.title}</Text>
              <Text variant="bodyMedium">{item.value}</Text>
              <Text variant="bodyMedium">{item.unit}</Text>
            </Card.Content>
            <Card.Actions>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('Summary Details', { item: item })}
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
