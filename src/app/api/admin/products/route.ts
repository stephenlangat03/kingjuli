import { NextRequest, NextResponse } from "next/server";
import { getProducts, addProduct } from "@/lib/admin-data";

// GET /api/admin/products - Get all products
export async function GET() {
  try {
    const products = getProducts();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/admin/products - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newProduct = addProduct({
      name: body.name,
      description: body.description,
      price: Number(body.price),
      originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined,
      image: body.image,
      category: body.category,
      inStock: body.inStock ?? true,
      featured: body.featured ?? false,
    });
    
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
