/**
 * js/assessment/helpers.js
 * Final assessment: seeded random picker and small repository queries used by the
 * checks.
 */

const AM = ["Beginner", "Intermediate", "Advanced", "Mixed"];
const rng = (sd) => () => {
  sd |= 0;
  sd = sd + 1831565813 | 0;
  let t = Math.imul(sd ^ sd >>> 15, 1 | sd);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const pk = (r, a) => a[Math.floor(r() * a.length)];
const rfs = () => [...Object.values(S.br), ...Object.values(S.tags), ...Object.values(S.rrefs), S.head.id].filter(Boolean);
const sj = (c) => S.commits[c].msg.split("\n")[0];
const reach = (m) => rfs().some((r) => [...anc(r)].some((c) => sj(c) == m));
const rreach = (m) => !!S.remote.refs.main && [...anc(S.remote.refs.main)].some((c) => sj(c) == m);
const cm = (b) => S.br[b] ? chain(S.br[b]).map(sj) : [];
const lin = (b) => !!S.br[b] && chain(S.br[b]).every((c) => S.commits[c].parents.length < 2);
const allL = () => {
  const R = new Set();
  rfs().forEach((r) => anc(r).forEach((c) => R.add(c)));
  return R;
};
const rcv = (m) => S.rl.some((x) => [...anc(x[0])].some((c) => sj(c) == m));
const MK = /^(<<<<<<<|>>>>>>>)/m;
const RURL = "git remote add origin https://github.com/you/repo.git";
