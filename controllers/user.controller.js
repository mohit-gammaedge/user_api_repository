const userService = require('../services/user.service');

exports.getUsers = async (req, res) => {
  try {
    res.status(200).json(await userService.getAll());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUser = async (req, res) => {
  try {
    const user = await userService.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.createUser = async (req, res) => {
//   try {
//     const user = await userService.create(req.body);
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// exports.updateUser = async (req, res) => {
//   try {
//     const user = await userService.update(req.params.id, req.body);
//     if (!user) return res.status(404).json({ error: 'User not found' });
//     res.status(200).json(user);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

exports.deleteUser = async (req, res) => {
  try {
    const user = await userService.remove(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// helper: admin ho ya apna hi account ho
const isOwnerOrAdmin = (req) =>
  req.user.role === 'admin' || req.user._id.toString() === req.params.id;

exports.updateUser = async (req, res) => {
  try {
    if (!isOwnerOrAdmin(req)) return res.status(403).json({ error: 'Sirf apna profile badal sakte ho' });
    const user = await userService.update(req.params.id, req.body);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.uploadAvatar = async (req, res) => {
  try {
    if (!isOwnerOrAdmin(req)) return res.status(403).json({ error: 'Sirf apna avatar badal sakte ho' });
    if (!req.file) return res.status(400).json({ error: 'avatar naam se image file bhejo' });
    const user = await userService.update(req.params.id, { avatar: `/uploads/${req.file.filename}` });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};