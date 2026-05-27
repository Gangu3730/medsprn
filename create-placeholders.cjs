const fs = require('fs');
const pages = ['ProductDetail', 'Category', 'Blog', 'BlogDetail', 'About', 'Contact', 'Cart', 'Checkout'];

pages.forEach(page => {
  const content = `import React from 'react';\n\nconst ${page} = () => <div><h1>${page}</h1></div>;\nexport default ${page};\n`;
  fs.writeFileSync(`src/pages/${page}.jsx`, content);
});
console.log('Placeholders created.');
