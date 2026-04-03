import fs from 'fs';
import path from 'path';

const srcDir = path.join(process.cwd(), 'src');

function findFiles(dir: string, fileList: string[] = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (filePath.endsWith('.tsx') && !filePath.includes('LazyVideo.tsx')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = findFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  if (content.includes('<video ') || content.includes('<video\n')) {
    // Add import if not exists
    if (!content.includes('LazyVideo')) {
      // Calculate relative path to LazyVideo
      const relativePath = path.relative(path.dirname(file), path.join(srcDir, 'components', 'LazyVideo'));
      const importPath = relativePath.startsWith('.') ? relativePath : `./${relativePath}`;
      
      // Find the last import
      const importRegex = /^import .* from .*$/gm;
      let lastImportIndex = 0;
      let match;
      while ((match = importRegex.exec(content)) !== null) {
        lastImportIndex = match.index + match[0].length;
      }
      
      if (lastImportIndex > 0) {
        content = content.slice(0, lastImportIndex) + `\nimport { LazyVideo } from '${importPath}';` + content.slice(lastImportIndex);
      } else {
        content = `import { LazyVideo } from '${importPath}';\n` + content;
      }
    }
    
    // Replace <video with <LazyVideo and </video> with </LazyVideo>
    content = content.replace(/<video/g, '<LazyVideo');
    content = content.replace(/<\/video>/g, '</LazyVideo>');
    
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated ${file}`);
  }
}
