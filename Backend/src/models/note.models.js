const mongoose = require('mongoose') ; 
const NoteSchema = new mongoose.Schema(
  {
    Author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    createdAt: {
      type: Date,
      default : Date.now 
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categorys",
      required: true,
    },
    titleName: {
      type: String,
      required: true,
      trim: true,
      minlength: [3, "Atleast 3 Characters Must Contain"],
      maxlength: [10, "Maximum 10 Characters Contain"],
    },
    Description: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
); 
NoteSchema.index({createdAt : -1}) ; 
const NoteSchemaModel = mongoose.model('Notes' , NoteSchema); 
module.exports = NoteSchemaModel; 