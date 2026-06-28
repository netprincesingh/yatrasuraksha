import 'react-native-gesture-handler';
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Settings from '../screens/settings/Settings';
import BottomTabNavigation from './BottomTabNavigation';
import CustomDrawerContent from '../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();

const DrawerNavigaton = () => {
    return (
        <Drawer.Navigator

            drawerContent={(props) => <CustomDrawerContent {...props} />}

            screenOptions={{
                headerShown: false,
                drawerStyle:{
                    width:260,
                    
                }
            }}
        >

            <Drawer.Screen
                name="MainTabs"
                component={BottomTabNavigation}
                options={{
                    title: 'Home',
                }}
            />

            <Drawer.Screen
                name="Settings"
                component={Settings}
                options={{
                    title: 'Settings',
                }}
            />
        </Drawer.Navigator>
    );
}

export default DrawerNavigaton;