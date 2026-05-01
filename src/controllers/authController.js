// import { use } from "react";
import { User } from "../models/user-model.js"

export async function loginPageController(req, res, next) {
    res.render('auth', {
        title: 'LogIn',
        error: null,
        user: null
    })
};

export async function loginActionController(req, res, next) {

    const redirectURL = req.query.redirect;

    console.log('DIRECCION: ', redirectURL,"-",req.query);
    console.log("ENTRO AL CONTROLADOR",req.body.username," - ",req.body.password);
    const {username,password} = req.body;
    if (!username || !password || username === '' || password == '') {
        
        res.render('auth', {
            title: 'LogIn',
            error: "Todos los campos son obligatorios",
            user: username
        });
        return;
    };
    const userLogin = await User.findOne({email:username}).select('+password');
    if(!userLogin){
        res.render('auth', {
            title: 'LogIn',
            error: "El usuario no está registrado",
            user: username
        });
        return;
    }
    if(!(await userLogin.comparePassword(password))){
        res.render('auth', {
            title: 'LogIn',
            error: "Usuario o contraseña incorrectos",
            user: username
        });
        return;
    }
    req.session.userId=userLogin._id;
    req.session.name=userLogin.name;
    console.log(req.session);
    res.redirect(redirectURL||'/');
};

export function LogoutActionController(req,res,next){
    req.session.regenerate((error)=>{
        if (error){
            next(error);
            return;
        }
        res.redirect('/');
    });
}


//carlos.quispe@gmail.com
//123456