const fs = require('fs');
const file = 'd:/sevenskies-2027-synced/src/config/siteConfig.ts';
let content = fs.readFileSync(file, 'utf8');

const oldEnd = '@officialsevenskies27\\n\\nSEVEN SKIES 2027\\n\\n#sevenskies27 #rohis #lomba #islami #ifbs",';
const newEnd = '@officialsevenskies27\\n\\n\u{1F465} Ayo Ikut Ramaikan!\\n\\n@temen1 @temen2 @temen3 @temen4 @temen5\\n\\nSEVEN SKIES 2027\\n\\n#sevenskies27 #rohis #lomba #islami #ifbs",';

if (content.includes(oldEnd)) {
  content = content.replace(oldEnd, newEnd);
  fs.writeFileSync(file, content, 'utf8');
  console.log('SUCCESS');
} else {
  const idx = content.indexOf('officialsevenskies27');
  console.log('SAMPLE:', JSON.stringify(content.substring(idx, idx + 120)));
}
