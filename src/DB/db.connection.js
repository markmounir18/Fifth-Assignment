import { Sequelize } from "sequelize";
import dbConfig from "../config/db.config.js";

const sequelizeConnection = new Sequelize(dbConfig)
const dbConnection = async ()=>{
    try{
        await sequelizeConnection.sync();
        console.log('Connection has been establish successfully');
    }catch (error){
        console.log(`Error Connction to DataBase: ${error.message}`);
    }
}

export {sequelizeConnection , dbConnection};
