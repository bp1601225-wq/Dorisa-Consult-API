import Joi from "joi";
const SessionItemSchema = Joi.object({
    ProgrameName: Joi.string().required(),
    Edition: Joi.string().required(),
    PoweredBy: Joi.string().required(),
    Date: Joi.string().required(),
});
export const SessionSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    YoutubeLink: Joi.string().uri().required(),
    details: Joi.array()
        .items(SessionItemSchema)
        .min(1)
        // .length(4)
        .required(),
});
// For editing individual detail records
const EditSessionItemSchema = Joi.object({
    id: Joi.string().required(),
    ProgrameName: Joi.string(),
    Edition: Joi.string(),
    PoweredBy: Joi.string(),
    Date: Joi.string(),
}).or("ProgrameName", "Edition", "PoweredBy", "Date");
export const EditSessionSchema = Joi.object({
    id: Joi.string().required(),
    title: Joi.string(),
    description: Joi.string(),
    YoutubeLink: Joi.string().uri(),
    details: Joi.array().items(EditSessionItemSchema),
}).or("title", "description", "YoutubeLink", "details");
