import React from "react";
import { StyleSheet } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "../../components/header/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import TodoScreen from "./TodoScreen";



const Planner = () => {
    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style = {styles.safe}>
                <Header/>
                <TodoScreen/>
                

            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    safe: {
        flex: 1,
        paddingHorizontal:15,
    }
});

export default Planner;