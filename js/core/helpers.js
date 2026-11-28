/**
 * js/core/helpers.js
 * Tiny shared helpers: $ (querySelector), esc (HTML escape) and the branch colour
 * palette.
 */

const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const pal = ["#4edea3", "#c0c1ff", "#d0bcff", "#ffb4ab", "#f59e0b", "#7dd3fc", "#f9a8d4"];
