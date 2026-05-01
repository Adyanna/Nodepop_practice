//var createError = require('http-errors');
import createError from 'http-errors';
//var express = require('express'); //OK
import express from 'express';
//var path = require('path'); //SOSO
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
//var cookieParser = require('cookie-parser');
import cookieParser from 'cookie-parser';
//var logger = require('morgan'); //OK
import logger from 'morgan';
//var ejs = require('ejs');
import ejs from 'ejs';
import { sessionMiddleware ,sessionInFront} from './middleware/authMiddleware.js';

//var indexRouter = require('./routes/index');
import indexRouter from './routes/index.js';
//var usersRouter = require('./routes/users');
import usersRouter from './routes/users.js';
import { productRouter } from './routes/productsRouter.js';
import authRouter from './routes/authRouter.js';

const appDir = dirname(fileURLToPath(import.meta.url));

var app = express();

// view engine setup
//SE ESTABLECE QUE SE USARA PARA VISUALIZAR LAS PAGINAS, 
//LO CAMBIAMOS A HTML
app.set('view engine','html');
//app.set('view engine', 'ejs');
app.engine('html',ejs.renderFile);
//se indica que las views estan en esta direccion
//__dirname variable global de NJS
app.set('views', join(appDir, 'views'));


//------------INICIA MIDDLEWARE----------------------
app.use(logger('dev')); //LOGS EN CONSOLA ESTILO DESARROLLO
app.use(express.json()); //CAMBIA EL FORMATO JSON PARA SER LEGIBLE
app.use(express.urlencoded({ extended: true })); //
app.use(cookieParser()); //LECTOR DE COOKIES
app.use(express.static(join(appDir, '../public'))); //CARPETA PUBLICA
app.use(sessionMiddleware);
app.use(sessionInFront);


//-------------------- RUTAS----------------------------
app.use('/', indexRouter); //RAIZ
app.use('/products',productRouter);
app.use('/users', usersRouter); //USUARIOS
app.use('/',authRouter);

//---------------------- MANEJO DE ERRORES----------------------------
// catch 404 and forward to error handler
//En caso de no ingresar a ninguna ruta o la misma no existe
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
//en caso que falle la app
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  //ve si es dev para mostrar detalles
  //console.log("VARIABLE DE ENTORNO:",process.env.NODE_ENV);
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

export default app;
