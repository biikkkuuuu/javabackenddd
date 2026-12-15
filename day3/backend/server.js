import express from 'express';

const app =  express();

app.get('/' ,  (req,res)=>{
    res.send("sever is  ready")
});

const port = process.env.PORT || 4000;

app.listen(port, ()=>{
    console.log(`serve at http://localhost:${port}`);

});