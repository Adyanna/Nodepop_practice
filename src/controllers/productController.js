import { Product } from "../models/product-model.js";
import { getProducts, getTotalProducts, deletedProduct, getProduct, addNewProd } from "../data/productsRepository.js";

// GET → query params (URL)
//req.query

// POST → body (formulario o JSON)
//req.body

// Params → ruta dinámica
//req.params

//muestra todos los productos
export async function productsPageController(req, res, next) {

    //PARAMETROS PARA PAGINACION
    const page = parseInt(req.query.page) || 1; // PAGINA ACTUAL
    const limit = parseInt(req.query.limit) || 5; //PRODUCTOS POR PAGINA

    //PARAMETROS PARA FILTRO
    const filter = arrayFiltros(req.query, req.session);

    const [total, products_] = await Promise.all(
        [
            //TOTAL DE PAGINAS
            getTotalProducts(filter),
            //OBTENER LOS PRODUCTOS 
            getProducts(page, limit, filter)
        ]
    );

    const totalPages = Math.ceil(total / limit);

    res.render('products.html', {
        title: 'Productos',
        products: products_,
        totalPages: totalPages,
        currentPage: page,
        limit,
        query: req.query
    });
    return;
}

//para crear un nuevo producto
export function newProductoPageController(req, res, next) {
    res.render('newProduct.html', {
        title: "Crear Nuevo Producto",
        type:null,
        Message:null,
        values:null
    });
}
export async function createProductController(req, res, next) {
    const userId = req.session.userId;
    const title = 'Añadir producto';
    console.log(req.body);

    if (req.body.name === '' || req.body.price === "" || !req.body.name || !req.body.price) {
        res.render('newProduct.html', {
            title,
            Message: "Complete todos los campos",
            type:'error',
            values: req.body
        });
        return
    }

    const newProd = {
        name: req.body.name,
        price: Number(req.body.price),
        tags: req.body.tags,
        owner: userId,
        ...(req.body.image?.trim() && {image:req.body.image})
    };

    const createProduct = await addNewProd(newProd);
    res.redirect('/products');
}

export async function productDeletedController(req, res, next) {

    const idProduct = req.params.id;
    let product = await getProduct(idProduct);
    if (!product) {
        next();
        return;
    }
    const result = await deletedProduct(idProduct);
    res.json(result);

}

function arrayFiltros(filtros, owner) {
    let { name, priceMin, priceMax, tags } = filtros;


    const filter = {};

    if (name) {
        filter.name = new RegExp(name, 'i')
    }
    if (priceMin || priceMax) {
        filter.price = {};
        if (priceMin) filter.price.$gte = Number(priceMin);
        if (priceMax) filter.price.$lte = Number(priceMax);
    }
    if (tags && tags.length > 0) {
        if (!Array.isArray(tags)) {
            tags = [tags];
        }
        filter.tags = { $in: tags };
    }
    if (owner.userId) {
        filter.owner = owner.userId;
    }

    console.log(filter)
    return filter;
}