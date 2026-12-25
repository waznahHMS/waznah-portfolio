
const byId=id=>document.getElementById(id),dialog=byId('fileDialog'),content=byId('fileContent');
const collections = {
  professional: {
    title: 'Waznah HMS', accent: 'HMS',
    intro: 'I’m Waznah binti Haji Mohd Sallehin, a History and International Studies undergraduate in Brunei. I build tools for student wellbeing and research the choices institutions make about technology.',
    items: [
      ['Building i.lec','Founder','A student has five minutes between classes. What should happen when a check-in ends and they still need someone to talk to? That question guides my work on i.lec.','Explore projects','#projects'],
      ['Governing AI’s Hidden Footprint','Research','My AI for Asia team compared what data centers disclose in Brunei and Malaysia. We proposed a minimum reporting standard and a public registry.','Read the research files','#research'],
      ['Are You Okay?','Community','The Commonwealth Youth Council recognized my contribution to its 2026 youth mental health campaign.','View recognition','#beyond'],
      ['Cluebound','Top Winner · Diamond Distinction','Team Case Closed earned Diamond Distinction at Aenox Sprint #02. I turned a habit from history class into a game. Players have to defend a verdict with evidence they find in their own study material.','Browse hackathons','#hackathons']
    ]
  },
  about: {
    title:'My journey', accent:'journey',
    intro:'My first diagrams mapped computer networks. Now I also map what happens between a student asking for help and a university responding.',
    items:[
      ['Learning how systems connect','2024','I graduated with distinction from Micronet International College with a Level 5 Higher National Diploma in Network Engineering. At Brunei Innovation Lab’s SEA-Up program, my team developed the idea that became i.lec. I also co-founded MindBridge that year.'],
      ['A different kind of evidence','2025','I entered the Faculty of Arts and Social Sciences at Universiti Brunei Darussalam to study History and International Studies. I still code. History taught me to question what a source can actually establish. I’ve also served on the Writings’ Movement committee and the RISE media team.'],
      ['A question about access','2026','A link to counseling can tell a student where to write. Can it tell them whether anyone will reply tonight? That distinction became the starting point for my manuscript on student support in Brunei and the Maldives.','Open reading room','#research'],
      ['Joining the Aenox community','November 30, 2026 – present','I joined Aenox to take part in its hackathons. In my first 17 days, I built Lowkey and led Team Case Closed on Cluebound. Lowkey earned Gold Excellence on December 3 and Cluebound earned Diamond Distinction on December 17.','Explore both prototypes','#hackathons'],
      ['What I’m working on','In progress','I’m developing i.lec and looking for collaborators who can help test how students understand time limits and access human support. I am also pursuing policy learning through Youth Economy Lab.','Contact me','#contact']
    ]
  },
  skills: {
    title:'Working methods',accent:'methods',
    intro:'I use prototypes to test an idea and research to check the assumptions behind it.',
    items:[
      ['Technology','Development','My background is in IT and network engineering. I work with HTML, CSS, JavaScript and Git, use VS Code and Base44, and have built a Next.js and TypeScript demo. Lowkey uses browser storage to carry choices between pages.','See Lowkey','./demos/lowkey/index.html','See Side Quest Lagi','https://side-quest-lagi-demo.vercel.app/'],
      ['Research','Evidence','I compare primary documents, review policy and write research briefs. For my student access manuscript, I compared what two institutions say about requesting counseling with what a student might infer from a short link.','Read summaries','#research'],
      ['Product design','Process','I sketch the user’s decision before I design the screen. In Side Quest Lagi, a worker needs the district before applying but only needs the private meeting point once a shift is confirmed. I use Figma for interface planning and Canva for presentation materials.'],
      ['Communication','Teamwork','I pitch prototypes, coordinate operations at MindBridge and edit accessible campaign materials. At KESAN Catalyst Plus, I added high-contrast subtitles to sign language awareness videos.'],
      ['AI assistance','Practice','I use ChatGPT and Claude for brainstorming, drafting and code assistance. I review the output and test the interactions myself.']
    ]
  },
  projects: {
    title:'Project files',accent:'files',
    intro:'Open a file to see my role, the design choices I made and what reached prototype stage.',
    items:[
      ['i.lec','Founder · Prototype','The idea began as a team project at SEA-Up in 2024. I registered i.lec Enterprise on June 19, 2025 and began building the current prototype in October 2026. The preventive, non-clinical prototype offers mood check-ins, time-limited conversations and local pathways to human support. I presented it at ASEAN–Korea Startup Week and UBD Innovate Lab in 2026. Current work focuses on usability, safety boundaries and prospective pilot collaboration.','Try the prototype','https://talktoilec.base44.app/','Product website','https://ilec-landing-page.talktoilec.workers.dev/','Instagram','https://www.instagram.com/ilec.bn/','Threads','https://www.threads.net/@ilec.bn'],
      ['MindBridge','Co-founder · Operations','As co-founder and administrator, I coordinate team meetings, documentation and operations. I helped design a proposed practitioner management platform for appointments, task assignment and progress tracking. The platform remains in development.','MindBridge links','https://linktr.ee/mindbridge.connect','Instagram','https://www.instagram.com/mindbridge.bwn/'],
      ['Side Quest Lagi','CodeStorm 2026 · Hosted demo','I built a fictional micro-employment marketplace with Quester and Boss roles. The demo covers applications, regional maps, certificates, simulated rewards and profile settings. Built with Next.js, TypeScript, Tailwind and Leaflet, the hosted version uses localStorage; it does not process real payments or authenticate real users.','Open live demo','https://side-quest-lagi-demo.vercel.app/','View source','https://github.com/waznahHMS/side-quest-lagi'],
      ['Projek Isyarat','Editor · Technical crew','For Bridging Silence, Team ETOILES ran a sign language awareness campaign in Brunei on June 16–22, 2026. I edited the videos, added high-contrast subtitles and prepared the downloadable sign language poster.','Visit the campaign','https://www.instagram.com/bridgingsilence.etoiles/'],
      ['FolioWeave','Interactive prototype · ASEAN × France','How do you adapt a traditional motif without losing its meaning? Compare six UNESCO records across fashion, communication and folklore. Draft a collaboration brief, prepare questions for practitioners and export your notes or an optional AI review prompt.','Open FolioWeave ↗','./folioweave/index.html'],
    ]
  },
  hackathons: {
    title:'Hackathon log',accent:'log',
    intro:'I joined the Aenox community on November 30, 2026. Within 17 days, I earned Gold Excellence for Lowkey and led Team Case Closed to Diamond Distinction for Cluebound.',
    items:[
      ['Cluebound','Aenox Sprint #02 · Diamond Distinction','I led Team Case Closed with Hashir Ahmed in the 51-hour Boring Is Dead sprint. On December 17, 2026, Aenox named us a Top Winner and awarded us Diamond Distinction. In our Document Detective prototype, students can import study material, answer questions to uncover clues and support a verdict with evidence. The idea came from my history coursework.','Play Cluebound','https://cluebound-hashir-and-waznah.netlify.app/','Project website','https://waznahhms.github.io/cluebound/','View source','https://github.com/waznahHMS/cluebound','Verify Diamond certificate','https://aenox.me/verify/CV-2026-I3UAW','Try the archive puzzles','#curious'],
      ['Lowkey','Sixth place · Gold Excellence','I built a listener booking prototype in 21 commits for Codievalley × Aenox Challenge #01, Ship Anything in 24 Hours. Lowkey earned Gold Excellence on December 3, 2026. I put the full session price on each card before the swipe. Judges singled out price clarity, reduced-motion support and booking in Brunei time.','Try demo','./demos/lowkey/index.html','Verify Gold certificate','https://aenox.me/verify/CV-2026-L5CDS','View code','https://github.com/waznahHMS/lowkey','Pitch deck','https://canva.link/bwhr5g1gx3yus05'],
      ['Unseen Brunei','Digital Tourism Hackathon · 2026','I led Team ARWarisan.BN on a heritage passport that uses QR codes and augmented reality. Visitors collect badges for Brunei’s four districts. We delivered an Android prototype, web preview and pitch deck in June. The web preview is a simulation of the AR experience.','Open web simulation','./demos/unseen-brunei/index.html','View source','https://github.com/waznahHMS/unseen-brunei-prototype'],
      ['taBEO','Startup673 NatHack · 2025','I was NeuroLink’s technical team member in Cycle 2. We worked on taBEO during a 15-day sprint and advanced to Pitch Day as one of 10 teams out of 18 entrants.'],
      ['The Little Book of You','Aenox Sprint #03 · Creative prototype','I built an interactive relationship-based storybook with immersive page turns, personalized chapters, hidden messages and downloadable celestial keepsakes for Wrapped in Code. The frontend-only experience includes keyboard and reduced-motion support. Competition outcome has not been claimed.','Open storybook','https://the-little-book-of-you.waznah-connect.workers.dev/','View source','https://github.com/waznahHMS/the-little-book-of-you'],
      ['AI innovation sprints','Participant · 2026','I participated in the Women in AI Research Club’s Trustworthy AI track, which included cybersecurity, and the NYLP AI hackathon at the Global Digital Literacy & Leadership Summit.']
    ]
  },
  research: {
    title:'Reading room',accent:'room',
    intro:'My research asks what institutions disclose and what people can actually learn from that information. Select a title for the summary and its current status.',
    items:[
      ['Governing AI’s Hidden Footprint','Capstone · Distinction','Data Centre Environmental Disclosure in Brunei and Malaysia toward an ASEAN Framework. I led the Brunei research with Ooi Rui Zhe and Afrina Nur Evalina on our AI for Asia Fellowship team. We compared disclosure practices and proposed minimum reporting requirements and a public registry. I received Outstanding Fellow recognition.','Read capstone · PDF ↗','./research/Governing-AIs-Hidden-Footprint-2026.pdf'],
      ['A Human-Centered AI Framework for Preventive Digital Wellbeing in Higher Education','UTB · Abstract accepted','Universiti Teknologi Brunei accepted abstract ABS52 for 40 Ideas for Brunei Darussalam. My eight-page policy and technology brief proposes an opt-in university pilot with privacy protections, time limits and routes to human support. The proposal calls for independent evaluation before expansion.'],
      ['Daripada Kampus kepada Komuniti','Nusantara 2026 · Concept and working papers','Memperkasa Pendidikan Sepanjang Hayat dan Pembangunan Masyarakat. My concept paper asks how students can share what they learn with local communities. The working paper expands on my panel presentation and proposes a 12-week pilot with community partners. Both papers are in Malay.','Concept paper · PDF ↗','./research/Nusantara-2026-Concept-Paper.pdf','Working paper · Draft PDF ↗','./research/Nusantara-2026-Working-Paper.pdf','Slides · English ↓','./research/Nusantara-2026-EN.pptx','Slides · Bahasa Melayu ↓','./research/Nusantara-2026-MS.pptx'],
      ['Negara Kecil, Langkah Besar','SDG 11 · Independent concept paper · Draft, December 2026','Kepimpinan Mahasiswa Brunei Darussalam dalam Memacu Pembangunan Mampan. I developed this paper independently after the Nusantara conference, drawing on my original proposed topic. My December 19 panel focused on lifelong learning. Here, I explore how students in Brunei could work with residents to assess public spaces, protect local heritage and reduce waste. I propose four steps for testing a project with the community: listen, plan, act and measure the results. The paper and slides are in Malay. Canva may require sign-in.','Read the draft · PDF ↗','./research/Negara-Kecil-Langkah-Besar-SDG-11.pdf','Expanded slides · 23 pages · Canva ↗','https://www.canva.com/d/t_sVuF3Dd1-y0wb','Short slides · 11 pages · Canva ↗','https://www.canva.com/d/7_G3ME6Uz8TIWlI'],
      ['When an AI Check-In Ends','Methods manuscript · Draft','Auditing Access to Student Support in Brunei and the Maldives. I compared public counseling instructions at UBD and Villa College. A simulated task would test whether students can identify the next step and recognize when a response time is unknown. The manuscript reports no participant data.'],
      ['What Others Call a Crush','Policy brief · Draft','How Universities Can Respond to Unwanted Pursuit Between Students. This brief for the World Youth Dialogue proposes that students can ask for advice before deciding whether to make a complaint. It recommends explaining the limits of confidentiality before collecting names.'],
      ['When the AI Check-In Ends','GMH Asia-Pacific 2027 · Draft','Designing for Student Wellbeing on Asia-Pacific Campuses. This proposed evaluation of i.lec asks whether students understand the session timer and can locate a suitable human contact independently. The symposium abstract awaits pilot data.']
    ]
  },
  beyond: {
    title:'Recognition & service',accent:'service',
    intro:'Fellowships, community work and the people I’ve learned with.',
    items:[
      ['Cluebound | Team Case Closed','Top Winner · Diamond Distinction','On December 17, 2026, Aenox recognized our work on Cluebound in Sprint #02, Boring Is Dead. Hashir Ahmed and I built a detective game that asks students to defend a verdict with evidence from their study materials.','Verify certificate','https://aenox.me/verify/CV-2026-I3UAW','Browse hackathons','#hackathons'],
      ['Lowkey | Codievalley × Aenox','Winner · Gold Excellence','On December 3, 2026, Lowkey placed sixth in Challenge #01, Ship Anything in 24 Hours. The judges highlighted a detail I cared about most. People could see the full cost of a listening session before choosing whom to book.','Verify certificate','https://aenox.me/verify/CV-2026-L5CDS','Browse hackathons','#hackathons'],
      ['Commonwealth Youth Council','Are You Okay? Wellbeing Champion · Oct 2026','I became an Are You Okay? Wellbeing Champion in October 2026 and received the Certificate of Recognition in December 2026. The recognition reflects my contribution to conversations about youth mental health, stigma and supportive spaces.'],
      ['AI for Asia Fellowship','Outstanding Fellow · 2026','I received the Outstanding Fellow award. Our team’s research on environmental disclosure by data centers received distinction.','Read the capstone summary','#research'],
      ['Community-led AI education','Facilitator & volunteer · 2026','In August, I facilitated a three-day BruNAI School Holiday AI Bootcamp for students aged 8–15. We explored responsible AI use through hands-on exercises. In December, I supported Hibiscus LEAP participants with chatbot integration, managed the final day’s slides and collected feedback for the program leader.'],
      ['Aspire Leaders Program','Graduate · 2026','I completed the Aspire Leaders Program while pursuing my undergraduate degree at UBD.'],
      ['KESAN Catalyst Plus','2025–2026','I joined KESAN Catalyst in 2025 and advanced to Catalyst Plus in 2026. I worked on the ETOILES sign language campaign as an editor and technical crew member.','Campaign archive','https://www.instagram.com/bridgingsilence.etoiles/'],
      ['Brunei Young Leaders Convention','Scholarship delegate · 2026','Selected as a scholarship delegate for the three-day convention on November 9–11.'],
      ['Youth leadership roles','2026','I was selected for the Commonwealth student community for AI governance in November. I also served as a GCYLD session ambassador.','Program files','#programs']
    ]
  },
  programs: {
    title:'Programs & talks',accent:'talks',
    intro:'A field log of where I’ve shared my work and what I’m studying next.',
    items:[
      ['Nusantara Regional Student Conference','Panel speaker · December 19, 2026','I presented in Bahasa Melayu during Session 1 of Persidangan Mahasiswa Nusantara Matlamat Pembangunan Mampan 2026. I discussed how Bruneian students can contribute to sustainable development by sharing what they learn on campus with local communities.','Concept paper · PDF ↗','./research/Nusantara-2026-Concept-Paper.pdf','Working paper · Draft PDF ↗','./research/Nusantara-2026-Working-Paper.pdf','Slides · English ↓','./research/Nusantara-2026-EN.pptx','Slides · Bahasa Melayu ↓','./research/Nusantara-2026-MS.pptx'],
      ['Youth Economy Lab','Policy Track & Ambassador · Winter 2026/27','I was accepted into the Winter Cohort policy track and appointed as an ambassador. My work includes policy learning and outreach to Bruneian youth. My current policy assignment explores preventive mental health support across educational institutions.'],
      ['Mental Health E-Course','Accepted · Cohort 1','Y-PEER Asia Pacific, YWCA and the Me for Myself Campaign accepted me for the December 2026 cohort on self-care, coping strategies, peer support and advocacy.'],
      ['UBD Innovate Lab Showcase','Nov 2 & 4, 2026','I demonstrated i.lec as one of three student-led startups invited to the showcase. Visitors asked why conversations had a timer. That question shaped my proposed usability research.'],
      ['ASEAN–Korea Startup Week','Daegu · Oct 2026','I pitched i.lec at Daegu EXCO, demonstrated the prototype and participated in one-to-one buyer consultations.'],
      ['International affairs & ethics','2026','I participated in the U.S.–ASEAN Learning Lab on bilateral and regional relations and the UN YPP Outreach Workshop. I also completed TCPS 2: CORE-2022 research ethics training.'],
      ['Virtual Brunei Initiative','Programmer · 2025','Selected as one of 30 participants in a 14-week course, I helped recreate a Bruneian location in virtual reality with the programmer group. The project involved Company E and George Mason University’s Virginia Serious Game Institute.','Program background','https://vsgi.gmu.edu/brunei/']
    ]
  }
};

  function element(parent,tag,label) {
    const node = document.createElement(tag);
    node.textContent=label;
    parent.append(node);
    return node;
  }
  function openFile(label,title,body) {
    byId('fileLabel').textContent=label;
    byId('fileTitle').textContent=title;
    content.replaceChildren();
    element(content,'p',body);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
  }
  function link(label,target) {
    const row=element(content,'p','');
    const a=element(row,'a',label);
    a.href=target;
    if(!target.startsWith('#')&&!target.startsWith('mailto:')&&!target.endsWith('.pptx')){a.target='_blank';a.rel='noopener noreferrer'}
    if(target.endsWith('.pptx'))a.download=target.split('/').pop();
  }
  function readEntry(item) {
    const [title,role,body,...links]=item;
    openFile(role,title,body);
    for(let n=0;n<links.length;n+=2) link(links[n],links[n+1]);
    if(catalog.includes(item)){const share=element(content,'button','Copy exhibit link');share.className='share-link';share.onclick=async()=>{try{await navigator.clipboard.writeText(new URL('#exhibit/'+idFor(item),location.href).href);share.textContent='Link copied'}catch{share.textContent='Copy unavailable; open the direct link below'}};const direct=element(content,'p','');const a=element(direct,'a','Open direct exhibit link');a.href='#exhibit/'+idFor(item);a.className='direct-link';}
    if(title==='Lowkey') {
      const label=element(content,'label','Explore the pricing idea · sample rate of $20/hour');
      const slider=element(label,'input','');
      Object.assign(slider,{type:'range',min:15,max:90,step:15,value:30});
      const total=element(content,'output','');
      slider.oninput=()=>total.textContent=slider.value+' minutes · $'+(slider.value/3)+' total';
      slider.oninput();
    }
    if(title==='Cluebound') {
      element(content,'p','Mini case · A library book vanished at 8 pm. Which record places it outside the library at that hour?');
      const result=element(content,'p','');
      ['A 7:50 pm checkout receipt','A morning shelf photo'].forEach((answer,i)=>{
        element(content,'button',answer).onclick=()=>{
          result.textContent=i?'The photo only shows where it was that morning.':'Best lead. Check the return log next to see whether it came back before 8.';
        };
      });
    }
  }
// Original engraved plates indexed by subject.
function cover(title,index) {
 const image=document.createElementNS('http://www.w3.org/2000/svg','svg');
 image.setAttribute('aria-hidden','true');
 image.setAttribute('viewBox','0 0 400 195');
 image.setAttribute('class','cover');
 const kind=/nusantara/i.test(title)?4:/lec|wellbeing|support|mindbridge/i.test(title)?0:/ai|govern|policy|comput/i.test(title)?1:/clue|history|paper/i.test(title)?2:/okay|community|youth/i.test(title)?3:(index+4)%7;
 const [bg,fg]=[['#124b50','#f4dca3'],['#0c2a43','#9ce0dd'],['#673329','#facd86'],['#cf7548','#fff0cd'],['#29374b','#f9c27e'],['#462c46','#ffbca8'],['#315258','#f6e6c1']][kind];
 let markup='<rect width="400" height="195" fill="'+bg+'"/><g fill="none" stroke="'+fg+'" stroke-width=".85">';
 for(let i=0;i<36;i++){
  let a=i*4;
  markup+=[
   '<path d="M0 '+(120+i)+' Q100 '+(160-a)+' 200 102 T400 '+(50+i)+'"/>',
   '<ellipse cx="200" cy="98" rx="125" ry="46" transform="rotate('+a+' 200 98)"/>',
   '<rect x="145" y="43" width="110" height="110" transform="rotate('+a+' 200 98) scale(1)"/>',
   '<circle cx="'+(155+i*2.6)+'" cy="96" r="61"/>',
   '<path d="M'+(60+a)+' 180 L200 '+(12+i*2)+' L'+(340-a)+' 180"/>',
   '<ellipse cx="200" cy="97" rx="'+(15+i*2)+'" ry="67" transform="rotate('+a+' 200 97)"/>',
   '<path d="M'+(110+i*2)+' 172 v-70 a'+(90-i*2)+' '+(90-i*2)+' 0 0 1 '+(180-i*4)+' 0 v70"/>'
  ][kind]
 }
 image.innerHTML=markup+'</g><circle cx="'+(kind===0?245:200)+'" cy="'+(kind===0?57:98)+'" r="'+(kind===0?27:7)+'" fill="'+fg+'"/><text x="16" y="23" fill="'+fg+'" font-family="monospace" font-size="11">FIG. '+String(index+1).padStart(2,'0')+'</text>';
 return image;
}

byId('resume').href=byId('cv').href;
const exhibit=(key,i)=>collections[key].items[i];
const find=(key,title)=>collections[key].items.find(i=>i[0]===title);
collections.experience={items:[
['Founder · i.lec Enterprise','June 2025 – present','Founded a registered preventive wellbeing venture in Brunei. Developed the current prototype, presented it at regional startup events and explored non-clinical safety boundaries.','Product site','https://ilec-landing-page.talktoilec.workers.dev/','Try prototype','https://talktoilec.base44.app/'],
['Co-founder & Administrator · MindBridge','2024 – present','Coordinate team operations, meeting documentation and development of a planned practitioner management platform.','MindBridge links','https://linktr.ee/mindbridge.connect'],
['Are You Okay? Wellbeing Champion','October 2026 · Recognition December 2026','Recognized by the Commonwealth Youth Council for community engagement and youth mental health awareness.','Recognition collection','#beyond'],
['Youth Economy Lab · Policy Track & Ambassador','Winter 2026/27','Accepted into the policy track and appointed as an ambassador, with policy learning and youth outreach responsibilities.','Program exhibit','#exhibit/youth-economy-lab'],
['AI for Asia Fellowship · Research fellow','2026 · Outstanding Fellow','Led the Brunei component of a team capstone on data center environmental disclosure and received Outstanding Fellow recognition.','Read capstone','./research/Governing-AIs-Hidden-Footprint-2026.pdf'],
['BruNAI & Hibiscus LEAP · AI education','August & December 2026','Facilitated a three-day responsible AI bootcamp for students aged 8–15 and supported chatbot integration, slide management and feedback collection for Hibiscus LEAP.','Community education exhibit','#exhibit/community-led-ai-education']
]};
collections.quick={items:[]};
collections.professional.items=[find('beyond','AI for Asia Fellowship'),exhibit('projects',0),find('beyond','Commonwealth Youth Council'),exhibit('hackathons',0),exhibit('programs',0),exhibit('projects',1)];
const labels={professional:'Highlights',quick:'Quick CV',experience:'Experience',about:'Education & Journey',projects:'Projects',hackathons:'Hackathons',research:'Research',beyond:'Honors & Recognition',programs:'Fellowships & Programs',skills:'Skills'};
const catalog=Object.keys(labels).filter(k=>!['professional','quick'].includes(k)).flatMap(k=>collections[k].items);
const slug=t=>t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const idFor=item=>slug(item[0]);
const findBySlug=id=>catalog.find(item=>idFor(item)===id);
const categoryFor=item=>Object.keys(labels).find(k=>!['professional','quick'].includes(k)&&collections[k].items.includes(item))||'professional';
const projectPrimary=new Map([
 ['i.lec',['Try prototype','https://talktoilec.base44.app/']],
 ['MindBridge',['Organization links','https://linktr.ee/mindbridge.connect']],
 ['Side Quest Lagi',['Live demo','https://side-quest-lagi-demo.vercel.app/']],
 ['Projek Isyarat',['Campaign','https://www.instagram.com/bridgingsilence.etoiles/']],
 ['FolioWeave',['Open prototype','./folioweave/index.html']],
 ['Cluebound',['Play demo','https://cluebound-hashir-and-waznah.netlify.app/']],
 ['Lowkey',['Try demo','./demos/lowkey/index.html']],
 ['Unseen Brunei',['Try simulation','./demos/unseen-brunei/index.html']],
 ['The Little Book of You',['Open storybook','https://the-little-book-of-you.waznah-connect.workers.dev/']]
]);
const cvSummary=()=>`<div class="quick-head"><div><p class="label">At a glance</p><h2 id="quick-heading">Recruiter quick view</h2><p>Waznah binti Haji Mohd Sallehin · Brunei Darussalam</p></div><a class="pill" href="./documents/Waznah_HMS_CV.pdf" download="Waznah_HMS_CV.pdf">Download CV ↓</a></div><div class="quick-grid"><article><h3>Education</h3><p><strong>Universiti Brunei Darussalam</strong><br>History & International Studies, Year 2 · 2025–present</p><p><strong>Micronet International College</strong><br>Level 5 HND, Network Engineering · Distinction, 2024</p><a href="#about">Education & journey →</a></article><article><h3>Current work</h3><p><strong>Founder</strong> · i.lec Enterprise</p><p><strong>Co-founder & administrator</strong> · MindBridge Enterprise</p><p><strong>Policy Track & Ambassador</strong> · Youth Economy Lab</p><a href="#experience">Experience →</a></article><article><h3>Research</h3><p>AI environmental disclosure in Brunei and Malaysia · Capstone distinction</p><p>Preventive wellbeing in higher education · UTB abstract accepted</p><a href="#research">Read research →</a></article><article><h3>Selected recognition</h3><p>AI for Asia Outstanding Fellow · October 2026</p><p>Cluebound · Top Winner, Diamond Distinction</p><p>Commonwealth Wellbeing Champion · Certificate of Recognition</p><a href="#beyond">Honors & recognition →</a></article></div>`;
const previewImages={};
const search=byId('search'),files=byId('files');
let category='professional',grid=true;
for(const [key,name] of Object.entries(labels))element(byId('categories'),'a',name).href='#'+key;
function showFiles(){
 const q=search.value.toLowerCase().trim();
 const rows=q?catalog.filter(r=>r.join(' ').toLowerCase().includes(q)):collections[category].items;
 byId('category').textContent=q?rows.length+' results':labels[category];
 const quick=byId('quick-summary');quick.hidden=category!=='quick'||!!q;
 if(!quick.hidden)quick.innerHTML=cvSummary();
 files.hidden=category==='quick'&&!q;files.replaceChildren();files.classList.toggle('list',!grid);
 if(!rows.length&&!files.hidden)element(files,'p','No matches. Try Nusantara, i.lec or AI.');
 rows.forEach(item=>{
  const card=element(files,'article','');card.className='exhibit-card';
  const b=element(card,'button','');b.className='exhibit-open';
  if(grid){const preview=previewImages[item[0]];if(preview){const img=element(b,'img','');img.src=preview;img.alt='';img.loading='lazy';img.className='exhibit-preview'}else b.append(cover(item[0],catalog.indexOf(item)))}
  element(b,'strong',item[0]);element(b,'small',item[1]);b.onclick=()=>readEntry(item);
  const primary=projectPrimary.get(item[0])||(['projects','hackathons'].includes(categoryFor(item))?['Exhibit details','#exhibit/'+idFor(item)]:null);
  if(primary){const a=element(card,'a',primary[0]+' ↗');a.href=primary[1];a.className='project-link';if(!primary[1].startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}a.setAttribute('aria-label',primary[0]+' — '+item[0]+(primary[1].startsWith('#')?'':' (opens in a new tab)'))}
 })
}
byId('mode').onclick=e=>{grid=!grid;e.currentTarget.textContent=grid?'List view':'Gallery';e.currentTarget.setAttribute('aria-pressed',String(!grid));showFiles()};
search.oninput=showFiles;
function contact(){
 openFile('Correspondence','Get in touch','I’m interested in student wellbeing, responsible AI and collaborations in Brunei and across the region.');
 link('waznah.connect@gmail.com','mailto:waznah.connect@gmail.com');
 link('LinkedIn ↗','https://www.linkedin.com/in/waznah-binti-haji-mohd-sallehin-9124a427a/');
 element(content,'button','Copy email').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('waznah.connect@gmail.com');b.textContent='Email copied'}catch{b.textContent='Select the address above to copy'}}
}
document.querySelectorAll('.contact').forEach(b=>b.onclick=contact);
byId('guide').onclick=()=>{
 openFile('Your guide · Brunei Darussalam','Hi, I’m Waz.','I studied network engineering before moving into history and international studies. I still code for fun. The badge on my blazer is a nod to the day I showed my wellbeing prototype, i.lec, in Daegu.');
 link('See my projects','#projects');link('Take the philosophical walk','#curious')
};
const questions=[
 ['Evidence','When is a clue enough?','In Cluebound, a book vanishes at eight. A checkout receipt is stamped 7:50. Do you close the case?',['Yes, the timing fits','No, I need another source'],['A receipt proves a checkout. Could someone have returned the book before eight? What evidence would change your verdict?','Another record could settle it. But if the return log is incomplete, at what point does demanding certainty keep you from making any judgment?'],'hackathons',0],
 ['Care','When should a conversation end?','Imagine you have five minutes between lectures. An i.lec check-in helps you put a worry into words just as the timer runs out.',['Let me keep talking','Help me reach someone'],['More time might feel kinder. How would you tell if the extra minutes were helping you reach the person you actually wanted to call?','A human connection matters. If nobody is free until tomorrow, what would make that handover feel less abrupt?'],'projects',0],
 ['Justice','Who deserves to know?','A data center shares a water supply with nearby homes. Its operator reports consumption to a regulator. Should residents see the figures too?',['Publish the site figures','Trust the regulator'],['A number can mislead without context. What else belongs beside the figure so a resident can judge its significance?','A regulator may understand the figures better. How could residents challenge a decision if they could never see what informed it?'],'research',0],
 ['Wisdom','Who is the teacher?','At Nusantara, I spoke about how students share knowledge beyond campus. Imagine a community workshop where residents know the problem better than the visiting students.',['Students lead the lesson','Residents set the agenda'],['A prepared lesson can give people a starting point. Where could a resident interrupt and change what gets taught?','Residents know the constraints. What can a student offer without assuming their university training gives them the final word?'],'programs',0]
];
let answers={},step=0;
try{answers=JSON.parse(localStorage.getItem('waz-museum-v1')||'{}')||{}}catch{}
function save(){try{localStorage.setItem('waz-museum-v1',JSON.stringify(answers));return true}catch{return false}}
function walk(){
 const nav=byId('steps'),area=byId('reflection');
 nav.replaceChildren();area.replaceChildren();
 questions.forEach(([name],i)=>{
  const btn=element(nav,'button',['I','II','III','IV'][i]+'. '+name+(i in answers?' ✓':''));
  btn.setAttribute('aria-current',i===step?'step':'false');btn.onclick=()=>{step=i;walk();byId('steps').scrollIntoView()}
 });
 const [name,title,body,choices,replies,key,n]=questions[step];
 element(area,'div','Dialogue 0'+(step+1)+' / 04').className='label';element(area,'h2',title);element(area,'p',body);
 choices.forEach((v,i)=>{
  const b=element(area,'button',v);b.className='answer';b.setAttribute('aria-pressed',i===answers[step]);
  b.onclick=()=>{answers[step]=i;save();walk();area.querySelectorAll('.answer')[i].focus({preventScroll:true});byId('reply').scrollIntoView({block:'nearest'})}
 });
 const out=element(area,'div','');out.id='reply';out.setAttribute('aria-live','polite');
 if(step in answers){
  element(out,'p',replies[answers[step]]);
  const item=exhibit(key,n);element(out,'button','View exhibit · '+item[0]).onclick=()=>readEntry(item);
  element(out,'p','');
  const next=element(out,'button',step<3?'Next dialogue →':'Read my notebook');next.className='action';
  next.onclick=()=>{if(step===3)notebook();else{step++;walk();nav.scrollIntoView()}}
 }
}
function notebook(){
 const total=questions.filter((_,i)=>i in answers).length;
 openFile('The stoa · '+total+' / 4',total===4?'A fifth question':'My notebook',total===4?'Which of your answers would you change if you had to live with the consequences of someone else choosing it for you?':'Your choices appear here as you explore. You can revisit each question.');
 questions.forEach(([name,title,b,options],i)=>{if(i in answers)element(content,'p',name+' · '+options[answers[i]])});
 const note=element(content,'textarea','');note.placeholder='Write a private reflection…';note.setAttribute('aria-label','Private reflection');note.value=answers.note||'';
 const status=element(content,'p','Notes stay in this browser.');note.oninput=()=>{answers.note=note.value;status.textContent=save()?'Saved in this browser.':'Available for this visit only.'};
 element(content,'button','Clear choices').onclick=()=>{answers= {note:answers.note||''};save();walk();notebook()}
}
byId('journal').onclick=notebook;byId('begin').onclick=()=>byId('steps').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
function route(){
 if(dialog.open)dialog.close();
 const raw=location.hash.slice(1),item=raw.startsWith('exhibit/')?findBySlug(raw.slice(8)):null,key=item?categoryFor(item):raw,greek=key==='curious',pro=Object.hasOwn(labels,key)||key==='index',within=!byId('museum').hidden&&pro;
 byId('foyer').hidden=greek||pro;byId('stoa').hidden=!greek;byId('museum').hidden=!pro;
 document.body.classList.toggle('greek',greek);
 for(const a of document.querySelectorAll('header nav a[href^="#"]')){
  if(a.hash==='#curious'?greek:pro)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current')
 }
 if(pro){
  category=key==='index'?'professional':key;
  search.value='';showFiles();
  for(const a of byId('categories').children){if(a.hash==='#'+category)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 }
 if(greek)walk();
 document.title=(greek?'The Stoa':pro?labels[category]:'Entrance')+' | The Waznah Museum';
 if(within||pro&&key!=='professional')byId('categories').scrollIntoView();else scrollTo(0,0);
 if(key==='contact')contact();if(item)readEntry(item)
}
window.addEventListener('hashchange',route);
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash.startsWith('#exhibit/'))history.replaceState(null,'','#'+category)});
document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();byId('main-content').focus();byId('main-content').scrollIntoView({block:'start'})});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){if(dialog.open)dialog.close();if(a.hash==='#professional')scrollTo(0,0)}});
route()
