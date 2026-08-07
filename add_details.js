const fs = require('fs');

const updateJson = (file, isId) => {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));

  if (!data.organizational.details) {
    data.organizational.details = {
      mission: isId ? "Misi kami" : "Our mission",
      vision: isId ? "Visi kami" : "Our vision",
      goal: isId ? "Tujuan kami" : "Our goal",
      history: isId ? "Sejarah" : "History",
      yearsOfInnovation: isId ? "{count} tahun inovasi dan pertumbuhan" : "{count} years of innovation and growth",
      since: isId ? "Sejak" : "Since",
      learnMore: isId ? "Pelajari Lebih Lanjut" : "Learn More",
      keyResponsibilities: isId ? "Tanggung Jawab Utama" : "Key Responsibilities",
      coreValues: isId ? "Nilai inti yang mendasari semua yang kami lakukan" : "The core value that derives from everything we do",
      notFound: isId ? "Organisasi tidak ditemukan." : "Organization not found."
    };
  }

  if (!data.projects.details) {
    data.projects.details = {
      featuredRepo: isId ? "Repositori Pilihan" : "Featured Repository",
      loadingRepo: isId ? "Memuat detail repositori..." : "Loading repository details..."
    };
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
};

updateJson('messages/en.json', false);
updateJson('messages/id.json', true);
