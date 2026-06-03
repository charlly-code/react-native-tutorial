const express = require('express');
const router = express.Router();
const multer = require('multer');
const db = require('../db');

const blog_articles = [
    {
      id: 1,
      title: 'How to use Expo Router',
      description: 'Learn how to use Expo Router in your React Native app.',
      url: 'https://docs.expo.dev/router/',
      image: '/images/blog/img1.jpg',
      category: 'React Native',
    },
    {
      id: 2,
      title: 'Getting Started with React Native',
      description: 'A beginner’s guide to building mobile apps with React Native.',
      url: 'https://reactnative.dev/docs/getting-started',
      image: '/images/blog/img2.webp',
      category: 'React Guards',
    },
    {
      id: 3,
      title: 'Styling in React Native',
      description: 'Learn how to style your React Native components effectively.',
      url: 'https://reactnative.dev/docs/style',
      image: '/images/blog/img3.webp',
      category: 'React Authentication',
    },
    {
      id: 4,
      title: 'Benefits of using Expo Router',
      description: 'Learn how to style your React Native components effectively.',
      url: 'https://docs.expo.dev/router/',
      image: '/images/blog/img4.webp',
      category: 'React Basics',
    },
    {
      id: 5,
      title: 'Benefits of using Expo Router 2',
      description: 'Learn how to style your React Native components effectively.',
      url: 'https://docs.expo.dev/router/',
      image: '/images/blog/img5.webp',
      category: 'React Advanced',
    },
  
];
const upload = multer();
router.get('/articles', (req, res) => {
    try{
      res.json(blog_articles);
    }catch(err){
      console.error('Error fetching articles:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
});
router.post('/create', upload.single('image'), (req, res) => {
    const { title, description, category } = req.body;
    const image = req.body.name; // Assuming the image is sent as a base64 string in the request body
    //save to database here
    db.query('INSERT INTO blog_articles (title, description, category, image) VALUES (?, ?, ?, ?)', [title, description, category, image], (err, result) => {
        if (err) {
            console.error('Error creating article:', err);
            res.status(500).json({ message: 'Internal server error' });
            return;
        }
        res.json({ message: 'Article created successfully' });
    });


});

module.exports = router;