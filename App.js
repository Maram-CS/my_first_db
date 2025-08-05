import router from "./Router/Router.js";
import express from "express";
import { config } from "dotenv";
config();
const Port = process.env.PORT || 2000;
const App = express();
App.use(express.json());
App.use(express.urlencoded({extended : true}));
App.use("/api/juice",router);

App.listen(Port,()=>{
    console.log(`listining on the port ${Port}`);
})