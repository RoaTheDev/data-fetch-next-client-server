"use client"
import {useEffect, useState} from "react";
import {ProductTypeResponse} from "@/types/productTypes";
import Link from "next/link";

const ClientSideFetch = () => {

    const [data, setData] = useState<ProductTypeResponse[] | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        fetch('api/products')
            .then(res => res.json())
            .then(d => {
                setData(d)
                setLoading(false)
            })
    }, [])

    if (loading) return <p>Loading...</p>;


    return <div className="w-full flex h-full">
        <h1 className="text-7xl">This is the CLIENT PAGE</h1>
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
                        <Link href={`/client-side/${item.id}`} className="bg-emerald-400 p-2.5 ">Go to Detail</Link>
                    </div>)
                )
            }
        </div>
    </div>
}
export default ClientSideFetch;