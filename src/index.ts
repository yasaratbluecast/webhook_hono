import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'

const app = new Hono()

type apiResponse = {
  statusCode: number,
  message: string,
  success: boolean,
  error?: string
}

const prisma = new PrismaClient();

app.post('/', async (c) => {
  try {
    const body = await c.req.json()
    await prisma.data.create({
      data: {
        data: body,
      }
    })
    
    const response: apiResponse = {
      message: "data insertion success",
      statusCode: 201,
      success: true,
    }
    return c.json(response, 201);
  } catch(error: any) {
    const response: apiResponse = {
      message: "data insertion failed",
      statusCode: 500,
      success: false,
      error: error.message
    }
    return c.json(response, 500);
  }
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
