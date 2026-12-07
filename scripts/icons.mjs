// Makes the site's icons from public/logo.png (run by hand when the logo changes; the results are committed):
// favicon.ico (48px, what tabs and search results show) and icon-192.png (tabs and the web app manifest), both on a
// clear background with the logo's empty margin cut away so no white box shows on a grey or dark tab bar;
// icon-512.png (the organization's logo in structured data and the maskable manifest icon) and apple-touch-icon.png
// (180px, for phones' home screens), both on white.
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const logo = "public/logo.png";
const white = { r: 255, g: 255, b: 255, alpha: 1 };
const square = (size, pad, background) =>
  sharp(logo).resize(Math.round(size * (1 - pad * 2)), Math.round(size * (1 - pad * 2)), { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: Math.round(size * pad), bottom: size - Math.round(size * (1 - pad * 2)) - Math.round(size * pad), left: Math.round(size * pad), right: size - Math.round(size * (1 - pad * 2)) - Math.round(size * pad), background })
    .flatten({ background }) // fill the logo's clear corners too, or phones show them black inside a white frame
    .png();

const clear = { r: 0, g: 0, b: 0, alpha: 0 };
// The logo cut to its drawing, then centred in a clear square with a thin margin.
const trimmed = await sharp(logo).trim().toBuffer();
const tab = (size, pad) =>
  sharp(trimmed).resize(size - 2 * Math.round(size * pad), size - 2 * Math.round(size * pad), { fit: "contain", background: clear })
    .extend({ top: Math.round(size * pad), bottom: Math.round(size * pad), left: Math.round(size * pad), right: Math.round(size * pad), background: clear })
    .png();

await square(512, 0.06, white).toFile("public/icon-512.png");
await tab(192, 0.03).toFile("public/icon-192.png");
await square(180, 0.1, white).toFile("public/apple-touch-icon.png");

// An .ico file holding one 48px PNG, which every browser and Google read.
const png = await tab(48, 0.02).toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6); header.writeUInt8(48, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
writeFileSync("public/favicon.ico", Buffer.concat([header, png]));
console.log("icons written");
