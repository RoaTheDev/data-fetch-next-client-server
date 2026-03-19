import {prismaClient} from "@/lib/prismaClient";
import {Pool} from "pg";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({connectionString});

async function main() {

    const drinks = await prismaClient.category.create({data: {name: "Drinks"}})
    const electronics = await prismaClient.category.create({data: {name: "Electronics"}})
    const food = await prismaClient.category.create({data: {name: "Food"}})
    const clothing = await prismaClient.category.create({data: {name: "Clothing"}})

    const cocaCola = await prismaClient.product.create({data: {name: "Coca Cola", price: 1.50, qty: 200}})
    const pepsi = await prismaClient.product.create({data: {name: "Pepsi", price: 1.50, qty: 180}})
    const orangeJuice = await prismaClient.product.create({data: {name: "Orange Juice", price: 2.99, qty: 100}})
    const laptop = await prismaClient.product.create({data: {name: "Laptop", price: 999.99, qty: 15}})
    const router = await prismaClient.product.create({data: {name: "Router", price: 79.99, qty: 40}})
    const headphones = await prismaClient.product.create({data: {name: "Headphones", price: 49.99, qty: 60}})
    const bread = await prismaClient.product.create({data: {name: "Bread", price: 2.50, qty: 150}})
    const pasta = await prismaClient.product.create({data: {name: "Pasta", price: 1.99, qty: 120}})
    const tShirt = await prismaClient.product.create({data: {name: "T-Shirt", price: 19.99, qty: 80}})
    const jeans = await prismaClient.product.create({data: {name: "Jeans", price: 49.99, qty: 50}})

    await prismaClient.productCategory.createMany({
        data: [
            {product_id: cocaCola.id, category_id: drinks.id},
            {product_id: pepsi.id, category_id: drinks.id},
            {product_id: orangeJuice.id, category_id: drinks.id},
            {product_id: laptop.id, category_id: electronics.id},
            {product_id: router.id, category_id: electronics.id},
            {product_id: headphones.id, category_id: electronics.id},
            {product_id: bread.id, category_id: food.id},
            {product_id: pasta.id, category_id: food.id},
            {product_id: tShirt.id, category_id: clothing.id},
            {product_id: jeans.id, category_id: clothing.id},
        ]
    })

    console.log("Seeded 10 products across 4 categories")
}

main()
    .then(async () => {
        await prismaClient.$disconnect()
        await pool.end()
    })
    .catch(async (e) => {
        console.error(e)
        await prismaClient.$disconnect()
        await pool.end()
        process.exit(1)
    })