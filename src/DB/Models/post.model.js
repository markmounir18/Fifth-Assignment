import { DataTypes, Model } from "sequelize";
import { sequelizeConnection } from "../db.connection.js";
import { user } from "./user.model.js";

class post extends Model{}

post.init({
    title:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    content:{
        type:DataTypes.TEXT,
        allowNull:false,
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
    modelName:'post',
    tableName:'tbl_post',
    timestamps: true,
    paranoid: true,
})

user.hasMany(post, { foreignKey: 'userId' });
post.belongsTo(user, { foreignKey: 'userId' });

export {post};