import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
//import Voice from '@react-native-voice/voice';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../../components/header/Header';
import Icons from "@react-native-vector-icons/ionicons";



const BACKEND_URL = 'http://192.168.1.10:3000/translate';



const LANGUAGES = [
    { label: 'English', value: 'en' },
    { label: 'Hindi', value: 'hi' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    { label: 'German', value: 'de' },
];

const Translator = () => {




    const [inputText, setInputText] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [sourceLang, setSourceLang] = useState('en');
    const [targetLang, setTargetLang] = useState('hi');


    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);







    // --- Voice Functions ---
    const startListening = async () => {
       
    };

    const stopListening = async () => {
      
    };

    // --- Translation API Call ---
    const translateText = async () => {
        if (!inputText.trim()) {
            return;
        }

        setIsLoading(true);
        setTranslatedText('');

        try {
            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: inputText,
                    source: sourceLang,
                    target: targetLang,
                }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            setTranslatedText(data.translatedText);
        } catch (error) {
            console.error('Translation error:', error);
            setTranslatedText('Error: Could not translate.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- Helper Functions ---
    const swapLanguages = () => {
        setSourceLang(targetLang);
        setTargetLang(sourceLang);
        // Swap text as well
        setInputText(translatedText);
        setTranslatedText(inputText);
    };

    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.safeArea}>
                <Header/>


                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContainer}>
                        <Text style={styles.header}>Translate</Text>

                    
                        <View style={styles.pickerContainer}>
                            <View style={styles.pickerWrapper}>
                                <Picker
                                    selectedValue={sourceLang}
                                    onValueChange={(itemValue) => setSourceLang(itemValue)}
                                >
                                    {LANGUAGES.map((lang) => (
                                        <Picker.Item key={lang.value} label={lang.label} value={lang.value} />
                                    ))}
                                </Picker>
                            </View>

                            <TouchableOpacity onPress={swapLanguages} style={styles.swapButton}>
                                <Icons name="swap-horizontal" size={24} color="#007AFF" /> 
                                
                            </TouchableOpacity>

                            <View style={styles.pickerWrapper}>
                                <Picker
                                    selectedValue={targetLang}
                                    onValueChange={(itemValue) => setTargetLang(itemValue)}
                                >
                                    {LANGUAGES.map((lang) => (
                                        <Picker.Item key={lang.value} label={lang.label} value={lang.value} />
                                    ))}
                                </Picker>
                            </View>
                        </View>

                        
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.textInput}
                                multiline
                                placeholder="Enter text or use mic..."
                                value={inputText}
                                onChangeText={setInputText}
                            />
                        </View>

                        
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={[styles.button, styles.micButton]}
                                onPress={isListening ? stopListening : startListening}
                            >
                                <Icons name={isListening ? 'mic-off-ouyline' : 'mic-outline'} size={24} color="white" /> 
                               
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.button, styles.translateButton]}
                                onPress={translateText}
                                disabled={isLoading}
                            >
                                <Text style={styles.buttonText}>Translate</Text>
                            </TouchableOpacity>
                        </View>

                        
                        <View style={styles.outputWrapper}>
                            {isLoading ? (
                                <ActivityIndicator size="large" color="#007AFF" />
                            ) : (
                                <Text style={styles.outputText}>{translatedText}</Text>
                            )}
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
};


const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        paddingHorizontal:15,
        
    },
    container: {
        flex: 1,
    },
    scrollContainer: {
        paddingVertical: 20,
    },
    header: {
        fontSize: 32,
        fontWeight: '400',
        color: 'black',
        marginBottom: 20,
        textAlign: 'center',
    },
    pickerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    pickerWrapper: {
        flex: 1,
        height: 50,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 10,
        backgroundColor: '#FFF',
    },
    swapButton: {
        padding: 10,
    },
    swapText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '600',
    },
    inputWrapper: {
        marginBottom: 20,
    },
    textInput: {
        height: 150,
        borderColor: '#DDD',
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        fontSize: 18,
        backgroundColor: '#FFF',
        textAlignVertical: 'top', // for Android
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    button: {
        flex: 1,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    micButton: {
        backgroundColor: '#3c9de7de',
        marginRight: 10,
    },
    translateButton: {
        backgroundColor: '#007AFF',
        marginLeft: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 5, // space for icon
    },
    outputWrapper: {
        minHeight: 150,
        borderColor: '#DDD',
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        backgroundColor: '#FFF',
        justifyContent: 'center',
    },
    outputText: {
        fontSize: 18,
        color: '#333',
    },
});

export default Translator;