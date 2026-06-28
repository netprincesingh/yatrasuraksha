import React, { useState } from "react";
import {
    Text,
    View,
    TextInput,
    StyleSheet,
    Pressable,
    Image,
    Alert,
    Platform,
    PermissionsAndroid,
    ActivityIndicator
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import Geolocation from 'react-native-geolocation-service';
import { launchImageLibrary, ImageLibraryOptions, Asset } from 'react-native-image-picker';


import {
    useGetUploadSignatureMutation,
    useSubmitIncidentMutation
} from '../../api/incidentApi';

interface LocationCoords {
    latitude: number;
    longitude: number;
}

interface PhotoFile extends Asset { }

// Define the response type for the signature
interface SignatureResponse {
    timestamp: number;
    signature: string;
    apiKey: string;
    cloudName: string;
}








const IncidentReport = () => {



    const [photo, setPhoto] = useState<PhotoFile | null>(null);
    const [location, setLocation] = useState<LocationCoords | null>(null);
    const [topic, setTopic] = useState('');
    const [note, setNote] = useState('');


    const [getSignature, { isLoading: isGettingSignature }] = useGetUploadSignatureMutation();
    const [submitIncident, { isLoading: isSubmitting }] = useSubmitIncidentMutation();
    const [isUploading, setIsUploading] = useState(false);

    // Combine all loading states
    const isBusy = isGettingSignature || isUploading || isSubmitting;



    const requestLocationPermission = async (): Promise<boolean> => {

        if (Platform.OS === 'ios') {
            const authStatus = await Geolocation.requestAuthorization('whenInUse');
            if (authStatus === 'granted') {
                return true;
            }
            Alert.alert("Permission Denied", "Location access is required.");
            return false;
        }

        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    {
                        title: 'Location Permission',
                        message: 'This app needs access to your location for incident reporting.',
                        buttonPositive: 'OK',
                        buttonNegative: 'Cancel',
                    },
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    return true;
                } else {
                    Alert.alert("Permission Denied", "Location access is required.");
                    return false;
                }
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return false;
    };


    const handleGetLocation = async () => {

        const hasPermission = await requestLocationPermission();

        if (!hasPermission) {
            return; // Permission was denied
        }

        Geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            (error) => {
                console.log(error.code, error.message);
                Alert.alert("Error", "Could not fetch location. Please try again.");
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };

    const handleChoosePhoto = () => {

        const options: ImageLibraryOptions = {
            mediaType: 'photo',
            quality: 0.8,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error: ', response.errorMessage);
            } else if (response.assets && response.assets.length > 0) {
                // Store the full asset
                setPhoto(response.assets[0] as PhotoFile);
            }
        });
    };



    // Step 2 - Upload to Cloudinary (using the signature)
    const uploadImageToCloudinary = async (
        signatureData: SignatureResponse, // Data from Step 1
        photoAsset: PhotoFile           // The image
    ): Promise<string> => {

        const { timestamp, signature, apiKey, cloudName } = signatureData;
        const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

        const formData = new FormData();
        formData.append('file', {
            uri: photoAsset.uri,
            type: photoAsset.type,
            name: photoAsset.fileName,
        });
        formData.append('api_key', apiKey);
        formData.append('timestamp', String(timestamp));
        formData.append('signature', signature);
        formData.append('folder', 'incident-reports');
        formData.append('type', 'private'); // This is now allowed!

        try {
            setIsUploading(true);
            const response = await fetch(url, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (!response.ok || !data.public_id) {
                throw new Error(data.error?.message || 'Cloudinary upload failed');
            }

            console.log('Cloudinary Upload Success:', data.public_id);
            return data.public_id; // <-- We return the ID

        } catch (err) {
            console.error('Cloudinary Upload Error:', err);
            throw err; // Re-throw to be caught by handleSendReport
        } finally {
            setIsUploading(false);
        }
    };





    
    const handleSendReport = async () => {

        if (!topic || !note || !location || !photo) {
            Alert.alert('Incomplete Report', 'All fields are required.');
            return;
        }

        try {
            // --- STEP 1: Get signature from your server ---
            console.log('Step 1: Getting signature...');
            const signatureData = await getSignature().unwrap();

            // --- STEP 2: Upload image directly to Cloudinary ---
            console.log('Step 2: Uploading image to Cloudinary...');
            const publicId = await uploadImageToCloudinary(signatureData, photo);

            // --- STEP 3: Submit the report (JSON) to your server ---
            console.log('Step 3: Submitting report to server...');
            const reportData = {
                coordinates: {
                    latitude: location.latitude,
                    longitude: location.longitude,
                },
                subject: topic,
                description: note,
                imagePublicId: publicId, // <-- Send the ID
            };

            await submitIncident(reportData).unwrap();

            // --- Success! ---
            Alert.alert('Success', 'Incident report sent successfully!');
            setTopic('');
            setNote('');
            setLocation(null);
            setPhoto(null);

        } catch (err) {
            console.error('Failed to submit report:', err);
            Alert.alert('Error', 'Could not submit report. Please try again.');
        }
    };

    // Determine the loading text
    let loadingText = 'Sending...';
    if (isGettingSignature) loadingText = 'Preparing...';
    if (isUploading) loadingText = 'Uploading...';
    if (isSubmitting) loadingText = 'Finalizing...';


    return (
        <View style={styles.container}>

            <Text style={styles.header}>New Incident Report</Text>

            <View style={styles.section}>
                <Text style={styles.label}>Photo Evidence</Text>
                {photo ? (
                    <Image source={{ uri: photo.uri }} style={styles.previewImage} />
                ) : (
                    <View style={styles.placeholderContainer}>
                        <Ionicons name="image-outline" size={50} color="#999" />
                        <Text style={styles.placeholderText}>No photo selected</Text>
                    </View>
                )}
                {/* Show overlay while uploading to Cloudinary */}
                {isUploading && (

                    <View style={styles.uploadingOverlay}>
                        <ActivityIndicator size="large" color="#ffffff" />
                        <Text style={styles.uploadingText}>Uploading Photo...</Text>
                    </View>
                )}
                <Pressable onPress={handleChoosePhoto} style={styles.buttonSecondary} disabled={isBusy}>
                    <Text style={styles.buttonSecondaryText}>{photo ? 'Change Photo' : 'Select from Gallery'}</Text>
                </Pressable>
            </View>



            <View style={styles.section}>
                <Text style={styles.label}>GPS Coordinates</Text>
                {location ? (
                    <Text style={styles.locationText}>
                        Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
                    </Text>
                ) : (
                    <Pressable onPress={handleGetLocation} style={styles.button} disabled={isBusy}>
                        <Text style={styles.buttonText}>Fetch Current GPS Coordinates</Text>
                    </Pressable>
                )}
            </View>


            <View style={styles.section}>
                <Text style={styles.label}>Subject</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., Lost Item, Suspicious Activity"
                    value={topic}
                    onChangeText={setTopic}
                    editable={!isBusy}
                />
            </View>


            <View style={styles.section}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Provide a detailed description of the incident..."
                    value={note}
                    onChangeText={setNote}
                    multiline={true}
                    editable={!isBusy}
                />
            </View>

            <Pressable style={[styles.submitButton, isBusy && styles.submitButtonDisabled]} onPress={handleSendReport} disabled={isBusy}>
                <Text style={{ color: "#fff", fontWeight: "500", fontSize: 18, }}>
                    {isBusy ? loadingText : 'Send Report'}
                </Text>
            </Pressable>

        </View>
    );
}




const styles = StyleSheet.create({
    uploadingOverlay: {
        
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    uploadingText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
    submitButtonDisabled: {
        backgroundColor: '#a9a9a9',
    },
    container: {
        backgroundColor: 'rgba(255,255,255,0.7)',
        paddingTop: 20,
        paddingBottom: 20,
        paddingHorizontal: 10,
        marginTop: 20,
        borderRadius: 10,
        marginBottom: 100,
    },
    header: {
        fontSize: 24,
        fontWeight: '400',
        marginBottom: 20,
        textAlign: 'center',
    },
    section: {
        marginBottom: 25
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#333'
    },
    input: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top'
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    buttonSecondary: {
        backgroundColor: '#6c757d',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    buttonSecondaryText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    submitButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    previewImage: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        backgroundColor: '#eee'
    },
    locationText: {
        fontSize: 16,
        color: 'black',
        backgroundColor: '#e9ecef',
        padding: 10,
        borderRadius: 8
    },
    placeholderContainer: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ddd',
        borderStyle: 'dashed'
    },
    placeholderText: {
        color: '#888',
        fontSize: 16,
        marginTop: 10
    },
});

export default IncidentReport;