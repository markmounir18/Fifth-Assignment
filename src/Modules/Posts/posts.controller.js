import { Router } from "express";
import { commentCount, createPost, deletePost, details } from "./posts.service.js";
const postRouter = Router();

postRouter.post('/', async (req, res) => {
    const result = await createPost(req.body);
    res.status(201).json('Post Created Successfully')
});

postRouter.delete('/:postId', async (req, res) => {
    const result = await deletePost(req.params.postId, req.body.userId)
    res.status(200).json(result);
});

postRouter.get('/details', async (req, res) => {
    const result = await details();
    res.status(200).json(result);
});

postRouter.get('/comment-count', async (req, res) => {
    const result = await commentCount();
    res.status(200).json(result);
});
export default postRouter;