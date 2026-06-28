import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator, Alert } from 'react-native';
import PlaceCard from "./PlaceCard";
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../../components/header/Header';
import { Picker } from '@react-native-picker/picker';
import {useGetCitiesQuery,
    useGetPlacesByCityQuery,
    useAddPlaceToMyListMutation
} from "../../api/placesApi";


const PlacesListScreen = () => {

    const [selectedCity, setSelectedCity] = useState<string | undefined>();
    const { data: citiesData, isLoading: isLoadingCities } = useGetCitiesQuery();   
    const { 
        data: cityPlaces, 
        isLoading: isLoadingPlaces,
        isFetching: isFetchingPlaces, 
        isError: isErrorPlaces,
    } = useGetPlacesByCityQuery(selectedCity!, {
        skip: !selectedCity,
    });


    const [addPlaceToMyList, { isLoading: isAdding }] = useAddPlaceToMyListMutation();




    const handleAddToTodo = async (id: string) => {
        if (isAdding) return; 

        console.log(`Attempting to add place with ID: ${id}`);
        try {
            
            await addPlaceToMyList(id).unwrap();
            console.log(`Successfully added place: ${id}`);
            
            
        } catch (err) {
            console.error('Failed to add place: ', err);
            Alert.alert("Error", "Failed to add place to your list.");
        }
    };



    const renderContent = () => {


        // While places are loading for the first time
        if (isLoadingPlaces) {
            return <ActivityIndicator size="large" color="#0000ff" style={styles.centered} />;
        }
        // After city is selected, but re-fetching (e.g., city changed)
        if (isFetchingPlaces) {
             return <ActivityIndicator size="large" color="#0000ff" style={styles.centered} />;
        }
        
        // If there was an error fetching places
        if (isErrorPlaces) {
            return <Text style={styles.centered}>Error loading places. Please try again.</Text>;
        }

        // If a city is selected but no places are found
        if (selectedCity && (!cityPlaces || cityPlaces.length === 0)) {
            return <Text style={styles.centered}>No places found for {selectedCity}.</Text>;
        }

        // If no city is selected yet
        if (!selectedCity) {
            return <Text style={styles.centered}>Please select a city to see places.</Text>;
        }

        // If we have places, show the list
        return (
            <FlatList
                data={cityPlaces}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PlaceCard 
                        place={item} 
                        onAddToTodo={handleAddToTodo} 
                    />
                )}
                showsVerticalScrollIndicator={false}
            />
        );
    };





    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.container}>
                <Header />

                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Explore Places</Text>
                    
                    
                    <View style={styles.pickerContainer}>
                        {isLoadingCities ? (
                            <ActivityIndicator />
                        ) : (
                            <Picker
                                selectedValue={selectedCity}
                                onValueChange={(itemValue, itemIndex) =>
                                    setSelectedCity(itemValue)
                                }
                                style={styles.picker}
                            >
                                <Picker.Item label="-- Select a City --" value={undefined} />
                                {citiesData?.cities.map((city) => (
                                    <Picker.Item key={city} label={city} value={city} />
                                ))}
                            </Picker>
                        )}
                    </View>
                </View>

        
                {renderContent()}

            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 15,
        paddingBottom: 70,
    },
    header: {
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '500',
        marginBottom: 10,
    },
    pickerContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        overflow: 'hidden', // for borderRadius on Android
    },
    picker: {
        width: '100%',
        height: 50,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#555',
    }
});

export default PlacesListScreen;