import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";

import Planner from "../screens/planner/Planner";
import PlacesListScreen from "../screens/planner/PlacesListScreen";
import PlaceDetailScreen from "../screens/planner/PlaceDetailScreen";


const Stack = createNativeStackNavigator();

const MainStackNavigation = () => {
    return(
        <Stack.Navigator
            screenOptions = {{headerShown: false}}
        >
            
            <Stack.Screen name = "Planner" component={Planner} />
            <Stack.Screen name = "PlacesListScreen" component={PlacesListScreen} />
            <Stack.Screen name = "PlaceDetailScreen" component={PlaceDetailScreen}/>
        </Stack.Navigator>
    );
}


export default MainStackNavigation;