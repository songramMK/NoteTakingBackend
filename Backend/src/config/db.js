const mongoose =require('mongoose') ; 
const connectedDb = async() =>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database Connected Successfullyy.....') ; 
    }catch(error){
        console.error(error); 
        process.exit(1) ; 
    }
}
module.exports = connectedDb; 