import { prisma } from "../lib/prisma";
export const EnquiryService = {
    async CreateEnquiry(data) {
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
    async GetEnquiryById(id) {
        return prisma.websiteEnquiry.findUnique({
            where: { id },
        });
    },
    async UpdateEnquiryStatus(id, status) {
        return prisma.websiteEnquiry.update({
            where: { id },
            data: { status },
        });
    },
    async DeleteEnquiry(id) {
        return prisma.websiteEnquiry.delete({
            where: { id },
        });
    },
};
