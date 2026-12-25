import Joi from "joi";
export const CreateEnquirySchema = Joi.object({
    name: Joi.string().trim().required(),
    email: Joi.string().trim().email().required(),
    phone: Joi.string()
        .pattern(/^\+?(?=(?:\D*\d){7,15}\D*$)[\d\s().-]+$/)
        .allow("")
        .optional(),
    organisation: Joi.string().allow("").optional(),
    preferredContact: Joi.string()
        .valid("Email", "Phone", "WhatsApp")
        .required(),
    service: Joi.string().trim().required(),
    timeline: Joi.string()
        .valid("Immediately", "Within one month", "Within three months", "Within six months", "More than six months", "Flexible")
        .required(),
    message: Joi.string().trim().required(),
});
export const EnquiryIdSchema = Joi.object({
    id: Joi.string().required(),
});
export const UpdateEnquiryStatusSchema = Joi.object({
    id: Joi.string().required(),
    status: Joi.string().valid("PENDING", "REVIEWED", "RESOLVED").required(),
});
