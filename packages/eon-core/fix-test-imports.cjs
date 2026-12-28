const path = require('path');
const fs = require('fs');

const componentsDir = path.join(process.cwd(), 'src/components');

function findComponentFiles(dir) {
  const results = [];
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        results.push(...findComponentFiles(fullPath));
      }
    } else if (file.endsWith('.test.ts')) {
      results.push(fullPath);
    }
  }
  return results;
}

function extractComponentName(componentPath) {
  const content = fs.readFileSync(componentPath, 'utf-8');
  const classRegex = /export\s+class\s+(\w+)/;
  const classMatch = content.match(classRegex);
  return classMatch ? classMatch[1] : null;
}

function fixTestFile(testPath) {
  const content = fs.readFileSync(testPath, 'utf-8');
  
  // Check if file has the pattern "new lowercase()"
  const pattern = /new\s+([a-z][a-zA-Z0-9]*)\(\)/g;
  const matches = [...content.matchAll(pattern)];
  
  if (matches.length === 0) return null;
  
  let fixed = content;
  
  for (const match of matches) {
    const lowercase = match[1];
    const capitalized = 'Eon' + lowercase.charAt(0).toUpperCase() + lowercase.slice(1);
    
    // Replace import statement
    fixed = fixed.replace(
      new RegExp(`import\\s+\\{\\s*${lowercase}\\s*\\}\\s+from\\s+['"]\\.\\/${lowercase}['"];?`, 'gi'),
      `import { ${capitalized} } from './${lowercase}';`
    );
    
    // Replace class usage
    fixed = fixed.replace(new RegExp(`new\\s+${lowercase}\\(\\)`, 'g'), `new ${capitalized}()`);
    
    // Replace describe name
    fixed = fixed.replace(
      new RegExp(`describe\\(\\s*['"]${lowercase}['"]\\s*,`, 'gi'),
      `describe('${capitalized}',`
    );
  }
  
  return fixed;
}

const testFiles = findComponentFiles(componentsDir);
const fixedCount = [];

console.log(`Found ${testFiles.length} test files`);

for (const testPath of testFiles) {
  const fixed = fixTestFile(testPath);
  if (fixed !== null) {
    fs.writeFileSync(testPath, fixed);
    fixedCount.push(testPath);
  }
}

console.log(`\nFixed ${fixedCount.length} files:`);
fixedCount.forEach(f => console.log('  ' + f));
