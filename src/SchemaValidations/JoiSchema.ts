import Joi from "joi";
import { start } from "node:repl";


const UserSchema = Joi.object({
    role:Joi.string().optional(),
    email:Joi.string().required(),
    phone:Joi.string().required(),
    country:Joi.string().optional(),
    password:Joi.string().required()

})


export const ServiceSchema = Joi.object({
    ServiceName:Joi.string().required(),
    Description:Joi.string().required(),
    status:Joi.string().optional()
})