import Fastify from "fastify";

const TOKEN = process.env.LEADMINDSVC_TOKEN || "";
const app = Fastify();

app.addHook("onRequest", (req, res, done) => {
  const auth = req.headers["authorization"] || "";
  if (auth !== `Bearer ${TOKEN}`) return res.code(401).send({ error: "unauthorized" });
  done();
});

const DEMO_COMPANY_NUMBER = "11746345"; // LuminEye
const DEMO_DOMAIN = "lumineye.net";

let buffer = [];

app.post("/run", async (req, res) => {
  buffer.push({
    company_number: DEMO_COMPANY_NUMBER,
    domain: DEMO_DOMAIN,
    actual_mission: "Building virtual and augmented reality software for industrial and commercial use.",
    services_offered: ["Immersive Training", "VR/AR Simulation", "Bespoke Spatial Apps"],
    employee_count: 9,
    employee_count_range: "1-10",
    tech_stack: ["Unity", "Unreal", "C#", "OpenXR"],
    recent_news: [],
    verified_status: "active",
    ai_maturity_score: 62,
    composite_score: 78,
    best_fit_package: "ops_doctor",
    updated_at: new Date().toISOString()
  });
  return res.send({ ok: true });
});

app.get("/results", async (req, res) => {
  const since = new Date(req.query.since || 0);
  const out = buffer.filter((r) => new Date(r.updated_at) > since);
  return res.send(out);
});

app.listen({ port: process.env.PORT || 3000, host: "0.0.0.0" });
