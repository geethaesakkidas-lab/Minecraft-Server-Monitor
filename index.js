
const util = require('minecraft-server-util');

const HOST = process.env.MC_HOST ||
  'gamer1123.play.hosting';

const PORT = Number(process.env.MC_PORT || 25623);

const INTERVAL = 60000;

let previousStatus = null;

async function checkServer() {
  try {
    const response = await util.status(HOST, PORT, {
      timeout: 10000,
      enableSRV: false
    });

    const status = {
      online: true,
      players: response.players.online,
      maxPlayers: response.players.max,
      version: response.version.name,
      latency: response.roundTripLatency
    };

    console.log('-------------------------');
    console.log('SERVER: ONLINE');
    console.log('VERSION:', status.version);
    console.log('PLAYERS:', status.players);
    console.log('MAX:', status.maxPlayers);
    console.log('PING:', status.latency, 'ms');
    console.log('-------------------------');

    if (previousStatus === false) {
      console.log('SERVER RECOVERED!');
    }

    previousStatus = true;

  } catch (error) {

    console.log('-------------------------');
    console.log('SERVER: OFFLINE / UNREACHABLE');
    console.log('ERROR:', error.message);
    console.log('-------------------------');

    if (previousStatus === true) {
      console.log('SERVER WENT OFFLINE!');
    }

    previousStatus = false;
  }
}

console.log('Minecraft Server Monitor Started');
console.log(`Target: ${HOST}:${PORT}`);

checkServer();
setInterval(checkServer, INTERVAL);
