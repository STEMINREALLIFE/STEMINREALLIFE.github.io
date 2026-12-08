{
  // HOW TO EDIT
  // - CATEGORIES sets the bars and their order. A project's `lane` must match a category id.
  // - Projects show newest first, sorted by `end`, then `start`
  //   (half-years: 0 = Jan–Jun 2023 ... 8 = Jan–Jun 2027). `row` is no longer used.
  // - Add a picture to a project with: image:'images/your-file.jpg',
  const CATEGORIES = [
    {id:'robotics', name:'Robotics'},
    {id:'software', name:'Software'},
    {id:'research', name:'Research'},
    {id:'service',  name:'Service'}
  ];

  const PROJECTS = [
    {id:'lead', lane:'robotics', row:0, start:5, end:8, title:'Scouting and Strategy Lead', date:'2025 – present',
     text:'I run the scouting and strategy department for FRC Team 5572, The Rosbots. I used data engineering skills to build the full data collection system: a 34-field schema, an offline PWA, and QR-code transfer into a Google Form and Sheets backend. I also data analytics (Sheets views, streak tracking, defense ratings) and data science (logistic-regression win probability and my RAV ranking) to help us strategize before matches and when we choose teams to join our alliance during playoffs .'},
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

  const root = document.getElementById('cats');
  const byNewest = (a, b) => (b.end ?? 0) - (a.end ?? 0) || (b.start ?? 0) - (a.start ?? 0);

  const card = p => `<article class="proj">
      <div class="proj-text">
        <h3>${p.title}</h3>
        <p class="proj-date">${p.date}</p>
        <p>${p.text}</p>
        ${p.formula ? RAV : ''}
        ${p.link ? `<p><a href="${p.link.href}" target="_blank">${p.link.label}</a></p>` : ''}
      </div>
      ${p.image ? `<img class="proj-img" src="${p.image}" alt="${p.title}">`
                : '<div class="proj-img ph-img">Project image goes here</div>'}
    </article>`;

  root.innerHTML = CATEGORIES.map(c => {
    const list = PROJECTS.filter(p => p.lane === c.id).sort(byNewest);
    const n = list.length;
    return `<div class="cat" id="${c.id}">
      <h2 class="cat-h">
        <button class="cat-btn" type="button" aria-expanded="false" aria-controls="panel-${c.id}">
          <span class="cat-name">${c.name}</span>
          <span class="cat-count">${n} ${n === 1 ? 'project' : 'projects'}</span>
          <span class="cat-icon" aria-hidden="true"></span>
        </button>
      </h2>
      <div class="cat-panel" id="panel-${c.id}" hidden>${list.map(card).join('')}</div>
    </div>`;
  }).join('');

  function setOpen(btn, open){
    btn.setAttribute('aria-expanded', open);
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
  }
  root.addEventListener('click', e => {
    const btn = e.target.closest('.cat-btn');
    if (btn) setOpen(btn, btn.getAttribute('aria-expanded') !== 'true');
  });

  // A link like projects.html#software opens that category.
  const fromHash = () => {
    const target = location.hash && document.querySelector(`.cat${location.hash} .cat-btn`);
    if (target) setOpen(target, true);
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);
}
