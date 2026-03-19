import {prismaClient} from "@/lib/prismaClient";
import {ProductTypeResponse} from "@/types/productTypes";
import {NextRequest, NextResponse} from "next/server";

export const GET = async (_: NextRequest,{params}: { params: Promise<{ id: string }> }) => {
    const {id} = await params;
    const data = await prismaClient.product.findFirst(
        {
            where: {id: Number(id)},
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
        return NextResponse.json({error: "Product not found"}, {status: 404});
    }
    const res: ProductTypeResponse = {
        id: data.id,
        name: data.name,
        price: data.price.toNumber(),
        qty: data.qty,
        categories: data.product_categoryies.map(cate => ({
            id: cate.categories.id,
            name: cate.categories.name
        }))
    }

    return new NextResponse<ProductTypeResponse>(JSON.stringify(res));

}