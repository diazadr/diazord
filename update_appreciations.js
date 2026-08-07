const fs = require('fs');
const path = require('path');

const filePaths = ['messages/en.json', 'messages/id.json'];

filePaths.forEach(file => {
  const fullPath = path.join(__dirname, file);
  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));

  if (data.certification && data.certification.appreciations) {
    data.certification.appreciations.forEach(appr => {
      const from = appr.from.toLowerCase();
      if (from.includes('polman')) appr.image = '/images/polman.png';
      else appr.image = '/images/cert-placeholder.jpg';
    });
  }

  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n');
  console.log(`Updated ${file}`);
});
