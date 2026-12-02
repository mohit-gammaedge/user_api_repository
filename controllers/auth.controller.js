const authService = require('../services/auth.service');

const cookieOpts = (ms) => ({
  httpOnly: true,                                   // JS se cookie nahi padhi ja sakti (XSS safety)
  sameSite: 'lax',                                  // CSRF se thodi safety
  secure: process.env.NODE_ENV === 'production',    // production me sirf HTTPS
  maxAge: ms,
});

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Email pehle se registered hai' });
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { user, accessToken, refreshToken } = await authService.login(req.body);
    res.cookie('accessToken', accessToken, cookieOpts(15 * 60 * 1000));
    res.cookie('refreshToken', refreshToken, cookieOpts(7 * 24 * 60 * 60 * 1000));
    res.status(200).json({
      message: 'Login ho gaya',
      accessToken,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
};

exports.refresh = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ error: 'Refresh token nahi mila' });
    const accessToken = await authService.refresh(token);
    res.cookie('accessToken', accessToken, cookieOpts(15 * 60 * 1000));
    res.status(200).json({ accessToken });
  } catch (err) {
    res.status(401).json({ error: 'Refresh token galat ya expire ho gaya' });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.status(200).json({ message: 'Logout ho gaya' });
};

exports.me = (req, res) => {
  const { _id, name, email, role, avatar } = req.user;
  res.status(200).json({ id: _id, name, email, role, avatar });
};