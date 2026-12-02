const router = require('express').Router();
const c = require('../controllers/auth.controller');
const { authenticate } = require('../middlewares/auth');
const { validateZod, validateJoi } = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validations/auth.validation');
const { loginLimiter } = require('../middlewares/rateLimit');

router.post('/register', validateZod(registerSchema), c.register);
router.post('/login', loginLimiter, validateJoi(loginSchema), c.login);
router.post('/refresh', c.refresh);
router.post('/logout', c.logout);
router.get('/me', authenticate, c.me);

module.exports = router;