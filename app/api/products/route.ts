import {prismaClient} from "@/lib/prismaClient";
import {ProductTypeResponse} from "@/types/productTypes";
import {NextResponse} from "next/server";

export const GET = async () => {

    const data = await prismaClient.product.findMany(
        {
            select: {
                id: true,
                name: true,
                qty: true,
                price: true,
                product_categoryies: {
                    select: {
                        categories: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    }
                }
            }
        }
    )
    if (!data) {
        return new NextResponse<ProductTypeResponse[]>(null);
    }

    const res: ProductTypeResponse[] = data.map(prod => (
        {
            id: prod.id,
            name: prod.name,
            price: prod.price.toNumber(),
            qty: prod.qty,
            categories: prod.product_categoryies.map(cate => ({
                id: cate.categories.id,
                name: cate.categories.name
            }))
        }
    ))

    return new NextResponse<ProductTypeResponse[]>(JSON.stringify(res));
}
