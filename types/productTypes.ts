import {CategoryTypes} from "@/types/categoryTypes";

export type ProductTypeRequest = {
    name: string,
    price: number,
    qty: number,
    categoryIds: number[]
}

export type ProductTypeResponse = {
    id: number,
    name: string,
    price: number,
    qty: number,
    categories: CategoryTypes[]
}