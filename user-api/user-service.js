const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

let User;

const userSchema = new mongoose.Schema({
  userName: { type: String, unique: true, required: true, index: true },
  password: { type: String, required: true },
  favourites: { type: [String], default: [] },
  history: { type: [String], default: [] },
});

module.exports.connect = function () {
  return new Promise((resolve, reject) => {
    const uri = process.env.MONGO_URL;
    if (!uri || typeof uri !== 'string') return reject('MONGO_URL env var is missing or not a string');

    mongoose.connect(uri)
      .then(() => {
        try { User = mongoose.models.users || mongoose.model('users', userSchema); }
        catch { User = mongoose.model('users', userSchema); }
        resolve();
      })
      .catch(reject);
  });
};

module.exports.registerUser = function (userData) {
  return new Promise((resolve, reject) => {
    const { userName, password, password2 } = userData || {};
    if (!userName || !password || !password2) return reject('Missing required fields');
    if (password !== password2) return reject('Passwords do not match');

    bcrypt.hash(password, 10)
      .then((hash) => new User({ userName, password: hash }).save())
      .then(() => resolve(`User ${userName} successfully registered`))
      .catch((err) => err?.code === 11000 ? reject('User Name already taken') : reject('There was an error creating the user: ' + err));
  });
};

module.exports.checkUser = function (userData) {
  return new Promise((resolve, reject) => {
    const { userName, password } = userData || {};
    if (!userName || !password) return reject('Missing credentials');

    User.findOne({ userName }).exec()
      .then((user) => {
        if (!user) return reject('Unable to find user ' + userName);
        return bcrypt.compare(password, user.password).then((ok) => ok ? resolve(user) : reject('Incorrect password for user ' + userName));
      })
      .catch(() => reject('Unable to find user ' + userName));
  });
};

// Favourites
module.exports.getFavourites = (id) => new Promise((resolve, reject) => {
  User.findById(id).exec()
    .then((user) => resolve(user?.favourites || []))
    .catch(() => reject(`Unable to get favourites for user with id: ${id}`));
});
module.exports.addFavourite = (id, favId) => new Promise((resolve, reject) => {
  if (!favId) return reject('Missing favourite id');
  User.findById(id).exec()
    .then((user) => {
      if (!user) return reject(`Unable to update favourites for user with id: ${id}`);
      if ((user.favourites || []).length >= 50) return reject(`Unable to update favourites for user with id: ${id}`);
      return User.findByIdAndUpdate(id, { $addToSet: { favourites: favId } }, { new: true }).exec()
        .then((updated) => resolve(updated.favourites || []));
    })
    .catch(() => reject(`Unable to update favourites for user with id: ${id}`));
});
module.exports.removeFavourite = (id, favId) => new Promise((resolve, reject) => {
  if (!favId) return reject('Missing favourite id');
  User.findByIdAndUpdate(id, { $pull: { favourites: favId } }, { new: true }).exec()
    .then((user) => resolve(user?.favourites || []))
    .catch(() => reject(`Unable to update favourites for user with id: ${id}`));
});

// History
module.exports.getHistory = (id) => new Promise((resolve, reject) => {
  User.findById(id).exec()
    .then((user) => resolve(user?.history || []))
    .catch(() => reject(`Unable to get history for user with id: ${id}`));
});
module.exports.addHistory = (id, historyId) => new Promise((resolve, reject) => {
  if (!historyId) return reject('Missing history id');
  User.findById(id).exec()
    .then((user) => {
      if (!user) return reject(`Unable to update history for user with id: ${id}`);
      if ((user.history || []).length >= 50) return reject(`Unable to update history for user with id: ${id}`);
      return User.findByIdAndUpdate(id, { $addToSet: { history: historyId } }, { new: true }).exec()
        .then((updated) => resolve(updated.history || []));
    })
    .catch(() => reject(`Unable to update history for user with id: ${id}`));
});
module.exports.removeHistory = (id, historyId) => new Promise((resolve, reject) => {
  if (!historyId) return reject('Missing history id');
  User.findByIdAndUpdate(id, { $pull: { history: historyId } }, { new: true }).exec()
    .then((user) => resolve(user?.history || []))
    .catch(() => reject(`Unable to update history for user with id: ${id}`));
});
