const fs = require('fs');
const path = require('path');

// Create dist directory if it doesn't exist
if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

// Files to copy to dist
const filesToCopy = [
    'index.html',
    'style.css', 
    'script.js',
    '_redirects'
];

// Copy files to dist directory
filesToCopy.forEach(file => {
    if (fs.existsSync(file)) {
        fs.copyFileSync(file, path.join('dist', file));
        console.log(`Copied ${file} to dist/`);
    } else {
        console.log(`Warning: ${file} not found`);
    }
});

console.log('Build complete - static files copied to dist/');
