import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/header/Header";

const Settings = () => {
    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.safe}>
                <Header />
                <View style={{ padding: 50 }}>
                    <Text>Settings</Text>
                </View>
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
        paddingHorizontal: 15,
    }
});

export default Settings;