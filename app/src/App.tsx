import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { Provider, useSelector } from "react-redux";
import { ActivityIndicator, StyleSheet, View, StatusBar } from "react-native";

import { PersistGate } from 'redux-persist/integration/react';

import { store, persistor, RootState } from './redux/store';
import { selectToken } from './redux/features/authSlice';


import MainStackNavigation from "./navigation/MainStackNavigation";
import AuthNavigation from "./navigation/AuthNavigation";


const RootNavigator: React.FC = () => {

    const token = useSelector(selectToken);

    return (
        <NavigationContainer>

            {token ? <MainStackNavigation /> : <AuthNavigation />}
        </NavigationContainer>
    );
};



const LoadingGate: React.FC = () => (
    <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
    </View>
);


const App: React.FC = () => {
    return (

        <Provider store={store}>

            <PersistGate loading={<LoadingGate />} persistor={persistor}>

                <StatusBar barStyle="dark-content" />
                <RootNavigator />
            </PersistGate>

        </Provider>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});



export default App;