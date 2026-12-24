const service = require("../services/userServices");
const safeUser = (user) => {
  if (!user) return user;
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.password;
  return obj;
};
exports.createUser = async (req, res) => {
  try {
    const user = await service.createUser(req.body || {});
    res.status(201).json({ message: "User created", user: safeUser(user) });
  } catch (error) {
    const duplicate = error.code === 11000;
    res.status(duplicate ? 409 : 400).json({ message: duplicate ? "Email already exists" : error.message });
  }
};
exports.getUsers = async (req, res, next) => { try { res.json(await service.getUsers()); } catch (e) { next(e); } };
exports.getUserById = async (req, res, next) => { try { const user = await service.getUserById(req.params.id); if (!user) return res.status(404).json({ message: "User not found" }); res.json(user); } catch (e) { next(e); } };
exports.updateUser = async (req, res, next) => { try { const user = await service.updateUser(req.params.id, req.body || {}); if (!user) return res.status(404).json({ message: "User not found" }); res.json({ message: "User updated", user: safeUser(user) }); } catch (e) { res.status(400).json({ message: e.message }); } };
exports.deleteUser = async (req, res, next) => { try { const user = await service.deleteUser(req.params.id); if (!user) return res.status(404).json({ message: "User not found" }); res.json({ message: "User deleted" }); } catch (e) { next(e); } };
