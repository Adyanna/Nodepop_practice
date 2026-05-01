import { conectionBD } from "../lib/database.js";
import { User } from "../models/user-model.js";
import { Product } from "../models/product-model.js";


try {
    console.log('INICIANDO CONEXION A BD')
    const connBD = await conectionBD();
    console.log('INICIANDO CONEXION A BD');
    await seedUsers();
    await seedProducts();
    await connBD.close();
    process.exit(0);
} catch (error) {
    console.log('ERROR EN EL PROCESO:', error);
}



async function seedUsers() {
    const arrayUser = [
        { name: "Carlos", lastname: "Quispe", email: "carlos.quispe@gmail.com", password: await User.hashPassword("123456") },
        { name: "Ana", lastname: "Flores", email: "ana.flores@gmail.com", password: await User.hashPassword("password123") },
        { name: "Luis", lastname: "Mamani", email: "luis.mamani@gmail.com", password: await User.hashPassword("qwerty789") },
        { name: "María", lastname: "Rojas", email: "maria.rojas@gmail.com", password: await User.hashPassword("abc12345") },
        { name: "Diego", lastname: "Torrez", email: "diego.torrez@gmail.com", password: await User.hashPassword("pass2024") }
    ];
    //eliminamos datos
    const DelResult = await User.deleteMany({});
    console.log("Usuarios Eliminados:", DelResult.deletedCount)
    const InsResult = await User.insertMany(arrayUser);
    console.log("Usuarios agregados: ", InsResult.length)
}

async function seedProducts() {
    const [cq, af, lm, mr, dt] = await Promise.all([
        User.findOne({ email: 'carlos.quispe@gmail.com' }),
        User.findOne({ email: 'ana.flores@gmail.com' }),
        User.findOne({ email: 'luis.mamani@gmail.com' }),
        User.findOne({ email: 'maria.rojas@gmail.com' }),
        User.findOne({ email: 'diego.torrez@gmail.com' })
    ]);

    //console.log(cq);
    // const arrayPro = [{ name: "Laptop Lenovo ThinkPad", owner: cq._id, price: 1200, tags: ["work", "mobile"] },
    // { name: "iPhone 13 Pro", owner: af._id, price: 950, tags: ["mobile", "lifestyle"] },
    // { name: "Casco de moto deportivo", owner: lm._id, price: 180, tags: ["motor"] },
    // { name: "Escritorio de oficina", owner: mr._id, price: 300, tags: ["work"] },
    // { name: "Smartwatch Samsung", owner: dt._id, price: 220, tags: ["mobile", "lifestyle"] },
    // { name: "Silla ergonómica", owner: cq._id, price: 250, tags: ["work"] },
    // { name: "Tablet Xiaomi Pad", owner: af._id, price: 400, tags: ["mobile"] },
    // { name: "Cámara GoPro Hero", owner: lm._id, price: 350, tags: ["lifestyle"] },
    // { name: "Guantes para moto", owner: mr._id, price: 60, tags: ["motor"] },
    // { name: "Monitor LG 27 pulgadas", owner: dt._id, price: 320, tags: ["work"] },
    // { name: "Teclado mecánico RGB", owner: cq._id, price: 90, tags: ["work"] },
    // { name: "Mouse inalámbrico Logitech", owner: af._id, price: 45, tags: ["work", "mobile"] },
    // { name: "Bicicleta de montaña", owner: lm._id, price: 700, tags: ["lifestyle"] },
    // { name: "Chaqueta de cuero moto", owner: mr._id, price: 280, tags: ["motor", "lifestyle"] },
    // { name: "AirPods Pro", owner: dt._id, price: 200, tags: ["mobile"] },
    // { name: "Impresora HP", owner: cq._id, price: 150, tags: ["work"] },
    // { name: "Mochila antirrobo", owner: af._id, price: 80, tags: ["lifestyle", "work"] },
    // { name: "Smart TV 55 pulgadas", owner: lm._id, price: 600, tags: ["lifestyle"] },
    // { name: "Cargador portátil powerbank", owner: mr._id, price: 40, tags: ["mobile"] },
    // { name: "Lentes de sol RayBan", owner: dt._id, price: 130, tags: ["lifestyle"] },
    // { name: "GPS para auto", owner: cq._id, price: 210, tags: ["motor"] },
    // { name: "Radio para coche", owner: af._id, price: 95, tags: ["motor"] },
    // { name: "Zapatos formales", owner: lm._id, price: 120, tags: ["work", "lifestyle"] },
    // { name: "Tablet gráfica Wacom", owner: mr._id, price: 330, tags: ["work"] },
    // { name: "Router WiFi TP-Link", owner: dt._id, price: 85, tags: ["work"] },
    // { name: "Drone DJI Mini", owner: cq._id, price: 800, tags: ["lifestyle"] },
    // { name: "Soporte para celular auto", owner: af._id, price: 25, tags: ["motor", "mobile"] },
    // { name: "Audífonos gaming", owner: lm._id, price: 110, tags: ["work", "lifestyle"] },
    // { name: "Cámara de seguridad", owner: mr._id, price: 140, tags: ["work"] },
    // { name: "Ventilador portátil USB", owner: dt._id, price: 30, tags: ["mobile", "lifestyle"] }
    // ];

    const arrayPro = [{ name: "Laptop Lenovo ThinkPad", owner: cq._id, price: 1200, tags: ["work", "mobile"], image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { name: "iPhone 13 Pro", owner: af._id, price: 950, tags: ["mobile", "lifestyle"], image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5" },
    { name: "Casco de moto deportivo", owner: lm._id, price: 180, tags: ["motor"], image: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8" },
    { name: "Escritorio de oficina", owner: mr._id, price: 300, tags: ["work"], image: "https://images.unsplash.com/photo-1582582429416-7c3e3c9c6b7c" },
    { name: "Smartwatch Samsung", owner: dt._id, price: 220, tags: ["mobile", "lifestyle"], image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd" },
    { name: "Silla ergonómica", owner: cq._id, price: 250, tags: ["work"], image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8" },
    { name: "Tablet Xiaomi Pad", owner: af._id, price: 400, tags: ["mobile"], image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04" },
    { name: "Cámara GoPro Hero", owner: lm._id, price: 350, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1508898578281-774ac4893a6d" },
    { name: "Guantes para moto", owner: mr._id, price: 60, tags: ["motor"], image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" },
    { name: "Monitor LG 27 pulgadas", owner: dt._id, price: 320, tags: ["work"], image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf" },
    { name: "Teclado mecánico RGB", owner: cq._id, price: 90, tags: ["work"] },
    { name: "Mouse inalámbrico Logitech", owner: af._id, price: 45, tags: ["work", "mobile"] },
    { name: "Bicicleta de montaña", owner: lm._id, price: 700, tags: ["lifestyle"] },
    { name: "Chaqueta de cuero moto", owner: mr._id, price: 280, tags: ["motor", "lifestyle"] },
    { name: "AirPods Pro", owner: dt._id, price: 200, tags: ["mobile"] },
    { name: "Impresora HP", owner: cq._id, price: 150, tags: ["work"] },
    { name: "Mochila antirrobo", owner: af._id, price: 80, tags: ["lifestyle", "work"] },
    { name: "Smart TV 55 pulgadas", owner: lm._id, price: 600, tags: ["lifestyle"] },
    { name: "Cargador portátil powerbank", owner: mr._id, price: 40, tags: ["mobile"] },
    { name: "Lentes de sol RayBan", owner: dt._id, price: 130, tags: ["lifestyle"] },
    { name: "GPS para auto", owner: cq._id, price: 210, tags: ["motor"] },
    { name: "Radio para coche", owner: af._id, price: 95, tags: ["motor"] },
    { name: "Zapatos formales", owner: lm._id, price: 120, tags: ["work", "lifestyle"] },
    { name: "Tablet gráfica Wacom", owner: mr._id, price: 330, tags: ["work"] },
    { name: "Router WiFi TP-Link", owner: dt._id, price: 85, tags: ["work"] },
    { name: "Drone DJI Mini", owner: cq._id, price: 800, tags: ["lifestyle"] },
    { name: "Soporte para celular auto", owner: af._id, price: 25, tags: ["motor", "mobile"] },
    { name: "Audífonos gaming", owner: lm._id, price: 110, tags: ["work", "lifestyle"] },
    { name: "Cámara de seguridad", owner: mr._id, price: 140, tags: ["work"] },
    { name: "Ventilador portátil USB", owner: dt._id, price: 30, tags: ["mobile", "lifestyle"] }
    ];

    const delResult = await Product.deleteMany({});
    console.log("Productos Eliminados:", delResult.deletedCount);
    const InsResult = await Product.insertMany(arrayPro);
    console.log("Productos agregados: ", InsResult.length);
}