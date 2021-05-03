const fs = require('fs');

function run() {
  const menuPath = `./site/src/static`;
  const b64Menu = fs.readFileSync(`${menuPath}/menu.b64.pdf`, { encoding: 'utf8' });
  const binMenu = Buffer.from(b64Menu, 'base64').toString('binary');

  fs.writeFileSync(`${menuPath}/menu.pdf`, binMenu, { encoding: 'binary' });
}

run();
