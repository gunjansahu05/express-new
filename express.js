const express = require("express");
const app = express();

app.get("/path",(req,resp)=>{
    resp.send("this is a path")
})


app.listen(3000,()=>{
    console.log("server is running on port 3000");
})