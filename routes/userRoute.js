
import express from 'express';
const route = express.Router();

// example get route
route.get('/' , (req,res) =>{
    res.render('user',{name: 'Chan Vey',age:22});
});

//example post route
route.post('/create',(req,res) =>{
    console.log(req.body);
    res.send('User created');
})

export default route;