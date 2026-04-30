require('dotenv').config(); 
const app = require('./src/App'); 

const connectedDb = require('./src/config/db'); 
const port = process.env.PORT;
connectedDb(); 

app.listen(port , ()=>{
    console.log(`Database Connected At The Port ${port}`); 
})