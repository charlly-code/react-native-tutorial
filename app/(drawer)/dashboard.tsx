import { Header } from '@/components/Header';
import { createBlogPost } from '@/services/api';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Button, Image, ScrollView, Text, TextInput, View } from 'react-native';

export default function DashboardScreen() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userName = user.username || '';
    const token = localStorage.getItem('token') || '';
    const [response, setResponse] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState(true);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState<any | null>(null);

    const handlePost = () => {
        if (!title || !description || !image) {
            setStatus(false);
            setMessage('Please fill in all fields');
            return;
        }
        //save to database here
        const postData = {
            title: title,
            description: description,
            category: category,
            image: image,
        };
        createBlogPost(postData).then((res) => {
            if (res.message && res.message == 'success') {
                setStatus(true);
                setMessage('Post created successfully!');
            }
        }).catch((error) => {
            setIsSubmitted(false);
            setResponse(false);
            setStatus(false);
            setMessage('An error occurred while creating the post.');
        });
        setIsSubmitted(true);
        setResponse(true);
        setStatus(true);
    }
    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if(!permission.granted) {
            setStatus(false);
            setMessage('Permission to access media library is required!');
            return;
        }
        const result:any = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos'],
            quality: 0.7,
        });
        if (!result.cancelled) {
            setImage(result.assets[0]);
        }
    }
    return (
        <View style={{ flex: 1, padding: 20 }}>
            <ScrollView>
                <View>
                    <Header />
                    <Text>Welcome {userName} to the dashboard!</Text>
                    <Text style={{ fontSize: 24, marginBottom: 20, marginTop: 20 }}>Create A Post</Text>
                    <View style={{ flex: 1, padding: 20 }}>
                        <View>
                            {message && <Text style={{ color: status ? 'green' : 'red' }}>{message}</Text>}
                            <TextInput
                                placeholder="Title" 
                                value={title}
                                onChangeText={setTitle}
                                style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 10 }}
                            />
                            <TextInput
                                placeholder="Description"
                                value={description}
                                onChangeText={setDescription}
                                style={{ width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, marginBottom: 10 }}
                            />
                            <Picker 
                                selectedValue={category}
                                onValueChange={setCategory}
                            >
                                <Picker.Item label="Select a category" value="" />
                                <Picker.Item label="Technology" value="technology" />
                                <Picker.Item label="Health" value="health" />
                                <Picker.Item label="Education" value="education" />
                                <Picker.Item label="Fashion" value="fashion" />
                            </Picker>
                            {/* <input type="file" /> */}
                            <Button title="Choose Image" onPress={pickImage} />
                            {image && (
                                <View>
                                    <Text style={{ marginBottom: 10 }}>Selected Image:</Text>
                                    <Image source={{ uri: image }} style={{ width: 200, height: 200, marginBottom: 10 }} />
                                </View>
                            )}
                            <Button title="Publish Post" onPress={handlePost} />
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
        
        
    );
}