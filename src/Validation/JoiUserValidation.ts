import Joi from "joi"

export const UpdateUserSchema = Joi.object({
  
    id: Joi.string().required(),
    name: Joi.string().required(),
    email: Joi.string().optional(),
    role: Joi.string().optional()

})