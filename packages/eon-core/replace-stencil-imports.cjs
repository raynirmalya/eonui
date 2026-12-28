const path = require('path');
const fs = require('fs');

function findTestFiles(dir, pattern) {
  const results = [];
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        results.push(...findTestFiles(fullPath, pattern));
      }
    } else if (fullPath.endsWith('.test.ts')) {
      results.push(fullPath);
    }
  }
  return results;
}

const srcDir = path.join(process.cwd(), 'src');
const testFiles = findTestFiles(srcDir);

testFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  if (content.includes('@stencil/core/testing')) {
    const dir = path.dirname(file);
    const rel = path.relative(dir, path.join(process.cwd(), 'src/virtual-stencil-testing.ts'));
    const newContent = content.replace('from "@stencil/core/testing";', 'from "' + rel + '";');
    fs.writeFileSync(file, newContent);
    console.log('Updated: ' + file + ' -> ' + rel);
  }
});
