import {prismaClient} from "@/lib/prismaClient";
import {Pool} from "pg";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({connectionString});

async function main() {
    const products = await prismaClient.product.createMany(
        {
            data: [
                {
                    name: "coca",
                    price: 100,
                    qty: 1,
                },
                {
                    name: "pepsi",
                    price: 100,
                    qty: 1,
                },
                {
                    name: "asus",
                    price: 1000,
                    qty: 10,
                },
                {
                    name: "router",
                    price: 102,
                    qty: 110,
                }
            ]
        }
    )
    const categories = await prismaClient.category.createMany({
        data: [
            {
                name: "drinks"
            },
            {
                name: "electronic"
            }
        ]
    })

    const productCategories = await prismaClient.productCategory.createMany({
            data: [
                {
                    category_id: 1,
                    product_id: 1
                },
                {
                    category_id: 1,
                    product_id: 2
                },
                {
                    category_id: 2,
                    product_id: 3
                },
                {
                    category_id: 2,
                    product_id: 4
                }
            ]
        },
    )
        console.log({productCategories, products, categories})
}
main()
    .then(async () => {
        await prismaClient.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error(e);
        await prismaClient.$disconnect();
        await pool.end();
        process.exit(1);
    });
