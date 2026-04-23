import { Banner } from "./banner.model";
import { IBanner } from "./banner.interface";

const createBanner = async (payload: IBanner) => await Banner.create(payload);
const getAllBanners = async () => await Banner.find().sort({ createdAt: -1 });
const getSingleBanner = async (id: string) => await Banner.findById(id);

// Mongoose warning theek kora holo
const updateBanner = async (id: string, payload: Partial<IBanner>) => {
  return await Banner.findByIdAndUpdate(id, payload, { returnDocument: 'after' });
};

const deleteBanner = async (id: string) => await Banner.findByIdAndDelete(id);

export const BannerService = { createBanner, getAllBanners, getSingleBanner, updateBanner, deleteBanner };