// Page copy. `u(path)` builds an internal link, `c` is site.config.mjs.
export const LB = 'LB Dynamics is an independent game development studio focused on developing video games, interactive experiences, and software across multiple platforms.';
export const OP = 'Opium AI is an independent artificial intelligence research and development project focused on developing, training, and evaluating language models.';
const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const faq = u => [
  ['What is LB Holdings?', 'LB Holdings is the shared name for two independent organizations co-founded by Lawson Wren and Brody Hill: LB Dynamics, a game development studio, and Opium AI, a language model project.'],
  ['Who is Lawson Wren?', `Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee. He is a co-founder of LB Dynamics, an independent game development studio, and Opium AI, an artificial intelligence research and development project. <a href="${u('/about/')}">His page</a> has a full biography.`],
  ['Where is Lawson Wren from?', 'Lawson Wren is from Bartlett, Tennessee, in the United States.'],
  ['What does Lawson Wren develop?', 'He develops software in two areas: games and interactive experiences through LB Dynamics, and language models through Opium AI. His fields are artificial intelligence, machine learning, language models, software engineering, and game development.'],
  ['What is LB Dynamics?', `${LB} Read more on the <a href="${u('/lb-dynamics/')}">LB Dynamics page</a>.`],
  ['What is Opium AI?', `${OP} Read more on the <a href="${u('/opium-ai/')}">Opium AI page</a>.`],
  ['Who co-founded LB Dynamics?', 'The co-founders of LB Dynamics are Lawson Wren and Brody Hill.'],
  ['Who co-founded Opium AI?', 'The co-founders of Opium AI are Lawson Wren and Brody Hill.'],
  ['Who is Brody Hill?', `Brody Hill is a co-founder of LB Dynamics and Opium AI, together with his brother, Lawson Wren. He is from Tennessee, and his birthday is October 28. Read more on <a href="${u('/brody-hill/')}">his page</a>.`],
  ['What does Opium AI research?', 'Opium AI works on language models: how to develop them, how to train them, and how to evaluate the results. Its models, training infrastructure, research, and datasets are confidential, so this site shares only general information, such as the size of the current model.'],
  ['Are LB Dynamics and Opium AI the same organization?', 'They are separate efforts with the same two co-founders, Lawson Wren and Brody Hill. LB Dynamics makes games, interactive experiences, and software. Opium AI develops, trains, and evaluates language models.'],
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
      title: 'LB Holdings | LB Dynamics and Opium AI',
      desc: 'LB Holdings is the home of LB Dynamics, a game development studio, and Opium AI, a language model project, co-founded by Lawson Wren and Brody Hill.',
      body: `<div class="intro">
<h1 class="rise">LB Holdings</h1>
<p class="lead">LB Holdings is the home of two independent organizations: <a href="${u('/lb-dynamics/')}">LB Dynamics</a>, which makes games, and <a href="${u('/opium-ai/')}">Opium AI</a>, which develops language models. Both were co-founded by brothers Lawson Wren and Brody Hill.</p>
</div>
<section class="wide" aria-labelledby="orgs">
<h2 id="orgs">Two organizations</h2>
<svg class="tie" viewBox="0 0 1200 90" role="img" aria-label="Diagram: LB Holdings connects to LB Dynamics and to Opium AI"><path d="M600 8C600 60 300 30 300 82M600 8C600 60 900 30 900 82"/><circle cx="600" cy="8" r="6"/><circle cx="300" cy="82" r="5"/><circle cx="900" cy="82" r="5"/></svg>
${orgs}
</section>
<section class="wide" aria-labelledby="founders">
<h2 id="founders">The co-founders</h2>
<div class="orgs">
<article><h3><a href="${u('/about/')}">Lawson Wren</a></h3><p>Software developer and technology entrepreneur from Bartlett, Tennessee. Co-founder of LB Dynamics and Opium AI.</p></article>
<article><h3><a href="${u('/brody-hill/')}">Brody Hill</a></h3><p>Co-founder of LB Dynamics and Opium AI, from Tennessee. Works on games, design, AI, and the business side.</p></article>
</div>
</section>
<section aria-labelledby="work">
<h2 id="work">What is happening now</h2>
<div><p>Opium AI is training and testing a small language model. LB Dynamics has not announced any titles on this site yet.</p>
<p>The <a href="${u('/projects/')}">projects page</a> lists what is public, <a href="${u('/updates/')}">development updates</a> records changes as they happen, and the <a href="${u('/faq/')}">FAQ</a> answers common questions directly.</p></div>
</section>`,
    },
    {
      path: '/about/', nav: 'Lawson Wren',
      title: 'Lawson Wren | Software Developer in Bartlett, Tennessee',
      desc: 'Biography of Lawson Wren, a software developer and entrepreneur from Bartlett, Tennessee, working in artificial intelligence and game development.',
      body: `<div class="intro">
<h1 class="rise">Lawson Wren</h1>
<p class="lead">Lawson Wren is a software developer and technology entrepreneur from Bartlett, Tennessee${c.showBirthday ? ', whose birthday is January 15' : ''}. He is a co-founder of LB Dynamics, an independent game development studio, and Opium AI, an emerging artificial intelligence research and development project. He co-founded both with his brother, <a href="${u('/brody-hill/')}">Brody Hill</a>.</p>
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
<div><p>This page is about the Lawson Wren from Bartlett, Tennessee, who co-founded LB Dynamics and Opium AI. Information about anyone else with the same name does not apply to him.</p></div>
</section>`,
    },
    {
      path: '/brody-hill/', nav: 'Brody Hill',
      title: 'Brody Hill | Co-founder of LB Dynamics and Opium AI',
      desc: 'Brody Hill, from Tennessee, is a co-founder of the game studio LB Dynamics and the language model project Opium AI with his brother, Lawson Wren.',
      body: `<div class="intro">
<h1 class="rise">Brody Hill</h1>
<p class="lead">Brody Hill is a co-founder of <a href="${u('/lb-dynamics/')}">LB Dynamics</a>, an independent game development studio, and <a href="${u('/opium-ai/')}">Opium AI</a>, an independent artificial intelligence project. He is from Tennessee and started both with his brother, <a href="${u('/about/')}">Lawson Wren</a>.</p>
</div>
<section aria-labelledby="does">
<h2 id="does">What Brody works on</h2>
<div><p>Both organizations are small, so his work covers the creative, technical, and business sides.</p>
<ul class="list">
<li><strong>Game development.</strong> Building and testing games at LB Dynamics.</li>
<li><strong>Design and art.</strong> Working on how a game looks, feels, and plays.</li>
<li><strong>AI and models.</strong> Helping develop and test language models at Opium AI.</li>
<li><strong>Business.</strong> Planning and running the two organizations alongside Lawson.</li>
</ul></div>
</section>
<section aria-labelledby="current">
<h2 id="current">Current work</h2>
<div><p>Opium AI is building a small language model that is still being trained and tested. LB Dynamics has not announced any titles on this site yet. News about both is posted in <a href="${u('/updates/')}">development updates</a>.</p></div>
</section>
<section aria-labelledby="brody-facts">
<h2 id="brody-facts">Profile</h2>
<dl class="facts glass">
<div><dt>Name</dt><dd>Brody Hill</dd></div>
<div><dt>Location</dt><dd>Tennessee, United States</dd></div>
<div><dt>Positions</dt><dd>Co-founder of LB Dynamics<br>Co-founder of Opium AI</dd></div>
<div><dt>Birthday</dt><dd>October 28</dd></div>
</dl>
</section>
<section aria-labelledby="which-brody">
<h2 id="which-brody">Is this the right Brody Hill?</h2>
<div><p>This page is about the Brody Hill from Tennessee who co-founded LB Dynamics and Opium AI with Lawson Wren. Information about anyone else with the same name does not apply to him.</p></div>
</section>`,
    },
    {
      path: '/lb-dynamics/', nav: 'LB Dynamics',
      title: 'LB Dynamics | Co-founded by Lawson Wren and Brody Hill',
      desc: 'LB Dynamics is an independent game development studio co-founded by Lawson Wren and Brody Hill. It develops games, interactive experiences, and software.',
      body: `<div class="intro">
<h1 class="rise">LB Dynamics</h1>
<p class="lead">${LB} It was co-founded by Lawson Wren and <a href="${u('/brody-hill/')}">Brody Hill</a>.</p>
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
<h2 id="founder">Who are the co-founders of LB Dynamics?</h2>
<div><p>The co-founders of LB Dynamics are <a href="${u('/about/')}">Lawson Wren</a>, a software developer from Bartlett, Tennessee, and his brother <a href="${u('/brody-hill/')}">Brody Hill</a>. They are also the co-founders of <a href="${u('/opium-ai/')}">Opium AI</a>, which is a separate project focused on language models.</p></div>
</section>
<section aria-labelledby="titles">
<h2 id="titles">Titles</h2>
<div><p>No titles are announced on this site yet. When one is ready to be shown here, it will be listed on the <a href="${u('/projects/')}">projects page</a> with its platform and status.</p></div>
</section>`,
    },
    {
      path: '/opium-ai/', nav: 'Opium AI',
      title: 'Opium AI | Co-founded by Lawson Wren and Brody Hill',
      desc: 'Opium AI is an independent AI project co-founded by Lawson Wren and Brody Hill that develops, trains, and evaluates language models.',
      body: `<div class="intro">
<h1 class="rise">Opium AI</h1>
<p class="lead">${OP} It was co-founded by Lawson Wren and <a href="${u('/brody-hill/')}">Brody Hill</a>.</p>
</div>
<section aria-labelledby="now">
<h2 id="now">What Opium AI is working on now</h2>
<div><p>Opium AI is currently building a small language model that can answer everyday questions and hold a simple conversation. It is still being trained and tested, and it is not available to the public yet.</p>
<p>News about it will be posted in <a href="${u('/updates/')}">development updates</a>.</p></div>
</section>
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
<div><p>Opium AI’s internal models, training infrastructure, research, datasets, and intellectual property are confidential. This site shares only what has been cleared for the public, such as the size of the current model and a few sample answers. Those are in <a href="${u('/updates/')}">development updates</a>.</p></div>
</section>
<section aria-labelledby="founder">
<h2 id="founder">Who are the co-founders of Opium AI?</h2>
<div><p>The co-founders of Opium AI are <a href="${u('/about/')}">Lawson Wren</a>, a software developer from Bartlett, Tennessee, and his brother <a href="${u('/brody-hill/')}">Brody Hill</a>. They are also the co-founders of the game studio <a href="${u('/lb-dynamics/')}">LB Dynamics</a>.</p></div>
</section>`,
    },
    {
      path: '/projects/', nav: 'Projects',
      title: 'Projects from LB Holdings: Games and Language Models',
      desc: 'The public project list for LB Holdings: game development at LB Dynamics, language model research at Opium AI, and this website.',
      body: `<div class="intro">
<h1 class="rise">Projects</h1>
<p class="lead">LB Holdings covers two ongoing efforts, plus this website. Each entry says what it is and how much of it is public.</p>
</div>
<section aria-labelledby="games">
<h2 id="games">Games at LB Dynamics</h2>
<div><p>Video games, interactive experiences, and software for multiple platforms, developed by the independent studio co-founded by Lawson Wren and Brody Hill.</p>
<p><strong>Status:</strong> ongoing. No titles are announced on this site yet. <a href="${u('/lb-dynamics/')}">About LB Dynamics</a></p></div>
</section>
<section aria-labelledby="models">
<h2 id="models">Language models at Opium AI</h2>
<div><p>Research and development covering how language models are built, trained, and evaluated, at the project co-founded by Lawson Wren and Brody Hill.</p>
<p><strong>Status:</strong> in development. The current model has about 384 million parameters and has not been released. <a href="${u('/updates/')}">Read the update</a> or go to <a href="${u('/opium-ai/')}">About Opium AI</a>.</p></div>
</section>
<section aria-labelledby="site">
<h2 id="site">This website</h2>
<div><p>A static site of plain HTML and CSS, produced by a small build script and hosted on GitHub Pages. It sets no cookies, runs no analytics, and loads nothing from other servers.</p>
<p><strong>Status:</strong> public. Changes are recorded in <a href="${u('/updates/')}">development updates</a>.</p></div>
</section>`,
    },
    {
      path: '/updates/', nav: 'Updates',
      title: 'Development Updates from LB Holdings',
      desc: 'Dated, factual development updates from LB Holdings about LB Dynamics, Opium AI, and this website, including what will and will not be posted.',
      body: `<div class="intro">
<h1 class="rise">Development updates</h1>
<p class="lead">Dated notes on public work at LB Dynamics and Opium AI, newest first.</p>
</div>
<section aria-labelledby="rebrand">
<h2 id="rebrand">The site is now LB Holdings</h2>
<div><p><time datetime="2026-12-21">December 21, 2026</time></p>
<p>This site started as Lawson Wren’s own website. It now covers both co-founders and both organizations, so it has a shared name: LB Holdings. <a href="${u('/about/')}">Lawson Wren</a> and <a href="${u('/brody-hill/')}">Brody Hill</a> each have a page, and LB Dynamics and Opium AI keep their own names.</p></div>
</section>
<section aria-labelledby="models-in-progress">
<h2 id="models-in-progress">Opium AI is working on its own language models</h2>
<div><p><time datetime="2026-12-21">December 21, 2026</time></p>
<p>Opium AI, co-founded by Lawson Wren and Brody Hill, is developing its own language models. The current one has about 384 million parameters. It is still in development and has not been released.</p>
<p>Parameters are the numbers inside a model that change as it learns. Together they hold everything the model picks up about words, facts, and how sentences fit together. The largest AI systems have many billions of them, so 384 million is small. That is a deliberate place to start: a small model is quicker to test, easier to fix, and needs far less computing power to run.</p>
<h3>What it can answer today</h3>
<p>These are real questions put to the current model, with its answers exactly as it gave them. They were picked from a larger set because the model got them right.</p>
<ul class="list">
<li><strong>How do black holes form?</strong><br>“Black holes form when a massive star collapses under its own gravity.”</li>
<li><strong>What is DNA and what does it do?</strong><br>“DNA is the small blueprint that tells us about our family and ancestry. It’s made up of four chemical bases that are arranged in a special order, and this order determines our traits, like eye color or height.”</li>
<li><strong>What is a gene?</strong><br>“A gene is a small piece of DNA that codes for proteins.”</li>
<li><strong>What is insulin?</strong><br>“Insulin is a hormone that helps regulate blood sugar levels.”</li>
<li><strong>What is the immune system?</strong><br>“The immune system is the body’s natural defenses that help protect the body from infections and diseases.”</li>
<li><strong>What is photosynthesis?</strong><br>“Photosynthesis is the process by which plants make food from sunlight, water, and air.”</li>
<li><strong>What is a galaxy?</strong><br>“A galaxy is a massive collection of stars, gas and dust that are held together by gravity.”</li>
</ul>
<p>It does not get everything right. In the same session it also gave wrong answers to other questions, including some in science and history, and it can sound sure of itself when it is mistaken. Fixing that is a large part of the work ahead.</p>
<h3>What we think it could do</h3>
<p>These are goals for a model of this size, not finished features.</p>
<ul class="list">
<li><strong>Answer everyday questions.</strong> Short, clear explanations of common topics in science, history, and daily life.</li>
<li><strong>Hold a conversation.</strong> Keep track of what was just said and answer follow-up questions sensibly.</li>
<li><strong>Help with writing.</strong> Draft short passages, reword a sentence, or suggest ideas to start from.</li>
<li><strong>Work from text it is given.</strong> Read a passage and answer questions about it, which is more dependable than relying on memory.</li>
<li><strong>Run on ordinary computers.</strong> A model this small should not need a data center to be useful.</li>
</ul>
<p>We do not expect a model this size to match the largest AI systems at long reasoning, advanced math, or complicated programming. The aim is a small model that is useful for simple things and gets more reliable with each version.</p>
<h3>What comes next</h3>
<p>The next steps are more training, more testing, and fewer wrong answers. There is no release date yet. How the model is built, what it is trained on, and its internal test results stay private. When there is something people can try, it will be announced on this page. Until then, the <a href="${u('/opium-ai/')}">Opium AI page</a> explains what the project does.</p></div>
</section>
<section aria-labelledby="launch">
<h2 id="launch">This website goes public</h2>
<div><p><time datetime="${c.launched}">${niceDate(c.launched)}</time></p>
<p>Lawson Wren’s website is online. It brings his biography and descriptions of LB Dynamics and Opium AI together in one place, so there is a direct source for who he is and what each organization does.</p>
<p>The pages are plain HTML, so all of the text loads without JavaScript. There are no cookies, trackers, or third-party requests. The first version includes a <a href="${u('/about/')}">biography</a>, pages for <a href="${u('/lb-dynamics/')}">LB Dynamics</a> and <a href="${u('/opium-ai/')}">Opium AI</a>, a <a href="${u('/projects/')}">project list</a>, and an <a href="${u('/faq/')}">FAQ</a>.</p></div>
</section>
<section aria-labelledby="policy">
<h2 id="policy">What gets posted here</h2>
<div><p>Entries cover releases, announcements, progress that is ready to share, and meaningful changes to this site. Each one carries its date.</p>
<p>Opium AI’s confidential research and LB Dynamics’ unannounced work are not discussed here.</p></div>
</section>`,
    },
    {
      path: '/faq/', nav: 'FAQ',
      title: 'LB Holdings FAQ: LB Dynamics and Opium AI Questions',
      desc: 'Answers about LB Holdings, LB Dynamics, and Opium AI, and about their co-founders, Lawson Wren and Brody Hill of Tennessee.',
      body: `<div class="intro">
<h1 class="rise">Frequently asked questions</h1>
<p class="lead">Short answers about LB Holdings, its two organizations, and their co-founders.</p>
</div>
${faq(u).map(([q, a]) => `<section>
<h2>${q}</h2>
<div><p>${a}</p></div>
</section>`).join('\n')}`,
    },
  ];
};
