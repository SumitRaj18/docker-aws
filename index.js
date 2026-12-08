import express from 'express'

const app = express()

app.get('/status',(req,res)=>{
    res.send('Hello Ji')
})
app.get('/health',(req,res)=>{
    console.log('OK')
})

app.listen(4000,()=>{
    console.log(`Server is running at 4000`)
})