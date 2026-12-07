const express=require("express");
const app=express();
const port=process.env.PORT || 3000;

app.use(express.static("frontend"));

const users=[
    {
        "id":1,
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female" 
    },
]

app.get("/api/users",function(req,res){
    if(users.length==0){
        res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
});
var newid=3;
app.use(express.json());
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"message":"user not found"});
    }
    return res.status(200).json(users[index]);
})

app.post("/api/users",function(req,res){
    //console.log(req.body);
    //return res.json({});
        if(!req.body.name){
        res.status(400).json({"message":"name is required"})
    }
        if(!req.body.gender){
        res.status(400).json({"message":"gender is required"})
    }
        if(!req.body.image){
        res.status(400).json({"message":"image is required"})
    }
    const newUser={
        "id":newid++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"User created successfully",newUser
    })

})

app.listen(port,function(){
    console.log("server is running on the port: http://localhost:" +port);
});