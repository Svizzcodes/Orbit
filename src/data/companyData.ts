const createCompanyData = (data: any) => ({
  ...data,
  companyName: data.companyName,
});

export const AMAZON_DATA = createCompanyData({
  companyName: 'Amazon',
  sources: {
    financial: 'https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting',
    sentiment: 'https://www.kaggle.com/datasets/bittlingmayer/amazonreviews',
    liveSignals: 'SERP API primary, curated review dataset fallback',
  },
  monthly: [
    { month: 'Jan', revenue: 124000000000, expenses: 111100000000, profit: 12900000000, sentiment: 73, cashFlow: 11800000000 },
    { month: 'Feb', revenue: 127500000000, expenses: 113400000000, profit: 14100000000, sentiment: 74, cashFlow: 12000000000 },
    { month: 'Mar', revenue: 132800000000, expenses: 118300000000, profit: 14500000000, sentiment: 71, cashFlow: 13100000000 },
    { month: 'Apr', revenue: 138900000000, expenses: 122100000000, profit: 16800000000, sentiment: 77, cashFlow: 14900000000 },
    { month: 'May', revenue: 143400000000, expenses: 125200000000, profit: 18200000000, sentiment: 79, cashFlow: 17000000000 },
    { month: 'Jun', revenue: 149600000000, expenses: 129400000000, profit: 20200000000, sentiment: 78, cashFlow: 18800000000 },
  ],
  revenueByProduct: [
    { name: 'E-commerce Retail', value: 80800000000 },
    { name: 'AWS (Cloud)', value: 39700000000 },
    { name: 'Advertising', value: 18100000000 },
    { name: 'Subscription Services', value: 11000000000 },
  ],
  sentiment: {
    overview: { overall: 76, positive: 60, neutral: 22, negative: 18 },
    aspects: [
      { name: 'Delivery Speed', score: 90 },
      { name: 'Product Variety', score: 87 },
      { name: 'Seller Trust', score: 58 },
      { name: 'Returns Experience', score: 66 },
    ],
    signals: {
      positive: [
        { text: 'Delivery is fast and reliable in metro areas', agreement: 78, aspect: 'Logistics' },
        { text: 'Huge product variety makes it a one-stop shop', agreement: 72, aspect: 'Catalog' },
        { text: 'Prime benefits still feel worth it for frequent buyers', agreement: 67, aspect: 'Membership' },
        { text: 'Easy order tracking reduces anxiety during major sale events', agreement: 63, aspect: 'Experience' },
        { text: 'Same-day grocery and essentials ordering saves time', agreement: 69, aspect: 'Convenience' },
      ],
      negative: [
        { text: 'Too many fake or duplicate listings slip into search', agreement: 62, aspect: 'Trust' },
        { text: 'Refunds can take too long on higher-value purchases', agreement: 58, aspect: 'Support' },
        { text: 'Seller quality is inconsistent across third-party merchants', agreement: 64, aspect: 'Quality' },
        { text: 'Pricing changes too often to trust wishlist deals', agreement: 49, aspect: 'Pricing' },
        { text: 'Customer support struggles with multi-seller disputes', agreement: 52, aspect: 'Service' },
      ],
    },
    regionalInsights: [
      { region: 'India', status: 'Strong', reason: 'Value pricing and fast delivery expansion are resonating in metro and Tier-2 cities.' },
      { region: 'United States', status: 'Strong', reason: 'Prime ecosystem, fulfillment density, and cross-category convenience drive repeat orders.' },
      { region: 'Europe', status: 'Moderate', reason: 'Convenience is strong, but regulation and local marketplace competition constrain sentiment.' },
      { region: 'Low-coverage rural zones', status: 'Weak', reason: 'Delivery delays and weaker seller trust reduce satisfaction outside core networks.' },
    ],
    complaints: [
      { keyword: 'fake products', count: 846, trend: 'up' },
      { keyword: 'refund delays', count: 603, trend: 'up' },
      { keyword: 'seller quality mismatch', count: 511, trend: 'stable' },
      { keyword: 'late deliveries', count: 402, trend: 'down' },
      { keyword: 'search clutter', count: 356, trend: 'up' },
    ],
  },
  expenses: [
    { category: 'Fulfillment', amount: 84200000000, color: 'hsl(185, 72%, 42%)' },
    { category: 'Technology & Content', amount: 34700000000, color: 'hsl(38, 92%, 52%)' },
    { category: 'Marketing', amount: 13200000000, color: 'hsl(280, 60%, 55%)' },
    { category: 'General & Admin', amount: 9700000000, color: 'hsl(160, 72%, 38%)' },
  ],
  insights: [
    { trigger: 'Tier-2 India acceleration', sentimentFactor: 'India logistics sentiment is outperforming overall brand sentiment by 11 points.', action: 'Prioritize same-day delivery storytelling and local-language offers in Tier-2 cities.', confidence: 94, severity: 'low' },
    { trigger: 'Seller trust drag', sentimentFactor: 'Fake product and search clutter complaints now account for 27% of friction mentions.', action: 'Deploy stronger seller badging, authenticity messaging, and dispute-resolution shortcuts.', confidence: 91, severity: 'high' },
    { trigger: 'Prime conversion headroom', sentimentFactor: 'Membership-value signals remain positive even as price volatility complaints rise.', action: 'Bundle Prime value proof with grocery and entertainment retention campaigns.', confidence: 86, severity: 'medium' },
  ],
  marketing: {
    companyName: 'Amazon',
    demographics: [
      { category: 'Age', value: '18-45', insight: 'Core share is convenience-driven working adults and young families.' },
      { category: 'Region', value: 'US + India', insight: 'The strongest growth pool combines mature Prime users with fast-growing Indian shoppers.' },
      { category: 'Behavior', value: 'High-frequency mobile buyers', insight: 'App-led browsing dominates flash-sale and replenishment missions.' },
    ],
    segments: [
      { name: 'Prime urban households', value: 44, insight: 'High retention and high basket size anchored by convenience.', revenue: 64000000000, satisfaction: 83 },
      { name: 'Tier-2 value seekers', value: 31, insight: 'Fastest growth segment responding to deals, logistics, and electronics selection.', revenue: 31200000000, satisfaction: 77 },
      { name: 'Small-business bulk buyers', value: 25, insight: 'Bulk essentials and business procurement increase repeat value.', revenue: 19800000000, satisfaction: 74 },
    ],
    regions: [
      { name: 'India', potential: 32000000000, trend: 'up', sentiment: 84, rationale: 'Tier-2 adoption and festival demand remain strong.' },
      { name: 'United States', potential: 46000000000, trend: 'up', sentiment: 81, rationale: 'Prime ecosystem and fast fulfillment sustain loyalty.' },
      { name: 'Middle East', potential: 12000000000, trend: 'up', sentiment: 69, rationale: 'Cross-border assortment is attractive but logistics still limit consistency.' },
      { name: 'Low-coverage rural clusters', potential: 8000000000, trend: 'down', sentiment: 54, rationale: 'Coverage gaps and seller trust remain unresolved.' },
    ],
    sentimentImpact: [
      { title: 'Delivery delight boosts conversion', description: 'Fast delivery mentions correlate with the strongest add-to-cart lift across high-frequency shoppers.' },
      { title: 'Trust issues hit premium categories hardest', description: 'Authenticity complaints suppress higher-value electronics and beauty conversion.' },
      { title: 'Prime value offsets pricing friction', description: 'Members tolerate price changes better when shipping and streaming value are visible.' },
    ],
    trends: [
      {
        title: 'Speed-led Campaigns',
        description: 'Same-day and sub-day delivery ads generate the strongest engagement when positioned as time-saving lifestyle content.',
        suggestion: 'Promote same-day delivery with city-specific promise windows and urgency-led creative.',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Festival Mega-sale Storytelling',
        description: 'India-focused festive campaigns perform better when they center gifting moments rather than raw discount banners.',
        suggestion: 'Build festival stories around families, gifting, and limited-time regional assortments.',
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Trust & Authenticity Campaigns',
        description: 'Proof-led creative about verified sellers and authenticity checks improves confidence in premium categories.',
        suggestion: 'Show authenticity badges, warehouse checks, and seller verification in video explainers.',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Influencer Unboxing Ecosystems',
        description: 'Creator unboxings increase discovery for new categories by making assortment breadth feel curated rather than overwhelming.',
        suggestion: 'Pair creators with guided storefronts and cart-building sequences before sale events.',
        image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Prime Value Storytelling',
        description: 'Subscription campaigns convert best when shipping, entertainment, and grocery perks are shown together.',
        suggestion: 'Package Prime as a total household value stack instead of a shipping-only offer.',
        image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&q=80&w=800',
      },
    ],
    recommendations: [
      { strategy: 'Expand fast-delivery campaigns in Tier-2 Indian cities using local-language creative.', region: 'India' },
      { strategy: 'Launch authenticity-first ads for electronics and beauty to repair seller trust.', region: 'United States' },
      { strategy: 'Pair Prime acquisition with grocery and entertainment bundles for families.', region: 'North America' },
      { strategy: 'Create search-cleanup experiments that reduce sponsored clutter on high-intent pages.', region: 'Global' },
      { strategy: 'Use creator storefronts for festival mega-sale curation and cart-building.', region: 'India' },
      { strategy: 'Run price-stability messaging on wishlist and deal-tracking surfaces.', region: 'Global' },
      { strategy: 'Prioritize replenishment marketing for household essentials and pharmacy categories.', region: 'United States' },
      { strategy: 'Surface faster dispute resolution for high-value multi-seller orders.', region: 'Europe' },
    ],
    competitors: [
      { name: 'Flipkart', strength: 'India marketplace depth', weakness: 'Lower logistics consistency across long-tail regions', gap: 'Win with faster fulfillment and stronger Prime habit loops.' },
      { name: 'Walmart', strength: 'Omnichannel pickup and grocery presence', weakness: 'Weaker marketplace breadth and digital discovery', gap: 'Push assortment + Prime convenience to defend urban households.' },
      { name: 'Target', strength: 'Brand curation and owned-label trust', weakness: 'Limited breadth relative to Amazon', gap: 'Counter with verified premium-category assortment and delivery speed.' },
    ],
    whatWorks: [
      { item: 'Fast delivery promises', impact: 'Conversion +18%' },
      { item: 'Broad assortment discovery', impact: 'Basket size +11%' },
      { item: 'Prime habit loop', impact: 'Retention +14%' },
    ],
    whatDoesnt: [
      { item: 'Seller quality inconsistency', impact: 'Trust -22%' },
      { item: 'Refund delays on complex orders', impact: 'Support friction +17%' },
      { item: 'Price volatility in electronics', impact: 'Wishlist conversion -9%' },
    ],
  },
});

export const TESLA_DATA = createCompanyData({
  companyName: 'Tesla',
  sources: {
    financial: 'https://www.kaggle.com/datasets/rpaguirre/tesla-stock-price',
    sentiment: 'https://www.kaggle.com/datasets/yash612/tesla-tweets-sentiment',
    liveSignals: 'SERP API primary, curated tweet/review dataset fallback',
  },
  monthly: [
    { month: 'Jan', revenue: 8120000000, expenses: 6390000000, profit: 1730000000, sentiment: 80, cashFlow: 1430000000 },
    { month: 'Feb', revenue: 8460000000, expenses: 6580000000, profit: 1880000000, sentiment: 79, cashFlow: 1580000000 },
    { month: 'Mar', revenue: 7760000000, expenses: 6990000000, profit: 770000000, sentiment: 74, cashFlow: 310000000 },
    { month: 'Apr', revenue: 8930000000, expenses: 7060000000, profit: 1870000000, sentiment: 83, cashFlow: 1710000000 },
    { month: 'May', revenue: 9480000000, expenses: 7360000000, profit: 2120000000, sentiment: 85, cashFlow: 1910000000 },
    { month: 'Jun', revenue: 9720000000, expenses: 7580000000, profit: 2140000000, sentiment: 81, cashFlow: 2050000000 },
  ],
  revenueByProduct: [
    { name: 'Vehicle Sales', value: 7040000000 },
    { name: 'Energy Generation & Storage', value: 1270000000 },
    { name: 'Services & Other', value: 760000000 },
    { name: 'Software / FSD', value: 650000000 },
  ],
  sentiment: {
    overview: { overall: 72, positive: 55, neutral: 17, negative: 28 },
    aspects: [
      { name: 'Performance', score: 95 },
      { name: 'Safety Reputation', score: 89 },
      { name: 'Software Reliability', score: 51 },
      { name: 'Service Availability', score: 48 },
    ],
    signals: {
      positive: [
        { text: 'Acceleration and performance are unmatched', agreement: 81, aspect: 'Performance' },
        { text: 'Crash safety results make the cars feel trustworthy', agreement: 74, aspect: 'Safety' },
        { text: 'Tesla tunnel and infrastructure demos make the brand feel futuristic', agreement: 63, aspect: 'Innovation' },
        { text: 'Autopilot and OTA updates feel ahead of legacy brands', agreement: 67, aspect: 'Software' },
        { text: 'Minimalist design still feels premium and recognizable', agreement: 59, aspect: 'Design' },
      ],
      negative: [
        { text: 'Software bugs and updates can break familiar features', agreement: 71, aspect: 'Software' },
        { text: 'Service wait times are too long when repairs are needed', agreement: 66, aspect: 'Service' },
        { text: 'Charging access is uneven outside the strongest networks', agreement: 62, aspect: 'Infrastructure' },
        { text: 'Build consistency and panel gaps still get mentioned', agreement: 48, aspect: 'Quality' },
        { text: 'Pricing is hard to justify against newer EV competitors', agreement: 54, aspect: 'Pricing' },
      ],
    },
    regionalInsights: [
      { region: 'United States', status: 'Strong', reason: 'Brand leadership, mature charging access, and early-adopter demand support positive sentiment.' },
      { region: 'Europe', status: 'Moderate', reason: 'EV policy helps demand, but local premium brands and pricing pressure keep sentiment mixed.' },
      { region: 'China', status: 'Moderate', reason: 'Scale and manufacturing help, but BYD competition narrows enthusiasm.' },
      { region: 'Developing regions', status: 'Weak', reason: 'Charging gaps and price barriers limit ownership confidence.' },
    ],
    complaints: [
      { keyword: 'software bugs', count: 471, trend: 'up' },
      { keyword: 'service delays', count: 433, trend: 'up' },
      { keyword: 'charging gaps', count: 318, trend: 'stable' },
      { keyword: 'panel gaps', count: 214, trend: 'down' },
      { keyword: 'phantom braking', count: 202, trend: 'up' },
    ],
  },
  expenses: [
    { category: 'Manufacturing', amount: 3610000000, color: 'hsl(280, 60%, 55%)' },
    { category: 'R&D', amount: 2260000000, color: 'hsl(215, 80%, 60%)' },
    { category: 'Infrastructure', amount: 1280000000, color: 'hsl(185, 72%, 42%)' },
    { category: 'Service Network', amount: 930000000, color: 'hsl(38, 92%, 52%)' },
  ],
  insights: [
    { trigger: 'Safety leadership remains a moat', sentimentFactor: 'Crash-safety and durability narratives outperform overall sentiment by 19 points.', action: 'Anchor launch campaigns in safety engineering proof and controlled public durability demos.', confidence: 95, severity: 'low' },
    { trigger: 'Software confidence is the primary drag', sentimentFactor: 'Bug and feature-regression complaints now lead all negative signal clusters.', action: 'Slow the pace of broad feature rollouts and use staged release storytelling before major updates.', confidence: 93, severity: 'high' },
    { trigger: 'Infrastructure storytelling still wins attention', sentimentFactor: 'Vegas Loop and charging-network mentions lift innovation sentiment despite service concerns.', action: 'Use real-world infrastructure demos to rebuild trust while expanding service coverage messaging.', confidence: 87, severity: 'medium' },
  ],
  marketing: {
    companyName: 'Tesla',
    demographics: [
      { category: 'Age', value: '25-55', insight: 'Core demand comes from affluent early adopters and premium-upgrade EV buyers.' },
      { category: 'Income', value: '$100k+', insight: 'Purchase intent remains concentrated among high-disposable-income households.' },
      { category: 'Mindset', value: 'Innovation + status', insight: 'Performance and future-facing identity matter as much as sustainability.' },
    ],
    segments: [
      { name: 'Performance-led EV adopters', value: 39, insight: 'Drawn by acceleration, design, and engineering reputation.', revenue: 4180000000, satisfaction: 82 },
      { name: 'Eco-premium commuters', value: 34, insight: 'Value charging convenience and lower running costs but are sensitive to service quality.', revenue: 2960000000, satisfaction: 71 },
      { name: 'Fleet and energy buyers', value: 27, insight: 'Megapack and commercial buyers respond to infrastructure credibility.', revenue: 1890000000, satisfaction: 76 },
    ],
    regions: [
      { name: 'United States', potential: 29000000000, trend: 'up', sentiment: 79, rationale: 'Strong brand pull and better charging density sustain demand.' },
      { name: 'Europe', potential: 21000000000, trend: 'up', sentiment: 68, rationale: 'EV adoption tailwinds help, but software and price scrutiny remain high.' },
      { name: 'China', potential: 25000000000, trend: 'stable', sentiment: 66, rationale: 'Scale is strong, yet competition from BYD intensifies value pressure.' },
      { name: 'Developing regions', potential: 9000000000, trend: 'down', sentiment: 49, rationale: 'Infrastructure and pricing barriers block mainstream growth.' },
    ],
    sentimentImpact: [
      { title: 'Safety proof is a powerful trust repair tool', description: 'Safety-led storytelling outperforms product spec messaging when software concerns rise.' },
      { title: 'Service friction damages recommendation intent', description: 'Repair delays have a disproportionate effect on referral willingness and repeat purchase confidence.' },
      { title: 'Innovation content is strongest when grounded in real use', description: 'Infrastructure demos and engineering tests outperform abstract future claims.' },
    ],
    trends: [
      {
        title: 'Engineering Stunts',
        description: 'Extreme durability, range, and crash-safety demonstrations generate the cleanest high-intent buzz.',
        suggestion: 'Showcase battery endurance, crash resilience, and braking performance in controlled public tests.',
        image: 'https://images.unsplash.com/photo-1511391409281-6927aee1d7c9?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Founder-led Storytelling',
        description: 'Leadership narrative still creates reach, but audience response improves when the message is structured and product-tied.',
        suggestion: 'Use disciplined launch narratives instead of fragmented social posting during major releases.',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Real-world Infrastructure Demos',
        description: 'Tunnels, charging networks, and city-scale mobility demonstrations make innovation feel tangible.',
        suggestion: 'Expand public infrastructure showcases in markets where charging trust is weakest.',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Software Feature Showcases',
        description: 'OTA and FSD content drives curiosity, but backlash rises when features feel unstable or overpromised.',
        suggestion: 'Use controlled rollouts, clearer version labeling, and safety framing before global launches.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Owner Community Content',
        description: 'Real owner footage and explainers increase credibility more than polished brand-only claims.',
        suggestion: 'Reward community creators for documenting charging, road trips, and software improvements.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      },
    ],
    recommendations: [
      { strategy: 'Lead with crash safety and performance proof in premium-market campaigns.', region: 'United States' },
      { strategy: 'Expand service-network reassurance content before pushing FSD narratives.', region: 'Europe' },
      { strategy: 'Use charging-access education and trip-planning content to address adoption hesitation.', region: 'Developing regions' },
      { strategy: 'Bundle Megapack and infrastructure case studies for B2B credibility.', region: 'APAC' },
      { strategy: 'Run software rollout diaries that explain what changed and who should opt in.', region: 'Global' },
      { strategy: 'Activate owner ambassadors to document real-world long-distance charging experiences.', region: 'North America' },
      { strategy: 'Position Model-line value against BMW EV and Mercedes EV on total ownership cost.', region: 'Europe' },
      { strategy: 'Turn Vegas Loop and infrastructure showcases into modular regional proof campaigns.', region: 'United States' },
    ],
    competitors: [
      { name: 'BYD', strength: 'Aggressive pricing and volume scale', weakness: 'Weaker premium-software halo', gap: 'Differentiate with safety proof, design, and OTA maturity.' },
      { name: 'BMW EV', strength: 'Build quality and premium heritage', weakness: 'Less iconic charging ecosystem', gap: 'Own the infrastructure-and-software story more clearly.' },
      { name: 'Mercedes EV', strength: 'Luxury comfort and brand prestige', weakness: 'Lower innovation excitement among younger buyers', gap: 'Push engineering theatre and high-performance identity.' },
    ],
    whatWorks: [
      { item: 'Performance storytelling', impact: 'Intent +16%' },
      { item: 'Safety engineering proof', impact: 'Trust +13pts' },
      { item: 'Owner community advocacy', impact: 'Credibility +11pts' },
    ],
    whatDoesnt: [
      { item: 'Software reliability issues', impact: 'Negative sentiment +30%' },
      { item: 'Slow repair/service network', impact: 'Referral intent -14%' },
      { item: 'Infrastructure gaps in weaker regions', impact: 'Adoption confidence -12pts' },
    ],
  },
});

export const STARBUCKS_DATA = createCompanyData({
  companyName: 'Starbucks',
  sources: {
    financial: 'https://www.kaggle.com/datasets/starbucks/store-locations',
    sentiment: 'https://www.kaggle.com/datasets/sbhatti/coffee-shop-reviews',
    liveSignals: 'SERP API primary, curated review dataset fallback',
  },
  monthly: [
    { month: 'Jan', revenue: 4460000000, expenses: 3390000000, profit: 1070000000, sentiment: 82, cashFlow: 810000000 },
    { month: 'Feb', revenue: 4510000000, expenses: 3410000000, profit: 1100000000, sentiment: 84, cashFlow: 820000000 },
    { month: 'Mar', revenue: 4630000000, expenses: 3510000000, profit: 1120000000, sentiment: 80, cashFlow: 850000000 },
    { month: 'Apr', revenue: 4780000000, expenses: 3600000000, profit: 1180000000, sentiment: 86, cashFlow: 920000000 },
    { month: 'May', revenue: 5090000000, expenses: 3780000000, profit: 1310000000, sentiment: 88, cashFlow: 1060000000 },
    { month: 'Jun', revenue: 5250000000, expenses: 3890000000, profit: 1360000000, sentiment: 84, cashFlow: 1150000000 },
  ],
  revenueByProduct: [
    { name: 'Beverages (Coffee, Tea)', value: 3280000000 },
    { name: 'Food (Bakery, Snacks)', value: 1090000000 },
    { name: 'Merchandise', value: 430000000 },
    { name: 'Ready-to-drink Products', value: 450000000 },
  ],
  sentiment: {
    overview: { overall: 80, positive: 63, neutral: 15, negative: 22 },
    aspects: [
      { name: 'Taste', score: 92 },
      { name: 'Brand Experience', score: 88 },
      { name: 'Pricing Value', score: 49 },
      { name: 'Peak-hour Speed', score: 57 },
    ],
    signals: {
      positive: [
        { text: 'Consistent taste and quality keep people coming back', agreement: 76, aspect: 'Taste' },
        { text: 'Great cafe ambience works as a social and work space', agreement: 71, aspect: 'Experience' },
        { text: 'Strong brand experience feels dependable across cities', agreement: 68, aspect: 'Brand' },
        { text: 'Mobile ordering is convenient for busy routines', agreement: 63, aspect: 'Digital' },
        { text: 'Seasonal drinks create excitement and repeat visits', agreement: 65, aspect: 'Seasonality' },
      ],
      negative: [
        { text: 'Too expensive for daily consumption', agreement: 73, aspect: 'Pricing' },
        { text: 'Long wait times during peak hours are frustrating', agreement: 58, aspect: 'Operations' },
        { text: 'Service consistency varies too much by store', agreement: 52, aspect: 'Service' },
        { text: 'Heavy customization slows the line for everyone', agreement: 46, aspect: 'Workflow' },
        { text: 'Some markets need stronger local menu relevance', agreement: 41, aspect: 'Localization' },
      ],
    },
    regionalInsights: [
      { region: 'United States', status: 'Strong', reason: 'Starbucks fits into daily routines and “third place” culture exceptionally well.' },
      { region: 'Asia', status: 'Strong', reason: 'The brand retains aspirational appeal and social visibility, especially in urban centers.' },
      { region: 'Europe', status: 'Moderate', reason: 'Recognition is strong, but local cafe culture limits emotional differentiation.' },
      { region: 'Price-sensitive regions', status: 'Weak', reason: 'Premium pricing caps visit frequency and reduces habit formation.' },
    ],
    complaints: [
      { keyword: 'high prices', count: 694, trend: 'up' },
      { keyword: 'long wait times', count: 441, trend: 'up' },
      { keyword: 'inconsistent service', count: 297, trend: 'stable' },
      { keyword: 'limited seating', count: 189, trend: 'down' },
      { keyword: 'slow customization flow', count: 176, trend: 'stable' },
    ],
  },
  expenses: [
    { category: 'Store Operations', amount: 1840000000, color: 'hsl(160, 72%, 38%)' },
    { category: 'Cost of Sales', amount: 1470000000, color: 'hsl(280, 60%, 55%)' },
    { category: 'Rent & Lease', amount: 1020000000, color: 'hsl(215, 80%, 60%)' },
    { category: 'Marketing', amount: 520000000, color: 'hsl(38, 92%, 52%)' },
  ],
  insights: [
    { trigger: 'Pricing resistance is the main friction', sentimentFactor: 'Price complaints now exceed wait-time complaints by a wide margin.', action: 'Create bundle-value messaging and limited-time frequency offers rather than blanket discounting.', confidence: 94, severity: 'high' },
    { trigger: 'Brand ritual remains strong', sentimentFactor: 'Taste and experience signals outperform overall sentiment by double digits.', action: 'Double down on ritual-driven campaigns around commuting, studying, and seasonal habits.', confidence: 90, severity: 'low' },
    { trigger: 'Peak-hour operations need a story and a fix', sentimentFactor: 'Morning-line frustration is strongest in high-density urban stores.', action: 'Promote mobile-order speed lanes only after operational improvements are in place.', confidence: 86, severity: 'medium' },
  ],
  marketing: {
    companyName: 'Starbucks',
    demographics: [
      { category: 'Age', value: 'Gen Z + Millennials', insight: 'Younger urban consumers drive culture, app usage, and seasonal buzz.' },
      { category: 'Location', value: 'Urban professionals + students', insight: 'Visits cluster around commute, study, and social break occasions.' },
      { category: 'Behavior', value: 'Routine-driven mobile users', insight: 'Repeat frequency is strongest where mobile order and rewards are embedded.' },
    ],
    segments: [
      { name: 'Morning routine commuters', value: 37, insight: 'Depend on speed, predictability, and app-led pickup.', revenue: 2020000000, satisfaction: 75 },
      { name: 'Gen Z social sippers', value: 34, insight: 'Seasonal drinks, visuals, and lifestyle relevance drive visitation.', revenue: 1560000000, satisfaction: 79 },
      { name: 'Loyal rewards regulars', value: 29, insight: 'High-frequency users respond to perks and personalized offers.', revenue: 1410000000, satisfaction: 81 },
    ],
    regions: [
      { name: 'United States', potential: 24000000000, trend: 'up', sentiment: 82, rationale: 'Lifestyle integration and high rewards adoption keep the brand sticky.' },
      { name: 'Asia', potential: 20000000000, trend: 'up', sentiment: 80, rationale: 'Aspirational appeal and social visibility remain strong in urban hubs.' },
      { name: 'Middle East', potential: 9000000000, trend: 'stable', sentiment: 70, rationale: 'Premium positioning works in select cities but needs stronger localization.' },
      { name: 'Price-sensitive regions', potential: 7000000000, trend: 'down', sentiment: 56, rationale: 'Premium pricing suppresses habitual daily consumption.' },
    ],
    sentimentImpact: [
      { title: 'Taste and ambience protect loyalty', description: 'Product quality and the “third place” experience keep the brand resilient despite price complaints.' },
      { title: 'Pricing pain directly reduces visit frequency', description: 'Value criticism mostly impacts how often people return, not whether they like the brand.' },
      { title: 'Operational speed shapes mobile-order trust', description: 'When pickup is fast, digital convenience becomes a true differentiator.' },
    ],
    trends: [
      {
        title: 'Lifestyle “Third Place” Storytelling',
        description: 'Cafe-as-routine content keeps the brand emotionally relevant beyond coffee alone.',
        suggestion: 'Show Starbucks as the default stop between commute, study, and social time.',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Seasonal Drop Hype',
        description: 'Limited-time drinks and merch continue to generate anticipation and repeat visits.',
        suggestion: 'Use early-access and countdown campaigns for rewards members before public release.',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'UGC Cafe Aesthetics',
        description: 'Instagram and TikTok-style store moments help the brand feel social and culturally current.',
        suggestion: 'Design visual prompts and creator-friendly corners in high-traffic stores.',
        image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Localization via Regional Flavors',
        description: 'Localized drinks and menu items create relevance without weakening the core brand.',
        suggestion: 'Increase regional flavor experimentation in Asia and the Middle East.',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800',
      },
      {
        title: 'Mobile-first Ordering Campaigns',
        description: 'App-led convenience performs best when paired with visible time savings and loyalty rewards.',
        suggestion: 'Promote order-ahead speed stories only in stores meeting pickup-time benchmarks.',
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800',
      },
    ],
    recommendations: [
      { strategy: 'Use bundle-value messaging to reduce price resistance without diluting premium positioning.', region: 'United States' },
      { strategy: 'Expand localized menu storytelling in Asia where aspirational appeal is already strong.', region: 'Asia' },
      { strategy: 'Build Gen Z seasonal-launch campaigns around social sharing and app exclusives.', region: 'Urban markets' },
      { strategy: 'Fix peak-hour operations before scaling speed-focused mobile-order creative.', region: 'North America' },
      { strategy: 'Create study-and-work occasion marketing for afternoon traffic smoothing.', region: 'United States' },
      { strategy: 'Position ready-to-drink products as an at-home extension of the cafe ritual.', region: 'Global' },
      { strategy: 'Use loyalty personalization to nudge frequency among occasional visitors.', region: 'Global' },
      { strategy: 'Test regional pricing bundles in price-sensitive markets instead of one-size premium offers.', region: 'Developing regions' },
    ],
    competitors: [
      { name: 'Dunkin', strength: 'Price-value convenience', weakness: 'Weaker premium cafe identity', gap: 'Defend with experience and ritual instead of price wars.' },
      { name: 'Costa', strength: 'Solid cafe presence in select international markets', weakness: 'Less differentiated mobile/rewards experience', gap: 'Lead with app convenience and stronger seasonal storytelling.' },
      { name: 'Local specialty cafes', strength: 'Authenticity and neighborhood relevance', weakness: 'Lower scale and loyalty-system reach', gap: 'Localize menu and store experience without losing consistency.' },
    ],
    whatWorks: [
      { item: 'Brand ritual and ambience', impact: 'Retention +15%' },
      { item: 'Seasonal drink launches', impact: 'Visit frequency +12%' },
      { item: 'Rewards ecosystem', impact: 'LTV +19%' },
    ],
    whatDoesnt: [
      { item: 'Premium pricing complaints', impact: 'Daily frequency -18%' },
      { item: 'Peak-hour queue friction', impact: 'Pickup trust -11pts' },
      { item: 'Service inconsistency by store', impact: 'Recommendation intent -8%' },
    ],
  },
});
