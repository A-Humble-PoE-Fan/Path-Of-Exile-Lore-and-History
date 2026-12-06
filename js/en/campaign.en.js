/* English overlay of js/campaign.js (phase 2).
   EN.campaign[gameId] = { title, intro }
   EN.campaign[actId]  = { num, title, town, zones, story: [{ where, text }], npcs: [{ role }], lore: [{ title, where, text }], notes: [{ title, text }] }
   Steps, NPCs, lore and notes are matched by position. */
window.EN = window.EN || {};
EN.campaign = EN.campaign || {};
