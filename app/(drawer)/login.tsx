import { Header } from '@/components/Header';
import { loginUser } from '@/services/api';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function RegisterScreen() {
    //use router to redirect to dashboard after login
    const router = useRouter();


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [response, setResponse] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(true);

  const handleLogin = () => {
    if (!email || !password) {
      setStatus(false);
      setMessage('Please fill in all fields');
      return;
    }
    
    // Here you would typically send the registration data to your backend
    setIsSubmitted(true);
    setResponse(true);
    setStatus(true);
    const credentials = {
        email: email,
        password: password
    };
    loginUser(credentials).then((res) => {
        if (res.message && res.message == 'success') {
            setStatus(true);
            setMessage('Login successful!');
            localStorage.setItem('token', res.token); // Store the token in local storage
            localStorage.setItem('user', JSON.stringify(res.user)); // Store user info in local storage
            //redirect to dashboard
            router.push('/dashboard' as any);
        } else {
            setStatus(false);
            setMessage(res.message || 'Incorrect email or password.');
        }
    }).catch((error) => {
        setIsSubmitted(false);
        setResponse(false);
        setStatus(false);
        setMessage('An error occurred during login.');
    });
    
    // Reset form fields
    setEmail('');
    setPassword('');
  }

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <View>
                <Header />
                <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>
                {message && <Text style={{ color: status ? 'green' : 'red' }}>{message}</Text>}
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
                
                <Button title="Login" onPress={handleLogin} />
            </View>
        </View>
    );
}