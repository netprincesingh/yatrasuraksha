import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
// import Clipboard from '@react-native-clipboard/clipboard';

type ContactCardProps = {
  icon: string;
  name: string;
  number: string;
};




const ContactCard = ({ icon, name, number }: ContactCardProps) => {


  const handleCall = async () => {
    const phoneNumber = `tel:${number}`;

    try {

      const supported = await Linking.canOpenURL(phoneNumber);

      if (supported) {
        await Linking.openURL(phoneNumber);
      } else {
        Alert.alert("Cannot Make Call", `This device doesn't support making phone calls.`);
      }
    } catch (error) {
      console.error("An error occurred while trying to make a call", error);
      Alert.alert("Error", "An unexpected error occurred. Please try again.");
    }
  };

  return (
    <View style={styles.cardContainer}>

      <View style={styles.leftSection}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.textContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.number}>{number}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.callButton} onPress={handleCall}>
        <Text style={styles.callButtonText}>Call</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,

  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
    marginRight: 15,
  },
  textContainer: {},
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  number: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  callButton: {
    backgroundColor: '#2979FF', 
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ContactCard;