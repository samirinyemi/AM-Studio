import https from 'https';
import fs from 'fs';
import path from 'path';

const fileId = '14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c';
const dest = path.join(process.cwd(), 'public', 'video.mp4');

function downloadFile(id, destPath) {
  return new Promise((resolve, reject) => {
    const url = `https://drive.google.com/uc?export=download&id=${id}`;
    
    https.get(url, (res) => {
      let cookies = res.headers['set-cookie'] || [];
      let confirmCookie = cookies.find(c => c.startsWith('download_warning'));
      
      if (confirmCookie) {
        const confirmToken = confirmCookie.split('=')[1].split(';')[0];
        const confirmUrl = `${url}&confirm=${confirmToken}`;
        
        https.get(confirmUrl, { headers: { Cookie: confirmCookie } }, (res2) => {
          if (res2.statusCode === 302 || res2.statusCode === 303) {
            https.get(res2.headers.location, (res3) => {
              const file = fs.createWriteStream(destPath);
              res3.pipe(file);
              file.on('finish', () => { file.close(); resolve(); });
            }).on('error', reject);
          } else {
            const file = fs.createWriteStream(destPath);
            res2.pipe(file);
            file.on('finish', () => { file.close(); resolve(); });
          }
        }).on('error', reject);
      } else if (res.statusCode === 302 || res.statusCode === 303) {
        https.get(res.headers.location, (res2) => {
          const file = fs.createWriteStream(destPath);
          res2.pipe(file);
          file.on('finish', () => { file.close(); resolve(); });
        }).on('error', reject);
      } else {
        const file = fs.createWriteStream(destPath);
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve(); });
      }
    }).on('error', reject);
  });
}

if (!fs.existsSync(path.join(process.cwd(), 'public'))) {
    fs.mkdirSync(path.join(process.cwd(), 'public'));
}

downloadFile(fileId, dest)
  .then(() => console.log('Downloaded successfully'))
  .catch(err => console.error(err));
