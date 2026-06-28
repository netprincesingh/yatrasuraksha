import React from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, } from "react-native";
import Ionicons from '@react-native-vector-icons/ionicons';


const DigitalId = () => {
    return(
        <View style={styles.digitalContainer}>
                        <View style={styles.digitalContainer1}>
                            <View style={styles.digitalContainer1a} >
                                <Ionicons name="shield-outline" size={25} color={"white"} />
                            </View>
                            <View style={styles.digitalContainer1b} >
                                <Text style={{ fontSize: 20, fontWeight: "400", marginBottom: 5, }}>Digital Tourist ID</Text>
                                <Text style={styles.digitalcontainerGreyText}>Republic of India</Text>
                            </View>
                            <View style={styles.digitalContainer1c} >
                                <Text style={{ fontSize: 15, fontWeight: "400", color: "green" }}>Active</Text>
                            </View>
                        </View>

                        <View style={styles.digitalContainer2} >
                            <View style={styles.digitalContainer2a}>
                                <Text style={{ color: "white", fontSize: 24, fontWeight: "500" }}>PS</Text>
                            </View>

                            <View style={styles.digitalContainer2b} >
                                <Text style={{ fontSize: 24, fontWeight: "400" }}>Prince Singh</Text>
                                <View style={{ flexDirection: "row", marginBottom: 5, }}>
                                    <Ionicons name="earth-outline" size={20} color={"grey"} />
                                    <Text style={[styles.digitalcontainerGreyText, { marginLeft: 5 }]}>United States</Text>
                                </View>
                                <View style={{ flexDirection: "row", marginBottom: 5, }}>
                                    <Ionicons name="person-outline" size={20} color={"grey"} />
                                    <Text style={[styles.digitalcontainerGreyText, { marginLeft: 5 }]} >Passport: 123456789</Text>
                                </View>
                                <View style={{ flexDirection: "row", marginBottom: 5, }} >
                                    <Ionicons name="call-outline" size={20} color={"grey"} />
                                    <Text style={[styles.digitalcontainerGreyText, { marginLeft: 5 }]} >Emergency: +91 12345-67890</Text>
                                </View>
                            </View>

                        </View>

                        <View style={styles.digitalContainer3}>
                            <View>
                                <Text style={{ color: "grey", fontSize: 18 }}>Tourist ID Number</Text>
                                <Text style={{ fontSize: 22, fontWeight: "400" }}>00123</Text>
                            </View>
                            <View style={{ marginLeft: 40, }}>
                                <Text style={{ color: "grey", fontSize: 18 }}>Valid Until</Text>
                                <Text style={{ fontSize: 22, fontWeight: "400" }} >March 15, 2025</Text>
                            </View>
                        </View>

                        <View style={{ marginTop: 35, alignItems: "center" }}>
                            <Pressable style={styles.qrCode}>
                                <Ionicons name="qr-code-outline" size={25} color={"grey"} />
                                <Text style={{ fontSize: 18, fontWeight: "400", marginLeft: 12, }}>Show QR Code</Text>
                            </Pressable>
                        </View>


                        <View style={styles.titleContainer}>
                            <Ionicons name="shield-outline" size={24} color="#007AFF" />
                            <Text style={styles.titleText}>Security Features</Text>
                        </View>

                        
                        <View style={styles.featuresGrid}>
                            <View style={styles.column}>
                            
                                <View style={styles.featureItem}>
                                    <View style={[styles.dot, { backgroundColor: '#28A745' }]} />
                                    <Text style={styles.featureText}>Blockchain Verified</Text>
                                </View>
                    
                                <View style={styles.featureItem}>
                                    <View style={[styles.dot, { backgroundColor: '#9D4EDD' }]} />
                                    <Text style={styles.featureText}>Time-stamped</Text>
                                </View>
                            </View>
                            <View style={styles.column}>
                        
                                <View style={styles.featureItem}>
                                    <View style={[styles.dot, { backgroundColor: '#007AFF' }]} />
                                    <Text style={styles.featureText}>Biometric Linked</Text>
                                </View>
                                
                                <View style={styles.featureItem}>
                                    <View style={[styles.dot, { backgroundColor: '#FD7E14' }]} />
                                    <Text style={styles.featureText}>Government Issued</Text>
                                </View>
                            </View>
                        </View>

                        
                        <View style={styles.buttonContainer}>
                    
                            <Pressable style={styles.button}>
                                <Ionicons name="share-outline" size={20} color="#333" />
                                <Text style={styles.buttonText}>Share ID</Text>
                            </Pressable>
                    
                            <Pressable style={styles.button}>
                                <Ionicons name="download-outline" size={20} color="#333" />
                                <Text style={styles.buttonText}>Download</Text>
                            </Pressable>
                        </View>

                    </View>
    );

}


const styles = StyleSheet.create({
    digitalContainer: {
        marginTop: 20,
        backgroundColor: "#EAF4F7",
        height: 650,
        borderRadius: 15,
        paddingHorizontal: 25,
        paddingTop: 25,

    },
    digitalContainer1: {
        flexDirection: "row",
    },
    digitalContainer1a: {
        backgroundColor: "#2462EB",
        height: 50,
        width: 50,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",

    },
    digitalContainer1b: {
        paddingLeft: 20,
    },
    digitalContainer1c: {
        marginLeft: 60,
        borderWidth: 0.3,
        borderColor: "green",
        height: 25,
        width: 60,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#d3f7e2ff"
    },
    digitalcontainerGreyText: {
        color: "grey",
        fontSize: 16,
    },
    digitalContainer2: {
        marginTop: 30,
        flexDirection: "row",
        alignItems: "center",
    },
    digitalContainer2a: {
        backgroundColor: "#2463ebdb",
        borderRadius: 50,
        height: 100,
        width: 100,
        alignItems: "center",
        justifyContent: "center",
    },
    digitalContainer2b: {
        marginLeft: 20,
    },
    digitalContainer3: {
        flexDirection: "row",
        marginTop: 30,
    },
    qrCode: {
        flexDirection: "row",
        backgroundColor: "white",
        height: 45,
        width: 200,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,




    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        marginTop:50,
    },
    titleText: {
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 10,
        color: '#212529',
    },
    featuresGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    column: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    featureText: {
        fontSize: 14,
        color: '#495057',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#DEE2E6',
        marginHorizontal: 6, 
    },
    buttonText: {
        marginLeft: 8,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },

});


export default DigitalId;