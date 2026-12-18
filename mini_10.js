const http=require('http')
const fs=require('fs')

const server=http.createServer((req,res)=>{
    if(req.url=='/'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(fs.readFileSync('home.html'),'utf-8')
        res.end()
    }
    else if(req.url=='/about'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(fs.readFileSync('about.html'),'utf-8')
        res.end()
    }
    else if(req.url=='/contact'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(fs.readFileSync('contact.html'),'utf-8')
        res.end()
    }
    else if(req.url=='/services'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(fs.readFileSync('services.html'),'utf-8')
        res.end()
    }
    else if(req.url=='/settings'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(fs.readFileSync('settings.html'),'utf-8')
        res.end()
    }
    else if(req.url=='/style.css'){
        res.writeHead(200,{'Content-Type':'text/css'})
        res.write(fs.readFileSync('style.css'),'utf-8')
        res.end()
    }
    else{
        res.write('Page Not Found 404 Error')
        res.end()
    }
})

server.listen(4000,()=>{
    console.log('http://localhost:4000/')
})