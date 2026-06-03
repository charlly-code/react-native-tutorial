import { Header } from '@/components/Header';
import { registerUser } from '@/services/api';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm_password, setConfirmPassword] = useState('');
  const [response, setResponse] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(true);


  const handleRegister = () => {
    if (!username || !email || !password || !confirm_password) {
    //   Alert.alert('Error', 'Please fill in all fields');
      setStatus(false);
      setMessage('Please fill in all fields');
      return;
    }
    if (password !== confirm_password) {
    //   Alert.alert('Error', 'Passwords do not match');
      setStatus(false);
      setMessage('Passwords do not match');
      return;
    }
    // Here you would typically send the registration data to your backend
    setIsSubmitted(true);
    setResponse(true);
    setStatus(true);
    const userData = { 
        username: username,
        email: email,
        password: password
    };
    registerUser(userData).then((res) => {
        if (res.message && res.message == 'success') {
            setStatus(true);
            setMessage('Registration successful!');
        } else {
            setStatus(false);
            setMessage(res.message || 'Registration failed.');
        }
        if(res.status === 'error') {
            setStatus(false);
            setMessage(res.message);
        }
    }).catch((error) => {
        setIsSubmitted(false);
        setResponse(false);
        setStatus(false);
        setMessage('An error occurred during registration.');
    });
    // Alert.alert('Success', 'Registration successful!');
    // Reset form fields
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  }

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <View>
                <Header />
                <Text style={{ fontSize: 24, marginBottom: 20 }}>Register</Text>
                {message && <Text style={{ color: status ? 'green' : 'red' }}>{message}</Text>}
                <TextInput
                    placeholder="Username" 
                    value={username}
                    onChangeText={setUsername}
                    style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 10 }}
                />
                <TextInput
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 10 }}
                />
                <TextInput
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 20 }}
                />
                <TextInput
                    placeholder="Confirm Password"
                    value={confirm_password}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 20 }}
                />
                <Button title="Register" onPress={handleRegister} />
            </View>
        </View>
    );
}