{
  // HOW TO EDIT
  // - CATEGORIES sets the section headings and their order. A project's `lane` must match a category id.
  // - Optional: add  org:'Where or with whom',  to show a second line under a project's title.
  // - Projects show newest first, sorted by `end`, then `start`
  //   (half-years: 0 = Jan–Jun 2023 ... 8 = Jan–Jun 2027). `row` is no longer used.
  // - Add a picture to a project with: image:'images/your-file.jpg',
  // - Or add a video instead with: video:'videos/your-file.mp4',  (it loops silently; click for full screen with sound)
  // - Each project's link shows under its text. Paste the address between the quotes after href:
  //   An empty href:'' shows a dashed placeholder. Delete the whole link line to show no link.
  // - Inside text, write apostrophes as ’ (curly), not ' , or the page breaks.
  const CATEGORIES = [
    {id:'robotics', name:'Robotics'},
    {id:'spreadsheet', name:'Other Spreadsheets'},
    {id:'software', name:'Personal Projects'},
    {id:'research', name:'Research'},
    {id:'service',  name:'Service'}
  ];

  const PROJECTS = [
    {id:'lead', lane:'robotics', row:0, start:5, end:8, title:'Scouting and Strategy Lead - Scouting System', date:'2025 – present',
     image:'images/Chart.png',
     text:'I run the scouting and strategy department for FRC Team 5572, The Rosbots. I used data engineering skills to build the full data collection system: a 34-field schema, an offline PWA, and QR-code transfer into a Google Form and Sheets backend. I also use data analytics (Sheets views, streak tracking, defense ratings) and data science (logistic-regression win probability and my RAV ranking) to help us strategize before matches and when we choose teams to join our alliance during playoffs.',
     link:{href:'https://github.com/Frc5572/Scouting-Website', label:'View the code on GitHub'}},
    {id:'sa', lane:'robotics', row:1, start:6, end:6, title:'Scouting and Strategy Lead - Point Tracker', date:'Fall 2025 and 2026',
     image:'images/Point.png',
     text:'I built the Rosbots Point Tracker, a Google Sheets system for FRC Team 5572 that tracks the points members earn during the offseason and uses them to decide who makes the competition team. It logs each member’s contributions and keeps their totals and rankings updated automatically, which took spreadsheet design, Google Sheets formulas like FILTER and SORT, and data organization skills.',
     link:{href:'https://docs.google.com/spreadsheets/d/10HtU1ZtmMn-xCHJow8b7Uz15tR7ZQhJ8hvX4OlP_L4s/edit?usp=sharing', label:'Open the Point Tracker'}},
    {id:'ai', lane:'robotics', row:2, start:6, end:6, title:'Mock Kickoff Game Playing Algorithm', date:'Fall 2026',
     image:'images/Mock.png',
     text:'This is an algorithm that plays the FRC 2026 Mock Kickoff Game made by FRC Team 5572. I used an LLM called Claude to help create this algorithm to teach students how to strategize during the mock game.',
     link:{href:'https://github.com/STEMINREALLIFE/FRC-2026-Mock-Kickoff-Game-Playing-Algorithm', label:'Try the algorithm'}},
    {id:'claude', lane:'software', row:0, start:7, end:8, title:'Claude Call', date:'Oct 2026 – present',
     image:'images/Claude.jpeg',
     text:'An AI personal assistant I talk to over the phone. Did some research and bought Claude a phone number for it to use. Built with Twilio and the Claude API and hosted on Render. It reads and updates my to-do spreadsheet, checks my calendar, remembers past calls, and calls me every morning with what is due that week.',
     link:{href:'https://github.com/STEMINREALLIFE/CCA', label:'See how it works'}},
    {id:'iwa', lane:'research', row:0, start:5, end:6, title:'AP Seminar research paper', date:'2025 – 26',
     text:'An individual research paper on how urban design affects community mental health.',
     link:{href:'', label:'Read the paper'}},
    {id:'apr', lane:'research', row:0, start:7, end:8, title:'AP Research: school fountain water', date:'2026 – 27',
     text:'My question: how do contaminants and impurities in LEE NEISD school drinking fountains compare with the other water sources available to people in the district? (In progress)',
     link:{href:'', label:'Read about the research'}},
    {id:'dallas', lane:'service', row:0, start:1, end:1, title:'Dallas, Texas', date:'Summer 2023',
     text:'A week working with children in foster care and care centers, plus shifts at a food bank.',
     link:{href:'', label:'See photos from the trip'}},
    {id:'guapiles', lane:'service', row:0, start:3, end:3, title:'Guápiles, Costa Rica', date:'Summer 2024',
     image:'images/2024.jpg',
     text:'Helped physically build part of a church, worked at the local Summer VBS. Construction work: tying rebar, mixing concrete and laying cinder block. I also helped translate between Spanish and English for our group.',
     link:{href:'', label:'See photos from the trip'}},
    {id:'okc', lane:'service', row:0, start:5, end:5, title:'Oklahoma City', date:'Summer 2025',
     text:'Built a fence for a housing program that serves people experiencing homelessness, and worked at a food bank.',
     link:{href:'', label:'See photos from the trip'}},
    {id:'cr', lane:'service', row:0, start:7, end:7, title:'Costa Rica', date:'Summer 2026',
     video:'videos/costa-rica.mp4',
     text:'Helped physically build part of a church, worked at the local Summer VBS. Construction work: tying rebar, mixing concrete and laying cinder block. I also helped translate between Spanish and English for our group.'},
    {id:'JROTC', lane:'spreadsheet', row:0, start:5, end:8, title:'JROTC Ball Sign-Up Data Analysis', date:'November 2026 – January 2027',
     image:'images/Ball.png',
     text:'Made the Sign-Up Google Form and Sheet for our Military Ball. Used basic spreadsheet COUNT formulas.',
     link:{href:'https://docs.google.com/spreadsheets/d/1fXn4sXlu3EPQEpZjD4g6uMcGp6-ZZ-hu7iE8njKDhTg/edit?usp=sharing', label:'See the spreadsheet'}}
  ];


  const RAV = `<div class="formula">
    <math display="block"><mrow><mi>RAV</mi><mo>=</mo><mn>0.20</mn><msub><mi>x</mi><mtext>last</mtext></msub><mo>+</mo><mn>0.25</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>all</mtext></msub><mo>+</mo><mn>0.35</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>last 3</mtext></msub><mo>+</mo><mn>0.20</mn><msub><mover><mi>x</mi><mo>¯</mo></mover><mtext>best 3</mtext></msub></mrow></math>
    <p>x is a team’s score in a match; x̄ is an average over the matches named.</p></div>`;

  const root = document.getElementById('cats');
  const byNewest = (a, b) => (b.end ?? 0) - (a.end ?? 0) || (b.start ?? 0) - (a.start ?? 0);

  const linkHtml = p => {
    if (!p.link) return '';
    const label = p.link.label || 'View project';
    return p.link.href
      ? `<a href="${p.link.href}" target="_blank" rel="noopener">${label}</a>`
      : `<p><span class="ph">${label}: link goes here</span></p>`;
  };

  const media = p => {
    if (p.video) return `<div class="row-media">
      <video class="row-img fs-video" src="${p.video}" autoplay muted loop playsinline preload="metadata" tabindex="0"
             disablepictureinpicture controlslist="nopictureinpicture" aria-label="${p.title} video. Press Enter to watch full screen."></video>
      <p class="vid-hint">Click the video to watch full screen</p></div>`;
    if (p.image) return `<img class="row-img" src="${p.image}" alt="${p.title}">`;
    return '<div class="row-img ph-img">Photo</div>';
  };

  const row = p => `<div class="row">
    <div class="row-text"><span class="role">${p.title}</span><span class="org">${p.org || ''}</span><span class="when">${p.date}</span><p>${p.text}</p>${p.formula ? RAV : ''}${linkHtml(p)}</div>
    ${media(p)}
  </div>`;

  root.innerHTML = CATEGORIES.map(c => {
    const list = PROJECTS.filter(p => p.lane === c.id).sort(byNewest);
    if (!list.length) return '';
    return `<div class="group"><h1>${c.name}</h1>\n${list.map(row).join('\n')}\n</div>`;
  }).join('');

  // Videos: loop silently on the page; click or tap for full screen with sound and controls.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('.fs-video').forEach(v => {
    if (reduce) { v.pause(); v.controls = true; }
    const open = () => {
      v.muted = false; v.controls = true; v.play();
      if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();   // iPhone
    };
    const close = () => { v.muted = true; v.controls = reduce; if (!reduce) v.play(); };
    v.addEventListener('click', () => { if (!document.fullscreenElement) open(); });
    v.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !document.fullscreenElement) { e.preventDefault(); open(); }
    });
    document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement !== v) close(); });
    v.addEventListener('webkitendfullscreen', close);
  });
}