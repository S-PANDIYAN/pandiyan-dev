import { chromium } from "playwright";
import { profile as p } from "./src/data/profile.ts";
import { projects } from "./src/data/projects.ts";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.setContent(`<style>body{font:10pt/1.36 Arial;color:#191919}h1{margin:0;font-size:26pt}h2{font-size:13pt;border-bottom:1px solid;padding-bottom:4px}h3{font-size:11pt;margin-bottom:2px}a{color:inherit}p{margin:4px 0}</style>
<h1>${p.name}</h1><strong>${p.role}</strong> / ${p.location}<p>${p.email} | <a href="${p.github}">GitHub</a> | <a href="${p.linkedin}">LinkedIn</a></p>
<h2>Education</h2>${p.education.map((e) => `<p><b>${e.degree}</b> (${e.dates})<br>${e.school} / ${e.result}</p>`).join("")}
<h2>Technical skills</h2>${p.skills.map((s) => `<p><b>${s.name}:</b> ${s.tools}</p>`).join("")}
<h2>Selected projects</h2>${projects
    .slice(0, 3)
    .map(
      (q) =>
        `<h3><a href="${q.github}">${q.name}</a></h3>${q.summary} ${q.approach}`,
    )
    .join("")}
<h2>Achievements</h2>${p.achievements.map((a) => `<p>${a.detail}</p>`).join("")}`);
  await page.pdf({
    path: "public/resume.pdf",
    format: "A4",
    margin: { top: "14mm", bottom: "14mm", left: "16mm", right: "16mm" },
  });
} finally {
  await browser.close();
}
