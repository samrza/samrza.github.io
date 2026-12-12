import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
function visit(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      visit(full);
      if (item.name.endsWith('.html')) {
        const index = path.join(full, 'index.html');
        if (fs.existsSync(index)) {
          const target = full;
          const temp = `${target}.route-temp`;
          fs.renameSync(index, temp);
          fs.rmSync(full, { recursive: true, force: true });
          fs.renameSync(temp, target);
        }
      }
    }
  }
}
visit(root);
