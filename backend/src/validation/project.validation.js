import Joi from 'joi'

const createProjectValidation = (reqbody) => {
    const createProjectSchema = Joi.object({
        title: Joi.string().required().min(3).max(50),
        description: Joi.string().required().min(3).max(500),
        imageUrl: Joi.string().required(),
        tags: Joi.array().required(),
        liveLink: Joi.string().required(),
        githubLink: Joi.string().required(),

    })

    return createProjectSchema.validate(reqbody)
}

export {createProjectValidation}