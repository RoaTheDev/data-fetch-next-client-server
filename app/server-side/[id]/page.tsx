import {ProductTypeResponse} from "@/types/productTypes";

const ServerSideDetails = async ({params}: { params: Promise<{ id: string }> }) => {

    const {id} = await params;
    const prod: ProductTypeResponse = await (await fetch(`http://localhost:3000/api/products/${id}`, {
        next: {revalidate: 60}
    })).json()

    return <div className="flex gap-2 flex-col h-screen w-full items-center justify-center">
        <h1 className="text-7xl">This is the SERVER PAGE</h1>
        <div>

            {prod &&
                <div
                    className="flex size-64 bg-pink-400 rounded-xl text-2xl flex-col items-center justify-center gap-2">
                    <div>

                        <p className="">Product name: {prod.name}</p>
                        <p>price: {prod.price}</p>
                        <p>quantity: {prod.qty}</p>
                    </div>
                    <div className="flex flex-wrap text-sm gap-2">
                        categories:
                        {prod.categories.map(cate => (
                            <li key={cate.id} className="list-none">
                                <ul className="">{cate.name}</ul>
                            </li>
                        ))}</div>
                </div>
            }
        </div>
    </div>

}
export default ServerSideDetails;
