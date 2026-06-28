import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, } from 'react-native';
import { Place } from "../../types/places";
import { useNavigation } from '@react-navigation/native';



interface PlaceCardProps {
  place: Place;
  onAddToTodo: (id: string) => void;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place, onAddToTodo }) => {

  const navigation = useNavigation();

  const getSafetyColor = () => {
    if (place.safety.level === 'high') return '#2E7D32'; // Green
    if (place.safety.level === 'medium') return '#FFC107'; // Yellow
    return '#D32F2F'; // Red
  };

  return (

    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("PlaceDetailScreen", { place: place })}
    >

      <Text style={styles.title}>{place.name.en}</Text>
      <Text style={styles.localName}>{place.name.local}</Text>
      <View style={styles.ratingContainer}>
        <Text>⭐ {place.rating}</Text>
        <View style={[styles.safetyBadge, { backgroundColor: getSafetyColor() }]}>
          <Text style={styles.safetyText}>{place.safety.label}</Text>
        </View>
      </View>
      <Text style={styles.description}>{place.description}</Text>

      {/* Add other details like timings, fee etc. as needed */}

      <TouchableOpacity style={styles.addButton} onPress={() => onAddToTodo(place.id)}>
        <Text style={styles.addButtonText}>+ Add to List</Text>
      </TouchableOpacity>

    </TouchableOpacity>

  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    //marginHorizontal: 16,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  localName: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  safetyBadge: {
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginLeft: 12,
  },
  safetyText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  description: {
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    fontWeight: 'bold',
    color: '#333',
  },
});

export default PlaceCard;