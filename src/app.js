const express = require('express');

const app = express();


app.get('/', (req,res) => {
    res.send('THis is home page')
})

app.get('/hello', (req,res) => {
    res.send('THis is hello page')
})

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`App is running on ${PORT}`);
})