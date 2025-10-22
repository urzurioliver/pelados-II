import fs from "fs";
import { subscribeGETEvent, subscribePOSTEvent, realTimeEvent, startServer } from "soquetic";

function sabores (){
    let saboresJSON = fs.readFileSync("data/sabores.json", "utf-8")
    let saboresArray = JSON.parse(saboresJSON)
return saboresArray
}
subscribeGETEvent ("sabores", sabores);

function productos (){
    let productosJSON = fs.readFileSync("data/productos.json", "utf-8")
    let productosArray = JSON.parse(productosJSON)
return productosArray
}
subscribeGETEvent ("productos", productos);
startServer()