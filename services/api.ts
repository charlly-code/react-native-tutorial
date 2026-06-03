//Database demo
const apiUrl = 'http://localhost:3000';
export async function fetchBlogArticles() {
    try {
        const response = await fetch(`${apiUrl}/api/blog/articles`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.map((article: any) => ({
            ...article,
            image: article.image.startsWith('http') ? article.image : `${apiUrl}${article.image}`,
        }));
    } catch (error) {
        console.error('Error fetching blog articles:', error);
        return []; // Return an empty array in case of error
    }
}
export async function registerUser(userData: any) {
    try {
        const formData = new FormData();
        formData.append('username', userData.username);
        formData.append('email', userData.email);
        formData.append('password', userData.password);

        const response = await fetch(`${apiUrl}/api/users/register`, {
            method: 'POST',
            body: formData,
        });     

        if (response.status === 400) {      
            return { status: 'error', message: 'Email already exists.' };
        }if (response.status === 500) {
            return { status: 'error', message: 'Server error. Please try again later.' };
        } 

        if (!response.ok) {
            throw new Error('Network response was not ok');
            
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error registering user:', error);
        return { success: false, message: 'Registration failed.' };
    }
}
export async function loginUser(credentials: any) {
    try {
        const formData = new FormData();
        formData.append('email', credentials.email);
        formData.append('password', credentials.password);

        const response = await fetch(`${apiUrl}/api/users/login`, {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error logging in user:', error);
        return { success: false, message: 'Login failed.' };
    }
}
export async function createBlogPost(postData: any) {
    try {
        const formData:any = new FormData();
        formData.append('title', postData.title);
        formData.append('description', postData.description);
        formData.append('category', postData.category);
        formData.append('image', {
            name: postData.image.name,
            type: postData.image.type,
        });
        const response = await fetch(`${apiUrl}/api/blog/create`, {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('Error creating blog post:', error);
        return { success: false, message: 'Failed to create blog post.' };
    }
}