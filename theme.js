/* Filmy Games theme engine: swaps the occasion text inside every game. */
(function () {
  const THEMES = {
    savi:    { icon: "🎂", who: "Savi", hello: "Happy 1st Birthday, Savi!", turns: "Savi turns 1", event: "Savi's First Birthday", finale: "Savi: The First Year", wish: "Happy 1st birthday, Savi!", accent: "#E2337F", accent2: "#EE9A1A" },
    retreat: { icon: "🏕️", who: "Team", hello: "Team Retreat 2026!", turns: "Team Retreat", event: "The Team Retreat", finale: "The Best Team: Now Showing", wish: "Here's to the best team!", accent: "#1F8A5B", accent2: "#F2A93B" },
    diwali:  { icon: "🪔", who: "Family", hello: "Shubh Deepavali!", turns: "Diwali Night", event: "Diwali Night", finale: "Picture Abhi Baaki Hai!", wish: "Happy Diwali to the whole family!", accent: "#C2410C", accent2: "#FACC15" },
    shaadi:  { icon: "💍", who: "Dulha-Dulhan", hello: "Shaadi Mubarak!", turns: "Sangeet Night", event: "The Sangeet", finale: "Jodi No. 1", wish: "Shaadi mubarak, lovebirds!", accent: "#B91C5C", accent2: "#D4A017" },
    farewell:{ icon: "👋", who: "Dost", hello: "Alvida, Dost!", turns: "Farewell Party", event: "The Farewell", finale: "Ek Tha Dost", wish: "Keep in touch, dost!", accent: "#4F46E5", accent2: "#F59E0B" },
    party:   { icon: "🎉", who: "Everyone", hello: "Filmy Party Time!", turns: "Filmy Night", event: "Filmy Night", finale: "The Grand Finale", wish: "Thanks for playing, everyone!", accent: "#7C3AED", accent2: "#F97316" }
  };
  const params = new URLSearchParams(location.search);
  let id = params.get("theme");
  if (!id) { try { id = localStorage.getItem("filmy-theme"); } catch (e) {} }
  const T = THEMES[id] || THEMES.savi;
  window.FILMY_THEMES = THEMES;
  window.FILMY_THEME = T;
  if (T === THEMES.savi) return; // the games are written for Savi already

  const RULES = [
    [/Savi:\s*The First Year/g, T.finale],
    [/Happy (1st |first )?[Bb]irthday,?\s*(little one|Savi)!?/g, T.hello],
    [/Savi'?s?\s*(1st|first|First) (birthday|Birthday)(, 2026)?/g, T.event],
    [/Savi turns (one|1)!?/gi, T.turns],
    [/Savi turns/g, T.turns + ":"],
    [/Savi is one!?/g, T.hello],
    [/Savi'?s first year/gi, "our " + T.event],
    [/Savi'?s/g, T.who + "'s"],
    [/Savi/g, T.who],
    [/(first|1st) birthday/gi, T.event],
    [/birthday/gi, "party"]
  ];
  const fix = (str) => RULES.reduce((s, [re, to]) => s.replace(re, to), str);
  const skip = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT"]);
  function walk(node) {
    if (node.nodeType === 3) {
      const v = node.nodeValue;
      if (/Savi|birthday/i.test(v)) { const n = fix(v); if (n !== v) node.nodeValue = n; }
      return;
    }
    if (node.nodeType !== 1 || skip.has(node.nodeName)) return;
    for (const c of node.childNodes) walk(c);
  }
  function run() {
    walk(document.body);
    document.title = fix(document.title);
    new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === "characterData") walk(m.target);
      m.addedNodes && m.addedNodes.forEach(walk);
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
