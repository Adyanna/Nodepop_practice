//const { default: mongoose } = require("mongoose");

import mongoose from 'mongoose';

const urlDB = process.env.MONGODB_NONSRV || 'mongodb://localhost:27017';

export const conectionBD = async () => {
    try {
        const Instance = await mongoose.connect(urlDB, { dbName: process.env.BD_NAME || 'test' });
        console.log("Conexion exitosa a la Base de datos:",Instance.connection.name );
        return Instance.connection;
    } catch (error) {
        console.error("Error al conectar a la base de datos: ",error)
        process.exit(1);
    }

}; 