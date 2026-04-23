import { NextRequest } from "next/server";
import { CategoryService } from "./category.service";
import { categoryValidationSchema } from "./category.validation";
import { sendResponse } from "../../lib/sendResponse";

const createCategory = async (req: NextRequest) => {
  const body = await req.json();
  const parsedBody = categoryValidationSchema.parse(body);
  const result = await CategoryService.createCategory(parsedBody);
  return sendResponse({ statusCode: 201, success: true, message: "Category created", data: result });
};

const getAllCategories = async () => {
  const result = await CategoryService.getAllCategories();
  return sendResponse({ statusCode: 200, success: true, message: "Categories fetched", data: result });
};

// params ke await kora holo
const updateCategory = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const body = await req.json();
  const resolvedParams = await params;
  const result = await CategoryService.updateCategory(resolvedParams.id, body);
  return sendResponse({ statusCode: 200, success: true, message: "Category updated", data: result });
};

// params ke await kora holo
const deleteCategory = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;
  const result = await CategoryService.deleteCategory(resolvedParams.id);
  return sendResponse({ statusCode: 200, success: true, message: "Category deleted", data: result });
};

export const CategoryController = { createCategory, getAllCategories, updateCategory, deleteCategory };