// Page copy. `u(path)` builds an internal link, `c` is site.config.mjs.
export const LB = 'LB Dynamics is an independent game development studio focused on developing video games, interactive experiences, and software across multiple platforms.';
export const OP = 'Opium AI is an independent artificial intelligence research and development project focused on developing, training, and evaluating language models.';
const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const faq = u => [
  ['Who is Lawson Wren?', `Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee. He is a co-founder of LB Dynamics, an independent game development studio, and Opium AI, an artificial intelligence research and development project. The <a href="${u('/about/')}">about page</a> has his full biography.`],
  ['Where is Lawson Wren from?', 'Lawson Wren is from Bartlett, Tennessee, in the United States.'],
  ['What does Lawson Wren develop?', 'He develops software in two areas: games and interactive experiences through LB Dynamics, and language models through Opium AI. His fields are artificial intelligence, machine learning, language models, software engineering, and game development.'],
  ['What is LB Dynamics?', `${LB} Read more on the <a href="${u('/lb-dynamics/')}">LB Dynamics page</a>.`],
  ['What is Opium AI?', `${OP} Read more on the <a href="${u('/opium-ai/')}">Opium AI page</a>.`],
  ['Who co-founded LB Dynamics?', 'Lawson Wren is a co-founder of LB Dynamics. This site describes his role only.'],
  ['Who co-founded Opium AI?', 'Lawson Wren is a co-founder of Opium AI. This site describes his role only.'],
  ['What does Opium AI research?', 'Opium AI works on language models: how to develop them, how to train them, and how to evaluate the results. Its models, training infrastructure, research, and datasets are confidential, so this site does not describe them in detail.'],
  ['Are LB Dynamics and Opium AI the same organization?', 'They are separate efforts that share a co-founder. LB Dynamics makes games, interactive experiences, and software. Opium AI develops, trains, and evaluates language models.'],
];

export const pages = (u, c) => {
  const orgs = `<div class="orgs">
<article><h3><a href="${u('/lb-dynamics/')}">LB Dynamics</a></h3><p>${LB}</p></article>
<article><h3><a href="${u('/opium-ai/')}">Opium AI</a></h3><p>${OP}</p></article>
</div>`;
  const facts = `<dl class="facts glass">
<div><dt>Name</dt><dd>Lawson Wren</dd></div>
<div><dt>Location</dt><dd>Bartlett, Tennessee, United States</dd></div>
<div><dt>Occupation</dt><dd>Software developer and technology entrepreneur</dd></div>
<div><dt>Positions</dt><dd>Co-founder of LB Dynamics<br>Co-founder of Opium AI</dd></div>${c.showBirthday ? '\n<div><dt>Birthday</dt><dd>January 15</dd></div>' : ''}
</dl>`;
  return [
    {
      path: '/', nav: 'Home', cls: 'home',
      title: 'Lawson Wren | Software Developer in Bartlett, Tennessee',
      desc: 'Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee, and a co-founder of LB Dynamics and Opium AI.',
      body: `<div class="intro">
<h1 class="rise">Lawson Wren</h1>
<div class="split">
<div><p class="lead">Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee. He is a co-founder of <a href="${u('/lb-dynamics/')}">LB Dynamics</a>, an independent game development studio, and <a href="${u('/opium-ai/')}">Opium AI</a>, an artificial intelligence research and development project.</p>
<p class="lead"><a href="${u('/about/')}">Read his biography</a></p></div>
${facts}
</div>
</div>
<section class="wide" aria-labelledby="orgs">
<h2 id="orgs">Co-founder of two organizations</h2>
<svg class="tie" viewBox="0 0 1200 90" role="img" aria-label="Diagram: Lawson Wren connects to LB Dynamics and to Opium AI as a co-founder of both"><path d="M600 8C600 60 300 30 300 82M600 8C600 60 900 30 900 82"/><circle cx="600" cy="8" r="6"/><circle cx="300" cy="82" r="5"/><circle cx="900" cy="82" r="5"/></svg>
${orgs}
</section>
<section aria-labelledby="work">
<h2 id="work">What he works on</h2>
<div><p>His work focuses on artificial intelligence, language model development, machine learning, software engineering, and interactive digital experiences. The two organizations split that work: games and interactive software at LB Dynamics, language models at Opium AI.</p>
<p>The <a href="${u('/projects/')}">projects page</a> lists what is public, <a href="${u('/updates/')}">development updates</a> records changes as they happen, and the <a href="${u('/faq/')}">FAQ</a> answers common questions directly.</p></div>
</section>`,
    },
    {
      path: '/about/', nav: 'About',
      title: 'About Lawson Wren, Co-founder of LB Dynamics and Opium AI',
      desc: 'Biography of Lawson Wren, a software developer and entrepreneur from Bartlett, Tennessee, working in artificial intelligence and game development.',
      body: `<div class="intro">
<h1 class="rise">About Lawson Wren</h1>
<p class="lead">Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee${c.showBirthday ? ', whose birthday is January 15' : ''}. He is a co-founder of LB Dynamics, an independent game development studio, and Opium AI, an emerging artificial intelligence research and development project.</p>
</div>
<section aria-labelledby="focus">
<h2 id="focus">Focus</h2>
<div><p>His work focuses on artificial intelligence, language model development, machine learning, software engineering, and interactive digital experiences.</p>
<p>Software engineering connects the two sides of that work. A game and a language model are both programs that have to be designed, built, tested, and revised until they behave as intended.</p></div>
</section>
<section aria-labelledby="roles">
<h2 id="roles">Roles</h2>
<ul class="list">
<li><strong>Co-founder, <a href="${u('/lb-dynamics/')}">LB Dynamics</a>.</strong> An independent studio developing video games, interactive experiences, and software across multiple platforms.</li>
<li><strong>Co-founder, <a href="${u('/opium-ai/')}">Opium AI</a>.</strong> An independent project developing, training, and evaluating language models.</li>
</ul>
</section>
<section aria-labelledby="facts">
<h2 id="facts">Profile</h2>
${facts}
</section>
<section aria-labelledby="which">
<h2 id="which">Is this the right Lawson Wren?</h2>
<div><p>This site is about the Lawson Wren from Bartlett, Tennessee, who co-founded LB Dynamics and Opium AI. Information about anyone else with the same name does not apply to him.</p></div>
</section>`,
    },
    {
      path: '/lb-dynamics/', nav: 'LB Dynamics',
      title: 'LB Dynamics | Game Studio Co-founded by Lawson Wren',
      desc: 'LB Dynamics is an independent game development studio co-founded by Lawson Wren. It develops video games, interactive experiences, and software.',
      body: `<div class="intro">
<h1 class="rise">LB Dynamics</h1>
<p class="lead">${LB} Lawson Wren is a co-founder.</p>
</div>
<section aria-labelledby="makes">
<h2 id="makes">What the studio develops</h2>
<ul class="list">
<li><strong>Video games.</strong> The core of what a game development studio does, from design through programming and testing.</li>
<li><strong>Interactive experiences.</strong> Playable or explorable work that is not a conventional game.</li>
<li><strong>Software.</strong> Programs outside games, across multiple platforms.</li>
</ul>
</section>
<section aria-labelledby="founder">
<h2 id="founder">Who founded LB Dynamics?</h2>
<div><p><a href="${u('/about/')}">Lawson Wren</a>, a software developer from Bartlett, Tennessee, is a co-founder of LB Dynamics. He is also a co-founder of <a href="${u('/opium-ai/')}">Opium AI</a>, which is a separate project focused on language models.</p></div>
</section>
<section aria-labelledby="titles">
<h2 id="titles">Titles</h2>
<div><p>No titles are announced on this site yet. When one is ready to be shown here, it will be listed on the <a href="${u('/projects/')}">projects page</a> with its platform and status.</p></div>
</section>`,
    },
    {
      path: '/opium-ai/', nav: 'Opium AI',
      title: 'Opium AI | Language Model Project by Lawson Wren',
      desc: 'Opium AI is an independent AI research and development project co-founded by Lawson Wren that develops, trains, and evaluates language models.',
      body: `<div class="intro">
<h1 class="rise">Opium AI</h1>
<p class="lead">${OP} Lawson Wren is a co-founder.</p>
</div>
<section aria-labelledby="research">
<h2 id="research">What Opium AI works on</h2>
<div><p>A language model is a program that learns patterns from text and uses them to read and write language. Opium AI’s work covers three stages.</p>
<ul class="list">
<li><strong>Development.</strong> Deciding what a model should do and how it should be built.</li>
<li><strong>Training.</strong> Teaching a model from data.</li>
<li><strong>Evaluation.</strong> Testing what a trained model can and cannot do.</li>
</ul></div>
</section>
<section aria-labelledby="private">
<h2 id="private">What stays confidential</h2>
<div><p>Opium AI’s internal models, training infrastructure, research, datasets, and intellectual property are confidential. This site does not publish model details, results, or performance figures.</p></div>
</section>
<section aria-labelledby="founder">
<h2 id="founder">Who founded Opium AI?</h2>
<div><p><a href="${u('/about/')}">Lawson Wren</a>, a software developer from Bartlett, Tennessee, is a co-founder of Opium AI. He is also a co-founder of the game studio <a href="${u('/lb-dynamics/')}">LB Dynamics</a>.</p></div>
</section>`,
    },
    {
      path: '/projects/', nav: 'Projects',
      title: 'Projects by Lawson Wren: Games, Language Models, Software',
      desc: 'The public project list for Lawson Wren: game development at LB Dynamics, language model research at Opium AI, and this website.',
      body: `<div class="intro">
<h1 class="rise">Projects</h1>
<p class="lead">Lawson Wren’s work falls into two ongoing efforts, plus this website. Each entry says what it is and how much of it is public.</p>
</div>
<section aria-labelledby="games">
<h2 id="games">Games at LB Dynamics</h2>
<div><p>Video games, interactive experiences, and software for multiple platforms, developed by the independent studio Lawson co-founded.</p>
<p><strong>Status:</strong> ongoing. No titles are announced on this site yet. <a href="${u('/lb-dynamics/')}">About LB Dynamics</a></p></div>
</section>
<section aria-labelledby="models">
<h2 id="models">Language models at Opium AI</h2>
<div><p>Research and development covering how language models are built, trained, and evaluated.</p>
<p><strong>Status:</strong> ongoing and confidential. No models, datasets, or results are published here. <a href="${u('/opium-ai/')}">About Opium AI</a></p></div>
</section>
<section aria-labelledby="site">
<h2 id="site">This website</h2>
<div><p>A static site of plain HTML and CSS, produced by a small build script and hosted on GitHub Pages. It sets no cookies, runs no analytics, and loads nothing from other servers.</p>
<p><strong>Status:</strong> public. Changes are recorded in <a href="${u('/updates/')}">development updates</a>.</p></div>
</section>`,
    },
    {
      path: '/updates/', nav: 'Updates',
      title: 'Development Updates from Lawson Wren',
      desc: 'Dated, factual development updates from Lawson Wren about LB Dynamics, Opium AI, and this website, including what will and will not be posted.',
      body: `<div class="intro">
<h1 class="rise">Development updates</h1>
<p class="lead">Dated notes on public work by Lawson Wren, LB Dynamics, and Opium AI, newest first.</p>
</div>
<section aria-labelledby="launch">
<h2 id="launch">This website goes public</h2>
<div><p><time datetime="${c.launched}">${niceDate(c.launched)}</time></p>
<p>Lawson Wren’s website is online. It brings his biography and descriptions of LB Dynamics and Opium AI together in one place, so there is a direct source for who he is and what each organization does.</p>
<p>The pages are plain HTML, so all of the text loads without JavaScript. There are no cookies, trackers, or third-party requests. The first version includes a <a href="${u('/about/')}">biography</a>, pages for <a href="${u('/lb-dynamics/')}">LB Dynamics</a> and <a href="${u('/opium-ai/')}">Opium AI</a>, a <a href="${u('/projects/')}">project list</a>, and an <a href="${u('/faq/')}">FAQ</a>.</p></div>
</section>
<section aria-labelledby="policy">
<h2 id="policy">What gets posted here</h2>
<div><p>Entries cover things that have already happened and are public: a release, an announcement, or a meaningful change to this site. Each one carries its date.</p>
<p>Opium AI’s internal research and LB Dynamics’ unannounced work are not discussed here.</p></div>
</section>`,
    },
    {
      path: '/faq/', nav: 'FAQ',
      title: 'Lawson Wren FAQ: LB Dynamics and Opium AI Questions',
      desc: 'Answers about Lawson Wren of Bartlett, Tennessee: who he is, what he develops, what LB Dynamics and Opium AI are, and who co-founded them.',
      body: `<div class="intro">
<h1 class="rise">Frequently asked questions</h1>
<p class="lead">Short answers about Lawson Wren, LB Dynamics, and Opium AI.</p>
</div>
${faq(u).map(([q, a]) => `<section>
<h2>${q}</h2>
<div><p>${a}</p></div>
</section>`).join('\n')}`,
    },
  ];
};
