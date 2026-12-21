import { renameSync, rmdirSync } from 'node:fs';

const output = 'dist/portfolio/browser';

renameSync(`${output}/404/index.html`, `${output}/404.html`);
rmdirSync(`${output}/404`);
