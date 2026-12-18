// to create a server bydefault port address is 3000 
const http = require('http');
const server = http.createServer((req,res)=>{
    if (req.url=="/"){
        res.write("<h1 style='color:red;'> Hello i am node js  </h1>");
    res.end();
    } else if(req.url=="/about"){
          res.write("<h1 style='color:green;'> Hello i am node js this is home  </h1>");
    res.end();    
    }else if(req.url=="/home"){
          res.write("<h1 style='color:green;'> Hello i am node js about </h1>");
    res.end();    
    }
    else{
         res.write("<h1 style='color:green;'> 404 </h1>");
    res.end();  

    }

});
server.listen(8000,()=>{
    console.log("http://localhost:8000/")
});







// let sum = (a,b) => {
// let sum = a+b;
// console.log(sum);
// };
// sum(100,200)
