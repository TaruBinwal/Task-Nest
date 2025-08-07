// import mongoose from "mongoose";
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name:{
      type:String,
      required: [true, "Project name is requied"],
    },
     description:{
      type:String,
     },

     members:[
      {
             type: mongoose.Schema.Types.ObjectId,
             ref:"User",

      }
     ],

     createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"User",
      required: true,
     },
  },

  {timestamps:true}
);

const Project = mongoose.model("Project", projectSchema);

export default Project;


