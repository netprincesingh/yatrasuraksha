import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


import Ionicons from '@react-native-vector-icons/ionicons';




import HomeStackNavigation from "../navigation/HomeStackNavigation";
import Profile from '../screens/profile/Profile';
import PlannerStackNavigation from "../navigation/PlannerStackNavigation";
import Incident from '../screens/incident/Incident';

const Tab = createBottomTabNavigator();


const ACTIVE_COLOR = '#007AFF';
const INACTIVE_COLOR = '#8e8e93';

const BottomTabNavigation = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarHideOnKeyboard: true, 
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: styles.tabBar,
                tabBarIcon: ({ focused }) => {
                    let iconName;
                    const color = focused ? ACTIVE_COLOR : INACTIVE_COLOR;
                    const size = 22;


                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Planner') {
                        iconName = focused ? 'paper-plane' : 'paper-plane-outline';
                    } else if (route.name === 'Incident') {
                        iconName = focused ? 'warning' : 'warning-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return (
                        <View style={styles.tabItemContainer}>

                            <View style={focused ? styles.activeTabBackground : styles.inactiveTabBackground}>
                                <Ionicons name={iconName} size={size} color={color} />
                                <Text style={{ color, fontSize: 11, marginTop: 4, fontWeight: '600' }}>
                                    {route.name}
                                </Text>
                            </View>

                        </View>
                    );
                },
            })}
        >

            <Tab.Screen name="Home" component={HomeStackNavigation} />
            <Tab.Screen name="Planner" component={PlannerStackNavigation} />
            <Tab.Screen name="Incident" component={Incident} />
            <Tab.Screen name="Profile" component={Profile} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        // bottom: 0,
        //left: 0,
        //right: 0,
        height: 70, // Increased height for better spacing
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0', // A light border for separation
        paddingTop: 15,
    },
    tabItemContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1, // Ensure items take up equal space
        // width: '100%',
    },
    activeTabBackground: {
        backgroundColor: '#E6F2FF', // Light blue background for the active icon
        alignItems:"center",
        justifyContent:"center",
        width: 60,
        height: 60,
        borderRadius: 16,
        padding: 2,
    },
    inactiveTabBackground: {
        
        alignItems:"center",
        width: 50,
        height: 50,
        borderRadius: 16,
        padding: 2,
    },
});

export default BottomTabNavigation;