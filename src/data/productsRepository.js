import { Product } from "../models/product-model.js";
import { User } from "../models/user-model.js";


export async function getProducts(page =1, limit =6,filter={}){
    const skip = (page - 1) * limit;
    return Product.find(filter).populate('owner').limit(limit).skip(skip);
}

export async function getTotalProducts(filter){
    return Product.countDocuments(filter);
}

export async function addNewProd(data) {
    const prod = new Product(data);
    return await prod.save();
    
}

export async function deletedProduct(id) {
    console.log('eliminar:',id);
    return await Product.findByIdAndDelete(id);
}

export async function getProduct(idP){
    return await Product.findById(idP);
}