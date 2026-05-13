const jwt = require('jsonwebtoken');

//id ka matlab user ka id hoga jo token me store hoga
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

module.exports = generateToken;
