import React from 'react';
import { FlatList, StyleSheet, Text, View, Pressable, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import TodoItem from './TodoItem';
import { MyTodoItem } from '../../api/placesApi'; 
import Ionicons from '@react-native-vector-icons/ionicons';
import { 
    useGetMyListQuery,
    useDeleteMyListItemMutation,
    useUpdateMyListItemMutation
} from '../../api/placesApi';



const TodoScreen = () => {

    const navigation = useNavigation();

    
    const { 
        data: todoPlaces, 
        isLoading, 
        isError,
        error 
    } = useGetMyListQuery();

    
    const [deleteMyListItem, { isLoading: isDeleting }] = useDeleteMyListItemMutation();
    const [updateMyListItem, { isLoading: isUpdating }] = useUpdateMyListItemMutation();


    // api is not create from server side 
    const handleRemoveFromTodo = async (listItemId: string) => {
        if (isDeleting) return;
        try {
            await deleteMyListItem(listItemId).unwrap();
            // Success! The list will refetch automatically.
        } catch (err) {
            console.error('Failed to delete item:', err);
            Alert.alert("Error", "Could not remove item from list.");
        }
    };




    
    const handleUpdateStatus = async (item: MyTodoItem) => {
        if (isUpdating) return;
        
        // Determine the new status
        const newStatus = item.status === 'Visited' ? 'Not Visited' : 'Visited';
        
        try {
            await updateMyListItem({ id: item.listItemId, status: newStatus }).unwrap();
            // Success! The list will refetch automatically.
        } catch (err) {
            console.error('Failed to update status:', err);
            Alert.alert("Error", "Could not update status.");
        }
    };



    
    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text>Loading Your Plan...</Text>
            </View>
        );
    }


    if (isError) {
        return (
            <View style={styles.centered}>
                <Text style={styles.emptyText}>Error loading your list.</Text>
                <Text style={styles.emptySubText}>{error?.toString()}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Travel Plan</Text>
                <Pressable onPress={() => navigation.navigate("PlacesListScreen")}>
                    <Ionicons name='add-outline' size={33} color={"blue"} />
                </Pressable>
            </View>

        
            {todoPlaces && todoPlaces.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Your list is empty.</Text>
                    <Text style={styles.emptySubText}>Add places from the list to see them here.</Text>
                </View>
            ) : (
                <FlatList
                    data={todoPlaces}
                    keyExtractor={(item) => item.listItemId}
                    renderItem={({ item }) => (
                        <TodoItem 
                            place={item} 
                            onRemove={handleRemoveFromTodo} 
                            onUpdateStatus={handleUpdateStatus}
                        />
                    )}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1, 
    },
    header: {
        paddingTop: 16,
        paddingBottom: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '400',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#555',
    },
    emptySubText: {
        fontSize: 14,
        color: '#888',
        marginTop: 8,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    }
});

export default TodoScreen;