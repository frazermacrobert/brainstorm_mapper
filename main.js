(function(){
  // Theme toggle
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const pref = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light');
  root.setAttribute('data-theme', pref);
  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();

// ——— Brainstorm Mapper logic ———
(function(){
  const byId = id => document.getElementById(id);
  const ideasEl = byId('ideas');
  const clusterBtn = byId('clusterBtn');
  const exportBtn = byId('exportBtn');
  const svg = byId('canvas');
  if(!ideasEl || !clusterBtn || !svg) return;

  function tokenize(s){ return s.toLowerCase().replace(/[^a-z0-9\s]/g,'').split(/\s+/).filter(Boolean); }
  function tfvec(text){ const t = tokenize(text); const m = new Map(); t.forEach(w => m.set(w,(m.get(w)||0)+1)); return m; }
  function cos(a,b){ // cosine similarity of two maps
    let dot=0, na=0, nb=0;
    for(const [k,v] of a){ if(b.has(k)) dot += v*b.get(k); na += v*v; }
    for(const v of b.values()) nb += v*v;
    return dot / (Math.sqrt(na)*Math.sqrt(nb) || 1);
  }
  function cluster(lines, threshold=0.22){
    const vecs = lines.map(tfvec);
    const groups = [];
    lines.forEach((line,i)=>{
      let placed = false;
      for(const g of groups){
        // compare to centroid (pick first idx for simplicity)
        const sim = cos(vecs[i], vecs[g.indices[0]]);
        if(sim >= threshold){ g.indices.push(i); placed=true; break; }
      }
      if(!placed) groups.push({ indices:[i] });
    });
    return groups.map((g,i)=>({ id:i, items:g.indices.map(j=>lines[j]) }));
  }
  function clearSVG(){ while(svg.firstChild) svg.removeChild(svg.firstChild); }
  function draw(groups){
    clearSVG();
    const W=900,H=520,cx=W/2,cy=H/2, R=Math.min(W,H)/2-60;
    const colors=['#c83a3a','#ff8a8a','#f2c98b','#b1d9c6','#a3b8ff'];
    const gCount = groups.length || 1;
    groups.forEach((g,gi)=>{
      const angle = (2*Math.PI*gi)/gCount; const x = cx + R*Math.cos(angle); const y = cy + R*Math.sin(angle);
      // spoke
      const spoke = document.createElementNS('http://www.w3.org/2000/svg','line');
      spoke.setAttribute('x1',cx); spoke.setAttribute('y1',cy); spoke.setAttribute('x2',x); spoke.setAttribute('y2',y);
      spoke.setAttribute('stroke','rgba(0,0,0,.2)'); spoke.setAttribute('stroke-width','2'); svg.appendChild(spoke);
      // hub
      const hub = document.createElementNS('http://www.w3.org/2000/svg','circle');
      hub.setAttribute('cx',x); hub.setAttribute('cy',y); hub.setAttribute('r','10'); hub.setAttribute('fill',colors[gi%colors.length]); svg.appendChild(hub);
      // label
      const label = document.createElementNS('http://www.w3.org/2000/svg','text');
      label.setAttribute('x',x+12); label.setAttribute('y',y-12); label.setAttribute('font-size','14'); label.setAttribute('font-weight','700');
      label.textContent = `Theme ${gi+1}`; svg.appendChild(label);
      // items
      g.items.forEach((t,ti)=>{
        const r = 70 + 22*ti; const ax = cx + r*Math.cos(angle); const ay = cy + r*Math.sin(angle);
        const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
        dot.setAttribute('cx',ax); dot.setAttribute('cy',ay); dot.setAttribute('r','5'); dot.setAttribute('fill',colors[gi%colors.length]); svg.appendChild(dot);
        const tx = document.createElementNS('http://www.w3.org/2000/svg','text');
        tx.setAttribute('x',ax+8); tx.setAttribute('y',ay+4); tx.setAttribute('font-size','12'); tx.textContent = t; svg.appendChild(tx);
      });
    });
  }

  clusterBtn.addEventListener('click', () => {
    const lines = ideasEl.value.split(/\n+/).map(s=>s.trim()).filter(Boolean);
    if(lines.length===0) return;
    const groups = cluster(lines, 0.22);
    draw(groups);
    exportBtn.disabled = false;
  });
  exportBtn?.addEventListener('click', () => {
    const data = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([data], {type:'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'spider.svg'; a.click();
    URL.revokeObjectURL(url);
  });
})();