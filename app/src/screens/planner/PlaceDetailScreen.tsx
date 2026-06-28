import React from "react";
import { Text, View, StyleSheet, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";

// Correct way to get navigation params is from the 'route' prop
const PlaceDetailScreen = ({ route }) => {
    // Destructure 'place' from route.params
    const { place } = route.params;

    // A small helper for dynamic safety styling
    const getSafetyStyles = (level) => {
        if (level === 'medium') return styles.safetyMedium;
        if (level === 'high') return styles.safetyHigh;
        if (level === 'low') return styles.safetyLow;
        return {};
    };

    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.safe}>
                <ScrollView 
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    

                    <Image source={{ uri: place.image }} style={styles.mainImage} />

                   
                    <View style={styles.headerSection}>
                        <Text style={styles.title}>{place.name.en}</Text>
                        <Text style={styles.localTitle}>{place.name.local}</Text>
                        <Text style={styles.location}>
                            {place.location.area}, {place.city}
                        </Text>
                        <Text style={styles.rating}>⭐ {place.rating} / 5.0</Text>
                    </View>

                   
                    <Text style={styles.description}>{place.description}</Text>

                    {/* Info Box */}
                    <View style={styles.infoBox}>
                        <Text style={styles.infoItem}>
                            <Text style={styles.infoLabel}>🕒 Timings:</Text> {place.timings}
                        </Text>
                        <Text style={styles.infoItem}>
                            <Text style={styles.infoLabel}>⏳ Duration:</Text> {place.visitDuration}
                        </Text>
                        <Text style={styles.infoItem}>
                            <Text style={styles.infoLabel}>💰 Entry Fee:</Text> {place.entryFee}
                        </Text>
                        <View style={styles.infoItemRow}>
                            <Text style={styles.infoLabel}>🛡️ Safety:</Text>
                            <Text style={[styles.safetyLabel, getSafetyStyles(place.safety.level)]}>
                                {place.safety.label}
                            </Text>
                        </View>
                    </View>

                    {/* Safety Tips List */}
                    <View style={styles.listSection}>
                        <Text style={styles.sectionTitle}>Safety Tips 💡</Text>
                        {place.safetyTips.map((tip, index) => (
                            <Text key={`tip-${index}`} style={styles.listItem}>• {tip}</Text>
                        ))}
                    </View>

                    {/* Cautions List */}
                    <View style={styles.listSection}>
                        <Text style={styles.sectionTitle}>Cautions ⚠️</Text>
                        {place.cautions.map((caution, index) => (
                            <Text key={`caution-${index}`} style={styles.listItem}>• {caution}</Text>
                        ))}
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
    scrollContainer: {
        padding: 16,
    },
    mainImage: {
        width: '100%',
        height: 250,
        borderRadius: 15,
        marginBottom: 16,
    },
    headerSection: {
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
    },
    localTitle: {
        fontSize: 20,
        color: '#555',
        marginBottom: 8,
    },
    location: {
        fontSize: 16,
        color: '#777',
    },
    rating: {
        fontSize: 18,
        fontWeight: '500',
        color: '#E6A400', // Gold-ish
        marginTop: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
        marginBottom: 20,
    },
    infoBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 10,
        padding: 16,
        marginBottom: 20,
    },
    infoItem: {
        fontSize: 16,
        color: '#333',
        marginBottom: 10,
        lineHeight: 24,
    },
    infoItemRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoLabel: {
        fontWeight: 'bold',
    },
    safetyLabel: {
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 5,
        marginLeft: 8,
        overflow: 'hidden', // for iOS borderRadius
        fontSize: 14,
    },
    safetyMedium: {
        backgroundColor: '#FFD700', // Yellow
        color: '#6F4E00',
    },
    safetyLow: {
        backgroundColor: '#90EE90', // Light green
        color: '#006400',
    },
    safetyHigh: {
        backgroundColor: '#F08080', // Light red
        color: '#8B0000',
    },
    listSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#DDD',
        paddingBottom: 5,
    },
    listItem: {
        fontSize: 16,
        color: '#555',
        marginBottom: 8,
        lineHeight: 22,
    },
});

export default PlaceDetailScreen;