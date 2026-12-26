import { Op } from "sequelize";
import { comments } from "../../DB/Models/comments.model.js"
import { post } from "../../DB/Models/post.model.js";
import { user } from "../../DB/Models/user.model.js";

export const createComment = async (body) => {
    const result = await comments.bulkCreate(body);
    return result;
};

export const amendComment = async (commentId, body) => {
    const result = await comments.findByPk(commentId)
    if (!result) {
        throw new Error("Comment Not Found");
    }
    if (result.userId != body.userId) {
        throw new Error("You are not authorized to update this comment");
    }
    result.content = body.content;
    await result.save();
    return result;
};

export const findOrCreate = async (body) => {
    const [result, created] = await comments.findOrCreate({
        where: {
            postId: body.postId,
            userId: body.userId,
            content: body.content
        },
        defaults: {
            postId: body.postId,
            userId: body.userId,
            content: body.content
        }
    });
    return { result, created };
};

export const searchComments = async (word) => {
    const result = await comments.findAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    })
    const count = await comments.count({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });
    return { result, count };
};

export const newestComments = async (postId) => {
    const result = await comments.findAll({
        where: {
            postId: postId
        },
        order: [['createdAt', 'DESC']],
        limit: 3
    });

    return result;
};

export const details = async (commentId) => {
    const result = await comments.findByPk(commentId,{
         include: [
            {
                model: user,
                attributes: ['id', 'name']
            },
            {
                model: post,
                attributes: ['id', 'title']
            }
        ]
    });
     if (!result) {
        throw new Error("no Comment Found");
    }
    return result;
}



