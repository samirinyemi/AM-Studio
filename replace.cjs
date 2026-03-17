const fs = require('fs');
const path = require('path');

const videoTag = `<video src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />`;

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  const regex = /<span className="text-brand-white\/30 font-mono text-xs uppercase tracking-widest.*?">Placeholder.*?<\/span>/g;
  if (regex.test(content)) {
    content = content.replace(regex, videoTag);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Replaced in ${file}`);
  }
});
