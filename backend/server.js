import exprees from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = exprees();
app.use(cors());
app.use(exprees.json());

app.get("/hello", (req, res)=>{
    res.send("backend is running prefectly")
})

app.listen(3000, ()=>{
    console.log("server is running")
})