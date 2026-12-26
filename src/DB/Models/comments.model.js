import { DataTypes, Model } from "sequelize";
import { sequelizeConnection } from "../db.connection.js";
import { post } from "./post.model.js";
import { user } from "./user.model.js";


class comments extends Model{}

comments.init({
    content:{
        type:DataTypes.TEXT,
        allowNull:false,
    },
     postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'tbl_post',
            key: 'id',
        }
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        }
    }
},{
    sequelize:sequelizeConnection,
    modelName:'comments',
    tableName:'tbl_comments',
})

post.hasMany(comments, { foreignKey: 'postId' });
comments.belongsTo(post, { foreignKey: 'postId' });

user.hasMany(comments, { foreignKey: 'userId' });
comments.belongsTo(user, { foreignKey: 'userId' });

export {comments};