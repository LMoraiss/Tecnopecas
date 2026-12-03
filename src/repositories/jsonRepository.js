const fs = require('node:fs');
const path = require('node:path');

class JsonRepository {
  constructor(filePath) {
    this.filePath = filePath;
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, '[]', 'utf8');
    }
  }

  getAll() {
    return JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
  }

  saveAll(items) {
    fs.writeFileSync(this.filePath, JSON.stringify(items, null, 2), 'utf8');
  }
}

module.exports = JsonRepository;
