import React from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from "react-native-safe-area-context";
import DigitalId from "./DigitalId";
import FlexBox from "./FlexBox";
import Language from "./Language";
import Header from "../../components/header/Header";


const Profile = () => {

    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.safe}>
                <ScrollView
                    style={styles.scroll}
                    showsVerticalScrollIndicator={false}
                >
                    <Header/>
                    <DigitalId/> 
                    <FlexBox/>
                    <Language/>
                    <View style= {{marginBottom:100,}}/>




                </ScrollView>
            </SafeAreaView >
        </LinearGradient >
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    safe: {
        flex: 1,

    },
    scroll: {
        paddingHorizontal: 15,

    },
    
});


export default Profile;