const express = require('express');
const app = express();
const bcrypt = require('bcrypt')

app.use(express.json())
const PORT = 3000;
const users = []

/*const posts = [
    {
        username: 'Kyle',
        title: 'Post 1'
    },
    {
        username: 'bob',
        title: 'Post 2'
    }
]
    */
app.get('/users',(req,res)=>{
    res.json(users)
})
app.post('/users', async (req,res)=>{
    try{
        const hashedPassword = await bcrypt.hash(req.body.password, 5)
        const user = { name : req.body.name, password : hashedPassword}
        console.log(hashedPassword)
        users.push(user);
        res.status(201).send()
    }
    catch ( error ){
        console.log(error.message);
    }
    // Authenticate
    
})
// post
app.post('/users/login', async (req,res)=> {
    const user = users.find(user=> user.name = req.body.name)
    if(user == null){
        return res.status(400).send('No user')
    } 
    try {
    if(await bcrypt.compare(req.body.password, user.password)){
        res.send("Successfull login !");
    } else {
        res.send("login Failed!");
    }
    } catch (error) {
        res.status(500).send()
    }
})
app.listen(PORT)