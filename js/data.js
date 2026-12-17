/* Structured TYCIA Foundation Portfolio, Incubation Pathway, People & Insights Data
   Grounded in: TYCIA Website Architecture Blueprint + tyciafoundation.org + mohitraj.info */

window.TYCIA_DATA = {
  themes: [
    {
      id: "conflict",
      num: "01",
      title: "Reimagining Regions of Conflict",
      subtitle: "Locally rooted enterprise incubation, proximate leadership and economic resilience in conflict-affected regions.",
      challenge: "Communities living along the Line of Control in North Kashmir navigate decades of instability, surveillance, restricted market access, and generational trauma. Conventional relief programmes rarely transfer capital or ownership to local youth and women.",
      approach: "TYCIA backs proximate youth and women leaders in border villages with catalytic capital, three-stage enterprise training (startup, scale-up, sustainability), embedded mental health support, and market linkages—building locally owned enterprises that institutions can adopt.",
      evidence: "8,000+ border-village residents reached and 200+ locally owned enterprises launched across Jammu & Kashmir since 2021, alongside formal government recognition.",
      heroImage: "assets/img/jazba-cover.jpg",
      leaderQuote: {
        quote: "When young people in border villages hold capital, enterprise skills, and psychological support together, livelihood ceases to be aid—it becomes agency.",
        author: "Project Jazba Field Collective",
        role: "North Kashmir Border Villages"
      }
    },
    {
      id: "education",
      num: "02",
      title: "Reimagining Education",
      subtitle: "Contextualised educational models designed around the contexts, needs and aspirations of learners.",
      challenge: "Children from migrant families, tribal hamlets, rural mountain regions, and low-income urban schools are frequently excluded by rigid curricula, language barriers, digital divides, and gender gaps in STEM.",
      approach: "Rather than imposing a single curriculum, TYCIA incubates and partners on context-first learning models: condensed bridge schools for out-of-school children, girls' STEM mentorship and scholarships, Korku mother-tongue resources, and rural smart classrooms.",
      evidence: "6,000+ students served across 42 replicated Pathshala bridge schools over 16+ years; 170+ young women supported in Delhi government school STEM streams; 80+ students and 7 teachers equipped across 7 smart classrooms in Uttarakhand.",
      heroImage: "assets/img/pathshala-cover.jpg",
      leaderQuote: {
        quote: "I enrolled in Pathshala having never stepped inside a school. Today, as a finance graduate leading Finance & Administration at TYCIA, I help keep the same doors open for others.",
        author: "Pathshala First-Cohort Alumnus",
        role: "Finance & Administration Head, TYCIA Foundation"
      }
    },
    {
      id: "youth",
      num: "03",
      title: "Reimagining Youth Leadership",
      subtitle: "Programmes that develop young people's leadership, agency, perspective and capacity to act.",
      challenge: "Young people from marginalised and minority communities rarely gain access to spaces for cross-cultural leadership, field immersion, and peer solidarity needed to design solutions in their own contexts.",
      approach: "Through cross-border leadership cohorts and immersive rural journeys in central India, TYCIA nurtures critical reflection, community grounding, and ethical leadership among emerging changemakers.",
      evidence: "Minority youth leaders from nine countries convened through Leadership Collective, alongside Satpura Forest immersion cohorts under Pagdandi Yatra.",
      heroImage: "assets/img/pagdandi-1.jpg",
      leaderQuote: {
        quote: "Leadership begins when young people closest to structural exclusion are trusted to examine systems directly and build collective responses.",
        author: "Youth Leadership Cohort",
        role: "India & Cross-Regional Network"
      }
    },
    {
      id: "criminal-justice",
      num: "04",
      title: "Reimagining Criminal Justice",
      subtitle: "Prison reform, rehabilitation and reintegration designed with people who carry lived experience.",
      challenge: "Indian prisons face severe overcrowding, legal backlogs, social stigma upon release, and a lack of structured educational, mental health, or reintegration pathways—leaving both incarcerated individuals and justice systems trapped.",
      approach: "Co-created with justice practitioners and led by people with lived experience of incarceration, TYCIA incubates prison-reform fellowships, contextualised prison schools, preventive gender curricula, legal aid, and post-release helplines.",
      evidence: "11,500+ incarcerated and formerly incarcerated individuals reached across North India since 2017; 3,200+ men and boys engaged through Project Unlearn's 45-hour curriculum; Ashoka Fellow and Obama Scholar recognition.",
      heroImage: "assets/img/second-chance-cover.jpg",
      leaderQuote: {
        quote: "Rehabilitation cannot be designed from outside prison walls alone. When former prisoners lead the models, prisons become spaces of learning, accountability, and second chances.",
        author: "Second Chance Fellowship Collective",
        role: "North India Prison Reform Network"
      }
    }
  ],

  initiatives: [
    {
      id: "project-jazba",
      name: "Project Jazba",
      theme: "conflict",
      themeLabel: "Reimagining Regions of Conflict",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "Jammu & Kashmir",
      year: "2021–Present",
      leaders: "Mohit Raj & Saanchi Marwaha with North Kashmir village youth & women leaders",
      summary: "Locally rooted enterprise incubation, mental health support, and market linkages for youth and women along the Line of Control.",
      challenge: "Communities living along the Line of Control in North Kashmir face generational trauma, heavy surveillance, geographic isolation, and scarce formal employment.",
      idea: "Identify young people and women ready to lead change inside their own villages and equip them to build dignified, locally owned rural enterprises.",
      tyciaRole: "Co-founded the initiative; designed the three-stage enterprise curriculum, deployed catalytic direct capital, integrated mental health care, and brokered institutional and market linkages.",
      journey: [
        "2021: Co-founded by Mohit Raj and Saanchi Marwaha in border villages of North Kashmir.",
        "2022–2023: Expanded three-stage incubation (startup, scale-up, sustainability) alongside psychosocial support.",
        "2024–2026: Reached 8,000+ border residents and 200+ local enterprises with formal government recognition and national media coverage."
      ],
      model: "Four-pillar model pairing direct capital grants with startup/scale-up/sustainability enterprise coaching, trauma-informed mental health support, and regional market connections—designed for adoption by state programmes.",
      impact: [
        { metric: "8,000+", label: "Border-village residents impacted (Kupwara / North Kashmir, 2021–2026)" },
        { metric: "200+", label: "Locally owned micro-enterprises launched by youth & women" },
        { metric: "3 Stages", label: "Structured enterprise support: startup, scale-up & sustainability" }
      ],
      partnerships: "Supported alongside institutional enterprise partners (incl. SIDBI Swavalamban engagements) and local village institutions.",
      image: "assets/img/jazba-cover.jpg",
      imageAlt: "Kashmiri entrepreneur standing beside Jazba Cafe in Bungus Valley, North Kashmir",
      externalUrl: "https://www.projectjazba.com/",
      externalLabel: "Visit Project Jazba microsite",
      featuredHome: true
    },
    {
      id: "second-chance",
      name: "Second Chance Fellowship",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "North India",
      year: "2017–Present",
      leaders: "Mohit Raj & Sudhir Yadav, IPS (ex-Director General, Delhi Prisons), with lived-experience fellows",
      summary: "An incubator for prison reformation models built by people with lived experience of incarceration.",
      challenge: "Correctional systems rarely equip incarcerated or formerly incarcerated people with agency to redesign rehabilitation, leaving high recidivism and stigma unaddressed.",
      idea: "Back former prisoners as social entrepreneurs and system builders to create schools, legal aid desks, helplines, and resource hubs inside and beyond prisons.",
      tyciaRole: "Co-founded and incubated the fellowship; built institutional partnerships with state prison administrations, curriculum design, M&E, and leadership fellowships.",
      journey: [
        "2017: Co-founded by Mohit Raj and Sudhir Yadav, IPS across Delhi prisons.",
        "2018–2020: Expanded into multi-state prison schools, legal empowerment, and post-release support hubs.",
        "2021–2022: Work recognised globally via Ashoka Fellowship and Columbia University Obama Scholars Program."
      ],
      model: "Incubator supporting lived-experience fellows through stipends, prison-system navigation, evidence-based rehabilitation design, and replication across North India.",
      impact: [
        { metric: "11,500+", label: "Incarcerated & formerly incarcerated individuals reached across multiple Indian states (since 2017)" },
        { metric: "2 Global Honors", label: "Work recognised via Ashoka Fellowship (2021) & Obama Scholars Program (2021–22)" },
        { metric: "Multi-State", label: "Operated in partnership with state prison administrations across North India" }
      ],
      partnerships: "Delhi Prisons Administration and state correctional departments across North India.",
      image: "assets/img/second-chance-cover.jpg",
      imageAlt: "Prison library inside Tihar Jail with book open to Ahimsa and inmates reading",
      externalUrl: "https://www.projectsecondchance.in/",
      externalLabel: "Visit Project Second Chance",
      featuredHome: true,
      cjPrimary: true
    },
    {
      id: "unlearn",
      name: "Unlearn",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "North India",
      year: "2018–Present",
      leaders: "TYCIA Criminal Justice & Gender Research Team",
      summary: "Research-backed 45-hour curriculum and diagnostic tool interrupting sexual harm by engaging men and boys.",
      challenge: "Approaches to sexual violence focus almost exclusively on post-crime punishment rather than addressing the underlying gender beliefs, masculinity norms, and consent deficits driving harm.",
      idea: "Treat prevention as a design challenge grounded in empirical research—helping men and boys locate, examine, and transform their gender belief systems.",
      tyciaRole: "Conducted the foundational 300-person study; authored the 45-hour curriculum and diagnostic tool; delivered cohorts in prisons and urban communities.",
      journey: [
        "2018: Emerged from an in-depth study of 300 incarcerated men accused of crimes against women.",
        "2019–2020: Developed 45-hour curriculum + diagnostic tool; won Swedish Institute Gender Leader Lab Award & ILSS Award.",
        "2021–Present: Scaled across North India prison and urban community cohorts."
      ],
      model: "45-hour structured facilitation paired with a pre/post diagnostic tool assessing shifts in consent, masculinity, power, addiction management, and civics.",
      impact: [
        { metric: "3,200+", label: "Men & boys engaged across North India prisons and urban communities (since 2018)" },
        { metric: "300 Men", label: "Foundational empirical study shaping the programme design" },
        { metric: "45 Hours", label: "Evidence-informed curriculum plus gender-belief diagnostic tool" }
      ],
      partnerships: "Recognised by Swedish Institute Gender Leader Lab and India Leaders for Social Sector (ILSS).",
      image: "assets/img/unlearn-cover.jpg",
      imageAlt: "Participant writing reflective response during a Project Unlearn workshop",
      externalUrl: "https://www.projectunlearn.in/",
      externalLabel: "Visit projectunlearn.in",
      featuredHome: true,
      cjPrimary: true
    },
    {
      id: "pathshala",
      name: "Pathshala",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Founded by TYCIA",
      stage: "Independent / Alumni",
      geography: "Delhi",
      year: "2010–Present",
      leaders: "Mohit Raj & Saanchi Marwaha with Pathshala alumni educators",
      summary: "TYCIA's founding bridge-learning model enabling out-of-school migrant children to enter age-appropriate grades.",
      challenge: "Children who miss early schooling due to seasonal migration or urban poverty are pushed out permanently by rigid age-grade systems.",
      idea: "Condense foundational literacy and numeracy into a stigma-free bridge curriculum that prepares children to rejoin mainstream schools at age-appropriate levels.",
      tyciaRole: "TYCIA's very first initiative (2010); designed the bridge pedagogy, community centres, and government-adaptable replication playbook.",
      journey: [
        "2010: Launched in Dwarka, New Delhi by Mohit Raj and Saanchi Marwaha.",
        "2013–2014: Child rights framework strengthened under AIF William J. Clinton Fellowship.",
        "2010–2026: Operational 16+ years, informing 42 replicated bridge schools."
      ],
      model: "Community-anchored learning centres offering condensed literacy/numeracy, experiential learning, and mainstream school transition tracking.",
      impact: [
        { metric: "6,000+", label: "Students reached across Delhi & replication sites (2010–2026)" },
        { metric: "42", label: "Replicated bridge schools informed by the model" },
        { metric: "16+ Years", label: "Continuous operation since TYCIA's 2010 origin" }
      ],
      partnerships: "American India Foundation (William J. Clinton Fellowship) and local Delhi community networks.",
      image: "assets/img/pathshala-cover.jpg",
      imageAlt: "Mohit Raj and Saanchi Marwaha celebrating with Pathshala students in Delhi",
      externalUrl: "https://www.instagram.com/pathshala.tycia/",
      externalLabel: "Follow @pathshala.tycia on Instagram",
      featuredHome: true
    },
    {
      id: "wings-for-her",
      name: "Wings for HER – STEM",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Delhi",
      year: "2022–Present",
      leaders: "TYCIA Education & Gender Equity Team (launched as Unnati)",
      summary: "Academic mentoring, life skills, career guidance, and tertiary scholarships for girls in Delhi government school STEM streams.",
      challenge: "Adolescent girls opting for Grades 10–12 Physics, Chemistry, and Mathematics in government schools often lack private tutoring, peer encouragement, and tertiary transition financing.",
      idea: "Pair targeted academic prep and stress/time-management coaching with career exposure and a Grade 12 completion scholarship.",
      tyciaRole: "Program design, school partnerships, volunteer/mentor coordination, learning materials, and transition scholarships.",
      journey: [
        "Apr 2022: Launched in Delhi government schools (originally titled Unnati) with 170 female STEM students.",
        "2023–2026: Evolving under Wings for HER – STEM with dedicated external channel mapping underway."
      ],
      model: "Need-based STEM prep sessions, life-skills workshops, mentorship, and one-time tertiary transition scholarship upon completing Grade 12.",
      impact: [
        { metric: "170+", label: "Female STEM students supported in Grades 10–12 (Delhi govt. schools, initial cohort 2022–23)" },
        { metric: "Grades 10–12", label: "Sustained bridge from secondary science track to tertiary education" }
      ],
      partnerships: "Delhi Government school networks.",
      image: "assets/img/unnati-1.jpg",
      imageAlt: "Mentor guiding a female STEM student in a Delhi government school classroom",
      externalUrl: "https://tyciafoundation.org/unnati.html",
      externalLabel: "Visit Unnati (Wings for HER) page",
      featuredHome: true
    },
    {
      id: "1000-and-you",
      name: "1000 & You",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Enabled / supported",
      stage: "Concluded / Legacy",
      geography: "Madhya Pradesh",
      year: "2018–2023",
      leaders: "Pramila Chauhan & Tousif Alishah with Korku tribal community educators",
      summary: "Tribal education initiative supporting Korku children's schooling and mother-tongue Korku–Hindi bridge learning.",
      challenge: "Children from the Korku tribe in Madhya Pradesh face acute linguistic barriers in Hindi-medium schools, driving early dropouts—especially among girls.",
      idea: "Equip local Korku educators and build a Korku–Hindi–Korku dictionary to make foundational schooling culturally and linguistically accessible.",
      tyciaRole: "Backed community-led educators (including Co-Lead Pramila Chauhan), field operations, and learning material development.",
      journey: [
        "2018: Tribal rights and education groundwork initiated with Korku communities in Madhya Pradesh.",
        "2019–2023: Developed Korku–Hindi–Korku dictionary and school mainstreaming drives (current status under verification)."
      ],
      model: "Community-rooted bilingual bridge learning and household outreach to mainstream out-of-school Korku children.",
      impact: [
        { metric: "Korku–Hindi", label: "Bilingual dictionary authored by Korku Co-Lead Pramila Chauhan" },
        { metric: "Madhya Pradesh", label: "Focused on out-of-school Korku tribal children & girls' retention" }
      ],
      partnerships: "Korku community leaders in Madhya Pradesh.",
      image: "assets/img/korku-1.jpg",
      imageAlt: "Children from the Korku community engaged in learning sessions",
      externalUrl: "https://tyciafoundation.org/education.html",
      externalLabel: "View legacy archive on tyciafoundation.org",
      featuredHome: false
    },
    {
      id: "sage-school",
      name: "SAGE School",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Current Portfolio",
      leaders: "SAGE School Leadership Team (profile details being verified)",
      summary: "Contextualised school initiative within TYCIA's Reimagining Education portfolio.",
      challenge: "Conventional schooling models rarely adapt pedagogy and community engagement to local learners' realities.",
      idea: "Build a learner-centred educational model anchored in community context and long-term capability.",
      tyciaRole: "Institutional incubation, model shaping, and ecosystem support.",
      journey: [
        "Included in TYCIA's 2026 Revised Portfolio Taxonomy under Reimagining Education (external microsite/social link to be mapped)."
      ],
      model: "Contextualised school model; full verified metrics and external microsite links pending final team mapping.",
      impact: [
        { metric: "Portfolio", label: "Part of TYCIA's 5-initiative Reimagining Education cluster (2026 taxonomy)" }
      ],
      partnerships: "Education partners (link mapping in progress).",
      image: "assets/img/story-hero.jpg",
      imageAlt: "Students reading notebooks together in a community learning space",
      externalUrl: "https://tyciafoundation.org/education.html",
      externalLabel: "Explore Education portfolio",
      featuredHome: false
    },
    {
      id: "apv",
      name: "APV",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Partnered / implemented",
      stage: "Concluded / Legacy",
      geography: "Uttarakhand",
      year: "2020–2021",
      leaders: "APV School Educators & TYCIA Education Team",
      summary: "Rural Uttarakhand school partnership installing 7 smart classrooms and training teachers (Digital Mountains).",
      challenge: "Rural mountain schools faced prolonged pandemic learning loss and scarce access to digital research tools.",
      idea: "Turn APV School into a regional hub of technology-enabled learning through classroom hardware and teacher capacity building.",
      tyciaRole: "Partnered with APV School (via Project Digital Mountains, Jan 2020–Dec 2021) to install 7 smart classrooms and train 7 teachers.",
      journey: [
        "Jan 2020: Digital Mountains partnership initiated with APV School in rural Uttarakhand.",
        "Dec 2021: Completed installation of 7 smart classrooms equipped with projectors, smart boards, laptops, and tablets."
      ],
      model: "School-level digital infrastructure + hands-on teacher training + student digital research projects (acronym APV retained as supplied pending expansion confirmation).",
      impact: [
        { metric: "80+ Students", label: "Rural Uttarakhand learners reached (Jan 2020–Dec 2021)" },
        { metric: "7 Classrooms", label: "Smart classrooms equipped & 7 teachers trained" }
      ],
      partnerships: "APV School, Uttarakhand.",
      image: "assets/img/digital-mount-1.jpg",
      imageAlt: "Students using smart classroom technology in rural Uttarakhand",
      externalUrl: "https://tyciafoundation.org/digital-mount.html",
      externalLabel: "Visit Digital Mountains page",
      featuredHome: false
    },
    {
      id: "leadership-collective",
      name: "Leadership Collective",
      theme: "youth",
      themeLabel: "Reimagining Youth Leadership",
      relationship: "Partnered / implemented",
      stage: "Alumni / Independent",
      geography: "Delhi",
      year: "Cross-Regional",
      leaders: "TYCIA Youth Leadership Team & Cohort Alumni",
      summary: "Leadership programme hosted in India for minority youth from nine countries.",
      challenge: "Young minority changemakers across Asia and conflict-affected regions often lack cross-border peer networks and leadership training.",
      idea: "Convene diverse youth cohorts in India for intensive leadership, dialogue, and civic action design.",
      tyciaRole: "Programme hosting, facilitation, alumni solidarity (including emergency support for displaced Afghan alumni).",
      journey: [
        "Hosted cross-regional minority youth cohorts representing 9 countries in India.",
        "Supported alumni community during crises, including displaced Afghan cohort members."
      ],
      model: "Cohort-based residential leadership, peer exchange, and alumni solidarity network.",
      impact: [
        { metric: "9 Countries", label: "Minority youth leaders convened in India" },
        { metric: "Alumni Network", label: "Ongoing solidarity across displaced & regional alumni" }
      ],
      partnerships: "Regional youth and fellowship partners (partner & alumni links under verification).",
      image: "assets/img/youth-1.jpg",
      imageAlt: "Youth leaders engaged in collaborative workshop dialogue",
      externalUrl: "https://tyciafoundation.org/youth-leadership.html",
      externalLabel: "View youth leadership archive",
      featuredHome: true
    },
    {
      id: "pagdandi-yatra",
      name: "Pagdandi Yatra",
      theme: "youth",
      themeLabel: "Reimagining Youth Leadership",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Madhya Pradesh",
      year: "Ongoing Review",
      leaders: "TYCIA Youth & Tribal Immersion Facilitators",
      summary: "Self-discovery and rural immersion journey set in the Satpura Forest, Madhya Pradesh.",
      challenge: "Urban and emerging young leaders are often disconnected from rural ecosystems, tribal knowledge, and grassroots realities.",
      idea: "Design an experiential walking and forest-immersion yatra where youth learn directly alongside Satpura communities.",
      tyciaRole: "Designed and facilitated the Satpura rural immersion curriculum and community host partnerships.",
      journey: [
        "Established in the Satpura Forest region of Madhya Pradesh alongside TYCIA's tribal community relationships."
      ],
      model: "Experiential rural immersion, community dialogue, and reflective leadership practice.",
      impact: [
        { metric: "Satpura Forest", label: "Immersive rural leadership cohorts in Madhya Pradesh" }
      ],
      partnerships: "Local Satpura forest communities (current cohort calendar under validation).",
      image: "assets/img/pagdandi-1.jpg",
      imageAlt: "Youth participants walking together during Pagdandi Yatra in Satpura Forest",
      externalUrl: "https://tyciafoundation.org/youth-leadership.html",
      externalLabel: "View youth leadership archive",
      featuredHome: false
    },
    {
      id: "kunji",
      name: "Kunji",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Delhi",
      year: "Post-Release Support",
      leaders: "TYCIA Criminal Justice Team & Reintegration Counsellors",
      summary: "Rehabilitation helpline connecting recently released inmates to housing, legal, identity, and livelihood resources.",
      challenge: "The days immediately following release from prison are the highest-risk window for homelessness, stigma, and re-offending.",
      idea: "Operate a dedicated helpline linking released individuals quickly to verified support networks.",
      tyciaRole: "Designed, staffed, and maintained the rehabilitation hotline and referral directory.",
      journey: [
        "Launched alongside Project Second Chance across Delhi NCR to bridge post-release isolation."
      ],
      model: "Direct telephonic helpline + case referral network across legal aid, IDs, shelter, and employment.",
      impact: [
        { metric: "Delhi NCR", label: "Dedicated post-release rehabilitation helpline & referral bridge" }
      ],
      partnerships: "Prison welfare officers and civil society reintegration partners.",
      image: "assets/img/prison-school.jpg",
      imageAlt: "Prison rehabilitation and education support session",
      externalUrl: "https://tyciafoundation.org/criminal-justice.html",
      externalLabel: "View Criminal Justice archive",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "blps",
      name: "Better Life Prison School (BLPS)",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "Delhi",
      year: "2017–Present",
      leaders: "TYCIA & Project Second Chance Prison Educators (incl. Gauri Sharma & Eleena George)",
      summary: "Contextualised literacy and academic learning centres inside prisons in Delhi (incl. Tihar Jail No. 5) and Gurugram.",
      challenge: "Adult and young inmates frequently lack basic literacy or formal education certificates needed to rebuild life after release.",
      idea: "Build dignified, peer-assisted prison classrooms tailored to incarcerated learners' pace and goals.",
      tyciaRole: "Curriculum generation, educator deployment, classroom operations, and prison-administration coordination.",
      journey: [
        "Established inside Tihar Jail (including Jail No. 5) and Gurugram correctional facilities."
      ],
      model: "In-prison school classrooms delivering foundational literacy, open-schooling exam prep, and life skills.",
      impact: [
        { metric: "Delhi & Gurugram", label: "Active prison school classrooms including Tihar Jail No. 5" }
      ],
      partnerships: "Delhi Prisons (Tihar) and Haryana Prisons (Gurugram) via Project Second Chance.",
      image: "assets/img/prison-school.jpg",
      imageAlt: "Classroom session inside Better Life Prison School",
      externalUrl: "https://www.projectsecondchance.in/",
      externalLabel: "Explore via Project Second Chance",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "project-rihai",
      name: "Project Rihai",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Strengthening",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Project Second Chance Fellows & Legal Aid Team",
      summary: "Bail, legal-aid, and release facilitation within the Project Second Chance criminal justice ecosystem.",
      challenge: "Thousands of undertrial prisoners remain incarcerated solely because they cannot navigate bail procedures or legal representation.",
      idea: "Connect undertrial inmates and families with structured legal aid and release pathways.",
      tyciaRole: "Incubated inside the Second Chance criminal justice portfolio with institutional backing and systems support.",
      journey: [
        "Integrated within Project Second Chance's prison-reform ecosystem."
      ],
      model: "Legal empowerment, family liaison, and bail/release coordination.",
      impact: [
        { metric: "Legal Aid", label: "Part of Project Second Chance's 11,500+ justice reach" }
      ],
      partnerships: "Project Second Chance network and legal aid practitioners.",
      image: "assets/img/second-chance-cover.jpg",
      imageAlt: "Reading and legal literacy resources inside correctional library",
      externalUrl: "https://www.rihaai.org/",
      externalLabel: "Visit rihaai.org",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "alt",
      name: "ALT",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Criminal Justice Innovators (TYCIA Portfolio)",
      summary: "Alternative justice and reform intervention grouped under TYCIA's Reimagining Criminal Justice portfolio.",
      challenge: "Conventional correctional practices rarely experiment with alternative restorative pathways.",
      idea: "Incubate targeted, practical prison-reform interventions led by practitioners close to the system.",
      tyciaRole: "Incubation, institutional anchor, and ecosystem mentoring (detailed public indicators being compiled).",
      journey: [
        "Mapped under 'Other prison reform initiatives' in TYCIA's 2026 Revised Portfolio Taxonomy."
      ],
      model: "Targeted justice-system pilot integrated with TYCIA's criminal justice ecosystem.",
      impact: [
        { metric: "Justice Cluster", label: "Grouped under TYCIA's 7-initiative Criminal Justice portfolio" }
      ],
      partnerships: "Project Second Chance ecosystem.",
      image: "assets/img/second-chance-cover.jpg",
      imageAlt: "Criminal justice reform environment",
      externalUrl: "https://tyciafoundation.org/criminal-justice.html",
      externalLabel: "Explore Criminal Justice hub",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "eco-reform",
      name: "Eco Reform",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Criminal Justice & Sustainability Practitioners",
      summary: "Environmental and green-skills reform intervention within TYCIA's prison-reform ecosystem.",
      challenge: "Incarcerated populations have minimal exposure to green livelihoods and environmental stewardship inside correctional settings.",
      idea: "Pair prison rehabilitation with ecological practice and sustainable skill building.",
      tyciaRole: "Incubation support and prison-system integration under the Criminal Justice theme.",
      journey: [
        "Mapped under 'Other prison reform initiatives' in TYCIA's 2026 Revised Portfolio Taxonomy."
      ],
      model: "Prison-based ecological and rehabilitation intervention.",
      impact: [
        { metric: "Justice Cluster", label: "Part of TYCIA's prison-reform innovation pipeline" }
      ],
      partnerships: "Project Second Chance ecosystem.",
      image: "assets/img/unlearn-cover.jpg",
      imageAlt: "Workshop and skill session under criminal justice portfolio",
      externalUrl: "https://www.ecorform.org/",
      externalLabel: "Visit ecorform.org",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "social-farm",
      name: "Social Farm",
      theme: "legacy",
      themeLabel: "Legacy & Institutional Learnings",
      relationship: "Legacy / concluded",
      stage: "Concluded / Legacy",
      geography: "Madhya Pradesh",
      year: "2015 (Concluded)",
      leaders: "Mohit Raj & Korku Tribal Farmers Collective",
      summary: "Collective farming and contract-market venture with 400+ Korku tribal farmers—later concluded after climate-induced crop failure.",
      challenge: "Small and marginal Korku farmers in the Satpura forests were structurally excluded from fair agricultural markets and forced to sell individually at distress prices.",
      idea: "Combine collective farming, aggregation, and transport with pre-arranged contract buyers.",
      tyciaRole: "Founded and piloted the collective market model, organising transport and buyer contracts while prioritising farmer agency.",
      journey: [
        "2015: Launched in Satpura forests with 400+ Korku tribal farmers.",
        "Achieved collective sale of 1 million+ kg of onions, raising participating farmers' incomes by 30%+.",
        "Later shelved after a severe climate-induced crop failure—shaping TYCIA's commitment to climate-resilient livelihood design."
      ],
      model: "Collective agricultural aggregation; preserved transparently in TYCIA's legacy archive as a foundational lesson on climate risk.",
      impact: [
        { metric: "1M+ kg", label: "Onions collectively sold by Korku farmers (2015)" },
        { metric: "+30%", label: "Income increase prior to climate-induced crop failure" },
        { metric: "400+ Farmers", label: "Korku tribal households engaged in Satpura, MP" }
      ],
      partnerships: "Korku farmer collectives and agricultural contract buyers.",
      image: "assets/img/social-farm-cover.png",
      imageAlt: "Agricultural fieldwork in the Satpura forests, Madhya Pradesh",
      externalUrl: "https://tyciafoundation.org/livelihoods.html",
      externalLabel: "Visit Livelihoods archive",
      featuredHome: false
    },
    {
      id: "disaster-relief",
      name: "COVID-19 & Disaster Relief Collection",
      theme: "legacy",
      themeLabel: "Legacy & Institutional Learnings",
      relationship: "Legacy / concluded",
      stage: "Concluded / Legacy",
      geography: "Delhi",
      year: "2015 / 2020–21 / 2023",
      leaders: "TYCIA Frontline & Crisis Response Teams",
      summary: "Legacy collection spanning 11 COVID-19 interventions (Oxygen Connect, Vaccine Express, Auto Ambulance, Samarth, Saksham) plus Nepal & Turkey–Syria relief.",
      challenge: "Acute pandemic waves and major earthquakes created immediate life-and-livelihood emergencies requiring rapid grassroots logistics.",
      idea: "Mobilise local transport, medical oxygen, ration kits, street-vendor recovery, and cross-border relief operations.",
      tyciaRole: "Coordinated 11 COVID-19 relief initiatives across Delhi, rural India, and Srinagar (2020–21), alongside founder-led earthquake relief deployments in Nepal (2015) and the Turkey–Syria border (2023).",
      journey: [
        "2015: 3-month Nepal Earthquake rescue, relief & rehabilitation operation.",
        "2020–2021: Delivered Oxygen Connect, Vaccine Express, Ghar Ghar Doctor, Auto Ambulance, Shav Vahaan, Psychosocial Support, Samarth & Saksham; COVID Warrior Finalist.",
        "2023: 2-month cross-border humanitarian coordination at the Turkey–Syria border."
      ],
      model: "Rapid emergency deployment and post-crisis livelihood rehabilitation; archived as a legacy crisis collection rather than a current flagship.",
      impact: [
        { metric: "11", label: "Pandemic response initiatives deployed across health, oxygen, transport & livelihoods (2020–21)" },
        { metric: "2 Earthquakes", label: "Nepal (2015, 3 months) & Turkey–Syria border (2023, 2 months) humanitarian missions" }
      ],
      partnerships: "ATE Chandra Foundation / The Better India (COVID Warrior Finalist), hospital frontliners, Sahayeta Nepal (USA).",
      image: "assets/img/livelihood-1.jpg",
      imageAlt: "Community relief and livelihood recovery outreach",
      externalUrl: "https://tyciafoundation.org/disaster-releif.html",
      externalLabel: "View legacy crisis archive",
      featuredHome: false
    },
    {
      id: "fundable",
      name: "Fundable Inc. (US 501(c)(3))",
      theme: "legacy",
      themeLabel: "Ecosystem & Sister Platform",
      relationship: "Alumni / independent",
      stage: "Independent / Alumni",
      geography: "US–India",
      year: "2022–Present",
      leaders: "Tabish Bilal, Lindsay Saligman & Mohit Raj (Co-Founders)",
      summary: "Independent U.S. 501(c)(3) trust-based giving platform enabling direct peer-to-peer transfers between the Global North and Global South.",
      challenge: "International philanthropy often loses resources in multi-layered intermediaries while overlooking grassroots communities.",
      idea: "Build a technology-enabled trust infrastructure embedding verification, transparency, and donor–recipient continuity.",
      tyciaRole: "Co-founded by TYCIA co-founder Mohit Raj alongside TYCIA alumni/leads Tabish Bilal and Lindsay Saligman; operates as an independent sister philanthropic platform.",
      journey: [
        "2022: Co-founded as a US 501(c)(3) nonprofit and trust-giving platform.",
        "2023–2026: Reached 4,000+ individuals and families; represented at global forums including Indiaspora Abu Dhabi."
      ],
      model: "Direct peer-to-peer wealth transfers informed by behavioral economics and relational verification.",
      impact: [
        { metric: "4,000+", label: "Individuals and families reached through US–India direct transfers (since 2022)" },
        { metric: "US 501(c)(3)", label: "Independent cross-border philanthropic infrastructure" }
      ],
      partnerships: "Represented at Indiaspora Abu Dhabi and global diaspora giving networks.",
      image: "assets/img/fundable-cover.jpg",
      imageAlt: "Girls smiling outside a village home in rural India (Ambada village story)",
      externalUrl: "https://www.fundableusa.org/",
      externalLabel: "Visit fundableusa.org",
      featuredHome: false
    }
  ],

  incubationStages: [
    {
      num: "01",
      title: "Discover",
      subtitle: "Identify proximate leaders & community assets",
      what: "We look for people already embedded in the challenge—former prisoners, rural youth, Korku educators, or border-village women—who possess contextual insight and commitment rather than polished pitch decks.",
      examples: "Identifying Korku community leader Pramila Chauhan for bilingual education; partnering with youth along North Kashmir's Line of Control."
    },
    {
      num: "02",
      title: "Listen & co-design",
      subtitle: "Validate the problem & build relational trust",
      what: "Before writing a programme plan, we spend months listening on the ground, conducting empirical diagnostics, and validating what communities actually want changed.",
      examples: "Studying 300 incarcerated men before designing Project Unlearn; spending months across Kupwara border villages prior to Project Jazba."
    },
    {
      num: "03",
      title: "Shape the model",
      subtitle: "Define theory of change, delivery & financial logic",
      what: "Together with the founding leader, we translate lived insight into a clear operating model, curriculum or service blueprint, governance guardrails, and realistic unit economics.",
      examples: "Structuring Jazba's 3-stage enterprise progression; drafting Unlearn's 45-hour curriculum and diagnostic tool; building Pathshala's condensed bridge syllabus."
    },
    {
      num: "04",
      title: "Launch & resource",
      subtitle: "Provide catalytic capital & institutional backing",
      what: "Early initiatives rarely qualify for institutional CSR or foreign grants. TYCIA provides initial catalytic capital, legal/fiscal hosting, and a core team cushion so leaders can test safely.",
      examples: "Deploying startup capital to 200+ Kashmir enterprises; incubating Better Life Prison School inside Tihar Jail."
    },
    {
      num: "05",
      title: "Strengthen",
      subtitle: "Build leadership, finance, M&E & systems",
      what: "As initiatives move past pilot stage, TYCIA strengthens organisational capacity: finance & compliance, people & culture, documentation, monitoring & causal evaluation, and communications.",
      examples: "Training informed by J-PAL/CLEAR impact evaluation; building dedicated legal-aid and helpline protocols under Project Second Chance and Kunji."
    },
    {
      num: "06",
      title: "Connect & scale",
      subtitle: "Facilitate government, markets & networks",
      what: "We open doors to state administrations, national funders, market buyers, and global fellowships so proven models can replicate or influence public systems.",
      examples: "Co-building Second Chance with ex-DG Delhi Prisons Sudhir Yadav, IPS; connecting Pathshala to 42 bridge-school replications."
    },
    {
      num: "07",
      title: "Transition & learn",
      subtitle: "Support autonomy & document honest learnings",
      what: "Where initiatives mature, we support independent spin-offs and alumni leadership—and when an experiment fails or concludes, we document what it taught us honestly.",
      examples: "Co-founders/alumni launching Fundable Inc. (US 501(c)(3)); openly documenting Social Farm's climate-induced crop failure to improve rural risk design."
    }
  ],

  supportMenu: [
    { name: "Seed Support", desc: "Catalytic early-stage capital and direct assistance so proximate leaders can test ideas without premature bureaucratic barriers." },
    { name: "Incubation & Mentoring", desc: "Hands-on strategic accompaniment from TYCIA co-founders and sector practitioners from idea to field traction." },
    { name: "Programme Design", desc: "Co-creating curricula, diagnostic tools, and community delivery models rooted in empirical social science." },
    { name: "Organisational Development", desc: "Structuring teams, governance rhythms, and operational playbooks that scale sustainably." },
    { name: "Finance & Compliance", desc: "Fiscal hosting, budgeting, statutory compliance guardrails, and donor reporting during early growth." },
    { name: "People & Culture", desc: "Recruiting field-embedded teams and nurturing leadership pathways—including alumni stepping into senior org roles." },
    { name: "M&E and Learning", desc: "Context-bound indicators, causal reasoning (J-PAL/CLEAR principles), and honest documentation of both successes and setbacks." },
    { name: "Partnerships & Resource Mobilisation", desc: "Connecting leaders to state governments, CSR partners, diaspora donors, and international fellowships." },
    { name: "Communications & Visibility", desc: "Consent-led documentary photography, case studies, microsites, and global thought-leadership platforms." }
  ],

  people: {
    changemakers: [
      {
        name: "Saanchi Marwaha",
        role: "Co-Founder & CEO, TYCIA Foundation",
        bio: "Social entrepreneur (B.Ed., MBA, MSW in Women & Child Development) with over 15 years in programme design, strategy, and implementation. Co-founded Pathshala (2010) and Project Jazba (2021), championing dignity and gender justice across India.",
        image: "assets/img/saanchi-team.webp",
        category: "Co-Founder",
        linkedin: "https://in.linkedin.com/in/saanchi-x-3b8190121"
      },
      {
        name: "Mohit Raj",
        role: "Co-Founder & CGO, TYCIA Foundation | Co-Founder, Fundable Inc.",
        bio: "Obama Scholar (Columbia University), Ashoka Fellow, Salzburg Global Justice Fellow, and Swedish Institute Leader (PGD NGO Management, Jamia Millia Islamia; MBA, Apeejay). Has led fundraising and deployment of USD $5M+ across India.",
        image: "assets/img/mohit-team.webp",
        category: "Co-Founder",
        linkedin: "https://www.linkedin.com/in/mohitraj99"
      },
      {
        name: "Pathshala Alumnus Leader",
        role: "Finance & Administration Head, TYCIA Foundation",
        bio: "One of the very first children enrolled in Pathshala in 2010—having never attended formal school before. Went on to complete a finance degree and now leads Finance & Administration at TYCIA.",
        image: "assets/img/pathshala-cover.jpg",
        category: "Alumni Leader"
      },
      {
        name: "Pramila Chauhan",
        role: "Co-Lead, Tribal Rights (Korku Education)",
        bio: "A Korku community leader who authored a Korku–Hindi–Korku dictionary to dismantle language exclusion in primary schools and leads grassroots outreach keeping Korku children in school.",
        image: "assets/img/pramila-team.webp",
        category: "Community Leader"
      }
    ],
    team: [
      { name: "Gauri Sharma", role: "Lead, Criminal Justice", bio: "MSW (TISS) & PhD in Rehabilitation of Prisoners (Delhi University); leads curriculum and incarcerated youth programme design.", status: "Verify 2026 role", image: "assets/img/gauri-team.webp" },
      { name: "Eleena George", role: "Lead, Criminal Justice", bio: "Sociology (Ambedkar University, Delhi); leads on-ground contextualised education inside Delhi NCR prisons.", status: "Verify 2026 role", image: "assets/img/eleena-team.webp", linkedin: "https://www.linkedin.com/in/eleena-george-763567148/" },
      { name: "Prakash Raikwar", role: "Lead, Community Initiatives", bio: "From Bundelkhand, MP; leads urban migrant youth, health, sanitation, and street-theatre outreach in Delhi.", status: "Verify 2026 role", image: "assets/img/prakash-team.webp", linkedin: "https://in.linkedin.com/in/prakash-raikwar-44a5aa389" },
      { name: "Tousif Alishah", role: "Lead, Tribal Rights", bio: "Joined TYCIA in 2018; leads community engagement across Korku education and tribal livelihoods in MP.", status: "Verify 2026 role", image: "assets/img/tousif-team.webp", linkedin: "https://in.linkedin.com/in/tousif-ali-shah-7b5712184" },
      { name: "Richa Sundra", role: "Lead, Livelihoods", bio: "8+ years incubating sustainable small-scale livelihood and health projects for young women across India.", status: "Verify 2026 role", image: "assets/img/richa-team.webp", linkedin: "https://www.linkedin.com/in/richa-sundra-0472a5167/" },
      { name: "Rayan Mehta", role: "Lead, Ground Reporting & Communications", bio: "Journalism (Osmania University); joined during COVID-19 to document community response and field stories.", status: "Verify 2026 role", image: "assets/img/rayan-team.webp", linkedin: "https://in.linkedin.com/in/rayanmehta" },
      { name: "Vishwas Bhutani", role: "Finance, Admin & HR", bio: "Commerce graduate (University of Delhi) supporting organisational finance and operations.", status: "Verify 2026 role", image: "assets/img/vishwas-team.webp", linkedin: "https://www.linkedin.com/in/vishwas-bhutani-106453136/" },
      { name: "Navdha Mehra", role: "Admin, Finance & HR", bio: "Economics postgraduate supporting HR systems and financial administration.", status: "Verify 2026 role", image: "assets/img/navdha-team.webp", linkedin: "https://in.linkedin.com/in/navdha-mehra-53ba841b9" }
    ],
    advisorsAlumni: [
      { name: "Sudhir Yadav, IPS (Retd.)", role: "Co-Founder, Project Second Chance", bio: "Former Director General of Delhi Prisons; co-conceptualised Project Second Chance with Mohit Raj in 2017 to institutionalise prison reform.", image: "assets/img/sudhir-yadav.jpg" },
      { name: "Tabish Bilal", role: "Co-Founder, Fundable Inc. | TYCIA Alumni Lead", bio: "HRM graduate (Jamia Millia Islamia); led Criminal Justice & Youth Education at TYCIA before co-founding Fundable Inc. (US 501(c)(3)) in 2022.", image: "assets/img/tabish-team.webp", linkedin: "https://www.linkedin.com/in/tabishbilal1991/" },
      { name: "Lindsay Saligman", role: "Co-Founder, Fundable Inc. | Drafting & Reporting", bio: "US-trained legal practitioner; supported TYCIA cross-thematic drafting from 2020 before co-founding Fundable Inc. in 2022.", image: "assets/img/lindsay-team.webp", linkedin: "https://www.linkedin.com/in/lindsay-saligman-15b663b8/" },
      { name: "Global Advisory Engagements", role: "Ecosystem Stewardship (Mohit Raj)", bio: "Senior Advisor, AIF Banyan Impact Fellowship (2022–23); Advisor, GivFunds Singapore (2018–Present); Advisor & India Lead, 360Plus Foundation USA (2015–Present).", image: "assets/img/mohit-team.webp", linkedin: "https://www.linkedin.com/in/mohitraj99" }
    ]
  },

  insights: [
    {
      id: "decentralising-philanthropy",
      type: "Essays & Publications",
      title: "Democratising and Decentralising Philanthropy in India",
      author: "Mohit Raj",
      date: "Thought Leadership • 3 min read",
      geography: "India & Diaspora",
      tag: "Trust-Based Philanthropy",
      summary: "Why nearly 70% of international funding concentrates in Delhi, Mumbai, and Bengaluru—and how trust-based, multi-year backing can reach non-upper-caste, minority, rural, and women leaders.",
      body: [
        "Philanthropy holds transformative potential, yet a clear concentration pattern persists: international and diaspora-funded giving in India disproportionately reaches a select tier of metro-based organisations led by privileged networks.",
        "Evidence cited across sector studies underscores the gap: Dalberg Advisors found nearly 70% of international donor funding flows to organisations headquartered in Delhi, Mumbai, and Bengaluru; CSIP reported less than 10% of Indian foundation funds directly target marginalised communities; the Dalit Bahujan Resource Center noted 80% of leadership roles in large Indian non-profits are held by upper-caste leaders; and UNDP data showed Bihar receiving roughly 1% of philanthropic capital.",
        "Overcoming familiarity bias requires dedicated infrastructure built around six commitments: spotlighting grassroots and minority leaders; multimedia storytelling rooted in local context; transparent outcome metrics; unconditional, multi-year institutional building support (including core salaries and infrastructure); cultural and linguistic sensitivity; and direct engagement with diaspora communities."
      ]
    },
    {
      id: "climate-extreme-poverty",
      type: "Essays & Publications",
      title: "Centering Extreme Poverty in Data-Driven Climate Solutions",
      author: "Mohit Raj",
      date: "Thought Leadership • 3 min read",
      geography: "Global South / Rural India",
      tag: "Climate & Livelihoods",
      summary: "With 80%+ of the world's extreme poor living in climate-hazard regions, non-profits must replace elitist climate offsets with localised adaptation and resilient livelihoods.",
      body: [
        "Climate solutions too often cater to affluent consumers while the communities bearing the brunt of ecological disruption live at the margins. The Global Commission on Adaptation notes that over 80% of the world's extreme poor live in regions highly exposed to climate hazards, and the World Bank warns climate impacts could push an additional 100 million people into extreme poverty by 2030.",
        "Meanwhile, the Stockholm Environment Institute highlights that the wealthiest 1% emit double the carbon of the poorest 50%. Addressing this disparity requires grounding climate interventions in poverty realities rather than elite narratives.",
        "Drawing on grassroots precedents—from rural solar microfinance like Grameen Shakti to localised bioengineering by Practical Action in Nepal and TYCIA's own lessons from Social Farm in Madhya Pradesh—durable climate resilience combines community-specific adaptation, risk-buffered rural livelihoods, and climate education."
      ]
    },
    {
      id: "noor-ayesha-story",
      type: "Leader Stories",
      title: "Noor Ayesha: Navigating STEM in Delhi Government Schools",
      author: "Wings for HER – STEM (Unnati)",
      date: "Field Story",
      geography: "Shaheen Bagh, Delhi",
      tag: "Reimagining Education",
      summary: "A 17-year-old student pursuing Physics, Chemistry, and Mathematics overcomes classroom gender skew and tutoring barriers through peer STEM mentorship.",
      body: [
        "Noor Ayesha, a 17-year-old student from Shaheen Bagh, Delhi, chose the Physics–Chemistry–Mathematics track in secondary school despite classrooms heavily dominated by boys and unequal teacher attention.",
        "Unable to afford private coaching, she feared falling behind until joining TYCIA's girls' STEM programme (launched as Unnati, evolving into Wings for HER – STEM). Through targeted subject prep, stress and time-management workshops, and technology exposure, she rebuilt academic confidence toward her goal of qualifying for the Indian Institute of Technology (IIT)."
      ]
    },
    {
      id: "disha-story",
      type: "Leader Stories",
      title: "Disha: Rebuilding Voice After 16 Months of Pandemic School Loss",
      author: "Digital Mountains / APV Partnership",
      date: "Case Story",
      geography: "Rural Uttarakhand",
      tag: "Reimagining Education",
      summary: "How guided digital research in a rural Uttarakhand smart classroom helped a quiet student deliver an assembly presentation with poise.",
      body: [
        "After 16 months of pandemic-era school disruption, teachers at APV School in rural Uttarakhand observed that Disha—previously an insightful student—had grown withdrawn while her reading and English fluency declined.",
        "As part of a Digital Mountains classroom module teaching 11–14-year-old learners to research independently using smart boards and search engines, Disha prepared an oral presentation on Picasso. She delivered it at the morning assembly with such confidence that she immediately asked teachers when she could present again."
      ]
    },
    {
      id: "social-farm-learning",
      type: "Case Studies",
      title: "What Social Farm Taught Us About Climate Risk in Rural Markets",
      author: "TYCIA Learning Brief",
      date: "Case Study • 2015–Present",
      geography: "Satpura Forests, MP",
      tag: "Legacy / Institutional Learning",
      summary: "Why increasing tribal farmer incomes by 30%+ through collective aggregation wasn't enough without designing rural systems for climate uncertainty.",
      body: [
        "Launched in 2015 with 400+ Korku tribal farmers in Madhya Pradesh, Social Farm combined collective farming with pre-arranged contract buyers—enabling farmers to aggregate, transport, and sell over 1 million kilograms of onions and lift incomes by more than 30%.",
        "When a severe climate-induced crop failure wiped out subsequent harvests, the initiative had to be shelved. Rather than treating it as a forgotten project, TYCIA carries Social Farm forward as a core institutional lesson: rural livelihood models must be engineered for ecological volatility and climate insurance, not just market efficiency."
      ]
    },
    {
      id: "tedx-talks",
      type: "Media & Talks",
      title: "Public Speaking: TEDx Gateway 2023, IIT Mumbai, LBSIM & Indiaspora",
      author: "Mohit Raj & TYCIA Leadership",
      date: "Public Forums • 2022–2024",
      geography: "Mumbai, Delhi, Abu Dhabi",
      tag: "Thought Leadership",
      summary: "Advancing trust-based philanthropy, lived-experience prison reform, and proximate leadership across major Asian and global stages.",
      body: [
        "TYCIA's work and leadership model have been shared across leading public platforms—including TEDx Gateway 2023 (Asia's largest TEDx stage), TEDx IIT Mumbai, TEDx Lal Bahadur Shastri Institute of Management (Delhi), and Indiaspora Abu Dhabi (representing Fundable Inc.).",
        "Across university seminars, policy dialogues, and civil society forums, TYCIA advocates shifting institutional power toward leaders closest to inequality."
      ]
    }
  ]
};
