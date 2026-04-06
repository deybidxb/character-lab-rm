const fs = require('fs');
const bcrypt = require('bcryptjs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'lib', 'auth.ts');
let content = fs.readFileSync(filePath, 'utf8');

const hash = bcrypt.hashSync('123456789', 10);

const newUser = `  'deybidxb@hotmail.com': {
    email: 'deybidxb@hotmail.com',
    hashedPasswords: [
      '${hash}', 
      '', 
      '', 
    ],
  },
};`;

// Replace the last }; in the file which ends the mockDatabase
content = content.replace(/};\s*$/, newUser);

fs.writeFileSync(filePath, content);
console.log('Successfully updated auth.ts');
console.log('New hash generated:', hash);
