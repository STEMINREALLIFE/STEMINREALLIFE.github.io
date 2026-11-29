{
  // Columns are half-years: 0 = Jan–Jun 2023 ... 8 = Jan–Jun 2027. `row` stacks items inside a lane.
  const LANES = [
    {id:'robotics', name:'Robotics', rows:2},
    {id:'software', name:'Software', rows:2},
    {id:'research', name:'Research', rows:1},
    {id:'service',  name:'Service',  rows:1}
  ];
  const YEARS = [['2023',0,1],['2024',2,3],['2025',4,5],['2026',6,7],['2027',8,8]];
  const NOW_COL = 7; // Jul–Dec 2026

  const PROJECTS = [
    {id:'lead', lane:'robotics', row:0, start:5, end:8, title:'Scouting and Strategy Lead', date:'2025 – present',
     text:'I run scouting for FRC Team 5572, The Rosbots: what we track in every match, how scouters collect it, and how we turn it into alliance-selection picks. I also help wire the robot, and I’m writing an 8 – 10 hour training course so the next lead can take over.'},
    {id:'sa', lane:'robotics', row:1, start:6, end:6, title:'San Antonio Regional finals', date:'Spring 2026',
     text:'Our data showed D.A.D.S. (Team 10518) had the highest defense rating at the event, 4.2 out of 5. They became the second pick on our alliance with Droid Rage (Team 3035), and the alliance reached the finals.'},
    {id:'scout', lane:'software', row:0, start:5, end:6, title:'Offline scouting web app', date:'2025 – 26',
     text:'A progressive web app that works with no internet, because competition venues rarely have reliable Wi-Fi. Scouters enter match data on their phones, the app turns each entry into a QR code, and a scanner page feeds it into a Google Sheet that ranks teams with formulas I wrote, including a logistic-regression win probability. Other teams adopted it after I documented it on Chief Delphi.',
     link:{href:'https://github.com/Frc5572/Scouting-Website', label:'View the code on GitHub'}},
    {id:'claude', lane:'software', row:0, start:7, end:8, title:'Claude Call', date:'Oct 2026 – present',
     text:'A personal assistant I talk to over the phone, built with Twilio and the Claude API and hosted on Render. It reads and updates my to-do spreadsheet, checks my calendar, remembers past calls, and calls me every morning with what is due this week and the San Antonio forecast.'},
    {id:'catan', lane:'software', row:1, start:4, end:4, title:'Catan companion app', date:'2025',
     text:'A browser app in plain HTML, CSS and JavaScript that runs the game logic for Catan: the setup phase, resource collection and the robber.'},
    {id:'rav', lane:'software', row:1, start:6, end:6, title:'RAV ranking metric', date:'2026', formula:true,
     text:'My own way to rank teams during a tournament. It weights recent and best matches more heavily than a plain average, so a team that improves over an event rises and a team that fades drops.'},
    {id:'points', lane:'software', row:1, start:7, end:7, title:'Rosbots Point Tracker', date:'2026 offseason',
     text:'A Google Sheets tracker for the offseason points that decide who makes our competition team.'},
    {id:'iwa', lane:'research', row:0, start:5, end:6, title:'AP Seminar research paper', date:'2025 – 26',
     text:'An individual research paper on how urban design affects community mental health.'},
    {id:'apr', lane:'research', row:0, start:7, end:8, title:'AP Research: school fountain water', date:'2026 – 27',
     text:'My question: how do contaminants in North East ISD school drinking fountains compare with the other water sources available to people in the district? In progress.'},
    {id:'dallas', lane:'service', row:0, start:1, end:1, title:'Dallas, Texas', date:'Summer 2023',
     text:'A week working with children in foster care and care centers, plus shifts at a food bank.'},
    {id:'guapiles', lane:'service', row:0, start:3, end:3, title:'Guápiles, Costa Rica', date:'Summer 2024',
     text:'Construction work: tying rebar, mixing concrete and laying cinder block. I also translated between Spanish and English for our group.'},
    {id:'okc', lane:'service', row:0, start:5, end:5, title:'Oklahoma City', date:'Summer 2025',
     text:'Built a fence for a housing program that serves people experiencing homelessness, and worked at a food bank.'},
    {id:'cr', lane:'service', row:0, start:7, end:7, title:'Costa Rica', date:'Summer 2026',
     text:'Helped build a childcare center.'}
  ];

  const RAV = `<div class="formula">
    <math display="block"><mrow><mi>RAV</mi><mo>=</mo><mn>0.20</mn><msub><mi>x</mi><mtext>last</mtext></msub><mo>+</mo><mn>0.25</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>all</mtext></msub><mo>+</mo><mn>0.35</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>last 3</mtext></msub><mo>+</mo><mn>0.20</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>best 3</mtext></msub></mrow></math>
    <p>x is a team’s score in a match; x̄ is an average over the matches named.</p></div>`;

  const tl = document.getElementById('tl');
  const detail = document.getElementById('detail');
  const laneStart = {}; let r = 2;
  LANES.forEach(l => { laneStart[l.id] = r; r += l.rows; });
  const lastRow = r;
  tl.style.gridTemplateRows = `auto repeat(${lastRow - 2}, minmax(64px, auto))`;

  let html = '<div class="corner"></div>';
  html += YEARS.map(([y,a,b]) => `<div class="yr" style="grid-column:${a+2}/${b+3}">${y}</div>`).join('');
  html += LANES.map((l,i) => {
    const rows = `${laneStart[l.id]}/${laneStart[l.id] + l.rows}`, alt = i % 2 ? ' alt' : '';
    return `<div class="lane${alt}" style="grid-row:${rows}">${l.name}</div><div class="stripe${alt}" style="grid-row:${rows}"></div>`;
  }).join('');
  html += YEARS.slice(1).map(([,a]) => `<div class="div" style="grid-column:${a+2}"></div>`).join('');
  html += `<div class="now" style="grid-column:${NOW_COL+2}" aria-hidden="true"></div>`;
  html += PROJECTS.map(p => `<button class="item" type="button" data-id="${p.id}" aria-pressed="false"
      style="grid-column:${p.start+2}/${p.end+3};grid-row:${laneStart[p.lane] + p.row}">
      <b>${p.title}</b><small>${p.date}</small></button>`).join('');
  tl.innerHTML = html;

  const laneName = id => LANES.find(l => l.id === id).name;
  function show(id){
    const p = PROJECTS.find(x => x.id === id);
    tl.querySelectorAll('.item').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const img = p.image
      ? `<img src="${p.image}" alt="${p.title}">`
      : `<div class="ph-img">Project image goes here<br>4 : 3</div>`;
    detail.innerHTML = `<div>
        <p class="d-lane">${laneName(p.lane)}</p>
        <h3>${p.title}</h3>
        <p class="d-date">${p.date}</p>
        <p>${p.text}</p>
        ${p.formula ? RAV : ''}
        ${p.link ? `<p><a href="${p.link.href}">${p.link.label}</a></p>` : ''}
      </div>${img}`;
  }
  const body = p => `<p>${p.text}</p>${p.formula ? RAV : ''}${p.link ? `<p><a href="${p.link.href}">${p.link.label}</a></p>` : ''}`;
  document.getElementById('tl-list').innerHTML = [...PROJECTS].sort((a,b) => b.start - a.start || b.end - a.end)
    .map(p => `<li><details><summary><b>${p.title}</b><small>${laneName(p.lane)}, ${p.date}</small></summary>
      <div class="body">${body(p)}${p.image ? `<img src="${p.image}" alt="${p.title}" style="width:100%">` : '<div class="ph-img">Project image goes here</div>'}</div></details></li>`).join('');
  tl.addEventListener('click', e => { const b = e.target.closest('.item'); if (b) show(b.dataset.id); });
  show('scout');
}
