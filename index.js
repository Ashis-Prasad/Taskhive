const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"styling(all css files are here)")));
app.use(express.static(path.join(__dirname,"jsfiles")));

let user;

let database = {
    Ashis:{
        id:uuidv4(),
        username:"Ashis",
        tasks:{
            work:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            personal:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            learning:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            fitness:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            others:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
        },
    },

    Kajal:{
        id:uuidv4(),
        username:"Kajal",
        tasks:{
            work:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            personal:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            learning:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            fitness:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            others:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
        },
    },

    Kalpana:{
        id:uuidv4(),
        username:"Kalpana",
        tasks:{
            work:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            personal:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            learning:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            fitness:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
            others:{
                Pending:[],
                Inprogress:[],
                Completed:[],
            },
        },
    }
};

app.get("/login",(req,res)=>{
    res.render("loginpage.ejs");
});

app.post("/dashboard",(req,res)=>{
    let {username} = req.body;
    user = database[username];

    if(user){
        res.render("dashboard.ejs",{user});
    }
    else{
        database = {
            ...database,
            [username]:{
                id:uuidv4(),
                username:username,
                tasks:{
                    work:{
                        Pending:[],
                        Inprogress:[],
                        Completed:[],
                    },
                    personal:{
                        Pending:[],
                        Inprogress:[],
                        Completed:[],
                    },
                    learning:{
                        Pending:[],
                        Inprogress:[],
                        Completed:[],
                    },
                    fitness:{
                        Pending:[],
                        Inprogress:[],
                        Completed:[],
                    },
                    others:{
                        Pending:[],
                        Inprogress:[],
                        Completed:[],
                    },
                },
            },
        };

        user = database[username];

        res.render("dashboard.ejs",{user});
    }
});

app.get("/dashboard",(req,res)=>{
    res.render("dashboard.ejs",{user});
});

app.get("/alltasks",(req,res)=>{
    res.render("alltasks.ejs");
});

app.get("/:category",(req,res)=>{
    let category = req.params.category;
    let filter = req.query.status || "All";

    res.render(`${category}tasks.ejs`,{user,filter});
});

app.post("/:category",(req,res)=>{
    let category = req.params.category;

    user.tasks[category].Pending.push(req.body.newtask);

    console.log(user.tasks[category]);

    res.redirect(`/${category}`);
});

app.post("/:category/status/:currentStatus/:newStatus/:index",(req,res)=>{
    let currentStatus = req.params.currentStatus;
    let newStatus = req.params.newStatus;
    let index = req.params.index;
    let category = req.params.category;

    let task = user.tasks[category][currentStatus].splice(index,1)[0];

    if(task){
        user.tasks[category][newStatus].push(task);
    }

    res.redirect(`/${category}`);
});

app.post("/:category/delete/:status/:index",(req,res)=>{
    let status = req.params.status;
    let index = req.params.index;
    let category = req.params.category;

    user.tasks[category][status].splice(index,1);

    res.redirect(`/${category}`);
});

app.listen(port,()=>{
    console.log("app is listening");
});
