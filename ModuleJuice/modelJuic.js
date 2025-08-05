import {Schema,model} from "mongoose";

const  juice_Schema = new Schema({
    name:{
        type: String ,
        required: true,
    },
    price:{
        type:Number,
        required:true,
    },
    ing:{
        type:[String],
    }
})

const JuiceModel = model("JuiceModel",juice_Schema);
export default JuiceModel;