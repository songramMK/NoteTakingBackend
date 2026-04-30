// CategoryWise Getting All Note
//auth/api/category/categoryId

const NoteSchemaModel = require("../models/note.models");
const NoteCategoryModel = require("../models/noteCategory.models");
const UserModel = require("../models/user.models");
const { GenVerifyAccessToken } = require("../utils/token.utils");

const GetAllCategory = async (req, res) => {
  try {
    const NoteCategory = await NoteCategoryModel.aggregate([
      {
        $lookup: {
          from: "notes",
          localField: "_id",
          foreignField: "category",
          as: "notes",
        },
      },
      {
        $project: {
          CategoryName: 1,
          noteCount: { $size: "$notes" },
        },
      },
    ]);

    return res.status(200).json({
      message: "Successfully...",
      data: NoteCategory,
      success: true,
      statusCode: 200,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      statusCode: 500,
    });
  }
};

const CreateCategory = async (req, res) => {
  try {
    const { CategoryName } = req.body;
    if (!CategoryName || CategoryName?.trim() === "") {
      return res.status(400).json({
        message: "CategoryName Need",
        success: false,
        statusCode: 400,
      });
    }

    const NewCategory = await NoteCategoryModel.create({
      CategoryName,
    });

    return res.status(201).json({
      message: "Create Category Successfully...",
      statusCode: 201,
      success: true,
      data: NewCategory,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: "Internal Server Errror",
        success: false,
        statusCode: 500,
      });
  }
};

const CreateNote = async (req, res) => {
  try {
    const { titleName, Description } = req.body;
    if (
      !titleName ||
      !Description ||
      titleName?.trim() === "" ||
      Description?.trim() === ""
    ) {
      return res.status(400).json({
        message: "All Fields Required...",
        success: false,
        statusCode: 400,
      });
    }
    const Token = req.cookies?.AccessToken ; 
    if(!Token) {
        return res.status(401).json({
            message : 'Token Invalid' , 
            success : fasle , 
            statusCode : 401
        })
    }
    let decode ; 
    try{
        decode = await GenVerifyAccessToken(Token);
        
    }catch(error){
        return res.status(401).json({
            message : 'Invlaid Token', 
            success : false , 
            statusCode : 401
        })
    }
    const UserId = decode.UserId;
    const UserExist = await UserModel.findById(UserId);
    if(!UserExist){
        return res.status(403).json({
            message : 'User Not Found...', 
            success : false , 
            statusCode : 403
        })
    } 
    const CategoryId = req.params.CategoryId; 
    const NewNote = await NoteSchemaModel({
        titleName,
        Description,
      category: CategoryId,
      Author: UserId,
    });

    return res.status(201).json({
        message : 'Create Note Successfully....', 
        data : NewNote, 
        success : true , 
        statusCode : 201
    })

  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Errror",
      success: false,
      statusCode: 500,
    });
  }
};

const GetAllNoteByCategory = async(req,res)=>{
    try{
        const categoryId = req.params.CategoryId ; 
        const notes = await NoteSchemaModel.find({
          category: categoryId,
        }).populate("category");

        return res.status(200).json({
            message : 'successfully....', 
            data : notes , 
            success : true , 
            statusCode : 200
        })

    }catch(error){
     return res.status(500).json({
       message: "Internal Server Errror",
       success: false,
       statusCode: 500,
     });       
    }
}

module.exports = {
  CreateCategory,
  GetAllCategory,
  CreateNote,
  GetAllNoteByCategory,
};
