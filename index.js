const express=require('express')

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const port=3000;

const messages=[{
    user:'Ajay',
    text:'Hello wish',
    added:new Date()
},{
    user:'wish',
    text:'Hello Ajay',
    added:new Date()
}];


app.get('/',(req,res)=>{
    res.json({message:'Welcome to the mini message board api'})
})

app.get('/messages',(req,res)=>{
    res.json(messages);
})

app.post('/new',(req,res)=>{
    console.log('Received data:', req.body);
    const userMessage=req.body.user;
    const textMessage=req.body.text;

    const newMessage={
        user:userMessage,
        text:textMessage,
        date:new Date()
    }

    messages.push(newMessage)

    res.json({
        status:'success',
        message:'New message added',
        data:newMessage
    })
})

app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`)
})