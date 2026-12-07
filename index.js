import express from 'express'

const app = express()

app.get('/status',(req,res)=>{
    res.send('Hello Ji')
})

app.listen(4000,()=>{
    console.log(`Server is running at 4000`)
})