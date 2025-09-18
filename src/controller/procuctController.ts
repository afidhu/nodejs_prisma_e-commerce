import { prisma } from "../index.ts";
import type { Request, Response } from "express";

export const addProduct = async (req: Request, resp: Response) => {
    const { name, description, price, tags } = req.body;
    const newProduct = await prisma.product.create({
        data: {
            name: name,
            description: description,
            price: price,
            tags: tags.join(',')  //converting array to string
        }
    })

    return resp.status(201).json({ msg: 'product added successfully', product: newProduct })
}

export const updateProduct = async (req: Request, resp: Response) => {
    try {
        const { id } = req.params;
        const { name, description, price, tags } = req.body;
        const results = await prisma.product.update({
            data: {
                name: name,
                description: description,
                price: price,
                tags: tags.join(',')  //converting array to string

            },
            where: {
                id: Number(id),
            },
        })
        if (results) {
            return resp.status(200).json({ msg: 'product updated successfully', product: results })
        }

    } catch (error) {
        return resp.status(500).json({ msg: 'something went wrong', eror: error })

    }

}

export const deleteProduct = async (req: Request, resp: Response) => {
    const { id } = req.params;
    const deleteItem = await prisma.product.delete({
        where: {
            id: Number(id)
        }
    })
    return resp.status(204).json({ msg: 'product deleted successfully', product: deleteItem })
}


export const listProduct = async (req: Request, resp: Response) => {

    const count = await prisma.product.count();
    const listPages = await prisma.product.findMany({
        skip: req.query.skip ? Number(req.query.skip) : 0,
        take: 5,
        // take:req.query.take ? Number(req.query.take):5,
        // skip:req.query.skip ? Number(req.query.skip):0,
    })
    return resp.status(200).json({ msg: 'all product list', totalProduct: count, product: listPages })

}

export const getProduct = async (req: Request, resp: Response) => {
    const { id } = req.params;
    const getItem = await prisma.product.findFirstOrThrow({
        where: {
            id: Number(id)
        }
    })
    return resp.status(200).json({ msg: 'get product successfully', product: getItem })

}


export const searchProduct = async (req: Request, resp: Response) => {
    const { input } = req.query;
    const searchInput = input?.toString().split(" ").join(" & ");
    const result = await prisma.$queryRaw`
           SELECT * FROM "Products"
  WHERE name ILIKE '%' || ${input} || '%'
     OR description ILIKE '%' || ${input} || '%';
`;
    if (result) {
        return resp.status(200).json(result)
    }
    else {
        return resp.status(400).json([''])
    }


}