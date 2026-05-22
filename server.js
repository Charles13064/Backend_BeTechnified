//Imporing the file
const express = require('express');
// Instance
const app = express();

const PORT = process.env.PORT || 3000

app.use(express.json());



//a custom middleware to log requests.
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    const url = req.url;
    console.log(`[${currentTime}] ${req.method} request made to: ${req.url}`);
    next();
});

//GET Method
app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

//POST Method
app.post('/users/:name/:email', (req, res) => {
    const userId = req.params.id;
    res.send(`Hello ${userId} .`);
});


//GET Method
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send('User ${ruserId} profile');
});

// Custom middleware to validate JSON data.
app.use((req, res, next) => {
 const jsonData = req.body;
      // Validation
    if (!name || !email) {
        return res.status(400).json({
        success: false,
        message: "Name and email are required"
        });
    }

    res.status(201).json({
        success: true,
        message: `Hello, ${name}!`,
        user: {
        name,
        email
        }
        // Data is valid; proceed to the next middleware or route.
        
    });
});

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});




app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);   
})