import { Router } from "express";
import { byEmail, byId, signUP, update } from "./user.service.js";
const userRouter = Router();

userRouter.post('/signUp', async (req, res) => {
    const user = await signUP(req.body);
    res.status(201).json('User Added Successfully')
});

userRouter.put('/:id', async (req, res) => {
    const userUpdate = await update(req.params.id, req.body);
    res.status(200).json('User updated or created successfully')
});

userRouter.get('/byEmail', async (req, res) => {
    const result = await byEmail(req.query.email);
    res.status(200).json(result)
});

userRouter.get('/:id', async (req, res) => {
    const result = await byId(req.params.id);
    res.status(200).json(result)
});
export default userRouter;