const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const passport = require('passport');
const { Strategy: JWTStrategy, ExtractJwt } = require('passport-jwt');
const jwt = require('jsonwebtoken');

const userService = require('./user-service.js');

const app = express();
const HTTP_PORT = process.env.PORT || 8080;

if (!process.env.MONGO_URL) { console.error('❌ MONGO_URL missing'); process.exit(1); }
if (!process.env.JWT_SECRET) { console.error('❌ JWT_SECRET missing'); process.exit(1); }

app.use(express.json());
app.use(cors({ origin: ['http://localhost:3000'], credentials: false }));

// accept Bearer or JWT
const extractToken = (req) => {
  const auth = req.headers?.authorization || '';
  const [scheme, value] = auth.split(' ');
  if (/^Bearer$/i.test(scheme) || /^JWT$/i.test(scheme)) return value;
  return null;
};

passport.use(new JWTStrategy(
  {
    jwtFromRequest: ExtractJwt.fromExtractors([extractToken]),
    secretOrKey: process.env.JWT_SECRET,
  },
  (jwt_payload, done) => done(null, jwt_payload)
));
app.use(passport.initialize());
const auth = passport.authenticate('jwt', { session: false });

// Routes
app.post('/api/user/register', (req, res) => {
  userService.registerUser(req.body)
    .then((msg) => res.json({ message: msg }))
    .catch((msg) => res.status(422).json({ message: msg }));
});

app.post('/api/user/login', (req, res) => {
  userService.checkUser(req.body)
    .then((user) => {
      const payload = { _id: user._id, userName: user.userName };
      const token = jwt.sign(payload, process.env.JWT_SECRET);
      res.json({ message: { token } }); // client expects token here
    })
    .catch((msg) => res.status(422).json({ message: msg }));
});

// Protected: favourites
app.get('/api/user/favourites', auth, (req, res) => {
  userService.getFavourites(req.user._id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});
app.put('/api/user/favourites/:id', auth, (req, res) => {
  userService.addFavourite(req.user._id, req.params.id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});
app.delete('/api/user/favourites/:id', auth, (req, res) => {
  userService.removeFavourite(req.user._id, req.params.id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});

// Protected: history
app.get('/api/user/history', auth, (req, res) => {
  userService.getHistory(req.user._id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});
app.put('/api/user/history/:id', auth, (req, res) => {
  userService.addHistory(req.user._id, req.params.id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});
app.delete('/api/user/history/:id', auth, (req, res) => {
  userService.removeHistory(req.user._id, req.params.id)
    .then((data) => res.json(data))
    .catch((msg) => res.status(422).json({ error: msg }));
});

// Start
userService.connect()
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(HTTP_PORT, () => console.log('API listening on:', HTTP_PORT));
  })
  .catch((err) => {
    console.error('unable to start the server:', err);
    process.exit(1);
  });
