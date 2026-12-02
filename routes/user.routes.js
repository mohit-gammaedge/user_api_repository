// const router = require('express').Router();
// const c = require('../controllers/user.controller');

// router.get('/', c.getUsers);
// router.get('/:id', c.getUser);
// router.post('/', c.createUser);
// router.put('/:id', c.updateUser);
// router.delete('/:id', c.deleteUser);

// module.exports = router;

const router = require('express').Router();
const c = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middlewares/auth');
const { validateJoi } = require('../middlewares/validate');
const { updateSchema } = require('../validations/auth.validation');
const upload = require('../middlewares/upload');

router.use(authenticate); // neeche ke SAARE routes ke liye login zaroori

router.get('/', authorize('admin'), c.getUsers);          // sirf admin
router.get('/:id', c.getUser);
router.put('/:id', validateJoi(updateSchema), c.updateUser);
router.delete('/:id', authorize('admin'), c.deleteUser);  // sirf admin
router.post('/:id/avatar', upload.single('avatar'), c.uploadAvatar);

module.exports = router;