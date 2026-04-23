import { NextRequest } from "next/server";
import { BannerService } from "./banner.service";
import { bannerValidationSchema } from "./banner.validation";
import { sendResponse } from "../../lib/sendResponse";

const createBanner = async (req: NextRequest) => {
  const body = await req.json();
  const parsedBody = bannerValidationSchema.parse(body);
  const result = await BannerService.createBanner(parsedBody);
  return sendResponse({ statusCode: 201, success: true, message: "Banner created", data: result });
};

const getAllBanners = async () => {
  const result = await BannerService.getAllBanners();
  return sendResponse({ statusCode: 200, success: true, message: "Banners fetched", data: result });
};

// params ke await kora holo
const getSingleBanner = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;
  const result = await BannerService.getSingleBanner(resolvedParams.id);
  return sendResponse({ statusCode: 200, success: true, message: "Banner fetched", data: result });
};

// params ke await kora holo
const updateBanner = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const body = await req.json();
  const resolvedParams = await params;
  const result = await BannerService.updateBanner(resolvedParams.id, body);
  return sendResponse({ statusCode: 200, success: true, message: "Banner updated", data: result });
};

// params ke await kora holo
const deleteBanner = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;
  const result = await BannerService.deleteBanner(resolvedParams.id);
  return sendResponse({ statusCode: 200, success: true, message: "Banner deleted", data: result });
};

export const BannerController = { createBanner, getAllBanners, getSingleBanner, updateBanner, deleteBanner };