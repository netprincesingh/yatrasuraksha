import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
    Alert,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useRegisterMutation } from '../../api/authApi';
import { useNavigation } from '@react-navigation/native';



const CreateAccount = () => {

    
    const navigation = useNavigation();

    
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mobile, setMobile] = useState('');
    const [address, setAddress] = useState('');
    const [passportOrAadhar, setPassportOrAadhar] = useState('');

    
    const [register, { isLoading, error }] = useRegisterMutation();

    const handleRegister = async () => {
        if (!fullName || !email || !password || !mobile || !passportOrAadhar) {
            Alert.alert("Missing Fields", "Please fill in all required fields.");
            return;
        }

        try {
            // Call the mutation
            await register({
                fullName,
                email,
                password,
                mobile,
                address,
                passportOrAadhar
            }).unwrap();

            // If it succeeds, the onQueryStarted in authApi.ts
            // will handle setting credentials.
            // We can now navigate to the main app (e.g., 'HomeStack')
            // You might need to adjust the navigation target
            navigation.navigate("Home"); 

        } catch (err) {
            // .unwrap() throws on error
            console.error('Failed to register:', err);
            Alert.alert("Registration Failed", err.data?.message || "An unknown error occurred.");
        }
    };

    return (
        <LinearGradient
            colors={['#FFDAB9', '#F5F5F5', '#E3F2FD', '#A8D8B0']}
            style={styles.gradient}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.container}>
                    <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join Yatra Suraksha today</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Full Name"
                        value={fullName}
                        onChangeText={setFullName}
                        autoCapitalize="words"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Email Address"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Mobile Number"
                        value={mobile}
                        onChangeText={setMobile}
                        keyboardType="phone-pad"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Address (Optional)"
                        value={address}
                        onChangeText={setAddress}
                        autoCapitalize="words"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Passport or Aadhar Number"
                        value={passportOrAadhar}
                        onChangeText={setPassportOrAadhar}
                        autoCapitalize="none"
                    />

                    <TouchableOpacity 
                        style={styles.registerButton} 
                        onPress={handleRegister} 
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.registerButtonText}>Register</Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.loginButton} 
                        onPress={() => navigation.navigate('Login')}
                    >
                        <Text style={styles.loginButtonText}>
                            Already have an account? <Text style={styles.loginLink}>Login</Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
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
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        height: 50,
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    registerButton: {
        backgroundColor: '#007AFF', // A nice blue
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    registerButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    loginButton: {
        marginTop: 20,
        alignItems: 'center',
    },
    loginButtonText: {
        fontSize: 14,
        color: '#555',
    },
    loginLink: {
        color: '#007AFF',
        fontWeight: 'bold',
    }
});

export default CreateAccount;