import { Hono } from "hono";
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from "@prisma/extension-accelerate";
import { createPostInput, updatePostInput } from "@0bvdnt/blog-common";
import { verify } from "hono/jwt";

interface JwtPayload {
    id: string;
    [key: string]: unknown;
}

function isJwtPayload(obj: unknown): obj is JwtPayload {
    return (
        typeof obj === 'object' &&
        obj !== null &&
        'id' in obj &&
        typeof (obj as any).id === 'string'
    );
}

export const postRouter = new Hono<{
    Bindings: {
        ACCELERATE_URL : string,
        JWT_SECRET: string
    },
    Variables: {
        userId: string,
    }
}>();

postRouter.use('/*', async (c, next) => {
    try {
        const auth = c.req.header('authorization') || "";
        const header = auth?.split(' ')[1]; // "Bearer header"
        const user = await verify(header, c.env.JWT_SECRET);
        if (isJwtPayload(user)) {
            c.set('userId', user.id);
            await next();
        }
        else {
            c.status(403);
            return c.json({
                message: "You are not logged in"
            })
        }
    } catch(e) {
        c.status(403);
        return c.json({
            message: `Error: ${e}`
        })
    }
})

postRouter.post('/', async (c) => {
    const body = await c.req.json();
    const { success } = createPostInput.safeParse(body);
    if (!success) {
        c.status(411);
        return c.json({
            message: "Inputs are incorrect"
        })
    }
    const authorId = c.get('userId');
    const prisma = new PrismaClient({
        accelerateUrl: c.env.ACCELERATE_URL,
    }).$extends(withAccelerate());
    
    const post = await prisma.post.create({
        data:{
            title: body.title,
            content: body.content,
            authorId: authorId
        }
    })
	return c.json({
        id: post.id,
    })
})

postRouter.put('/', async (c) => {
    const body = await c.req.json();
    const { success } = updatePostInput.safeParse(body);
    if (!success) {
        c.status(411);
        return c.json({
            message: "Inputs are incorrect"
        })
    }
    const prisma = new PrismaClient({
        accelerateUrl: c.env.ACCELERATE_URL,
    }).$extends(withAccelerate());

    const post = await prisma.post.update({
        where: {
            id: body.id,
        },
        data:{
            title: body.title,
            content: body.content,
        }
    })
	return c.json({
        id: post.id,
    })
})

// Todo: Pagination
postRouter.get('/bulk', async (c) => {
    const prisma = new PrismaClient({
        accelerateUrl: c.env.ACCELERATE_URL,
    }).$extends(withAccelerate());

    const posts = await prisma.post.findMany({
        select: {
            id: true,
            title: true,
            content: true,
            author: {
                select: {
                    name: true
                }
            }
        }
    });
    return c.json({
        posts
    })
})

postRouter.get('/:id', async (c) => {
    const id = c.req.param('id');
    const prisma = new PrismaClient({
        accelerateUrl: c.env.ACCELERATE_URL,
    }).$extends(withAccelerate());
    try {
        const post = await prisma.post.findFirst({
            where: {
                id: Number(id),
            },
            select: {
                id: true,
                title: true,
                content: true,
                author: {
                    select: {
                        name: true
                    }
                }
            }
        })

        return c.json({
            post,
        })
    } catch(e) {
        c.status(411);
        return c.json({
            message: `Unexpected Error while fetching the post: ${e}`
        })
    }
})