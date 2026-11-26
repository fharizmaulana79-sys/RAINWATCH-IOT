export default async () => {
  const token = process.env.BLYNK_AUTH_TOKEN;
  const server = (process.env.BLYNK_SERVER || "blynk.cloud").replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (!token) return Response.json({ error: "BLYNK_AUTH_TOKEN belum diatur di Netlify." }, { status: 500 });
  const pins = ["v0", "v1", "v2", "v3", "v4"];
  try {
    const values = await Promise.all(pins.map(async pin => {
      const url = `https://${server}/external/api/get?token=${encodeURIComponent(token)}&${pin}`;
      const response = await fetch(url, { headers: { "Accept": "text/plain" } });
      const value = (await response.text()).trim();
      if (!response.ok || value.toLowerCase().includes("error")) throw new Error(`Blynk ${pin}: ${value || response.status}`);
      return value;
    }));
    return Response.json({
      distance: values[0], analog: values[1], digital: values[2],
      rain: values[3], warning: values[4], receivedAt: new Date().toISOString()
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 502 });
  }
};
