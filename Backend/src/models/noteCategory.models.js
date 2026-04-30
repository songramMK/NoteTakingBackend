const mongoose = require('mongoose') ; 
const noteCategorySchema = new mongoose.Schema(
  {
    CategoryName: {
      type: String,
      required: true,
      minlength: [3, "Must Be Contain Atleast 3 character"],
      trim: true,
      maxlength: [10, "Max 10 Character contain"],
      unique : true 
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
); 
noteCategorySchema.index({createdAt : -1}) ; 
const NoteCategoryModel = mongoose.model('Categorys' , noteCategorySchema);
module.exports =NoteCategoryModel; 