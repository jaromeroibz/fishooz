import { existsSync, copyFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const sourcePath = join(rootDir, 'node_modules', 'lightningcss-win32-x64-msvc', 'lightningcss.win32-x64-msvc.node');
const targetPath = join(rootDir, 'node_modules', 'lightningcss', 'lightningcss.win32-x64-msvc.node');
const targetDir = join(rootDir, 'node_modules', 'lightningcss');

// Only run on Windows
if (process.platform === 'win32') {
  if (existsSync(sourcePath) && !existsSync(targetPath)) {
    try {
      // Ensure target directory exists
      if (!existsSync(targetDir)) {
        mkdirSync(targetDir, { recursive: true });
      }
      copyFileSync(sourcePath, targetPath);
      console.log('✓ Fixed lightningcss native binary');
    } catch (error) {
      console.warn('⚠ Could not copy lightningcss binary:', error.message);
    }
  }
}




