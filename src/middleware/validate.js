const Joi = require('joi');

const id = Joi.number().integer().positive().max(2147483647);
const pagination = {
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).default(10)
};

const user = Joi.object({
  name: Joi.string().trim(),
  email: Joi.string().trim().email(),
  role: Joi.string().valid('USER', 'ADMIN')
}).min(1).required();

const post = Joi.object({
  title: Joi.string().trim(),
  content: Joi.string().allow('', null),
  published: Joi.boolean().strict(),
  authorId: id.strict(),
  tags: Joi.array().items(Joi.string().trim()).unique()
}).min(1).required();

function validate(schema, source = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], { abortEarly: false });
    if (error) {
      return res.status(400).json({ details: error.details.map(item => item.message) });
    }
    req.validated = value;
    next();
  };
}

module.exports = {
  id: validate(Joi.object({ id: id.required() }), 'params'),
  users: validate(Joi.object(pagination), 'query'),
  posts: validate(Joi.object({
    ...pagination,
    search: Joi.string().trim().allow(''),
    published: Joi.boolean(),
    authorId: id
  }), 'query'),
  createUser: validate(user.fork(['name', 'email'], field => field.required())),
  updateUser: validate(user),
  createPost: validate(post.fork(['title', 'authorId'], field => field.required())),
  updatePost: validate(post)
};
