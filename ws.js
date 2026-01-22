// ws.js
export function connect() {
  const ws = new WebSocket("wss://a1f55fe0-294a-45ca-9919-36e203da1340-00-3g9ey1vvhimx3.picard.replit.dev");

  ws.onopen = () => {
    console.log("Connected to game server");
  };

  ws.onerror = (err) => {
    console.error("WebSocket error:", err);
  };

  return ws;
}