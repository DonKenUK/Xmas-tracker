import { getStore } from "@netlify/blobs";

const store = getStore("christmas-gifts");
const key = "shared-tracker";
const jsonHeaders = { "Content-Type": "application/json", "Cache-Control": "no-store" };

export default async (request) => {
  if (request.method === "GET") {
    const data = await store.get(key, { type: "json" });
    return new Response(JSON.stringify({ data }), { headers: jsonHeaders });
  }
  if (request.method === "PUT") {
    let data;
    try { data = await request.json(); }
    catch { return new Response("Invalid JSON", { status: 400 }); }
    if (!data || !Array.isArray(data.people) || !Array.isArray(data.groups)) {
      return new Response("Invalid tracker data", { status: 400 });
    }
    await store.setJSON(key, data);
    return new Response(JSON.stringify({ ok: true }), { headers: jsonHeaders });
  }
  return new Response("Method not allowed", {
    status: 405, headers: { Allow: "GET, PUT" },
  });
};
