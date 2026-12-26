import express from 'express'
import { dbConnection } from './DB/db.connection.js';
import userRouter from './Modules/User/user.controller.js';
import postRouter from './Modules/Posts/posts.controller.js';
import commentsRouter from './Modules/Comments/comments.controller.js';

dbConnection();

const port = 3000;
const app = express()

app.use(express.json())

app.use(`/users`,userRouter);
app.use(`/posts`,postRouter);
app.use(`/comments`, commentsRouter)


app.use((req,res)=>{
    res.status(404).send('Endpoint not found');
})

app.use((err,req,res,next)=>{
    res.status(500).send({message:'Internal Server Error', error: err.message});
});

app.listen(port , ()=>{
    console.log(`Working on port ${port}`);
})