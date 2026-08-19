const fs = require('node:fs');
const path = require('node:path');

const dataFile = process.env.MISSIONS_FILE || path.join(__dirname, 'data', 'missions.json');

function validateMission(value) {
  return value && typeof value.id === 'string' && value.id.trim()
    && typeof value.name === 'string' && value.name.trim()
    && typeof value.status === 'string' && value.status.trim()
    && typeof value.phase === 'string' && value.phase.trim()
    && Number.isFinite(value.progress) && value.progress >= 0 && value.progress <= 100;
}

function readMissions() {
  try {
    const parsed = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    return Array.isArray(parsed) ? parsed.filter(validateMission) : [];
  } catch {
    return [];
  }
}

function writeMissions(missions) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  const temporaryFile = `${dataFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(missions, null, 2) + '\n');
  fs.renameSync(temporaryFile, dataFile);
}

module.exports = { dataFile, validateMission, readMissions, writeMissions };
