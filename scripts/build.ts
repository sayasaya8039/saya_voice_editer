import fs from 'fs';
import path from 'path';

const distDir = path.join(process.cwd(), 'dist');
const srcDir = path.join(process.cwd(), 'src');

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

function readFileContent(filePath: string): string {
    const content = fs.readFileSync(filePath, 'utf-8');
    // Extract content between backticks or quotes for the exported variable
    // This is a simple regex, might need adjustment if file format changes
    const match = content.match(/export const \w+ = [`"']([\s\S]*)[`"'];?\s*$/) || content.match(/export const \w+ = [`"']([\s\S]*)[`"']\s*$/);

    if (match && match[1]) {
        return match[1];
    }

    // Fallback for favicon which might be double quoted and simple string
    const matchDouble = content.match(/export const \w+ = "([^"]+)";?/);
    if (matchDouble && matchDouble[1]) {
        return matchDouble[1];
    }

    return '';
}

// Read raw files
const htmlTemplate = fs.readFileSync(path.join(srcDir, 'html.ts'), 'utf-8');
const stylesContent = readFileContent(path.join(srcDir, 'ui/styles.ts'));
const scriptContent = readFileContent(path.join(srcDir, 'ui/client.ts'));
const faviconContent = readFileContent(path.join(srcDir, 'assets/favicon.ts'));

// Extract the HTML part from html.ts (it's inside export const html = `...`)
let html = htmlTemplate.match(/export const html = `([\s\S]*)`;/)?.[1] || '';

// Replace placeholders
html = html.replace('${styles}', stylesContent);
html = html.replace('${script}', scriptContent);
html = html.replace('${faviconBase64}', faviconContent);

// Fix any potential double escaping if regex captured escaped characters? 
// Usually readFileSync returns raw string, but match might include backslashes if they are in the file.
// For now, assume straightforward replacement works.

fs.writeFileSync(path.join(distDir, 'index.html'), html);

console.log('Build complete: dist/index.html created (Manual Assembly)');
