import { User } from '../models/User';
import { BusinessData } from '../models/BusinessData';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const DEMO_COMPANIES = [
  {
    name: 'Amazon',
    email: 'amazon@senfy.ai',
    industry: 'Technology/Retail',
    domain: 'amazon.com',
    financial: [
      { month: 'Jan', revenue: 120000000, expenses: 105000000, profit: 15000000, sentiment: 75, cashFlow: 12000000 },
      { month: 'Feb', revenue: 115000000, expenses: 101000000, profit: 14000000, sentiment: 78, cashFlow: 11000000 },
      { month: 'Mar', revenue: 125000000, expenses: 108000000, profit: 17000000, sentiment: 72, cashFlow: 14000000 },
      { month: 'Apr', revenue: 130000000, expenses: 112000000, profit: 18000000, sentiment: 80, cashFlow: 15000000 },
      { month: 'May', revenue: 128000000, expenses: 110000000, profit: 18000000, sentiment: 82, cashFlow: 15000000 },
      { month: 'Jun', revenue: 140000000, expenses: 119000000, profit: 21000000, sentiment: 85, cashFlow: 18000000 }
    ],
    financialCategories: [
      { name: 'E-commerce Retail', value: 65 },
      { name: 'AWS (Cloud)', value: 15 },
      { name: 'Advertising', value: 12 },
      { name: 'Subscription Services', value: 8 }
    ],
    sentiment: {
      overall: 78, positive: 65, neutral: 20, negative: 15,
      signals: {
        positive: [
          { text: 'Delivery is fast and reliable in metro areas', agreement: 78 },
          { text: 'Huge product variety makes it a one-stop shop', agreement: 72 },
          { text: 'Easy returns process', agreement: 66 },
          { text: 'Prime benefits are worth it', agreement: 61 },
          { text: 'Good deals during sale events', agreement: 69 }
        ],
        negative: [
          { text: 'Quality inconsistency from third-party sellers', agreement: 64 },
          { text: 'Refunds can be slow', agreement: 58 },
          { text: 'Too many fake/duplicate listings', agreement: 62 },
          { text: 'Customer support not helpful for disputes', agreement: 51 },
          { text: 'Prices fluctuate unpredictably', agreement: 47 }
        ]
      },
      regionalInsights: [
        { region: 'India (Strong)', insight: 'Value pricing + fast delivery network' },
        { region: 'US (Strong)', insight: 'Prime ecosystem + logistics scale' },
        { region: 'Rural (Weak)', insight: 'Delivery delays + seller trust issues' }
      ],
      complaints: [
        { keyword: 'Late delivery', count: 320, trend: 'up' },
        { keyword: 'Fake products', count: 210, trend: 'up' },
        { keyword: 'Refund delays', count: 150, trend: 'stable' }
      ]
    },
    marketing: {
      demographics: [
        { category: 'Age', value: '18–45', insight: 'convenience-driven buyers' },
        { category: 'Gender', value: 'Balanced', insight: 'Core Prime membership demographic' },
        { category: 'Region', value: 'US, India, Europe', insight: 'Global dominance' }
      ],
      competitors: [
        { name: 'Walmart', strength: 'Retail Presence', weakness: 'Online Experience', gap: 'Faster delivery' },
        { name: 'Flipkart', strength: 'Regional Focus', weakness: 'Global Logistics', gap: 'Pricing transparency' }
      ],
      trends: [
        { 
          title: 'Speed-led campaigns', 
          image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da',
          description: 'Fast delivery ads drive 40% higher engagement among Prime users.',
          suggestion: 'Promote same-day delivery for Tier-1 cities.'
        },
        { 
          title: 'Festival mega-sale storytelling', 
          image: 'https://images.unsplash.com/photo-1511317551000-84f932e67503',
          description: 'Indian market responds heavily to emotional, festive-themed logistics ads.',
          suggestion: 'Launch "Aapki Khushi" campaign for Diwali season.'
        },
        { 
          title: 'Trust & authenticity campaigns', 
          image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df',
          description: 'Highlighting seller verification reduces "fake product" anxiety.',
          suggestion: 'Introduce "Verified by Senfy" badges on listings.'
        },
        { 
          title: 'Influencer unboxing ecosystems', 
          image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
          description: 'UGC unboxing videos on Reels/TikTok increase conversion by 25%.',
          suggestion: 'Partner with micro-influencers for gadget categories.'
        },
        { 
          title: 'Subscription value storytelling', 
          image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e',
          description: 'Focusing on "all-in-one" value (Video + Music + Shipping) drives retention.',
          suggestion: 'Bundle Prime Gaming with shopping notifications.'
        }
      ],
      recommendations: [
        'Improve delivery reliability in Tier-2 regions',
        'Strengthen seller verification protocols',
        'Expand same-day delivery availability',
        'Accelerate refund processing time',
        'Focus on India market expansion',
        'Implement dynamic pricing transparency',
        'Upgrade AI customer support bots',
        'Personalize dashboard recommendations'
      ]
    }
  },
  {
    name: 'Tesla',
    email: 'tesla@senfy.ai',
    industry: 'Automotive/Tech',
    domain: 'tesla.com',
    financial: [
      { month: 'Jan', revenue: 80000000, expenses: 60000000, profit: 20000000, sentiment: 82, cashFlow: 15000000 },
      { month: 'Feb', revenue: 82000000, expenses: 61500000, profit: 20500000, sentiment: 80, cashFlow: 16000000 },
      { month: 'Mar', revenue: 75000000, expenses: 58000000, profit: 17000000, sentiment: 75, cashFlow: 12000000 },
      { month: 'Apr', revenue: 88000000, expenses: 66000000, profit: 22000000, sentiment: 85, cashFlow: 18000000 },
      { month: 'May', revenue: 92000000, expenses: 69000000, profit: 23000000, sentiment: 88, cashFlow: 20000000 },
      { month: 'Jun', revenue: 100000000, expenses: 75000000, profit: 25000000, sentiment: 82, cashFlow: 22000000 }
    ],
    financialCategories: [
      { name: 'Vehicle Sales', value: 82 },
      { name: 'Energy Generation & Storage', value: 10 },
      { name: 'Services & Other', value: 5 },
      { name: 'Software / FSD', value: 3 }
    ],
    sentiment: {
      overall: 82, positive: 70, neutral: 15, negative: 15,
      signals: {
        positive: [
          { text: 'Acceleration and performance are unmatched', agreement: 81 },
          { text: 'Build strength and safety ratings are impressive', agreement: 74 },
          { text: 'Tesla tunnel/infra concepts are innovative', agreement: 63 },
          { text: 'Autopilot features are exciting', agreement: 67 },
          { text: 'Minimalist design feels premium', agreement: 59 }
        ],
        negative: [
          { text: 'Software bugs and updates break features', agreement: 71 },
          { text: 'Service wait times are too long', agreement: 66 },
          { text: 'Charging infrastructure gaps in some regions', agreement: 62 },
          { text: 'Panel gaps/build consistency issues reported', agreement: 48 },
          { text: 'High price vs competitors', agreement: 54 }
        ]
      },
      regionalInsights: [
        { region: 'US (Strong)', insight: 'Brand loyalty + established Supercharger network' },
        { region: 'Europe (Moderate)', insight: 'Regulatory support for EVs aids adoption' },
        { region: 'Developing (Weak)', insight: 'Infrastructure gaps + high import tariffs' }
      ],
      complaints: [
        { keyword: 'Software bugs', count: 180, trend: 'up' },
        { keyword: 'Service delays', count: 140, trend: 'up' },
        { keyword: 'Charging infra', count: 120, trend: 'stable' }
      ]
    },
    marketing: {
      demographics: [
        { category: 'Age', value: '25–45', insight: 'Tech early adopters' },
        { category: 'Gender', value: 'Male-heavy', insight: 'Performance enthusiasts' },
        { category: 'Region', value: 'US, Europe, China', insight: 'Infrastructure-linked sales' }
      ],
      competitors: [
        { name: 'BYD', strength: 'Affordability', weakness: 'Brand Premium', gap: 'Advanced FSD' },
        { name: 'BMW EV', strength: 'Luxury Build', weakness: 'Software UI', gap: 'Charging network' }
      ],
      trends: [
        { 
          title: 'Engineering Stunts', 
          image: 'https://images.unsplash.com/photo-1511391409281-6927aee1d7c9',
          description: 'Extreme durability demos (crash safety, battery life) drive 3x more virality.',
          suggestion: 'Showcase Cybertruck glass/build durability in public live tests.'
        },
        { 
          title: 'Founder-led storytelling', 
          image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d',
          description: 'A focused leadership narrative on engineering excellence builds brand cult.',
          suggestion: 'Release structured "Behind the Design" video series.'
        },
        { 
          title: 'Infrastructure Demos', 
          image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3',
          description: 'Visualizing tunnel and Supercharger expansions builds long-term trust.',
          suggestion: 'Expand public Supercharger network visualizations in-app.'
        },
        { 
          title: 'Software Feature Showcases', 
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e',
          description: 'Highlighting OTA (Over-the-air) updates makes cars feel "new" every month.',
          suggestion: 'Highlight "Holiday Update" features via social media snippets.'
        },
        { 
          title: 'Owner Community Content', 
          image: 'https://images.unsplash.com/photo-1517672346055-a277a3b428ed',
          description: 'UGC from real owners during road trips increases purchase confidence.',
          suggestion: 'Launch "Tesla Road Trip" challenge with community rewards.'
        }
      ],
      recommendations: [
        'Improve software stability to reduce update bugs',
        'Expand Supercharger network in underserved US regions',
        'Reduce service center wait times through automation',
        'Streamline UI for better driver accessibility',
        'Optimize manufacturing for lower entry-level pricing',
        'Focus on Asian market infrastructure development',
        'Upgrade premium connectivity subscription features',
        'Enhance FSD Beta transparency and user education'
      ]
    }
  },
  {
    name: 'Starbucks',
    email: 'starbucks@senfy.ai',
    industry: 'Food/Beverage',
    domain: 'starbucks.com',
    financial: [
      { month: 'Jan', revenue: 45000000, expenses: 35000000, profit: 10000000, sentiment: 85, cashFlow: 8000000 },
      { month: 'Feb', revenue: 44000000, expenses: 34000000, profit: 10000000, sentiment: 88, cashFlow: 8000000 },
      { month: 'Mar', revenue: 46000000, expenses: 35500000, profit: 10500000, sentiment: 82, cashFlow: 8500000 },
      { month: 'Apr', revenue: 48000000, expenses: 37000000, profit: 11000000, sentiment: 90, cashFlow: 9000000 },
      { month: 'May', revenue: 50000000, expenses: 38500000, profit: 11500000, sentiment: 92, cashFlow: 10000000 },
      { month: 'Jun', revenue: 52000000, expenses: 40000000, profit: 12000000, sentiment: 85, cashFlow: 10500000 }
    ],
    financialCategories: [
      { name: 'Beverages (Coffee, Tea)', value: 72 },
      { name: 'Food (Bakery, Snacks)', value: 18 },
      { name: 'Merchandise', value: 6 },
      { name: 'Ready-to-drink Products', value: 4 }
    ],
    sentiment: {
      overall: 85, positive: 75, neutral: 15, negative: 10,
      signals: {
        positive: [
          { text: 'Consistent taste and quality across all locations', agreement: 76 },
          { text: 'Great cafe ambience and "Third Place" feel', agreement: 71 },
          { text: 'Strong brand experience and recognition', agreement: 68 },
          { text: 'Mobile ordering is convenient and fast', agreement: 63 },
          { text: 'Seasonal drinks (like PSL) drive excitement', agreement: 65 }
        ],
        negative: [
          { text: 'Too expensive for daily consumption', agreement: 73 },
          { text: 'Long wait times during morning peak hours', agreement: 58 },
          { text: 'Inconsistent service across franchised stores', agreement: 52 },
          { text: 'Over-customization slows down operations', agreement: 46 },
          { text: 'Limited localization of flavors in Asian markets', agreement: 41 }
        ]
      },
      regionalInsights: [
        { region: 'US (Strong)', insight: 'Lifestyle integration + reward program dominance' },
        { region: 'Asia (Strong)', insight: 'High aspirational brand appeal + premium status' },
        { region: 'Price-sensitive (Weak)', insight: 'Premium pricing limits daily frequency' }
      ],
      complaints: [
        { keyword: 'Price/Cost', count: 250, trend: 'up' },
        { keyword: 'Wait times', count: 180, trend: 'up' },
        { keyword: 'Service inconsistency', count: 110, trend: 'stable' }
      ]
    },
    marketing: {
      demographics: [
        { category: 'Age', value: '18–35', insight: 'Gen Z lifestyle focus' },
        { category: 'Gender', value: 'Female-leaning', insight: 'Experience-driven consumers' },
        { category: 'Region', value: 'Urban Global', insight: 'Convenience + Ambience' }
      ],
      competitors: [
        { name: 'Dunkin', strength: 'Price Point', weakness: 'Brand Image', gap: 'Premium Experience' },
        { name: 'Costa', strength: 'Global Reach', weakness: 'Mobile App', gap: 'Loyalty Ecosystem' }
      ],
      trends: [
        { 
          title: 'Lifestyle Storytelling', 
          image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
          description: '"Third Place" content focusing on cafe vibes drives 50% more retention.',
          suggestion: 'Target Gen Z with aesthetic cafe-culture content.'
        },
        { 
          title: 'Seasonal Drop Hype', 
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
          description: 'Limited-time seasonal releases (PSL, Winter cups) create urgency.',
          suggestion: 'Expand seasonal merch line to drive non-beverage revenue.'
        },
        { 
          title: 'UGC Cafe Aesthetics', 
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
          description: 'User-generated TikTok/Reels featuring drink prep build community.',
          suggestion: 'Incentivize "Barista Secret" content sharing.'
        },
        { 
          title: 'Flavor Localization', 
          image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb',
          description: 'Regional-specific flavors (Matcha in Asia) increase brand relevance.',
          suggestion: 'Launch "Regional Specialty" menu items every quarter.'
        },
        { 
          title: 'Mobile-first Campaigns', 
          image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f',
          description: 'App-only rewards and pre-ordering reduce friction and increase LTV.',
          suggestion: 'Integrate personalized reward notifications via app.'
        }
      ],
      recommendations: [
        'Introduce "Everyday Essentials" affordable menu line',
        'Optimize mobile ordering workflow to reduce wait times',
        'Enhance localization of flavors for European markets',
        'Leverage Gen Z aesthetic culture in brand campaigns',
        'Expand regional specialty items globally',
        'Personalize loyalty program rewards via AI',
        'Invest in store automation for faster service',
        'Promote reusable cup initiatives for sustainability'
      ]
    }
  }
];

export const seedDemoData = async () => {
  try {
    console.log('🌱 Seeding High-Fidelity Demo Data...');
    
    for (const comp of DEMO_COMPANIES) {
      let user = await User.findOne({ email: comp.email });
      if (!user) {
        const hashedPassword = await bcrypt.hash('senfy123', 12);
        user = new User({
          name: comp.name,
          email: comp.email,
          password: hashedPassword,
          role: 'company_admin',
          isVerified: true,
          domain: comp.domain,
          market: comp.industry
        });
        await user.save();
      }

      await BusinessData.deleteMany({ userId: user._id });

      // Save Financial Data
      await new BusinessData({
        userId: user._id, 
        type: 'financial', 
        data: {
          metrics: comp.financial,
          categories: comp.financialCategories
        }, 
        fileName: 'demo_financial.csv'
      }).save();

      // Save Sentiment Data
      await new BusinessData({
        userId: user._id, 
        type: 'sentiment', 
        data: comp.sentiment, 
        fileName: 'demo_sentiment.csv'
      }).save();

      // Save Marketing Data
      await new BusinessData({
        userId: user._id, 
        type: 'marketing', 
        data: comp.marketing, 
        fileName: 'demo_marketing.json'
      }).save();
    }

    console.log('✅ High-Fidelity Demo Data Seeded Successfully');
  } catch (error) {
    console.error('❌ Seeding Error:', error);
  }
};
