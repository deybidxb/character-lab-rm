const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('123456789', 12);
console.log(hash);
