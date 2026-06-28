import React from "react";
import { View, Text, StyleSheet, Pressable, StatusBar, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "../../components/Icon";
import { navIcon, notificationIcon } from "../../assets/icons";
import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from "react-native-linear-gradient";
import Header from "../../components/header/Header";
import EmergencyContacts from "./EmergencyContacts";
import { useNavigation } from "@react-navigation/native";


const Home = () => {

    const navigation = useNavigation();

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
                    <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

                    <Header/>

                    <View style={styles.tripContainer}>

                        <View style={styles.tripContainer1}>
                            <Ionicons name={'location-outline'} size={26} color={"black"} />
                            <Text style={{ fontSize: 18, paddingLeft: 5, }}>Trip Information</Text>
                        </View>

                        <View style={styles.tripContainerFlex}>

                            <View style={styles.tripContainerFlex1}>

                                <View >
                                    <Text style={styles.tripContainerFlexText1}>Arrival</Text>
                                    <Text style={styles.tripContainerFlexText2} >March 20, 2024</Text>
                                </View>

                                <View>
                                    <Text style={styles.tripContainerFlexText1} >Purpose</Text>
                                    <View style={{ backgroundColor: "green", height: 30, width: 80, borderRadius: 10, alignItems: "center", justifyContent: "center", }}>
                                        <Text style={{ color: "white", fontWeight: "500" }}>Tourism</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.tripContainerFlex2}>
                                <View >
                                    <Text style={styles.tripContainerFlexText1} >Departure</Text>
                                    <Text style={styles.tripContainerFlexText2} >April 20, 2024</Text>
                                </View>

                                <View>
                                    <Text style={styles.tripContainerFlexText1} >Duration</Text>
                                    <Text style={styles.tripContainerFlexText2}>30 days</Text>

                                </View>
                            </View>


                        </View>

                        <View style={styles.tripContainerBottom}>
                            <Text style={{ fontSize: 17, color: "grey", fontWeight: "400", marginBottom: 8, paddingLeft: 6 }}>Current Location</Text>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <Ionicons name={'location-outline'} size={26} color={"black"} />
                                <Text>New Delhi, India</Text>
                            </View>
                        </View>
                    </View>


                    <View style={{ paddingTop: 20, }}>
                        <Text style={{ fontSize: 20, fontWeight: "400" }}>Quick Actions</Text>

                        <View style={styles.quickActionFlex}>

                            <View style={styles.quickActionFlexBox}>
                                <Pressable onPress={()=>navigation.navigate("Translator")} style={[styles.quickActionCircle, { backgroundColor: "#350fdeaa" }]}>
                                    <Ionicons name={'language-outline'} size={28} color={"white"} />
                                </Pressable>
                                <Text style={styles.quickActionCircleText}>Translator</Text>
                            </View>

                            <View style={styles.quickActionFlexBox} >

                            </View>

                        </View>

                        <View style={styles.quickActionFlex}>
                            <View style={styles.quickActionFlexBox} ></View>
                            <View style={styles.quickActionFlexBox} ></View>
                        </View>

                    </View>
                    
                    <EmergencyContacts />

                    
                    <View style={styles.helpContainer}>

                        <View style={styles.helpContainerHead}>
                            <Ionicons name={'megaphone-outline'} size={30} color={"black"} />
                            <Text style ={{fontSize:18,paddingLeft:5,fontWeight:"400",}}>Help & Support</Text>
                        </View>

                        <Pressable style = {styles.helpContainer1}>
                            <Ionicons name={'reader-outline'} size={25} color={"black"} />
                            <Text style = {styles.helpContainer1Text} >User Guide</Text>
                        </Pressable>

                        <Pressable style = {styles.helpContainer1} >
                            <Ionicons name={'shield-checkmark-outline'} size={25} color={"black"} />
                            <Text style = {styles.helpContainer1Text} >Security Tips</Text>
                        </Pressable>

                        <Pressable style = {styles.helpContainer1} >
                            <Ionicons name={'volume-medium-outline'} size={25} color={"black"} />
                            <Text style = {styles.helpContainer1Text} >Renewal Reminders</Text>
                        </Pressable>
                    </View>
                    


                </ScrollView>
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


    },
    scroll: {
        flex: 1,
        // paddingTop: 10,
        paddingHorizontal: 15,
        
        
    },
    headContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    nameText: {
        fontSize: 24,
        fontWeight: "400",
    },
    tripContainer: {


        backgroundColor: "rgba(255,255,255,0.5)",
        marginTop: 30,
        paddingHorizontal: 10,
        paddingTop: 10,
        borderRadius: 10,
        height: 300,

    },
    tripContainer1: {
        flexDirection: "row",
        textAlign: "center",

    },
    tripContainerFlex: {
        flexDirection: "row",


    },
    tripContainerFlexText1: {
        color: "grey",
        paddingBottom: 3,
        fontSize: 15,
        fontWeight: "400"

    },
    tripContainerFlexText2: {
        fontSize: 18,
        fontWeight: "400",
        paddingBottom: 20,
    },
    tripContainerFlex1: {
        paddingTop: 20,
    },
    tripContainerFlex2: {
        paddingTop: 20,

        paddingLeft: 50,
    },
    tripContainerBottom: {
        marginTop: 5,
        backgroundColor: "#f5f1f1ff",
        height: 80,
        paddingHorizontal: 10,
        paddingTop: 10,
        borderRadius: 10,

    },
    quickActionFlex: {
        flexDirection: "row",
    },
    quickActionFlexBox: {
        backgroundColor: "#fff",
        height: 120,
        width: 175,
        margin: 10,
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
    },
    quickActionCircle: {

        height: 50,
        width: 50,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    quickActionCircleText: {
        marginTop: 9,
        fontSize: 18,


    },
    helpContainer: {
        marginTop: 20,
        backgroundColor: "rgba(255,255,255,0.7)",
        height: 250,
        borderRadius:12,

        marginBottom:100,
        paddingHorizontal:20,
        paddingTop:20,

    },
    helpContainerHead:{
        flexDirection:"row",
        //alignItems:"center",
        

    },
    helpContainer1:{
        flexDirection:"row",
        borderWidth:0.5,
        borderRadius:10,
        marginTop:20,
        height:40,
        alignItems:"center",
        paddingLeft:10,

    },
    helpContainer1Text:{
        fontSize:15,
        fontWeight:"300",
        paddingLeft:15,
    }
})

export default Home;