export const defaultSiteContent = {
  brandName: 'PropFirm Xray',
  tagline: 'Trust the Scan, Not the Hype.',
  brandLogoUrl: '/propfirm-xray-logo.png',
  heroEyebrow: 'Independent scan layer for prop firm traders',
  heroTitle: 'Xray what’s inside prop firms',
  heroSubtitle: 'Check rules, payouts, discounts, risk signals, and trader reports before you fund your next account.',
  heroPrimaryCta: 'Run Xray',
  heroSecondaryCta: 'View Deals',
  directoryEyebrow: 'Firm Directory',
  directoryTitle: 'Top Xrayed Firms · Ranked',
  directorySubtitle: 'Clean comparison of score, discounts, drawdown, split, max allocation, and visit links. Always verify live rules before purchase.',
  tableBadge: 'Live',
  tableRankLabel: 'Rank',
  tableFirmLabel: 'Firm',
  tableScoreLabel: 'Xray Score',
  tableSplitLabel: 'Split',
  tableDrawdownLabel: 'Drawdown',
  tableCategoryLabel: 'Category',
  tableMaxAllocLabel: 'Max Alloc',
  tablePromoLabel: 'Promo',
  tableActionLabel: 'Action',
  visitButtonLabel: 'Visit',
  trustNote: 'Don’t buy the discount. Scan the firm first.',
  submitCtaTitle: 'Found a payout issue or hidden rule?',
  submitCtaBody: 'Submit evidence anonymously and help improve the public scan data.',
};

export const defaultFirms = [
  {
    id: 'firm-001', rank: 1, name: 'Funding Pips', slug: 'funding-pips', logoMark: 'FP', logoUrl: '',
    market: 'Forex', category: 'Forex', founded: '2022', hq: 'UAE', payoutFrequency: 'on-demand payouts after approval',
    platforms: ['MT5', 'cTrader'], accountTypes: ['1-Step', '2-Step'], score: 85, ruleScore: 85, payoutScore: 80, complaintScore: 65,
    risk: 'Low', status: 'Clean', verdict: 'Good', summary: 'Strong public reputation, clear rules, and stable payout history in demo data.',
    profitSplit: '80%', drawdown: '5% DD', maxAllocation: '$400K', discount: '15%', couponCode: 'XRAY10', promoCode: 'XRAY10', affiliateUrl: '#',
    redFlags: ['High minimum trading days on some plans', 'Occasional complaints about payout review time'],
    pros: ['Strong brand trust', 'Good rule clarity', 'Responsive support'], cons: ['Some rules may vary by plan', 'Not the cheapest option'],
  },
  {
    id: 'firm-002', rank: 2, name: 'Lucid Trading', slug: 'lucid-trading', logoMark: 'LT', logoUrl: '',
    market: 'Futures', category: 'Futures', founded: '2023', hq: 'USA', payoutFrequency: 'fast payouts after qualifying days',
    platforms: ['Tradovate', 'NinjaTrader'], accountTypes: ['Instant', 'Flex'], score: 81, ruleScore: 78, payoutScore: 84, complaintScore: 62,
    risk: 'Low', status: 'Clean', verdict: 'Good', summary: 'Demo profile with clean payout positioning and trader-friendly plan structure.',
    profitSplit: '90%', drawdown: '3% MDD', maxAllocation: '$750K', discount: '20%', couponCode: 'LUCIDXRAY', promoCode: 'LUCIDXRAY', affiliateUrl: '#',
    redFlags: ['Review rules before using high-frequency strategy'], pros: ['Fast onboarding', 'Modern plan structure', 'Clear payout positioning'], cons: ['Limited public history compared with older firms'],
  },
  {
    id: 'firm-003', rank: 3, name: 'FTMO', slug: 'ftmo', logoMark: 'FT', logoUrl: '',
    market: 'Forex', category: 'Forex', founded: '2015', hq: 'Czechia', payoutFrequency: 'standard payout cycle after verification',
    platforms: ['MT4', 'MT5', 'cTrader'], accountTypes: ['2-Step'], score: 83, ruleScore: 88, payoutScore: 78, complaintScore: 60,
    risk: 'Low', status: 'Clean', verdict: 'Good', summary: 'Established brand profile used as placeholder data for the front-end demo.',
    profitSplit: '80%', drawdown: '10% MDD', maxAllocation: '$400K', discount: '10%', couponCode: 'FTMOXRAY', promoCode: 'FTMOXRAY', affiliateUrl: '#',
    redFlags: ['Rules must be checked plan by plan'], pros: ['Established brand', 'Clear challenge structure', 'Multiple platforms'], cons: ['Traditional challenge format', 'Higher discipline required'],
  },
  {
    id: 'firm-004', rank: 4, name: 'The5ers', slug: 'the5ers', logoMark: '5R', logoUrl: '',
    market: 'Forex', category: 'Forex', founded: '2016', hq: 'Israel', payoutFrequency: 'plan based payout schedule',
    platforms: ['MT5'], accountTypes: ['1-Step', '2-Step', 'Instant'], score: 76, ruleScore: 76, payoutScore: 74, complaintScore: 58,
    risk: 'Medium', status: 'Review', verdict: 'Okay', summary: 'Balanced placeholder profile with mixed strengths and caution notes.',
    profitSplit: '80%', drawdown: '6% DD', maxAllocation: '$250K', discount: '12%', couponCode: 'FIVE10', promoCode: 'FIVE10', affiliateUrl: '#',
    redFlags: ['Plan structure can be confusing', 'Check scaling rules carefully'], pros: ['Multiple program types', 'Known brand', 'Flexible options'], cons: ['Rules need careful reading', 'Some plans may not fit aggressive traders'],
  },
  {
    id: 'firm-005', rank: 5, name: 'FundedNext', slug: 'fundednext', logoMark: 'FN', logoUrl: '',
    market: 'Forex', category: 'Forex', founded: '2021', hq: 'UAE', payoutFrequency: 'bi-weekly payout option in demo data',
    platforms: ['MT4', 'MT5'], accountTypes: ['1-Step', '2-Step'], score: 74, ruleScore: 72, payoutScore: 76, complaintScore: 55,
    risk: 'Medium', status: 'Review', verdict: 'Okay', summary: 'Popular firm placeholder profile with average demo risk signals.',
    profitSplit: '80%', drawdown: '10% MDD', maxAllocation: '$300K', discount: '15%', couponCode: 'NEXTXRAY', promoCode: 'NEXTXRAY', affiliateUrl: '#',
    redFlags: ['Review consistency and payout rules', 'Mixed community feedback in demo data'], pros: ['Large public presence', 'Multiple challenge types'], cons: ['Complaints should be monitored', 'Rule complexity may vary'],
  },
  {
    id: 'firm-006', rank: 6, name: 'Blue Guardian', slug: 'blue-guardian', logoMark: 'BG', logoUrl: '',
    market: 'Forex', category: 'Forex', founded: '2020', hq: 'UK', payoutFrequency: 'requires fresh verification',
    platforms: ['MT4', 'MT5'], accountTypes: ['1-Step', '2-Step'], score: 48, ruleScore: 52, payoutScore: 49, complaintScore: 42,
    risk: 'High', status: 'Watchlist', verdict: 'Caution', summary: 'Watchlist placeholder profile with elevated caution signals.',
    profitSplit: '80%', drawdown: '10% MDD', maxAllocation: '$200K', discount: '10%', couponCode: 'BLUE10', promoCode: 'BLUE10', affiliateUrl: '#',
    redFlags: ['Payout delay reports', 'Support complaints', 'Rule clarity concerns'], pros: ['Recognizable brand', 'Multiple platforms'], cons: ['Higher complaint signals', 'Needs fresh verification'],
  },
];

export const defaultDeals = [
  {
    id: 'deal-001', firmName: 'Lucid Trading', logoUrl: '', discount: '20%', coupon: 'LUCIDXRAY', score: 81, status: 'Verified', sponsored: true, url: '#',
    note: 'Verified demo deal. Always check rules before purchase.',
  },
  {
    id: 'deal-002', firmName: 'Funding Pips', logoUrl: '', discount: '15%', coupon: 'XRAY10', score: 85, status: 'Verified', sponsored: false, url: '#',
    note: 'Clean score demo placement.',
  },
  {
    id: 'deal-003', firmName: 'FTMO', logoUrl: '', discount: '10%', coupon: 'FTMOXRAY', score: 83, status: 'Verified', sponsored: false, url: '#',
    note: 'Placeholder coupon for launch layout.',
  },
];

export const defaultReports = [
  {
    id: 'report-demo-001', firmName: 'Blue Guardian', issueType: 'Payout delay',
    description: 'Demo report: trader says payout review took longer than expected.', contact: '@traderdemo', anonymous: true,
    status: 'Pending', createdAt: '2026-06-17',
  },
];
