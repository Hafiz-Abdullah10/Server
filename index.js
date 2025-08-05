let http=require("http")

let server=http.createServer((req, res)=>{
   if(req.url=="/news")
   {
    res.end("Welcome to the news")
   }
   if(req.url=="/about")
   {
    res.end("Welcome to the about")
   }
   if(req.url=="/contact")
   {
    res.end("Welcome to the contact")
   }
   if(req.url=="/")
   {
    res.end("Welcome to the Server")
   }

})

server.listen("8000")