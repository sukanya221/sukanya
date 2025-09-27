

const express=require("express");
const server=express();

// create an api which returns hello world
server.get("/",(req,res)=>{
    res.json("hello world");
})


server.get("/health",(req,res)=>{
    res.json("ok,server is up and running...");
})


server.get("/jewellery",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});


server.get("/necklace",(req,res)=>{
    res.sendFile("./details1.html", { root: __dirname });
});


server.get("/bangles",(req,res)=>{
    res.sendFile("./details2.html", { root: __dirname });
});


server.get("/earing",(req,res)=>{
    res.sendFile("./details3.html", { root: __dirname });
});

server.get("/rings",(req,res)=>{
    res.sendFile("./details4.html", { root: __dirname });
});

server.get("/aboutus",(req,res)=>{
    res.sendFile("./about us.html", { root: __dirname });
});

server.get("/contact",(req,res)=>{
    res.sendFile("./contact.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});

server.get("/addtocart",(req,res)=>{
    res.sendFile("./cart.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./cart.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./cart.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./cart.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});

server.get("/back",(req,res)=>{
    res.sendFile("./index.html", { root: __dirname });
});








server.listen(3000,()=>{
    console.log("server started on port 3000");
})

