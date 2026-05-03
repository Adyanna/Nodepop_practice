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


    const arrayPro = [
        { name: "Laptop Lenovo ThinkPad", owner: cq._id, price: 1200, tags: ["work", "mobile"], image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
        { name: "iPhone 13 Pro", owner: af._id, price: 950, tags: ["mobile", "lifestyle"], image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5" },
        { name: "Casco de moto deportivo", owner: lm._id, price: 180, tags: ["motor"], image: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8" },
        { name: "Escritorio de oficina", owner: mr._id, price: 300, tags: ["work"], image: "https://img.uline.com/is/image/uline/HD_3572_txt_MXSpa?$Mobile_Zoom$" },
        { name: "Lentes de sol RayBan", owner: dt._id, price: 130, tags: ["lifestyle"] },
        { name: "Smartwatch Samsung", owner: dt._id, price: 220, tags: ["mobile", "lifestyle"], image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd" },
        { name: "Silla ergonómica", owner: cq._id, price: 250, tags: ["work"], image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8" },
        { name: "Tablet Xiaomi Pad", owner: af._id, price: 400, tags: ["mobile"], image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04" },
        { name: "Cámara GoPro Hero", owner: lm._id, price: 350, tags: ["lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxeHHx_VrSjfewUlnenU1KTzEkGHGxhACyTQ&s" },
        { name: "Smart TV 55 pulgadas", owner: lm._id, price: 600, tags: ["lifestyle"] },
        { name: "Guantes para moto", owner: mr._id, price: 60, tags: ["motor"], image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" },
        { name: "Monitor LG 27 pulgadas", owner: dt._id, price: 320, tags: ["work"], image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf" },
        { name: "Teclado mecánico RGB", owner: cq._id, price: 90, tags: ["work"] },
        { name: "GPS para auto", owner: cq._id, price: 210, tags: ["motor"], image: "https://media.falabella.com/falabellaCL/144276836_01/w=1500,h=1500,fit=cover" },
        { name: "Radio para coche", owner: af._id, price: 95, tags: ["motor"], imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZWtHtWAfp5159HHY2-a1H_VKyEKtkoy80QQ&s" },
        { name: "Zapatos formales", owner: lm._id, price: 120, tags: ["work", "lifestyle"], image: "https://image.made-in-china.com/202f0j00dwkhynaqLUgp/Luxury-Brand-Men-Leather-Dress-Shoes-Men-Wedding-Formal-Shoes.webp" },
        { name: "Tablet gráfica Wacom", owner: mr._id, price: 330, tags: ["work"], imagen: "https://production-tailoy-repo-magento-statics.s3.amazonaws.com/imagenes/872x872/productos/i/w/a/wacom-one-133-creative-pen-display-44745-default-1.jpg" },
        { name: "Router WiFi TP-Link", owner: dt._id, price: 85, tags: ["work"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiOEuMDMa8_aWHdYecrWxdbF62jKrP9uUaGw&s" },
        { name: "Mouse inalámbrico Logitech", owner: af._id, price: 45, tags: ["work", "mobile"] },
        { name: "Drone DJI Mini", owner: cq._id, price: 800, tags: ["lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDrcLNLf8kzoc_OV-pX2opu260XdvdHKUtxg&s" },
        { name: "Soporte para celular auto", owner: af._id, price: 25, tags: ["motor", "mobile"], image: "https://m.media-amazon.com/images/I/61a4h3vEyOL.jpg" },
        { name: "Audífonos gaming", owner: lm._id, price: 110, tags: ["work", "lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbMe6SXK5hxlB6YJMfq9Kt69i84XtAz4hPZw&s" },
        { name: "Cámara de seguridad", owner: mr._id, price: 140, tags: ["work"], image: "https://m.media-amazon.com/images/I/614MkuWiY0L.jpg" },
        { name: "Bicicleta de montaña", owner: lm._id, price: 700, tags: ["lifestyle"] },
        { name: "Ventilador portátil USB", owner: dt._id, price: 30, tags: ["mobile", "lifestyle"], image: "https://m.media-amazon.com/images/I/710qnoprBaL._AC_UF894,1000_QL80_.jpg" },
        { name: "MacBook Air M2", owner: cq._id, price: 1400, tags: ["work", "mobile"], image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4" },
        { name: "PlayStation 5", owner: af._id, price: 700, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db" },
        { name: "Xbox Series X", owner: lm._id, price: 650, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d" },
        { name: "Chaqueta de cuero moto", owner: mr._id, price: 280, tags: ["motor", "lifestyle"] },
        { name: "AirPods Pro", owner: dt._id, price: 200, tags: ["mobile"] },
        { name: "Silla gamer RGB", owner: mr._id, price: 320, tags: ["work"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH9ris3x9fFWT5t7NZx3YyiJyOlNuUru-t0w&s" },
        { name: "iPad Pro", owner: dt._id, price: 900, tags: ["mobile"], image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0" },
        { name: "Smartphone Samsung S23", owner: cq._id, price: 850, tags: ["mobile"], image: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
        { name: "Cámara Canon DSLR", owner: af._id, price: 1100, tags: ["lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiyb3frxKx0nY-0X00_mb6xW0C2uYeK6hwQA&s" },
        { name: "Impresora HP", owner: cq._id, price: 150, tags: ["work"] },
        { name: "Altavoz Bluetooth JBL", owner: lm._id, price: 120, tags: ["lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGOrpr-ogPz2iwb5YhAIV5oH5yvfhjfIkvVg&s" },
        { name: "Teclado Apple Magic", owner: mr._id, price: 130, tags: ["work"], image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3" },
        { name: "Mouse Apple Magic", owner: dt._id, price: 90, tags: ["work"], image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3" },
        { name: "Mochila antirrobo", owner: af._id, price: 80, tags: ["lifestyle", "work"] },
        { name: "Cafetera automática", owner: cq._id, price: 200, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
        { name: "Refrigerador LG", owner: af._id, price: 1000, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1586201375761-83865001e31c" },
        { name: "Cargador portátil powerbank", owner: mr._id, price: 40, tags: ["mobile"] },
        { name: "Microondas Samsung", owner: lm._id, price: 180, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078" },
        { name: "Aspiradora Dyson", owner: mr._id, price: 500, tags: ["lifestyle"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeB8FPdFoIBSubTTXF5FnYbVuUzWWKTVmiiw&s" },
        { name: "Ventilador de torre", owner: dt._id, price: 90, tags: ["lifestyle"], image: "https://images.unsplash.com/photo-1596455607563-ad6193f76b17" }
    ];

    const delResult = await Product.deleteMany({});
    console.log("Productos Eliminados:", delResult.deletedCount);
    const InsResult = await Product.insertMany(arrayPro);
    console.log("Productos agregados: ", InsResult.length);
}