import Joi from "joi";

export const SpeakersSchema = Joi.object({
  EventId: Joi.string().required(),
  Edition: Joi.string().required(),
  SpeakerImageURL: Joi.string().required(),
  SpeakerName: Joi.string().required(),
  Qualification: Joi.string().min(10).required(),
  Biography: Joi.string().min(10).required(),
});


export const UpdateSpeakersSchema = Joi.object({
  id: Joi.string().required(),
  EventId: Joi.string().optional(),
  Edition: Joi.string().optional(),
  imageURL: Joi.string().optional(),
  SpeakerName: Joi.string().optional(),
  Qualification: Joi.string().min(10).optional(),
  Biography: Joi.string().min(10).optional(),
}).min(1);