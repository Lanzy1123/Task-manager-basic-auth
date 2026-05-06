const mongoose = require("mongoose")

const taskSchema = mongoose.Schema({
    title:{
        type:String,
        required : [true,"Enter Task Title"]
    },
    description: {
        type: String,
        default: "Task to be preformed today"
    }
},{ timestamps : true} );

const Tasks= mongoose.model("Task",taskSchema);

module.exports = Tasks;
