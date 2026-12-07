import type { EnquiryStatus, Prisma } from "../../generated/prisma/client";
import { prisma } from "../lib/prisma";

export const EnquiryService = {
  async CreateEnquiry(data: Prisma.WebsiteEnquiryCreateInput) {
    return prisma.websiteEnquiry.create({
      data,
    });
  },

  async GetAllEnquiries() {
    return prisma.websiteEnquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  async GetEnquiryById(id: string) {
    return prisma.websiteEnquiry.findUnique({
      where: { id },
    });
  },

  async UpdateEnquiryStatus(id: string, status: EnquiryStatus) {
    return prisma.websiteEnquiry.update({
      where: { id },
      data: { status },
    });
  },

  async DeleteEnquiry(id: string) {
    return prisma.websiteEnquiry.delete({
      where: { id },
    });
  },
};
