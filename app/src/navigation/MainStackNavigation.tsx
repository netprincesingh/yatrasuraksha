import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import BottomTabNavigation from "./BottomTabNavigation";
import Notification from "../screens/notification/Notification";
import DrawerNavigation from "./DrawerNavigation";




const Stack = createNativeStackNavigator();

const MainStackNavigation = () => {
    return(
        <Stack.Navigator
            screenOptions = {{headerShown: false}}
        >
            
            <Stack.Screen name = "DrawerNavigation" component={DrawerNavigation} />
            <Stack.Screen name = "Notification" component={Notification} />
            
        </Stack.Navigator>
    );
}


export default MainStackNavigation;