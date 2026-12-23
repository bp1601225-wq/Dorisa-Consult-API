
import Joi, { optional } from "joi";

// CREATE EVENT
export const CreateEventsSchema = Joi.object({
  date: Joi.string().required(),

  EventTitle: Joi.string().min(10).required(),

  description: Joi.string().required(),

  Links: Joi.array()
    .items(
      Joi.object({
        LinkUrls: Joi.array()
          .items(Joi.string().uri().required())
          .min(1)
          .required(),
      })
    )
    .optional(),
}); 



// UPDATE EVENT
export const UpdateEventsSchema = Joi.object({
  id: Joi.string().required(),

  date: Joi.string().optional(),

  EventTitle: Joi.string().min(10).optional(),

  description: Joi.string().optional(),

  Links: Joi.array()
    .items(
      Joi.object({
        id: Joi.string().required(),

        LinkUrls: Joi.array()
          .items(Joi.string().uri().required())
          .min(1)
          .required(),
      })
    )
    .min(1)
    .optional(),
}).min(1);
