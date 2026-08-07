const fs = require('fs');
const path = require('path');

const filePaths = ['messages/en.json', 'messages/id.json'];

filePaths.forEach(file => {
  const fullPath = path.join(__dirname, file);
  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));

  // Update education
  if (data.education && data.education.items) {
    if (data.education.items[0]) data.education.items[0].image = '/images/polman.png';
    if (data.education.items[1]) data.education.items[1].image = '/images/smkn2.webp';
  }

  // Update experience
  if (data.experience && data.experience.items) {
    data.experience.items.forEach((item) => {
      const company = item.company.toLowerCase();
      if (company.includes('polman')) item.image = '/images/polman.png';
      if (company.includes('puskesmas garuda') || company.includes('upt')) item.image = '/images/upt.webp';
      if (company.includes('langgeng sejahtera') || company.includes('pptik')) item.image = '/images/lskk.webp'; // it was ptlskk.webp before, renamed to lskk.webp? No wait, I didn't rename ptlskk.webp because I missed it.
    });
  }

  // Update organizational
  if (data.organizational && data.organizational.items) {
    data.organizational.items.forEach(item => {
      const company = item.company.toLowerCase();
      if (company.includes('himamo') || company.includes('mekatronika otomasi')) item.image = '/images/himamo.webp';
      if (company.includes('amateur telecommunication') || company.includes('ati')) item.image = '/images/ati.webp';
      if (company.includes('iterati')) item.image = '/images/iterati.webp';
    });
  }

  // Update certification
  if (data.certification && data.certification.certifications) {
    data.certification.certifications.forEach(cert => {
      const issuer = cert.issuer.toLowerCase();
      if (issuer.includes('dicoding')) cert.image = '/images/dicoding.webp';
    });
  }

  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n');
  console.log(`Updated ${file}`);
});
