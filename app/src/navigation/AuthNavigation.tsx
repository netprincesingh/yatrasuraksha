import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import Login from "../screens/auth/Login";
import CreateAccount from "../screens/auth/CreateAccount";


const Stack = createNativeStackNavigator();

const AuthNavigation = () => {
    return(
        <Stack.Navigator
            screenOptions = {{headerShown: false}}
        >
            
            <Stack.Screen name = "Login" component={Login} />
            <Stack.Screen name = "CreateAccount" component={CreateAccount}/>
            
            
            
        </Stack.Navigator>
    );
}


export default AuthNavigation;