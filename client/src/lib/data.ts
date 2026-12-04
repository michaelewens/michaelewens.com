// Project state: Static academic website for Prof. Michael Ewens.
// Updated: June 10, 2026.
export const FEATURED_COUNT = 2;

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  journal?: string;
  journalUrl?: string;
  year: number;
  status: "Working Paper" | "Published" | "Forthcoming";
  abstract: string;
  pdfUrl: string;
  ssrnUrl?: string;
  nberUrl?: string;
  codeUrl?: string;
  dataUrl?: string;
  slidesUrl?: string;
  appendixUrl?: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  language: string[];
  stars?: number;
  url: string;
  imageUrl?: string;
}

export interface PressItem {
  id: string;
  outlet: string;
  title: string;
  date: string;
  url: string;
  paperId?: string;
  description?: string;
}

export interface Course {
  id: string;
  title: string;
  institution: string;
  level: "Undergraduate" | "MBA" | "PhD";
  year: string;
  syllabusUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
}

export const papers: Paper[] = [
  {
    id: "p20",
    title: "Liquid Claims on Illiquid Assets: The Economics of Retail Access to Private Markets",
    authors: ["Michael Ewens", "Jacob Faber"],
    year: 2026,
    status: "Working Paper",
    abstract: "This paper examines the economics of providing retail investors access to private markets, analyzing how liquid fund structures interact with illiquid underlying assets. We study the trade-offs between democratized access to private equity and venture capital investments and the costs imposed by liquidity transformation, including potential return dilution and structural risks.",
    pdfUrl: "https://osf.io/preprints/socarxiv/5897u_v1",
    tags: ["Private Equity", "Retail Investors", "Liquidity"]
  },
  {
    id: "p17",
    title: "Corporate Hierarchy",
    authors: ["Michael Ewens", "Xavier Giroud"],
    year: 2026,
    status: "Working Paper",
    abstract: "We introduce a novel measure of corporate hierarchy for 3,454 U.S. public firms. We construct this measure using online resumes of 18.1 million employees and a network estimation technique that allows us to identify hierarchical layers. Firms have on average six hierarchical layers and a pyramidal organizational structure. Firms with more layers exhibit higher operating performance and produce more patents, but not higher-quality patents. At the same time, flatter firms fared better in response to the COVID-19 shock, consistent with greater organizational agility. Firms facing greater product market threats adopt flatter hierarchies. Moreover, firms increase their number of layers after going public, while they flatten their hierarchies following the adoption of artificial intelligence (AI).",
    pdfUrl: "https://osf.io/preprints/socarxiv/yj4he_v3/",
    ssrnUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7542400",
    nberUrl: "https://www.nber.org/papers/w34162",
    tags: ["Corporate Finance", "Organization", "Hierarchy"]
  },
  {
    
    id: "p1",
    title: "Venture Capital and Startup Agglomeration",
    authors: ["Michael Ewens", "Jun Chen"],
    journal: "Journal of Finance",
    journalUrl: "https://onlinelibrary.wiley.com/doi/10.1111/jofi.13451",
    year: 2025,
    status: "Published",
    abstract: "This paper investigates the causal role of venture capital supply in the geographic clustering of high-growth startups in the U.S. We exploit the 2013 Volcker Rule, which restricted bank investment in VC funds, as a quasi-natural experiment, noting its disproportionate impact on non-hub states that relied more heavily on bank capital. The difference-in-differences analysis finds that this restriction led to a decline in fund size and startup financing in affected regions, thereby contributing to increased geographic concentration of entrepreneurship.",
    pdfUrl: "https://osf.io/download/607362fc51f7ae0483f50a1b/",
    nberUrl: "https://www.nber.org/papers/w29211",
    tags: ["Venture Capital", "Entrepreneurship", "Geography"],
    dataUrl: "https://github.com/michaelewens/Banks-In-VC"
  },
  {
    id: "p2",
    title: "Board Dynamics over the Startup Life Cycle",
    authors: ["Michael Ewens", "Nadya Malenko"],
    journal: "Journal of Finance",
    year: 2026,
    status: "Published",
    abstract: "This paper examines how the composition and control of venture capital (VC)-backed startup boards evolve over the company's life cycle. Using novel data, we find that boards transition from being entrepreneur-controlled to VC-controlled, with independent directors playing a key role in mediating conflicts and later providing advice. The findings align with financial contracting theories and highlight the unique, evolving function of independent directors in startups.",
    pdfUrl: "https://osf.io/preprints/socarxiv/t96yq/",
    nberUrl: "https://www.nber.org/papers/w27769",
    codeUrl: "https://github.com/michaelewens/vc_backed_boards",
    slidesUrl: "/attached_assets/Slides_Board_Dynamics_Over_Startup_Life_Cycle.pdf",
    tags: ["Corporate Governance", "Startups", "Venture Capital"], 
    appendixUrl:"/attached_assets/internet_appendix.pdf",
    journalUrl: "https://onlinelibrary.wiley.com/doi/10.1111/jofi.70072"
  },
  {
    id: "p3",
    title: "Regulatory Costs of Being Public: Evidence from Bunching Estimation",
    authors: ["Michael Ewens", "Kairong Xiao", "Ting Xu"],
    journal: "Journal of Financial Economics",
    journalUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0304405X23002155",
    year: 2024,
  codeUrl: "https://github.com/michaelewens/public_float_regulation",
    status: "Published",
    abstract: "We estimate the regulatory costs of being a public company using bunching estimation techniques.",
    pdfUrl: "https://osf.io/preprints/socarxiv/pdv8n/",
    nberUrl: "https://www.nber.org/papers/w29143",
    tags: ["Regulation", "IPO", "Public Markets"]
  },
  {
    id: "p4",
    title: "Founder-CEO Compensation and Selection into Venture Capital-Backed Entrepreneurship",
    authors: ["Michael Ewens", "Ramana Nanda", "Christopher Stanton"],
    journal: "Journal of Finance",
    journalUrl: "https://onlinelibrary.wiley.com/doi/10.1111/jofi.13383",
    year: 2024,
    status: "Published",
    abstract: "This paper investigates how founder-CEO compensation and the non-diversifiable risk faced by founders influence the selection of high-earning individuals into venture capital-backed entrepreneurship. Using a theoretical model and proprietary data, we find that cash compensation substantially increases after a startup's first product milestone, thereby alleviating risk and serving as a critical determinant of entrepreneurial talent supply.",
    pdfUrl: "https://osf.io/preprints/socarxiv/rku3m",
    nberUrl: "https://www.nber.org/papers/w27296",
    tags: ["Entrepreneurship", "Compensation", "Venture Capital"],
    slidesUrl:"/attached_assets/short_present_ENS.pdf"
  },
  {
    id: "p5",
    title: "Measuring Intangible Capital with Market Prices",
    authors: ["Michael Ewens", "Ryan Peters", "Sean Wang"],
    journal: "Management Science",
    year: 2024,
    status: "Published",
    abstract: "This paper addresses the challenge of accurately measuring off-balance-sheet intangible capital, such as knowledge and organizational capital, which are typically expensed under current accounting standards. We propose a novel methodology to estimate the necessary capitalization parameters, specifically the R&D depreciation rate and the fraction of SG&A to be capitalized, by utilizing market prices from firm exits. The resulting intangible capital stocks are validated to outperform standard measures in explaining firm value.",
    pdfUrl: "https://osf.io/preprints/socarxiv/kvp2f/",
    nberUrl: "https://www.nber.org/papers/w25960",
    dataUrl: "https://intangiblesdata.org/",
    tags: ["Intangible Capital", "Valuation", "Corporate Finance"],
    slidesUrl:"/attached_assets/intangibles_short.pdf", 
    journalUrl: "https://pubsonline.informs.org/doi/10.1287/mnsc.2021.02058"
  },
  {
    id: "p6",
    title: "Gender and Race in Entrepreneurial Finance",
    authors: ["Michael Ewens"],
    year: 2024,
    status: "Published",
    abstract: "This chapter addresses the research question of how gender and race contribute to discrimination and economic friction in entrepreneurial finance. It reviews an extensive empirical literature, detailing major discrimination theories and the methods used to test them, to synthesize the nuanced evidence on bias and differential treatment of underrepresented founders. The work aims to provide a framework for understanding the participation and financing gaps experienced by female and minority entrepreneurs.",
    pdfUrl: "https://osf.io/preprints/socarxiv/djf8z/",
    nberUrl: "https://www.nber.org/papers/w30444",
    tags: ["Diversity", "Entrepreneurship", "Venture Capital"],
    dataUrl: "https://foundinggaps.com/",
    journalUrl: "https://www.sciencedirect.com/science/chapter/handbook/abs/pii/S2949964X23000061"
  },
  {
    id: "p7",
    title: "Private or Public Equity? The Evolving Entrepreneurial Finance Landscape",
    authors: ["Michael Ewens", "Joan Farre-Mensa"],
    journal: "Annual Review of Financial Economics",
    year: 2022,
    status: "Published",
    abstract: "The U.S. entrepreneurial finance market has changed dramatically over the last two decades. Entrepreneurs raising their first round of venture capital retain 30% more equity in their firm and are more likely to control their board of directors. Late-stage startups are raising larger amounts of capital in the private markets from a growing pool of traditional and new investors. These private market changes have coincided with a sharp decline in the number of firms going public—and when firms do go public, they are older and have raised more private capital. To understand these facts, we provide a systematic description of the differences between private and public firms. Next, we review several regulatory, technological, and competitive changes affecting both startups and investors that help explain how the trade-offs between going public and staying private have changed. We conclude by listing several open research questions.",
    pdfUrl: "https://osf.io/preprints/socarxiv/9am4w/",
    nberUrl: "https://www.nber.org/papers/w29532",
    codeUrl:"https://privatepublicmkts.com/",
    slidesUrl:"/attached_assets/public_private_ewens_posted.pdf",
    tags: ["Private Equity", "IPO", "Entrepreneurship"],
    journalUrl: "https://www.annualreviews.org/content/journals/10.1146/annurev-financial-101821-121115"
  },
  {
    id: "p8",
    title: "Venture Capital Contracts",
    authors: ["Michael Ewens", "Alex Gorbenko", "Arthur Korteweg"],
    journal: "Journal of Financial Economics",
    year: 2022,
    status: "Published",
    abstract: "This paper investigates how venture capital contract terms affect startup success and the division of value between founders and investors. We develop a novel dynamic search and matching model, estimated using a large dataset of over 8,100 first-round VC financings. The results show that VCs use their bargaining power to secure investor-friendly terms that reduce the value of startups to founders while optimizing investor returns.",
    pdfUrl: "https://osf.io/preprints/socarxiv/hk38u/",
    nberUrl: "https://www.nber.org/papers/w26115",
    tags: ["Venture Capital", "Contracts", "Corporate Finance"],
    slidesUrl:"/attached_assets/VCContr-general.pdf",
    journalUrl:"https://www.sciencedirect.com/science/article/abs/pii/S0304405X21003123?via%3Dihub"
  },
  {
    id: "p9",
    title: "The Deregulation of the Private Equity Markets and the Decline in IPOs",
    authors: ["Michael Ewens", "Joan Farre-Mensa"],
    journal: "Review of Financial Studies",
    journalUrl: "https://academic.oup.com/rfs/advance-article-abstract/doi/10.1093/rfs/hhaa053/5835291",
    year: 2020,
    status: "Published",
    abstract: "This paper investigates whether the decline in U.S. Initial Public Offerings (IPOs) is due to a failure in the public market or a shift in the going-public versus staying-private trade-off. We hypothesize that the deregulation of securities laws, specifically the National Securities Markets Improvement Act (NSMIA) of 1996, increased the supply of private capital. Using difference-in-differences and triple-difference analyses, the study finds that NSMIA facilitated late-stage startups remaining private, thereby explaining a significant portion of the IPO decline.",
    pdfUrl: "https://osf.io/preprints/socarxiv/67uzb/",
    nberUrl: "https://www.nber.org/papers/w26317",
    tags: ["Regulation", "IPO", "Private Equity"], 
      appendixUrl:"/attached_assets/IA_122519.pdf"
  },
  {
    id: "p10",
    title: "Are Early Stage Investors Biased Against Women?",
    authors: ["Michael Ewens", "Rick Townsend"],
    journal: "Journal of Financial Economics",
    journalUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0304405X19301758",
    year: 2020,
    status: "Published",
    abstract: "This paper investigates whether early-stage investors exhibit gender bias by analyzing private interactions between investors and fundraising startups using a proprietary AngelList dataset. We find that male investors show less interest in female entrepreneurs compared to observably similar male counterparts, while female investors show more interest. The evidence, which is not driven by screening advantages or risk differences, suggests a gender bias consistent with male investor prejudice.",
    pdfUrl: "https://osf.io/preprints/socarxiv/x3syb/",
    tags: ["Gender", "Venture Capital", "Bias"]
  },
  {
    id: "p11",
    title: "Founder Replacement and Startup Performance",
    authors: ["Michael Ewens", "Matt Marx"],
    journal: "Review of Financial Studies",
    year: 2018,
    status: "Published",
    abstract: "This paper investigates whether venture capitalists' decision to replace a founder causally improves startup performance. We use a database of VC-backed startups and exploit state-level changes in non-compete agreement enforceability as an instrument for the supply of outside executives. The instrumented regression analysis suggests that founder replacement, contrary to naive regressions, is a specific mechanism by which VCs add value to their portfolio companies.",
    pdfUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2717124",
    codeUrl: "https://github.com/michaelewens/noncompete_laws",
    tags: ["Founders", "Startups", "Corporate Governance"],
    journalUrl: "https://academic.oup.com/rfs/article-abstract/31/4/1532/4604800"
  },
  {
    id: "p12",
    title: "Cost of Experimentation and the Evolution of Venture Capital",
    authors: ["Michael Ewens", "Ramana Nanda", "Matthew Rhodes-Kropf"],
    journal: "Journal of Financial Economics",
    year: 2018,
    status: "Published",
    abstract: "This paper investigates how a technological shock that lowered the cost of starting new businesses has fundamentally altered the venture capital (VC) investment model over the last decade. We document an increased prevalence of a \"spray and pray\" approach, where VCs provide smaller initial funding and limited governance to a larger number of startups, which they are more likely to abandon early. This adaptation, driven by the higher value of abandonment options, has led to a disproportionate increase in early-stage seed funding.",
    pdfUrl: "/attached_assets/vc_evolve.pdf",
    nberUrl: "https://www.nber.org/papers/w24523",
    tags: ["Venture Capital", "Innovation", "Experimentation"],
      appendixUrl:"/attached_assets/vc_evolveIA.pdf",
    journalUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0304405X18300631"

  },
  {
    id: "p13",
    title: "Managing Performance Signals Through Delay: Evidence from Venture Capital",
    authors: ["Michael Ewens", "Indraneel Chakraborty"],
    journal: "Management Science",
    journalUrl: "http://pubsonline.informs.org/doi/full/10.1287/mnsc.2016.2662",
    year: 2017,
    status: "Published",
    abstract: "This paper investigates whether agency conflicts during venture capital (VC) fundraising lead to strategic investment behavior. We use novel investment-level data to show that VCs delay revealing negative fund performance information until after a new fund is successfully raised. This strategic delay, which is costly for limited partners, demonstrates that fundraising incentives significantly impact VC fund investment decisions.",
    pdfUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2494677",
    tags: ["Venture Capital", "Signaling", "Fundraising"]
  },
  {
    id: "p14",
    title: "Is a VC Partnership Greater than the Sum of its Partners?",
    authors: ["Michael Ewens", "Matthew Rhodes-Kropf"],
    journal: "Journal of Finance",
    journalUrl: "http://onlinelibrary.wiley.com/doi/10.1111/jofi.12249/abstract",
    year: 2015,
    status: "Published",
    abstract: "This paper investigates whether a venture capital firm's success is driven by its organizational capital or the human capital of its individual partners. Using a unique dataset of VC investments, we find that a partner's individual skill is two to five times more important than the firm's organizational structure in explaining performance. The results suggest that the partnership's value is not greater than the sum of its skilled members.",
    pdfUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2024209",
    nberUrl: "https://www.nber.org/papers/w19120",
    tags: ["Venture Capital", "Performance", "Human Capital"],
      appendixUrl:"/attached_assets/vc-partners-appendix.pdf"

  },
  {
    id: "p15",
    title: "Statistical Discrimination or Prejudice? A Large Sample Field Experiment",
    authors: ["Michael Ewens", "Bryan Tomlin", "Liang Choon Wang"],
    journal: "Review of Economics and Statistics",
    journalUrl: "http://www.mitpressjournals.org/doi/abs/10.1162/REST_a_00365",
    year: 2014,
    status: "Published",
    abstract: "This paper investigates whether racial discrimination in the U.S. rental market is due to statistical discrimination or taste-based prejudice. We conduct a large-scale field experiment, sending over 14,000 rental inquiries with varying signals of applicant quality and race-associated names to landlords across 34 U.S. cities. The findings, which show differential treatment of signals by race and neighborhood composition, are consistent with a model of statistical discrimination rather than pure prejudice.",
    pdfUrl: "https://papers.ssrn.com/sol3/Delivery.cfm?abstractid=1816702",
    codeUrl: "http://thedata.harvard.edu/dvn/faces/study/StudyPage.xhtml?globalId=doi:10.7910/DVN/26410&studyListingIndex=0_bb1bba6601d1f75d6c9119a4be7d",
    tags: ["Discrimination", "Field Experiment", "Labor"]
  },
  {
    id: "p16",
    title: "The Price of Diversifiable Risk in Venture Capital and Private Equity",
    authors: ["Michael Ewens", "Charles Jones", "Matthew Rhodes-Kropf"],
    journal: "Review of Financial Studies",
    journalUrl: "http://rfs.oxfordjournals.org/content/26/8/1854.abstract",
    year: 2013,
    status: "Published",
    abstract: "This research explores why diversifiable risk is priced in venture capital, a puzzle given the diversified nature of limited partners. We propose a novel theory based on a three-way principal-agent interaction between investors, VCs, and entrepreneurs that links contract design to asset prices. Empirical tests on a unique dataset of fund returns confirm the model's prediction: a strong correlation between total risk and net-of-fee investor returns.",
    pdfUrl: "https://papers.ssrn.com/sol3/Delivery.cfm?abstractid=342841",
    tags: ["Venture Capital", "Private Equity", "Asset Pricing"]  },
  {
    id: "p18",
    title: "Local Journalism Under Private Equity Ownership",
    authors: ["Michael Ewens", "Arpit Gupta", "Sabrina Howell"],
    year: 2025,
    status: "Working Paper",
    abstract: "This paper investigates the impact of private equity (PE) ownership on local daily newspapers, a struggling but democratically important industry. Using a comprehensive dataset of U.S. newspapers, we find nuanced effects: PE ownership leads to higher digital circulation and lower chances of newspaper exit, but also results in fewer reporters and editors, and a shift in content away from local governance toward national news. These findings highlight the trade-offs of PE ownership for institutional quality.",
    pdfUrl: "https://osf.io/preprints/socarxiv/6ynf4",
    nberUrl: "https://www.nber.org/papers/w29743",
    tags: ["Private Equity", "Media", "Journalism"],
    slidesUrl:"/attached_assets/Newspapers_and_PE_posted.pdf"
  }
];

export const projects: Project[] = [
  {
    id: "pr1",
    title: "Startup Board Composition Data",
    description: "Composition of 7800 VC-backed startup boards from first VC financing to exit (or 2017). From Ewens and Malenko (2026), 'Board Dynamics over the Startup Life Cycle', Journal of Finance.",
    language: ["Data", "Stata"],
    url: "https://github.com/michaelewens/vc_backed_boards"
  },
  {
    id: "pr2",
    title: "Intangible Valuations from Purchase Price Allocations",
    description: "Acquired intangible valuations from Ewens, Peters, and Wang (2024). When a public firm acquires a significant target, it must disclose assets and liabilities in the purchase price allocation.",
    language: ["Data"],
    url: "https://github.com/michaelewens/Purchased-intangibles"
  },
  {
    id: "pr3",
    title: "Intangible Capital Stocks",
    description: "Parameter estimates for intangible capital accumulation and estimated knowledge and organization capital stocks. From Ewens, Peters and Wang (2024), 'Measuring Intangible Capital with Market Prices', Management Science.",
    language: ["Stata", "Code"],
    url: "https://intangiblesdata.org/"
  },
  {
    id: "pr4",
    title: "Non-Compete Law Changes and Court Decisions",
    description: "State-level law changes in the U.S. from 1995-2016 to study the impact of founder replacement on startup outcomes. From Ewens and Marx (2017), 'Founder Replacement and Startup Performance', RFS.",
    language: ["Data", "Code"],
    url: "https://github.com/michaelewens/Non-compete-Law-Changes"
  },
  {
    id: "pr5",
    title: "Mapping SDC to Compustat, 1996-2023",
    description: "A mapping file between SDC's 'sdc_dealno' to 'gvkey'. Connects SDC's M&A database to Compustat using name and date matching with fuzzy string search.",
    language: ["Data"],
    url: "https://github.com/michaelewens/SDC-to-Compustat-Mapping"
  },
  {
    id: "pr6",
    title: "Venture Capital Revenue Reported by US Banks",
    description: "Data on U.S. bank 'venture capital revenue' used in 'Venture Capital and Startup Agglomeration' (Chen and Ewens 2025) to assess the importance of banking institutions as limited partners in VC.",
    language: ["Data"],
    url: "https://github.com/michaelewens/Banks-In-VC"
  },
  {
    id: "pr7",
    title: "Regulatory Public Float and 10-K Information",
    description: "Public float data from firms' 10-K filings disclosing the market value of outstanding common equity held by non-affiliates. From Ewens, Xiao and Xu (2023), 'Regulatory Costs of Being Public', JFE.",
    language: ["Data"],
    url: "https://github.com/michaelewens/public_float_regulation"
  },
  {
    id: "pr8",
    title: "10-K MD&A Sections and Parser",
    description: "Index file and code to process raw MD&A data from 10-K filings. Build your own panel database of public firm MD&A text. From Ewens, Peters and Wang (2024).",
    language: ["Python", "Data"],
    url: "https://github.com/michaelewens/MD-A-10-K-data"
  },
  {
    id: "pr9",
    title: "Form D Filings Events 1992-2008",
    description: "Form D filings data from a FOIA request with the SEC. Used in 'The Deregulation of the Private Equity Markets and the Decline in IPOs' by Ewens and Farre-Mensa (2020), RFS.",
    language: ["Data"],
    url: "https://github.com/michaelewens/Form-D-filing-events-1992-2008"
  },
  {
    id: "pr10",
    title: "Founding Patents Data",
    description: "The complete dataset connecting new firm formation and patents, allowing researchers to explore startup innovation. Includes mapping and novelty measures.",
    language: ["Data"],
    url: "https://zenodo.org/records/12706672"
  }
];

export const press: PressItem[] = [
  {
    id: "n36",
    outlet: "New York Times",
    title: "Quoted in the New York Times on Eric Trump's new venture fund, Perigon",
    date: "December 4, 2026",
    url: "https://www.nytimes.com/2026/12/04/us/politics/eric-trump-perigon.html",
    description: "Commented on the value of venture capital deal flow."
  },
  {
    id: "n35",
    outlet: "Wall Street Journal",
    title: "Quoted in the Wall Street Journal on Anthropic's IPO and what it means for venture capital",
    date: "November 19, 2026",
    url: "https://www.wsj.com/pro/venture-capital/anthropics-ipo-is-a-win-for-venture-its-success-could-reshape-the-industry-2bfdecc0?st=3TpZSk&reflink=desktopwebshare_permalink",
    description: "Said the original venture model of writing small checks to early-stage companies is unlikely to disappear, and that AI's high startup costs are an aberration rather than the long-term venture model."
  },
  {
    id: "n34",
    outlet: "Marketplace",
    title: "Quoted in Marketplace on why IPOs have gotten so large",
    date: "November 18, 2026",
    url: "https://www.marketplace.org/story/2026/11/18/ipos-are-soaring-the-ai-boom-isnt-the-only-reason",
    description: "Said there are roughly half as many public companies as in the late '90s, and that firms going public later means much of their growth happens before ordinary investors can buy shares."
  },
  {
    id: "n33",
    outlet: "Columbia Business School",
    title: "Interviewed by Columbia Business School on five things to know about the Anthropic IPO",
    date: "November 17, 2026",
    url: "https://business.columbia.edu/insights/anthropic-ipo-investors-five-things-to-know",
    description: "Discussed Anthropic's growth outlook, its debt-like compute commitments, its ties to Amazon, Google and Microsoft, and why companies time their IPOs."
  },
  {
    id: "n32",
    outlet: "New York Times DealBook",
    title: "Quoted in NYT DealBook on New York City's equity stake in Vanderbilt research labs",
    date: "November 17, 2026",
    url: "https://www.nytimes.com/2026/11/17/business/dealbook/nvidia-ai-earnings-huang.html?unlocked_article_code=1.RFE.6h5G.L2eJzTcpf3U-",
    description: "Said that government has historically not gotten equity upside from the science and engineering bets it helps fund, and noted that most early-stage tech fails."
  },
  {
    id: "n31",
    outlet: "The Economist",
    title: "Research cited in The Economist on why startups still go public",
    date: "November 17, 2026",
    url: "https://www.economist.com/finance-and-economics/2026/11/17/why-startups-still-go-public-eventually",
    paperId: "p3",
    description: "Cites research with co-authors finding that regulatory burdens account for only 7% of the decline since 2000 in private firms' probability of going public."
  },
  {
    id: "n30",
    outlet: "NerdWallet",
    title: "Quoted in NerdWallet's The Nerdy Investor on why tech companies are delaying their IPOs",
    date: "October 1, 2026",
    url: "https://nerdyinvestor-nerdwallet.beehiiv.com/p/why-everyone-is-delaying-their-ipos",
    description: "Said that tough questions from institutional investors during the roadshow can make companies like OpenAI and Oura pull back, and that many IPOs will likely wait until after the midterm elections and the holidays."
  },
  {
    id: "n29",
    outlet: "New York Times DealBook",
    title: "Quoted in NYT DealBook on the S.E.C.'s private credit valuation warning",
    date: "September 29, 2026",
    url: "https://www.nytimes.com/section/business/dealbook",
    description: "Commented on the S.E.C.'s reminder to private fund managers about fair value reporting, as more private market vehicles are launched for retail investors."
  },
  {
    id: "n28",
    outlet: "Improving Alpha (Vidrio)",
    title: "Guest on the Improving Alpha podcast on the public-private markets debate and its impact on allocators",
    date: "July 28, 2026",
    url: "https://www.vidrio.com/blog/improving-alpha-the-public-private-debate-its-impact-on-allocators",
    description: "Discussed his research on why companies like SpaceX, Anthropic, and OpenAI stay private longer, the expansion of private capital markets and its link to US economic inequality, early-stage investor biases, and the impact of private equity ownership."
  },
  {
    id: "n27",
    outlet: "HR Brew",
    title: "Quoted in HR Brew on employee retention after the SpaceX IPO",
    date: "June 22, 2026",
    url: "https://www.hr-brew.com/stories/financial-benefits-mega-ipo-spacex",
    description: "Said that going public typically makes companies more bureaucratic and slower-moving, and that SpaceX should commit to continued innovation and risk-taking to retain the early employees drawn to its culture and speed."
  },
  {
    id: "n26",
    outlet: "CNBC",
    title: "Quoted on CNBC on the SpaceX IPO and the California tax windfall",
    date: "June 18, 2026",
    url: "https://www.cnbc.com/2026/06/18/california-ipo-tax-windfall.html",
    description: "Said that wildly lucrative tender offers and secondary sales are largely limited to the best startups, and that a heavy tax burden on newly wealthy tech employees could drive entrepreneurial talent out of California over the long term."
  },
  {
    id: "n25",
    outlet: "Financial Times",
    title: "Quoted in the Financial Times on the private equity curriculum at Columbia Business School",
    date: "June 14, 2026",
    url: "https://www.ft.com/content/58f86b16-bd70-4725-8448-54e1d15f75b2",
    description: "Said that student demand for private equity and private credit classes has pushed Columbia Business School to build a structured private equity curriculum and expand classroom capacity, and that private markets matter for the broader economy even for students who do not enter the industry."
  },
  {
    id: "n24",
    outlet: "NPR",
    title: "Quoted on NPR on the SpaceX IPO and investing in Elon Musk",
    date: "June 12, 2026",
    url: "https://www.npr.org/2026/06/11/nx-s1-5853199/spacex-ipo-price-elon-musk",
    description: "Said that anyone buying into SpaceX is effectively investing in Elon Musk: his decision-making and where he chooses to direct resources, given his control of the board and voting power after the IPO."
  },
  {
    id: "n23",
    outlet: "PitchBook",
    title: "Quoted in PitchBook on what Wall Street will be watching at the SpaceX IPO",
    date: "June 12, 2026",
    url: "https://pitchbook.com/news/articles/heres-what-wall-street-will-be-watching-when-spacex-goes-public-friday",
    description: "Said the markets signal that returns to investing in the \"picks and shovels\" of AI are a promising opportunity, and that firms with existing AI-infrastructure expertise like SpaceX make sense as investments."
  },
  {
    id: "n22",
    outlet: "Pensions & Investments",
    title: "Quoted in Pensions & Investments on SEC Chair Atkins's IPO reform proposals",
    date: "June 1, 2026",
    url: "https://www.pionline.com/rules-regulations/government-politics/pi-sec-atkins-ipos-proposed-changes/",
    paperId: "p3",
    description: "Argued that regulation explains only a small share of the IPO decline and that the SEC is effectively trying to compensate for years of private-market deregulation that encouraged companies to stay private longer."
  },
  {
    id: "n21",
    outlet: "Yahoo Finance",
    title: "Quoted in Yahoo Finance on a potential SpaceX-Tesla merger",
    date: "May 29, 2026",
    url: "https://finance.yahoo.com/sectors/technology/article/why-a-merger-with-spacex-could-be-bad-for-tesla-shareholders-134417184.html",
    description: "Explained why a stock-for-stock SpaceX-Tesla merger would expose Tesla shareholders to greater Musk control, related-party risk, weaker minority protections, and post-IPO lockup risk."
  },
  {
    id: "n20",
    outlet: "Axios Pro Deals",
    title: "Quoted in Axios Pro on rising yields and PE dealmaking",
    date: "May 19, 2026",
    url: "https://www.axios.com/pro/all-deals/2026/05/19/yield-surge-private-equity-deals",
    description: "Commented on how higher rates and slower exits constrain fund size, deal volume, and the recycling of capital that PE fundraising depends on."
  },
  {
    id: "n19",
    outlet: "U.S. Securities and Exchange Commission",
    title: "Cited in SEC proposed rule on Semiannual Reporting (Release No. 33-11414)",
    date: "May 7, 2026",
    url: "https://www.sec.gov/files/rules/proposed/2026/33-11414.pdf",
    paperId: "p3",
    description: "Proposed rule on semiannual reporting (File No. S7-2026-15; RIN 3235-AN58) cites our paper's estimates of the regulatory costs of being public."
  },
  {
    id: "n18",
    outlet: "MarketWatch",
    title: "Quoted in MarketWatch on Google's SpaceX and Anthropic stakes",
    date: "May 2, 2026",
    url: "https://www.marketwatch.com/story/google-is-now-a-glorified-venture-capital-fund-thanks-to-its-spacex-and-anthropic-stakes-b13f3d56",
    description: "Discussed Google's early-stage stakes in SpaceX and Anthropic, the strategic value of the Anthropic-TPU relationship, and the relative financial risks for Google."
  },
  {
    id: "n15",
    outlet: "PitchBook",
    title: "Quoted in PitchBook's Market Insights newsletter",
    date: "March 24, 2026",
    url: "https://pitchbook.com/news/articles/the-ultra-mega-fund-is-back-in-style-can-it-be-deployed-effectively?utm_medium=newsletter&utm_source=daily_pitch&sourceType=NEWSLETTER",
    description: "What is the impact of mega funds in VC and how do they deploy capital quickly?"
  },
  {
    id: "n14",
    outlet: "New York Times DealBook",
    title: "Quoted in NYT Dealbook",
    date: "March 24, 2026",
    url: "https://www.nytimes.com/2026/03/24/business/dealbook/markets-tehran-trump.html",
    description: "Discussed a complicated private equity transaction in a VC industry."
  },
  {
    id: "n13",
    outlet: "Super Return",
    title: "Panel discussion about economic uncertainty and private equity",
    date: "March 21, 2026",
    url: "https://www.linkedin.com/posts/superreturn_srna-privatemarkets-activity-7440035416411410432-0i-Y/?utm_medium=ios_app&rcm=ACoAAACmHVkBCXK8-Ls9NlgfKFcSBStQB56UoN8&utm_source=social_share_send&utm_campaign=share_via",
    description: "Discussed tariffs, geopolitics, and monetary policy."
  },
  {
    id: "n1",
    outlet: "CLS Blue Sky Blog",
    title: "Regulatory Costs of Being Public: Evidence from Bunching Estimation",
    date: "January 8, 2021",
    url: "https://clsbluesky.law.columbia.edu/2021/01/08/regulatory-costs-of-being-public-evidence-from-bunching-estimation/",
    paperId: "p3"
  },
  {
    id: "n2",
    outlet: "VOX",
    title: "Board dynamics over the startup life cycle",
    date: "August 7, 2020",
    url: "https://cepr.org/voxeu/columns/board-dynamics-over-startup-life-cycle",
    paperId: "p2"
  },
  {
    id: "n3",
    outlet: "Inequality.gov",
    title: "The Hidden Risks of Passive Investing",
    date: "February 17, 2022",
    url: "https://inequality.org/article/from-the-kingpins-of-private-equity-a-new-dagger-to-democracy",
    paperId: "p18"
  },
  {
    id: "n4",
    outlet: "Columbia Business School",
    title: "Regulations, Costs of Public Companies, IPO Decline",
    date: "August 13, 2025",
    url: "https://business.columbia.edu/research-brief/regulations-costs-public-companies-ipo-decline",
      paperId: "p9"
  },
  {
    id: "n16",
    outlet: "Apple Podcasts",
    title: "What the Data Reveals About Startup Boards and Private Equity (Boardroom Governance with Evan Epstein)",
    date: "February 3, 2026",
    url: "https://podcasts.apple.com/us/podcast/michael-ewens-columbia-business-school-what-the-data/id1513064579?i=1000747864227",
    paperId: "p2"
  },
  {
    id: "n17",
    outlet: "BusinessWire",
    title: "Michael Ewens joined AIF Global's Board of Academic Advisors",
    date: "January 28, 2026",
    url: "https://www.businesswire.com/news/home/20260128606780/en/AIF-Global-Enters-Third-Decade-of-Investor-Programming-Launches-New-Private-Wealth-Center-APAC-Expansion-Rapid-Global-Growth-of-Future-Leaders-Program"
  },
  {
    id: "n5",
    outlet: "Bloomberg",
    title: "After Latest IPO Setbacks, There's Unicorn Blood in the Streets",
    date: "October 19, 2023",
    url: "https://www.bloomberg.com/news/articles/2019-10-03/after-latest-ipo-setbacks-there-s-unicorn-blood-in-the-streets",
      paperId: "p9"
  },
  {
    id: "n6",
    outlet: "The Economist",
    title: "American Startups Have Less Need to List on the Stockmarket",
    date: "September 29, 2018",
    url: "https://www.economist.com/finance-and-economics/2018/09/29/american-startups-have-less-need-to-list-on-the-stockmarket",
      paperId: "p9"
  },
  {
    id: "n7",
    outlet: "NBER",
    title: "The Rise of Private Financing for Entrepreneurs",
    date: "March 22, 2022",
    url: "https://www.nber.org/be-20221/rise-private-financing-entrepreneurs?page=1&perPage=50",
      paperId: "p7"
  },
  {
    id: "n8",
    outlet: "Harvard Law School Forum on Corporate Governance",
    title: "Private or Public Equity? The Evolving Entrepreneurial Finance Landscape",
    date: "March 3, 2022",
    url: "https://corpgov.law.harvard.edu/2022/03/03/private-or-public-equity-the-evolving-entrepreneurial-finance-landscape/",
      paperId: "p7"
  },
  {
    id: "n9",
    outlet: "Harvard Law School Forum on Corporate Governance",
    title: "The Evolution of CEO Compensation in Venture Capital Backed Startups",
    date: "August 21, 2020",
    url: "https://corpgov.law.harvard.edu/2020/08/21/the-evolution-of-ceo-compensation-in-venture-capital-backed-startups/",
      paperId: "p4"
  },
  {
    id: "n10",
    outlet: "SEC",
    title: "Office of the Advocate for Small Business Capital Formation",
    date: "September 1, 2024",
    url: "https://www.sec.gov/files/2024-oasb-annual-report.pdf",
      paperId: "p3"
  },
  {
    id: "n11",
    outlet: "FINRA",
    title: "FINRA Seeks Comment on Concept Proposal for a Liquidity Risk Management Rule",
    date: "June 12, 2023",
    url: "https://www.finra.org/rules-guidance/notices/23-11",
      paperId: "p3"
  },
  {
    id: "n12",
    outlet: "IFRS",
    title: "General Requirements for Disclosure of Sustainability-related Financial Information",
    date: "June 15, 2023",
    url: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/",
      paperId: "p3"
  }
];

export function sortPressByDate(items: PressItem[]): PressItem[] {
  return [...items].sort((a, b) => {
    const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (dateDiff !== 0) return dateDiff;
    return parseInt(b.id.replace('n', '')) - parseInt(a.id.replace('n', ''));
  });
}

export const courses: Course[] = [
  {
    id: "c21",
    title: "Private Equity PhD Workshop (EFA)",
    institution: "European Finance Association",
    level: "PhD",
    year: "2026",
    syllabusUrl: "https://phd.pe.finance/"
  },
  {
    id: "c19",
    title: "Private Equity Capstone",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2026–"
  },
  {
    id: "c20",
    title: "Advanced Private Equity",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2024–"
  },
  {
    id: "c1",
    title: "Private Equity Deals",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2025–",
    syllabusUrl:"https://courses.business.columbia.edu/B8417"
  },
  {
    id: "c2",
    title: "Private Equity Value Creation",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2025–2026",
    syllabusUrl:"https://courses.business.columbia.edu/B8329"
  },
  {
    id: "c3",
    title: "Private Equity Field Study",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2024–",
    syllabusUrl:"https://business.columbia.edu/privateequity/private-equity-field-study"
  },
  {
    id: "c4",
    title: "Private Equity Allocation",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2024",
    syllabusUrl: "https://courses.business.columbia.edu/B8335"
  },
  {
    id: "c6",
    title: "Current Topics in Private Equity",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2023–2024"
  },
  {
    id: "c7",
    title: "Research in Entrepreneurial Finance",
    institution: "Columbia Business School",
    level: "PhD",
    year: "2023–",
    syllabusUrl: "https://entrepreneurial.finance/"
  },
  {
    id: "c8",
    title: "Entrepreneurial Finance",
    institution: "Columbia Business School",
    level: "MBA",
    year: "2021, 2023, 2024"
  },
  {
    id: "c9",
    title: "Race and Gender in Entrepreneurial Finance",
    institution: "NBER Entrepreneurship Bootcamp",
    level: "PhD",
    year: "2023–2024",
    syllabusUrl: "https://www.nber.org/conferences/entrepreneurship-research-boot-camp-summer-2024"
  },
  {
    id: "c10",
    title: "Corporate Finance",
    institution: "Caltech",
    level: "Undergraduate",
    year: "2014–2019"
  },
  {
    id: "c11",
    title: "Venture Capital",
    institution: "Caltech",
    level: "Undergraduate",
    year: "2014–2019"
  },
  {
    id: "c12",
    title: "Applied Methods for the Social Sciences",
    institution: "Caltech",
    level: "PhD",
    year: "2014–2019"
  },
  {
    id: "c13",
    title: "Introduction to Financial Accounting",
    institution: "Caltech",
    level: "Undergraduate",
    year: "2016–2019"
  },
  {
    id: "c14",
    title: "New Venture Finance",
    institution: "UCSD Rady School of Management",
    level: "MBA",
    year: "2015"
  },
  {
    id: "c15",
    title: "Private Equity Finance",
    institution: "Carnegie Mellon Tepper",
    level: "MBA",
    year: "2014"
  },
  {
    id: "c16",
    title: "Venture Capital Finance",
    institution: "Carnegie Mellon Tepper",
    level: "MBA",
    year: "2010–2014"
  },
  {
    id: "c17",
    title: "Entrepreneurial Finance",
    institution: "Carnegie Mellon Tepper",
    level: "Undergraduate",
    year: "2010–2014"
  },
  {
    id: "c18",
    title: "Empirical Methods for Corporate Finance and Accounting",
    institution: "Carnegie Mellon Tepper",
    level: "PhD",
    year: "2011–2014"
  }
  
];

export const projectItems: ProjectItem[] = [
  {
    id: "proj12",
    title: "Intangible Capital Data",
    description: "Annual knowledge and organization capital stocks for U.S. public firms, built from Compustat with the parameter estimates of Ewens, Peters and Wang (2024), Management Science. The site offers the stocks and the industry-level parameters as CSV downloads, a Python package, figures on what the data show, and documentation on how the stocks are built. The data are updated as fiscal years close.",
    url: "https://intangiblesdata.org/"
  },
  {
    id: "proj1",
    title: "Gender Equity in Private Equity",
    description: "We are building a comprehensive database of private equity professionals, their demographics and career trajectories. The goal: to describe gender representation and understand the constraints faced by under-represented workers in the industry. The draft report was released in September 2024.",
    url: "https://genderequityinpe.com/"
  },
  {
    id: "proj2",
    title: "Blue Sky Law Data",
    description: "This website provides the background and data for the NSF-funded 'The Impact of Securities Regulation on Financial Development and Entrepreneurship'. The project aims to document the history of state securities laws from 1948 to 1980, characterize the stringency of those laws over time, and connect the laws' characteristics to economic outcomes.",
    url: "https://blueskylaws.org/"
  },
  {
    id: "proj3",
    title: "Summer PhD Workshop on Entrepreneurial Finance",
    description: "This week-long workshop follows the structure of the Entrepreneurial Finance Ph.D. course with modifications. We cover major topics from the 6-week in-person course and highlight key institutional details required for successful entrepreneurial finance research. Students have ample opportunities to interact with peers and participating faculty.",
    url: "https://entrepreneurial.finance/summer-phd-workshop/"
  },
  {
    id: "proj4",
    title: "Entrepreneurial Finance: A PhD Course",
    description: "The course aims to provide an overview of modern research in entrepreneurial finance and, more importantly, provide the foundation for success in producing research: mastering institutional details. These include definitions, industry norms, regulations, laws, databases, disclosure rules, and more.",
    url: "https://entrepreneurial.finance/"
  },
  {
    id: "proj5",
    title: "Workshop on Entrepreneurial Finance and Innovation (WEFI)",
    description: "A virtual workshop (held on Mondays) featuring research in entrepreneurial finance and innovation. We also hold lectures and student-led conferences. Co-organizers are Camille Hebert (Univ. of Toronto), Song Ma (Yale) and Melanie Wallskog (Duke).",
    url: "https://workshop-efi.com/"
  },
  {
    id: "proj6",
    title: "Gender, Race and Entrepreneurship Lecture",
    description: "A review of the economics of discrimination with a focus on the unique ways it manifests itself in firm formation and financing decisions. The presentation covers recent advances in testing alternative explanations for differential treatment by race and proposes a framework for future research.",
    url: "https://workshop-efi.com/lecture-series/gender-race-entreprenership/"
  },
  {
    id: "proj7",
    title: "Race and Gender in Entrepreneurial Finance",
    description: "This website is the companion to 'Race and Gender in Entrepreneurial Finance' prepared for the Handbook on the Economics of Corporate Finance. The site details statistics related to race and gender in entrepreneurship, data used in the paper, references, and teaching slides.",
    url: "https://foundinggaps.com/"
  },
  {
    id: "proj8",
    title: "Columbia PE Research Conference",
    description: "This two-day conference brings together leading academics studying private equity, venture capital and entrepreneurial finance. Co-organized with Emmanuel Yimfor (Columbia).",
    url: "https://columbiapeconference.com/"
  },
  {
    id: "proj9",
    title: "Private or Public Equity?",
    description: "This website is the companion to 'Private or Public Equity? The Evolving Entrepreneurial Finance Landscape' joint with Joan Farre-Mensa. The site provides detail on the data used in the paper, references, presentation slides and teaching slides.",
    url: "https://privatepublicmkts.com/"
  },
  {
    id: "proj10",
    title: "Website Advice for Ph.D. Job Candidates",
    description: "Recruiting season for econ and finance PhDs is about preparing your job market paper, writing your research statement, and practicing your job talk. You should also have a website, but not just any website. Email me for slides that I made for my students that job market candidates may find helpful.",
    url: "mailto:michael.ewens@columbia.edu"
  },
  {
    id: "proj11",
    title: "Founding Patents",
    description: "This project provides data on the founding year for U.S.-based firms to whom patents were assigned from 1976-2021 (co-created with Matt Marx).",
    url: "https://foundingpatents.com/"
  }
];

function assertUniqueIds<T extends { id: string }>(label: string, items: T[]) {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate id "${item.id}" in ${label} array. Pick a new id.`);
    }
    seen.add(item.id);
  }
}

assertUniqueIds("papers", papers);
assertUniqueIds("press", press);
assertUniqueIds("courses", courses);
assertUniqueIds("projects", projects);
assertUniqueIds("projectItems", projectItems);
