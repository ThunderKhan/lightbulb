import fs from "node:fs/promises";
const html = await fs.readFile(process.argv[2] || "work/source.html", "utf8");
let stream = "";
for (const script of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) {
  const s = script[1];
  if (s.startsWith("self.__next_f.push(")) {
    try {
      const data = JSON.parse(s.slice(19, -1));
      if (typeof data[1] === "string") stream += data[1];
    } catch {}
  }
}
let marketing;
function visit(x) {
  if (!x || typeof x !== "object") return;
  if (x.Marketing?.coachLanding) marketing = x.Marketing;
  if (Array.isArray(x)) x.forEach(visit);
  else Object.values(x).forEach(visit);
}
for (const line of stream.split("\n")) {
  try {
    visit(JSON.parse(line.slice(line.indexOf(":") + 1)));
  } catch {}
}
if (!marketing) throw new Error("Public marketing text not located");
await fs.writeFile(
  "src/data/championeffect/content.json",
  JSON.stringify(
    {
      signIn: marketing.signIn,
      privacy: marketing.privacy,
      terms: marketing.terms,
      copyright: marketing.copyright,
      coachLanding: marketing.coachLanding,
      team: marketing.team,
    },
    null,
    2,
  ),
);
console.log(Object.keys(marketing));
console.log(JSON.stringify(marketing.coachLanding.walk, null, 2));
