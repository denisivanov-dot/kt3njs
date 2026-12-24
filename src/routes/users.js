const router = require('express').Router();
const { prisma } = require('../config');
const validate = require('../middleware/validate');

router.get('/', validate.users, async (req, res) => {
  const { page, limit } = req.validated;
  const total = await prisma.user.count();
  const data = await prisma.user.findMany({
    orderBy: { id: 'asc' },
    skip: (page - 1) * limit,
    take: limit
  });
  res.json({ data, meta: { total, page, limit, pages: Math.ceil(total / limit) } });
});

router.post('/', validate.createUser, async (req, res) => {
  const user = await prisma.user.create({ data: req.validated });
  res.status(201).json(user);
});

router.get('/:id', validate.id, async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({
    where: req.validated,
    include: { posts: { orderBy: [{ createdAt: 'desc' }, { id: 'desc' }] } }
  });
  res.json(user);
});

router.patch('/:id', validate.id, validate.updateUser, async (req, res) => {
  const user = await prisma.user.update({
    where: { id: Number(req.params.id) },
    data: req.validated
  });
  res.json(user);
});

router.delete('/:id', validate.id, async (req, res) => {
  await prisma.user.delete({ where: req.validated });
  res.sendStatus(204);
});

module.exports = router;
