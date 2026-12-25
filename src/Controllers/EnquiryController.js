import { CreateEnquirySchema, EnquiryIdSchema, UpdateEnquiryStatusSchema, } from "../Validation/JoiEnquiryValidation";
import { EnquiryService } from "../Services/EnquiryService";
export const EnquiryController = {
    async CreateEnquiry(req, res) {
        try {
            const { error, value } = CreateEnquirySchema.validate(req.body, {
                abortEarly: false,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await EnquiryService.CreateEnquiry(value);
            return res.status(201).json({
                message: "Enquiry created successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to create enquiry",
                error: err.message,
            });
        }
    },
    async GetAllEnquiries(_req, res) {
        try {
            const data = await EnquiryService.GetAllEnquiries();
            return res.status(200).json({
                message: "Enquiries fetched successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to fetch enquiries",
                error: err.message,
            });
        }
    },
    async GetEnquiryById(req, res) {
        try {
            const { error, value } = EnquiryIdSchema.validate({
                id: req.params.id,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await EnquiryService.GetEnquiryById(value.id);
            if (!data) {
                return res.status(404).json({
                    message: "Enquiry not found",
                });
            }
            return res.status(200).json({
                message: "Enquiry fetched successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to fetch enquiry",
                error: err.message,
            });
        }
    },
    async UpdateEnquiryStatus(req, res) {
        try {
            const { error, value } = UpdateEnquiryStatusSchema.validate({
                ...req.body,
                id: req.params.id,
            }, {
                abortEarly: false,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await EnquiryService.UpdateEnquiryStatus(value.id, value.status);
            return res.status(200).json({
                message: "Enquiry status updated successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to update enquiry status",
                error: err.message,
            });
        }
    },
    async DeleteEnquiry(req, res) {
        try {
            const { error, value } = EnquiryIdSchema.validate({
                id: req.params.id,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await EnquiryService.DeleteEnquiry(value.id);
            return res.status(200).json({
                message: "Enquiry deleted successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to delete enquiry",
                error: err.message,
            });
        }
    },
};
