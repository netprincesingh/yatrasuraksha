import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MyTodoItem } from "../../api/placesApi"; 
import Ionicons from '@react-native-vector-icons/ionicons';

interface TodoItemProps {
    place: MyTodoItem; 
    onRemove: (listItemId: string) => void;
    onUpdateStatus: (item: MyTodoItem) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ place, onRemove, onUpdateStatus }) => {


    const isVisited = place.status === 'Visited';

    const getSafetyColor = () => {
        if (place.safety.level === 'high') return '#E8F5E9'; // Light Green
        if (place.safety.level === 'medium') return '#FFF8E1'; // Light Yellow
        return '#FFEBEE'; // Light Red
    };

    const getSafetyTextColor = () => {
        if (place.safety.level === 'high') return '#2E7D32';
        if (place.safety.level === 'medium') return '#FFA000';
        return '#C62828';
    };

    return (
        <View style={styles.itemContainer}>
            <View style={styles.infoContainer}>
                

                <Text style={[styles.title, isVisited && styles.visitedText]}>
                    {place.name.en}
                </Text>

                <Text style={styles.location}>📍 {place.location.area}</Text>

                <View style={[styles.safetyBadge, { backgroundColor: getSafetyColor() }]}>
                    <Text style={[styles.safetyText, { color: getSafetyTextColor() }]}>
                        {place.safety.label}
                    </Text>
                </View>


            </View>

            {/* 
            <TouchableOpacity onPress={() => onRemove(place.listItemId)}>
                <Ionicons name='close-outline' size={33} color={"red"} />
            </TouchableOpacity>
            */}

            
            <View style={{ width: 15 }} />
            
            
            <TouchableOpacity onPress={() => onUpdateStatus(place)}>
                <Ionicons 
                    name={isVisited ? 'checkmark-done-circle' : 'checkmark-done-outline'} 
                    size={30} 
                    color={isVisited ? "green" : "blue"} 
                />
            </TouchableOpacity>


        </View>
    );
};



const styles = StyleSheet.create({
    itemContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    infoContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000', 
    },
    visitedText: {
        textDecorationLine: 'line-through',
        color: '#888', 
    },
    location: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    safetyBadge: {
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 8,
        marginTop: 8,
        alignSelf: 'flex-start',
    },
    safetyText: {
        fontWeight: 'bold',
        fontSize: 12,
    },
});

export default TodoItem;