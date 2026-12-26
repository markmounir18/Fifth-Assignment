import { Router } from "express";
import { amendComment, createComment, details, findOrCreate, newestComments, searchComments } from "./comments.service.js";
import { deletePost } from "../Posts/posts.service.js";
const commentsRouter = Router();

commentsRouter.post('/', async (req, res) => {
    const result = await createComment(req.body);
    res.status(201).json('Comments Created');
})

commentsRouter.patch('/:commentId', async (req, res) => {
    const result = await amendComment(req.params.commentId, req.body)
    res.status(201).json('Comment Updated');
});

commentsRouter.post('/find-or-create', async (req, res) => {
    const result = await findOrCreate(req.body);
    res.status(201).json(result);
});

commentsRouter.get('/search', async (req, res) => {
    const result = await searchComments(req.query.word);
    res.status(200).json(result);
});

commentsRouter.get('/newest/:postId', async (req, res) => {
    const result = await newestComments(req.params.postId);
    res.status(200).json(result);
});

commentsRouter.get('/details/:commentId', async (req, res) => {
    const result = await details(req.params.commentId);
    res.status(200).json(result);
});

export default commentsRouter;