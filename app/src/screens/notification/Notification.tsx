import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";


const Notification = () => {
    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView>
                <View style={{ padding: 50 }}>
                    <Text>noti</Text>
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

export default Notification;