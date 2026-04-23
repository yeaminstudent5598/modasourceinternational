import { NextRequest } from "next/server";
import { ProductService } from "./product.service";
import { productValidationSchema } from "./product.validation";
import { sendResponse } from "../../lib/sendResponse";

const createProduct = async (req: NextRequest) => {
  const body = await req.json();
  const parsedBody = productValidationSchema.parse(body);
  const result = await ProductService.createProduct(parsedBody);
  return sendResponse({ statusCode: 201, success: true, message: "Product created", data: result });
};

const getAllProducts = async (req: NextRequest) => {
  const url = new URL(req.url);
  const category = url.searchParams.get("category");
  const result = await ProductService.getAllProducts(category || undefined);
  return sendResponse({ statusCode: 200, success: true, message: "Products fetched", data: result });
};

// params.id ba params.slug extract korche
const getSingleProduct = async (req: NextRequest, { params }: { params: Promise<any> }) => {
  const resolvedParams = await params;
  const identifier = resolvedParams.id || resolvedParams.slug;
  const result = await ProductService.getSingleProduct(identifier);
  return sendResponse({ statusCode: 200, success: true, message: "Product fetched", data: result });
};

const updateProduct = async (req: NextRequest, { params }: { params: Promise<any> }) => {
  const body = await req.json();
  const resolvedParams = await params;
  const identifier = resolvedParams.id || resolvedParams.slug;
  const result = await ProductService.updateProduct(identifier, body);
  return sendResponse({ statusCode: 200, success: true, message: "Product updated", data: result });
};

const deleteProduct = async (req: NextRequest, { params }: { params: Promise<any> }) => {
  const resolvedParams = await params;
  const identifier = resolvedParams.id || resolvedParams.slug;
  const result = await ProductService.deleteProduct(identifier);
  return sendResponse({ statusCode: 200, success: true, message: "Product deleted", data: result });
};

export const ProductController = { createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct };