import React from 'react';
import { View, Text, StyleSheet, FlatList, UIManager, Platform } from 'react-native';
import ContactCard from './ContactCard'; 
import Ionicons from '@react-native-vector-icons/ionicons';



if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}


const EMERGENCY_CONTACTS = [
    { id: '1', name: 'Police', number: '7319761475', icon: '🚓' },
    { id: '2', name: 'Ambulance', number: '108', icon: '🚑' },
    { id: '3', name: 'Fire', number: '101', icon: '🚒' },
    { id: '4', name: 'Tourist Helpline', number: '1363', icon: '🏛️' },
    { id: '5', name: 'Embassy', number: '+91-11-2419-8000', icon: '🏢' },
];


const EmergencyContacts = () => {

    return (
       
            <View style={styles.mainContainer}>
                <View style={styles.header}>  
                    <Ionicons name = "call-outline" size={24} color={"black"} />
                    <Text style={styles.title}>Emergency Contacts</Text>
                </View>

                <FlatList
                    data={EMERGENCY_CONTACTS}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ContactCard
                            name={item.name}
                            number={item.number}
                            icon={item.icon}
                        />
                    )}
                    contentContainerStyle={{ paddingTop: 10 }}
                />
            </View>
        
    );
};

const styles = StyleSheet.create({

    mainContainer: {
       
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
       
        paddingTop: 20,
        paddingBottom: 10,
    },
    
    title: {
        fontSize: 24,
        fontWeight: '400',
        color: 'black',
        marginLeft:5,
    },
});

export default EmergencyContacts;