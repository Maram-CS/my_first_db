import {connect} from "mongoose";

const DB_config = async(DataBase)=>{
    try{
        await connect (`mongodb://localhost:27017/${DataBase}`);
        console.log(`Connected to database: ${DataBase}`);
    }catch(err){
        console.error(err);
    }
}

export default DB_config;