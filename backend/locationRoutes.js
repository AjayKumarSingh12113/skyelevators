// const express = require('express');
// const router = express.Router();
// const Location = require('./db');

// router.post('/', async (req, res) => {
//   const data = new Location(req.body);
//   await data.save();
//   res.json({ message: 'Location saved' });
// });

// router.get('/', async (req, res) => {
//   const data = await Location.find();
//   res.json(data);
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const Location = require('./db');

router.post('/', async (req, res) => {
  const { userId, username, type, lat, lng, address } = req.body;

  if (!userId || !username || !type || !lat || !lng) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const location = new Location({ userId, username, type, lat, lng, address });
  await location.save();

  res.status(201).json({ message: 'Location saved' });
});

router.get('/', async (req, res) => {
  const locations = await Location.find();
  res.json(locations);
});

module.exports = router;
