import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';


import { useLogoutMutation } from '../api/authApi';


const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {

  const [logout, { isLoading }] = useLogoutMutation();

  const handleLogout = () => {
    logout();
  }


  return (

    <View style={styles.container} >

      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={styles.logoutSection}>


        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          {isLoading ? (
            <ActivityIndicator color="#333" />

          ) : (
            <Text style={styles.logoutText}> Log Out</Text>
          )}
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoutSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',

  },
  logoutButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#f6f6f6',
    borderRadius: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#c00', // A red color for "danger"
    textAlign: 'center',
  },
});

export default CustomDrawerContent;