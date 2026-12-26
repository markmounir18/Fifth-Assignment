import { comments } from '../../DB/Models/comments.model.js';
import { post } from '../../DB/Models/post.model.js';
import { user } from '../../DB/Models/user.model.js';

export const createPost = async (body) => {
    const { title, content, userId } = body;
    const newPost = new post({
        title, content, userId
    })
    await newPost.save();
    return newPost;
}

export const deletePost = async (postId, userId) => {
    const postDelete = await post.findByPk(postId)
    if (!postDelete) {
        const error = new Error("Post not found.");
        error.statusCode = 404;
        throw error;
    }
    if (postDelete.userId != userId) {
        const error = new Error("You are not authorized to delete this post.");
        error.statusCode = 403;
        throw error;
    }
    await postDelete.destroy();
    return { message: "Post deleted." };
}

export const details = async () => {
    const result = await post.findAll(
        {
            attributes:
                ['id', 'title'],
            include: [
                {
                    model: user,
                    attributes: ['id', 'name']
                },
                {
                    model: comments,
                    attributes: ['id', 'content']
                }
            ]
        });
    return result;
};

export const commentCount = async () => {
    const result = await post.findAll({
        attributes: [
            'id',
            'title',
            [sequelizeConnection.fn('COUNT', sequelizeConnection.col('comments.id')), 'commentsCount']
        ],
        include: [
            {
                model: comments,
                attributes: []
            }
        ],
        group: ['post.id']
    });
    return result;
};

