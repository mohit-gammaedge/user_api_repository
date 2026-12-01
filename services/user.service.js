const User = require('../models/user.modal');

exports.getAll = () => User.find();
exports.getById = (id) => User.findById(id);
exports.create = (data) => User.create(data);
exports.update = (id, data) => User.findByIdAndUpdate(id, data, { new: true });
exports.remove = (id) => User.findByIdAndDelete(id);