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

function pedidos (pedido){
    let pedidosJSON = fs.readFileSync("data/pedidos.json", "utf-8")
    let pedidosArray = JSON.parse(pedidosJSON)
    pedidos.push(pedido)
    let pedidosjson = JSON.stringify (pedidosArray)
    fs.writeFileSync("data/pedidos.json", (pedidos, null, 2))
    return(ok:true)
}
subscribePOSTEvent("pedido", pedidos)
startServer()