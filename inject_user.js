const fs = require('fs');
const bcrypt = require('bcryptjs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'lib', 'auth.ts');
let content = fs.readFileSync(filePath, 'utf8');

const hash = bcrypt.hashSync('123456789', 10);

const newUser = `  'mail@example.com': {
    email: 'mail@example.com',
    hashedPasswords: [
      '${hash}',
      '',
      '',
    ],
  },
};`;

content = content.replace(/};\s*$/, newUser);

fs.writeFileSync(filePath, content);
console.log('Successfully updated auth.ts');
console.log('New hash generated:', hash);
