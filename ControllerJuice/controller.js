import DB_config from "..//Config/DB_Config.js"; 
import JuiceModel from "..//ModuleJuice/modelJuic.js";
import {config} from "dotenv";

config();
DB_config(process.env.NAME_DB || "JUICE_DB");

const Addjuice = async (req,res,next) =>{
    try{
        const newjuice = new JuiceModel(req.body);
        const JuiceAdded = await newjuice.save(req.body);
        if(JuiceAdded){
            res.status(200).json(JuiceAdded);
        }else{
            res.status(404).json();
        }
        next();
    }
    catch(err){
        console.error(err);
    }
}

const getALL = async(req,res,next) => {
    try{
        const getjuices = await JuiceModel.find({});
        if(getjuices){
            res.status(200).json(getjuices);
        }else{
            res.status(404).json();
        }
        next();
    }catch(err){
        console.error(err);

    }
}
const getOne = async (req,res,next) => {
    try{
        const juiceThatUWantToget = await JuiceModel.findById(req.params.id);
        if(juiceThatUWantToget){
            res.status(200).json(juiceThatUWantToget);
        }else{
            res.status(404).json();
        }
        next();
    }catch(err){
        console.error(err);

    }
}
const UpdateJuice = async (req,res,next) =>{
    try{
        const JuiceUpdated = await JuiceModel.findByIdAndUpdate(req.params.id,req.body);
        if(JuiceUpdated){
            res.status(200).json(JuiceUpdated);
        }else{
            res.status(404).json();
        }
        next();
    }catch(err){
        console.error(err);

    }
}
const deletJuice = async(req,res,next) => {
    try{
        const juiceDeleted = await JuiceModel.findByIdAndDelete(req.params.id);
        if(juiceDeleted){
            res.status(200).json(juiceDeleted);
        }else{
            res.status(404).json();
        }
        next();
    }catch(err){
        console.error(err);
    }
}


export {deletJuice,UpdateJuice,getOne,Addjuice,getALL};
