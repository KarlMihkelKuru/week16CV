const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {

    const jsonFilePath = path.join(__dirname, 'profile.json');
    
    fs.readFile(jsonFilePath, (error, dataFromFile) => {
        if(error) {
            console.error('Failed to read from file', error);
            return response.status(500).send('Failed to read from file.');
        }

        const jsonData = JSON.parse(dataFromFile);
        response.render('index', { profile: jsonData} );
        

    })

});


app.listen(PORT, () => {
    console.log('Server is running on port: ' + PORT);
});