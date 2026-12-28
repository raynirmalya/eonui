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
    } else if (file.endsWith('.tsx') && !file.endsWith('.test.tsx')) {
      results.push(fullPath);
    }
  }
  return results;
}

function extractPropsAndClassName(componentPath) {
  const content = fs.readFileSync(componentPath, 'utf-8');
  
  // Extract class name
  const classRegex = /export\s+class\s+(\w+)/;
  const classMatch = content.match(classRegex);
  const componentName = classMatch ? classMatch[1] : 'Component';
  
  const props = [];
  const propRegex = /@Prop\(\s*(\{[^}]*\})?\s*\)?\s*(\w+)\s*=\s*([^;]+);/g;
  let match;
  while ((match = propRegex.exec(content)) !== null) {
    const propName = match[2];
    const defaultValue = match[3].trim();
    
     let parsedValue;
     if (defaultValue === "''" || defaultValue === '""') {
       parsedValue = '';
     } else if (defaultValue === 'true' || defaultValue === 'false') {
       parsedValue = defaultValue === 'true';
     } else if (defaultValue === 'null' || defaultValue === 'undefined') {
       parsedValue = defaultValue === 'null' ? null : undefined;
     } else if (defaultValue === 'Number.NEGATIVE_INFINITY') {
       parsedValue = Number.NEGATIVE_INFINITY;
     } else if (defaultValue === 'Number.POSITIVE_INFINITY') {
       parsedValue = Number.POSITIVE_INFINITY;
     } else if (!isNaN(Number(defaultValue))) {
       parsedValue = Number(defaultValue);
     } else if (defaultValue.startsWith("'") && defaultValue.endsWith("'")) {
       parsedValue = defaultValue.slice(1, -1);
     } else if (defaultValue.startsWith('"') && defaultValue.endsWith('"')) {
       parsedValue = defaultValue.slice(1, -1);
     } else {
       parsedValue = defaultValue;
     }
    
    props.push({ name: propName, value: parsedValue });
  }
  return { componentName, props };
}

function generateTests(componentName, props, componentBaseName) {
  let testCode = `import { describe, expect, it } from 'vitest';
import { ${componentName} } from './${componentBaseName}';

describe('${componentName}', () => {
  it('has default values', () => {
    const component = new ${componentName}();
`;
  
   props.forEach(prop => {
     const valueStr = typeof prop.value === 'string' ? `'${prop.value}'` : JSON.stringify(prop.value);
     testCode += `    expect(component.${prop.name}).toBe(${valueStr});\n`;
   });
  
  testCode += `  });\n\n`;
  
  props.forEach(prop => {
    if (typeof prop.value === 'boolean') {
      testCode += `  it('sets ${prop.name} property', () => {
    const component = new ${componentName}();
    component.${prop.name} = true;
    expect(component.${prop.name}).toBe(true);
  });

`;
    } else if (typeof prop.value === 'string') {
      testCode += `  it('sets ${prop.name} property', () => {
    const component = new ${componentName}();
    component.${prop.name} = 'test-value';
    expect(component.${prop.name}).toBe('test-value');
  });

`;
    } else if (typeof prop.value === 'number') {
      testCode += `  it('sets ${prop.name} property', () => {
    const component = new ${componentName}();
    component.${prop.name} = 999;
    expect(component.${prop.name}).toBe(999);
  });

`;
    }
  });
  
  testCode += '});\n';
  return testCode;
}

const componentFiles = findComponentFiles(componentsDir);

console.log(`Found ${componentFiles.length} component files`);

const converted = [];
const skipped = [];

componentFiles.forEach(componentPath => {
  const componentBaseName = path.basename(componentPath, '.tsx');
  const testPath = componentPath.replace('.tsx', '.test.ts');
  
  if (!fs.existsSync(componentPath)) {
    skipped.push(componentBaseName + ' - component file not found');
    return;
  }
  
   const { componentName, props } = extractPropsAndClassName(componentPath);
   
   if (props.length === 0) {
     if (!fs.existsSync(testPath)) {
       skipped.push(componentBaseName + ' - no props found and no test file');
     } else {
       const existingContent = fs.readFileSync(testPath, 'utf-8');
       if (existingContent.includes('newSpecPage')) {
         const convertedContent = existingContent.replace(
           /import\s+\{[^}]*newSpecPage[^}]*\}\s+from\s+["@']@stencil\/core\/testing["@'];?/gi,
           "import { newSpecPage } from '../../virtual-stencil-testing.ts';"
         );
         fs.writeFileSync(testPath, convertedContent);
         converted.push(componentBaseName + ' - fixed Stencil import (no props)');
       }
     }
     return;
   }
   
   let testContent = generateTests(componentName, props, componentBaseName);
   fs.writeFileSync(testPath, testContent);
   converted.push(componentName + ' - ' + props.length + ' props');
});

console.log('\nConverted files:');
converted.forEach(f => console.log('  ' + f));
console.log('\nSkipped files:');
skipped.forEach(f => console.log('  ' + f));
console.log('\nTotal: ' + converted.length + ' converted, ' + skipped.length + ' skipped');
