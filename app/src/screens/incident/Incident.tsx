import React from "react";
import {View, Text,StyleSheet,Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import Header from "../../components/header/Header";
import SosContainer from "./SosContainer";
import IncidentReport from "./IncidentReport";

const Incident = () => {
    return(
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
        <SafeAreaView style = {styles.safe}>
        <ScrollView
            showsVerticalScrollIndicator={false}
        >
            <Header />
            <SosContainer/>
            <IncidentReport/>

        

            
        </ScrollView>
        </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient:{
        flex:1,
    },
    safe:{
        flex:1,
        paddingHorizontal:15,
       

    },
    
})

export default Incident;