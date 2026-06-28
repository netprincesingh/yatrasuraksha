import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
    Platform,
    PermissionsAndroid,
    ActivityIndicator
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import Geolocation from 'react-native-geolocation-service';
import { useTriggerSosMutation } from "../../api/incidentApi";



const requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
        const authStatus = await Geolocation.requestAuthorization('whenInUse');
        if (authStatus === 'granted') {
            return true;
        }
        Alert.alert("Permission Denied", "Location access is required for SOS.");
        return false;
    }

    if (Platform.OS === 'android') {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Location Permission',
                    message: 'This app needs access to your location to send an SOS.',
                    buttonPositive: 'OK',
                    buttonNegative: 'Cancel',
                },
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                return true;
            } else {
                Alert.alert("Permission Denied", "Location access is required for SOS.");
                return false;
            }
        } catch (err) {
            console.warn(err);
            return false;
        }
    }
    return false;
};



const SosContainer = () => {


    const [triggerSos, { isLoading }] = useTriggerSosMutation();


    const handleSosTrigger = async () => {

        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
            return;
        }


        Geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;


                try {
                    await triggerSos({
                        coordinates: { latitude, longitude }
                    }).unwrap();


                    Alert.alert(
                        "SOS Sent",
                        "Your alert and location have been sent to the authorities."
                    );

                } catch (err) {

                    console.error("Failed to send SOS:", err);
                    Alert.alert("Error", "Could not send SOS. Please try again.");
                }
            },
            (error) => {

                console.log(error.code, error.message);
                Alert.alert("Location Error", "Could not get your location. Please check your GPS and try again.");
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };




    return (
        <View style={styles.sosContainer}>
            <Pressable
                style={[styles.redCircle, isLoading && styles.redCircleDisabled]}
                onLongPress={handleSosTrigger}
                delayLongPress={3000}
                disabled={isLoading}
            >
                {/* Show loading spinner or icon */}
                {isLoading ? (
                    <ActivityIndicator size="large" color="#fff" />
                ) : (
                    <>
                        <Ionicons name={"call-outline"} size={34} color={"#fff"} />
                        <Text style={{ color: "#fff", fontSize: 24, marginTop: 5, fontWeight: "500" }}>SOS</Text>
                    </>
                )}
            </Pressable>
            <Text style={{ paddingTop: 30, fontSize: 14, color: "black" }}>
                {isLoading ? "Sending..." : "Press and hold for 3 seconds in emergency"}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    sosContainer: {
        borderColor: "#e77272ff",
        borderWidth: 1,
        height: 250,
        borderRadius: 12,
        marginTop: 10,
        alignItems: "center",
        paddingTop: 20,
    },
    redCircle: {
        backgroundColor: "#df2d2dff",
        height: 150,
        width: 150,
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
    redCircleDisabled: {
        backgroundColor: "#a83232",
    }
});

export default SosContainer;