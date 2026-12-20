const express = require('express');

const app = express();

// Step 2: Request Logging Middleware
const logger = (req, res, next) => {
    console.log(
        req.method,
        req.url,
        new Date().toLocaleString()
    );

    next();
};

app.use(logger);

// Step 3: Home API
app.get('/', (req, res) => {
    res.send('Hello World');
});

// About API
app.get('/api/about', (req, res) => {
    res.json({
        message: 'Welcome to My First Express Project!',
        project: 'Node.js and Express',
        status: 'Success'
    });
});

// Step 4: Contact API
app.get('/api/contact', (req, res) => {
    res.json({
        name: 'My First Express Project',
        email: 'student@example.com',
        department: 'Web Development',
        message: 'Contact API is working successfully!'
    });
});

// Step 5: Student API
app.get('/api/student', (req, res) => {
    res.json({
        studentName: 'Bhumika',
        course: 'BSc',
        college: 'Bangalore University',
        department: 'PMCS',
        year: 'Second Year'
    });
});

// Step 6: Courses API
app.get('/api/courses', (req, res) => {
    res.json({
        courses: [
            'Web Development',
            'Python Programming',
            'Data Science',
            'Artificial Intelligence'
        ],
        message: 'Courses API is working successfully!'
    });
});

// Step 7: Services API
app.get('/api/services', (req, res) => {
    res.json({
        services: [
            'Web Development',
            'Software Development',
            'Database Management',
            'API Development'
        ],
        message: 'Services API is working successfully!'
    });
});

// Start Server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
app.use((req, res) => {
    res.status(404).json({
        message: 'API not found!',
        status: 'Error'
    });
});

// Start Server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});