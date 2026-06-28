import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Icon from "../../components/Icon";
import { navIcon, notificationIcon } from "../../assets/icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";

const Header = () => {

    const navigation = useNavigation();
    const openDrawer = () =>{
        navigation.dispatch(DrawerActions.openDrawer());
    }

    return (
        <View style={styles.headContainer}>
            <Pressable onPress={openDrawer}>
                <Icon xml={navIcon} height={27} width={30} color={"black"} />
            </Pressable>
           
            <Text style={styles.nameText}>Hello, Prince</Text>
            <Pressable onPress={()=> navigation.navigate("Notification")}>
                <Icon xml={notificationIcon} height={30} width={30} color="black" />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    headContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop:10,
        paddingBottom:10,
    },
    nameText: {
        fontSize: 24,
        fontWeight: "400",
    },
});

export default Header;