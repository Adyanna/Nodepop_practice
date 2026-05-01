import session from "express-session";
import ConectMongo from 'connect-mongo';

const INACTIVITY_Default = 1000*60*60*24*2; //2dias
const INACTIVITY_15min = 1000*60*15; // 15min

export const sessionMiddleware = session({
    name:'NodeJs_auth',
    secret:process.env.SECRET_KEY||'a7Rk9Lx2Pq5sW8',
    saveUninitialized:true,
    resave:false,
    cookie:{
        maxAge:INACTIVITY_15min
    },
    store: ConectMongo.create({
        mongoUrl:process.env.MONGODB_NONSRV||'mongodb://localhost:27017'
    })
});
//PARA MOSTRAR LOS VALORES DE LA SESSION EN EL FRONTEND
export function sessionInFront(req,res,next){
    res.locals.session = req.session;
    next();
}

//PARA EVITAR ACCIONES SIN INICIO DE SESSION PREVIO
export function guard(req,res,next){
    const redirectURL = '/login?redirect='+encodeURIComponent(req.originalUrl);
    if(!req.session.userId)
    {
        res.redirect(redirectURL);
        return;
    }
    next();
}
