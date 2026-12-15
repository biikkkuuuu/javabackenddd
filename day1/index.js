require('dotenv').config()
console.log(" chai aur code")

const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/insta' ,(req,res)=>{
    res.send("biikkkuuuu")
})

app.get('/login',(req,res)  =>{
    res.send('<h1>please login to muzi music </h1>')
})

app.get('/yt' , (req,res)=> {
    res.send('<h2>muzi music</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
