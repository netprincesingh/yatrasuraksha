import React, { useState } from 'react';
import {

    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useLoginMutation } from '../../api/authApi';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import LinearGradient from 'react-native-linear-gradient';


export default function Login() {


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [login, { isLoading, error }] = useLoginMutation();

    const dispatch = useDispatch<AppDispatch>();
    const navigation = useNavigation();

    const handleLogin = async () => {

        if (!email || !password) {
            Alert.alert("Missing Information", "Please enter both email and password");
            return;
        }

        try {
            await login({ email, password }).unwrap();
        }
        catch (error) {
            console.error("Login Failed", error);

            let errorMessage = "Login Failed . Please check your credentials";

            if (error && typeof error === "object" && "data" in error) {

                const errorData = (error as { data: { message?: string } }).data;
                if (errorData?.message) {
                    errorMessage = errorData.message;
                }
            }

            Alert.alert("Login Failed", errorMessage);
        }

    };

    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >

        
        <SafeAreaView style={styles.safeArea}>

            <StatusBar barStyle="dark-content" backgroundColor={styles.safeArea.backgroundColor} />

            {/* This view ensures the keyboard doesn't hide the inputs */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <View style={styles.innerContainer}>



                    <Text style={styles.title}>Welcome Back!</Text>

                    <Text style={styles.subtitle}>Log in to your Yatra Suraksha account to continue.</Text>


                    <View style={styles.form}>

                        <Text style={styles.label}>Email Address</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="you@example.com"
                            placeholderTextColor="#6B7281"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            returnKeyType="next"
                        />

                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder=""
                            placeholderTextColor="#6B7281"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            returnKeyType="done"
                            onSubmitEditing={handleLogin}
                        />

                        <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.7}>
                            <Text style={styles.buttonText}>Log In</Text>
                        </TouchableOpacity>

                    </View>


                    <View style={styles.footer}>

                        <TouchableOpacity >
                            <Text style={styles.footerText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={()=> navigation.navigate("CreateAccount")}>
                            <Text style={styles.footerText}>Create Account</Text>
                        </TouchableOpacity>

                    </View>


                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
        </LinearGradient>
    );
}


const styles = StyleSheet.create({
    gradient:{
        flex:1,
    },
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    container: {
        flex: 1,
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7281',
        marginBottom: 32,
    },
    form: {
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        marginBottom: 8,
    },
    input: {
        height: 50,
        backgroundColor: '#F9FAFB',
        borderColor: '#D1D5DB',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#111827',
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#4F46E5',
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,

    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
    },
    footerText: {
        color: '#4F46E5',
        fontSize: 14,
        fontWeight: '500',
    },
});