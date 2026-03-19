'use client'
import {useEffect, useState} from "react";
import {ProductTypeResponse} from "@/types/productTypes";
import {useParams} from "next/navigation";

const ClientDetailsPage = () => {
    const {id} = useParams<{ id: string }>();
    console.log(`this is the id : ${id}`)
    const [prod, setProd] = useState<ProductTypeResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        fetch(`/api/products/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Server responded with status ${res.status}`);
                }
                return res.json();
            })
            .then(d => {
                setProd(d)
                setLoading(false)
            })
    }, [id])

    if (loading) return <p>Loading...</p>;

    return <div className="flex flex-wrap flex-col h-screen w-full items-center justify-center">
        <h1 className="text-7xl m-2">This is the CLIENT PAGE</h1>
        <div>
            {prod &&
                <div
                    className="flex size-64 bg-lime-500 rounded-xl text-2xl flex-col items-center justify-center gap-2">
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

export default ClientDetailsPage;
