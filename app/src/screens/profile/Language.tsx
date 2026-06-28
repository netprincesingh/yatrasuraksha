import React, {useState} from "react";
import {Text, View, StyleSheet, TouchableOpacity, Modal} from "react-native";
import Icon from '@react-native-vector-icons/ionicons';


const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'ta', name: 'Tamil' },
];

const Language = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  const handleSelectLanguage = (language) => {
    setSelectedLanguage(language);
    setDropdownVisible(false);
  };

  return (
    <View style={styles.card}>
    
      <View style={styles.titleContainer}>
        <Icon name="language-outline" size={24} color="#333" />
        <Text style={styles.titleText}>Language & Region</Text>
      </View>

      
      <Text style={styles.subHeaderText}>App Language</Text>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setDropdownVisible(true)}
      >
        <Text style={styles.selectedLanguageText}>{selectedLanguage.name}</Text>
        <Icon name="chevron-down" size={20} color="#6c757d" />
      </TouchableOpacity>

      
      <Modal
        transparent={true}
        visible={isDropdownVisible}
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setDropdownVisible(false)}>
          <View style={styles.dropdownContainer}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={styles.dropdownItem}
                onPress={() => handleSelectLanguage(lang)}
              >
                <Text style={styles.dropdownItemText}>{lang.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      
      <Text style={styles.descriptionText}>
        The app interface will be displayed in your selected language. Voice commands and text-to-speech will also use this language.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop:10,
    
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '400',
    marginLeft: 10,
    color: '#212529',
  },
  subHeaderText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#495057',
    marginBottom: 8,
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#DEE2E6',
    paddingBottom: 8,
    marginBottom: 16,
    marginTop:15,
  },
  selectedLanguageText: {
    fontSize: 16,
    color: '#212529',
    marginLeft:10,
  },
  descriptionText: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    width: '80%',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    
    
  },
});

export default Language;