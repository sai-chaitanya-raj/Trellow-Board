const express = require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middleware")
let USERS_ID = 1;
let ORGANISATIONS_ID = 1;
let BOARD_ID = 1;
let ISSUES_ID=1; 

const USERS = [
{
    id:2,
    username:"sushma",
    password:123123,
}];
const ORGANISATIONS = [{
    id:1,
    organisation:"r1jtion",
    discription:"Learning stage",
    admin:1,
    members:[2]
},{
    id:2,
    organisation:"sushmation",
    discription:"Had Job",
    admin:1,
    members:[]
}];
const BOARDS = [{
    id:1,
    tittle:"backend",
    organisationId:1,
}];
const ISSUES = [{
    id:1,
    tittle:"add dark mode",
    boardId:1,
    state:"IN_PROGRESS"
},{
    id:2,
    tittle:"all admins to create more courses",
    baord:1,
    state:"DONE"
}]; 

const app =  express();
app.use(express.json());
app.post("/signup",(req,res) => {
    const username = req.body.username;
    const password = req.body.password;
    const userexists = USERS.find(u => u.username === username);
        if(userexists){
            res.status(411).json({
                message:"User with this username already exists"
            })
            return;
        }
        USERS.push({
            username,
            password,
            id:USERS_ID++
        })
        res.json({
            message:"Signup Successful",
        })
})
app.post("/signin",(req,res) => {
    const username = req.body.username;
    const password = req.body.password;
    const userexists = USERS.find(u => u.username === username && u.password === password);
    if(!userexists){
        res.status(411).json({
            message:"Incorrect credentials",
        })
    }
    const token = jwt.sign({
        userId : userexists.id,
    },"attlassiansupersevrete123123password");

    res.json({
        token
    })
})
app.post("/organisation",(req,res) => {
     
})
app.post("/addmember-to-organisation",(req,res) => {

})
app.post("/board",(req,res) => {

})
app.post("/issue",(req,res) => {

})


app.get("/boards", (req,res) => {

})
app.get("/issues", (req,res) => {

})
app.get("/members", (req,res) => {

})


app.put("/issues",(req,res) => {
    
})
app.delete("/members",(req,res) => {
     
})

 



app.listen(3000); 