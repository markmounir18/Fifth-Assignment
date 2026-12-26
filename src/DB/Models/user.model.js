import { DataTypes } from "sequelize";
import { sequelizeConnection } from "../db.connection.js";
const user = sequelizeConnection.define(
    'user',
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: true,
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value) {
                    if (value.length <= 6) {
                        throw new Error("Password must be greater than 6 characters");
                    }
                }
            }
        },
        role: {
            type: DataTypes.ENUM('user', 'admin'),
            defaultValue: 'user',
            allowNull: false,
        }

    },
    {
        indexes: [
            {
                unique: true,
                name: 'idx_email_unique',
                fields: ['email']
            }
        ],
        hooks: {
            beforeCreate(user) {
                if (user.name.length <= 2) {
                    throw new Error("Name must be greater than 2 characters");
                }
            }
        }
    }
)

export { user };