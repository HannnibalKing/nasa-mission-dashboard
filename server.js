const http = require('node:http');
const { readMissions, validateMission, writeMissions } = require('./repository');

function json(res, status, value) { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(value)); }
function readBody(req) { return new Promise((resolve, reject) => { let body = ''; req.on('data', chunk => { body += chunk; }); req.on('end', () => { try { resolve(JSON.parse(body || '{}')); } catch (error) { reject(error); } }); }); }

const server = http.createServer(async (req, res) => {
	const url = new URL(req.url, 'http://localhost');
	const missions = readMissions();
	if (url.pathname === '/health') return json(res, 200, { status: 'ok', missionCount: missions.length });
	if (url.pathname === '/api/missions' && req.method === 'GET') return json(res, 200, { missions, updatedAt: new Date().toISOString(), source: 'file-repository' });
	if (url.pathname === '/api/missions' && req.method === 'POST') {
		try {
			const mission = { ...await readBody(req), updatedAt: new Date().toISOString() };
			if (!validateMission(mission) || missions.some(item => item.id === mission.id)) return json(res, 400, { error: 'valid unique mission fields are required' });
			writeMissions([...missions, mission]); return json(res, 201, mission);
		} catch { return json(res, 400, { error: 'invalid JSON' }); }
	}
	const match = url.pathname.match(/^\/api\/missions\/([^/]+)$/);
	if (match && req.method === 'GET') { const mission = missions.find(item => item.id === match[1]); return mission ? json(res, 200, mission) : json(res, 404, { error: 'mission not found' }); }
	if (match && req.method === 'PUT') {
		try {
			const mission = { ...await readBody(req), id: match[1], updatedAt: new Date().toISOString() };
			if (!validateMission(mission)) return json(res, 400, { error: 'valid mission fields are required' });
			const index = missions.findIndex(item => item.id === match[1]); if (index < 0) return json(res, 404, { error: 'mission not found' });
			missions[index] = mission; writeMissions(missions); return json(res, 200, mission);
		} catch { return json(res, 400, { error: 'invalid JSON' }); }
	}
	return json(res, 404, { error: 'not found' });
});

module.exports = { server, missions: readMissions };
if (require.main === module) server.listen(Number(process.env.PORT || 3000), () => console.log('NASA dashboard API on http://localhost:' + (process.env.PORT || 3000)));
