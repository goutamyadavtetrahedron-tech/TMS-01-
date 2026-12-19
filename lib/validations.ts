// lib/validations.ts
import Joi from 'joi';

export const blogValidationSchema = Joi.object({
  //id string or num optional
  id: Joi.alternatives().try(Joi.string().allow(''), Joi.number()).optional(),
  image: Joi.alternatives().try(
    Joi.object({
      url: Joi.string().allow('').optional(),
      publicId: Joi.string().allow('').optional(),
      alt: Joi.string().allow('').optional()
    }),
    Joi.string().uri().allow('').optional() // or just a string URL
  ).optional(),
  
  title: Joi.string().required(),
  slug: Joi.string().required(),
  sections: Joi.array().items(Joi.object({
    heading: Joi.string().allow('').optional(),
    content: Joi.array().items(Joi.allow('').optional()).allow('').optional(),
    // Optional image object with url, publicId, and alt text or image string
    image: Joi.alternatives().try(
      Joi.object({
        url: Joi.string().allow('').optional(),
        publicId: Joi.string().allow('').optional(),
        alt: Joi.string().allow('').optional()
      }),
      Joi.string().uri().allow('').optional() // or just a string URL
    ).optional()
  })).optional(),
  cta: Joi.object({
    buttonText: Joi.string().allow('').optional(),
    text: Joi.string().allow('').optional()
  }).optional(),
  status: Joi.string().valid('draft', 'review', 'published', 'archived').default('draft'),
  scheduledDate: Joi.alternatives().try(Joi.date(), Joi.string().allow('', null)).optional(),
  focusKeyword: Joi.string().allow('').optional(),
  featured: Joi.boolean().default(false),
  tags: Joi.array().items(Joi.string().allow('')).optional(),
  category: Joi.string().allow('').optional(),
  metaDescription: Joi.string().allow('').optional(),
  imageAlt: Joi.string().allow('').optional(),
}).unknown(true);

export const leadUpdateSchema = Joi.object({
  status: Joi.string()
    .valid('New', 'Contacted', 'Qualified', 'Converted', 'Lost')
    .optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  note: Joi.string().trim().min(1).max(2000).optional(),
  author: Joi.string().trim().max(100).optional(),
}).min(1);

