import {ProductTypeResponse} from "@/types/productTypes";
import Link from "next/link";

const ServerSide = async () => {

    const data: ProductTypeResponse[] =
        await (await fetch("http://localhost:3000/api/products", {
            next: {
                revalidate: 60
            }
        })).json();

    return <div className="w-full flex h-full">
        <h1 className="text-7xl">This is the SERVER PAGE</h1>
        <div className="flex flex-wrap w-full h-full">
            {
                data && data.map(item => (

                    <div
                        className="flex m-2 rounded-2xl overflow-hidden bg-violet-500 size-40 gap-2 flex-col justify-center flex-wrap items-center text-sm"
                        key={item.id}>
                        <p className="">Product name: {item.name}</p>
                        <p>price: {item.price}</p>
                        <p>quantity: {item.qty}</p>

                        <div className="flex flex-wrap text-sm gap-2">
                            categories:
                            {item.categories.map(cate => (
                                <li key={cate.id} className="list-none">
                                    <ul className="">{cate.name}</ul>
                                </li>
                            ))}</div>
                        <Link href={`/server-side/${item.id}`} className="bg-blue-300 p-2.5 rounded-2xl">Go to Detail</Link>
                    </div>)
                )
            }
        </div>
    </div>
}
export default ServerSide;