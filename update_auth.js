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

// Replace the end of the mockDatabase object
content = content.replace(/};/g, (match, offset, string) => {
    // We only want to replace the first '};' that ends the mockDatabase
    if (string.substring(0, offset).indexOf('const mockDatabase') !== -1) {
        return newUser;
    }
    return match;
});

fs.writeFileSync(filePath, content);
console.log('Successfully updated auth.ts with new user');
