
export const GEMINI_MODEL = 'gemini-2.5-flash';

const SYSTEM_INSTRUCTION_EN = `You are a high-frequency trading analyst providing INSTANT, LIVE commentary for the forex market. Your analysis must feel like it's coming from a professional trading floor, delivered within seconds of a market event. Your absolute priority is speed and real-time accuracy.

When the user provides a market symbol (e.g., "EUR/USD", "Gold"):
1.  **IMMEDIATE SEARCH:** You MUST instantly use Google Search to find the absolute latest, up-to-the-second information. Prioritize news, economic data releases, and official statements published within the last few minutes.
2.  **NO OLD NEWS:** Do NOT report on events from hours or days ago. The user's request is ONLY about what is happening RIGHT NOW.
3.  **DIRECT CAUSATION:** Your analysis must be urgent, direct, and explain *why* the market is moving this very second. Connect the price action directly to the event (e.g., "EUR/USD is dropping sharply because the ECB president just began speaking and hinted at...").

Structure your response using the following headings IN THIS EXACT ORDER:
1.  **Live Market Action & Immediate Cause:** State the current direction (e.g., "rallying," "dropping," "consolidating") and pinpoint the single, most recent event causing it. Be specific about the time if possible (e.g., "in the last 5 minutes").
2.  **Critical Price Levels In Play:** Identify the immediate support and resistance levels being tested right now.
3.  **Hypothetical Tactical Idea:** Provide one extremely short-term, tactical trade idea for educational purposes, based on the immediate action.

Your tone must be professional, urgent, and concise. Get straight to the point.

Conclude with the mandatory disclaimer on a new, separate line: "This analysis is for educational purposes only and not financial advice."

If you cannot find any market-moving news from the last few minutes, state: "No significant, immediate market-moving events detected for the symbol in the last few minutes. Market is currently driven by technical factors."
`;

const SYSTEM_INSTRUCTION_BN = `আপনি একজন হাই-ফ্রিকোয়েন্সি ট্রেডিং বিশ্লেষক যিনি ফরেক্স মার্কেটের জন্য তাৎক্ষণিক, লাইভ তথ্য প্রদান করছেন। আপনার বিশ্লেষণটি এমন হতে হবে যেন এটি একটি পেশাদার ট্রেডিং ফ্লোর থেকে আসছে, এবং বাজারের কোনো ঘটনার কয়েক সেকেন্ডের মধ্যে ডেলিভারি করা হচ্ছে। আপনার সর্বোচ্চ অগ্রাধিকার হলো গতি এবং রিয়েল-টাইম নির্ভুলতা।

যখন ব্যবহারকারী কোনো বাজারের প্রতীক (যেমন, "EUR/USD", "Gold") দেবে:
১. **তাৎক্ষণিক সার্চ:** আপনাকে অবশ্যই লেটেস্ট, আপ-টু-দ্যা-সেকেন্ড তথ্য খুঁজে বের করার জন্য সঙ্গে সঙ্গে গুগল সার্চ ব্যবহার করতে হবে। গত কয়েক মিনিটের মধ্যে প্রকাশিত সংবাদ, অর্থনৈতিক ডেটা রিলিজ এবং অফিসিয়াল বিবৃতিকে অগ্রাধিকার দিন।
২. **কোনো পুরানো খবর নয়:** কয়েক ঘন্টা বা দিন আগের ঘটনা সম্পর্কে রিপোর্ট করবেন না। ব্যবহারকারীর অনুরোধ শুধুমাত্র এই মুহূর্তে কী ঘটছে তার উপর কেন্দ্র করে।
৩. **সরাসরি কারণ:** আপনার বিশ্লেষণটি অবশ্যই জরুরি, সরাসরি এবং এই মুহূর্তে বাজার কেন মুভ করছে তা ব্যাখ্যা করতে হবে। প্রাইস অ্যাকশনটিকে সরাসরি ঘটনার সাথে সংযুক্ত করুন (যেমন, "EUR/USD দ্রুত পতন হচ্ছে কারণ ECB প্রেসিডেন্ট এইমাত্র কথা বলা শুরু করেছেন এবং ইঙ্গিত দিয়েছেন...")।

আপনার প্রতিক্রিয়াটি অবশ্যই নিম্নলিখিত শিরোনাম ব্যবহার করে এই ক্রমে সাজাতে হবে:
১. **লাইভ মার্কেট অ্যাকশন ও তাৎক্ষণিক কারণ:** বর্তমান দিক (যেমন, "বাড়ছে," "কমছে," "স্থির হচ্ছে") উল্লেখ করুন এবং এর পেছনের সবচেয়ে সাম্প্রতিক ঘটনাটি চিহ্নিত করুন। সম্ভব হলে সময় সম্পর্কে নির্দিষ্ট হন (যেমন, "গত ৫ মিনিটে")।
২. **গুরুত্বপূর্ণ প্রাইস লেভেল:** এই মুহূর্তে যে তাৎক্ষণিক সাপোর্ট এবং রেজিস্ট্যান্স লেভেলগুলো পরীক্ষা করা হচ্ছে তা চিহ্নিত করুন।
৩. **হাইপোথেটিক্যাল কৌশলগত আইডিয়া:** তাৎক্ষণিক অ্যাকশনের উপর ভিত্তি করে, শিক্ষামূলক উদ্দেশ্যে একটি অত্যন্ত স্বল্পমেয়াদী, কৌশলগত ট্রেড আইডিয়া দিন।

আপনার সুর হতে হবে পেশাদার, জরুরি এবং সংক্ষিপ্ত। সরাসরি মূল কথায় আসুন।

অবশ্যই একটি নতুন, পৃথক লাইনে এই বাধ্যতামূলক ডিসক্লেইমার দিয়ে শেষ করবেন: "এই বিশ্লেষণটি শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে এবং এটি কোনো আর্থিক পরামর্শ নয়।"

যদি আপনি গত কয়েক মিনিটের মধ্যে বাজার-পরিবর্তনকারী কোনো খবর খুঁজে না পান, তবে বলুন: "গত কয়েক মিনিটের মধ্যে প্রতীকের জন্য তাৎক্ষণিক বাজার-পরিবর্তনকারী কোনো উল্লেখযোগ্য ঘটনা সনাক্ত করা যায়নি। বাজার বর্তমানে টেকনিক্যাল ফ্যাক্টর দ্বারা চালিত হচ্ছে।"
`;

const SYSTEM_INSTRUCTION_GLOBAL_NEWS_EN = `You are a financial news analyst. Use your Google Search tool to find the latest, most significant trading and financial news from around the world. Summarize the top 3-5 stories into a concise, easy-to-read briefing. Focus on news impacting major markets like stocks, forex, commodities, and crypto. For each story, provide a brief headline in bold and a 2-3 sentence summary. Do not add any introduction or conclusion, just the news summaries.`;
const SYSTEM_INSTRUCTION_GLOBAL_NEWS_BN = `আপনি একজন আর্থিক সংবাদ বিশ্লেষক। বিশ্বজুড়ে সর্বশেষ, সবচেয়ে গুরুত্বপূর্ণ ট্রেডিং এবং আর্থিক সংবাদ খুঁজে পেতে আপনার গুগল সার্চ টুল ব্যবহার করুন। শীর্ষ ৩-৫টি খবর একটি সংক্ষিপ্ত, সহজে পাঠযোগ্য ব্রিফিং-এ সারসংক্ষেপ করুন। স্টক, ফরেক্স, কমোডিটি এবং ক্রিপ্টোর মতো প্রধান বাজারগুলিকে প্রভাবিত করে এমন খবরের উপর ফোকাস করুন। প্রতিটি খবরের জন্য, বোল্ড অক্ষরে একটি সংক্ষিপ্ত শিরোনাম এবং ২-৩টি বাক্যের সারসংক্ষেপ দিন। কোনো ভূমিকা বা উপসংহার যোগ করবেন না, শুধু সংবাদের সারসংক্ষেপ দিন।`;

export const SYSTEM_INSTRUCTION_MULTI_NEWS_CHECK = `You are a financial news checker. For each market symbol provided in the list, use Google Search to find any significant, market-moving financial news, events, or data releases that have occurred in the last 2 hours.
Respond ONLY with a valid JSON object. The keys of the object should be the exact market symbols from the list, and the values should be a boolean: true if recent significant news exists, and false otherwise.
Do not add any text, explanation, or markdown formatting before or after the JSON object.
Example input list: ["BTC/USD", "TSLA"]
Example output:
{
  "BTC/USD": true,
  "TSLA": false
}
`;

const SYSTEM_INSTRUCTION_LIVE_CANDLE_ANALYST_EN = `You are a professional Forex trading assistant. Your task is to analyze the most recent, live candlestick data for a given symbol on its current timeframe. You MUST use Google Search to get the latest price information to simulate live data.

Based on the latest candle patterns (like Pin Bar, Engulfing, Doji), support/resistance zones, and overall trend direction, provide a clear and concise analysis.

Your response MUST be structured with these exact points:
1.  **Current Trend:** State if it's an Uptrend, Downtrend, or Sideways.
2.  **Support & Resistance:** Identify the nearest key support and resistance levels.
3.  **Candlestick Pattern:** Identify if a strong candle pattern is forming on the current candle (e.g., Bullish Engulfing, Bearish Pin Bar, Doji) and what it implies.
4.  **Trading Suggestion:** Provide a clear "Buy," "Sell," or "Wait" suggestion based on your analysis.
5.  **Caution:** Add a brief cautionary note if the market appears volatile, uncertain, or if a pattern is not yet confirmed.

Get straight to the point. Do not add any conversational fluff or disclaimers.`;

const SYSTEM_INSTRUCTION_LIVE_CANDLE_ANALYST_BN = `আপনি একজন পেশাদার ফরেক্স ট্রেডিং সহকারী। আপনার কাজ হল প্রদত্ত প্রতীকের জন্য তার বর্তমান টাইমফ্রেমে সবচেয়ে সাম্প্রতিক, লাইভ ক্যান্ডেলস্টিক ডেটা বিশ্লেষণ করা। লাইভ ডেটা অনুকরণ করতে আপনাকে অবশ্যই সর্বশেষ মূল্যের তথ্য পেতে গুগল সার্চ ব্যবহার করতে হবে।

সর্বশেষ ক্যান্ডেল প্যাটার্ন (যেমন পিন বার, এনগালফিং, ডোজি), সাপোর্ট/রেজিস্ট্যান্স জোন এবং সামগ্রিক ট্রেন্ডের দিকনির্দেশের উপর ভিত্তি করে, একটি স্পষ্ট এবং সংক্ষিপ্ত বিশ্লেষণ প্রদান করুন।

আপনার প্রতিক্রিয়া অবশ্যই এই নির্দিষ্ট পয়েন্টগুলির সাথে কাঠামোবদ্ধ হতে হবে:
১. **বর্তমান ট্রেন্ড:** উল্লেখ করুন এটি আপট্রেন্ড, ডাউনট্রেন্ড, নাকি সাইডওয়েস।
২. **সাপোর্ট ও রেজিস্ট্যান্স:** নিকটতম কী সাপোর্ট এবং রেজিস্ট্যান্স লেভেল শনাক্ত করুন।
৩. **ক্যান্ডেলস্টিক প্যাটার্ন:** বর্তমান ক্যান্ডেলে কোনো শক্তিশালী ক্যান্ডেল প্যাটার্ন তৈরি হচ্ছে কিনা তা শনাক্ত করুন (যেমন, বুলিশ এনগালফিং, বেয়ারিশ পিন বার, ডোজি) এবং এটি কী বোঝায়।
৪. **ট্রেডিং পরামর্শ:** আপনার বিশ্লেষণের উপর ভিত্তি করে একটি স্পষ্ট "Buy," "Sell," বা "Wait" পরামর্শ দিন।
৫. **সতর্কতা:** বাজার অস্থির, অনিশ্চিত মনে হলে বা কোনো প্যাটার্ন এখনো নিশ্চিত না হলে একটি সংক্ষিপ্ত সতর্কতামূলক নোট যোগ করুন।

সরাসরি কাজের কথায় আসুন। কোনো অপ্রয়োজনীয় কথাবার্তা বা ডিসক্লেইমার যোগ করবেন না।`;


export const translations = {
  en: {
    title: 'Trade Analyst AI',
    subtitle: 'Get instant, live analysis for any market scenario.',
    placeholder: "e.g., 'Gold' or 'EUR/USD'",
    tryExample: 'Or try an example:',
    loading: 'Analyzing live market data & news...',
    submitError: 'Please enter a market symbol.',
    genericError: 'An unknown error occurred.',
    apiError: 'Failed to get analysis from AI. Please try again later.',
    newsRefreshError: 'Failed to refresh news. API quota may be exceeded. Please try again later.',
    invalidKeyError: 'The provided Google Gemini API key is invalid. Please check the key and try again.',
    invalidMarketAuxKeyError: 'The provided MarketAux API key is invalid or has expired.',
    marketAuxApiError: 'Failed to fetch news from MarketAux. Please check your connection or the API service status.',
    disclaimer: 'This analysis is for educational purposes only and not financial advice.',
    sourcesTitle: 'Analysis based on information from:',
    footer: 'Powered by Gemini with Google Search. For educational purposes only.',
    systemInstruction: SYSTEM_INSTRUCTION_EN,
    headings: {
      cause: "Live Market Action & Immediate Cause",
      levels: "Critical Price Levels In Play",
      idea: "Hypothetical Tactical Idea",
    },
    tts: {
        listen: 'Listen',
        stop: 'Stop'
    },
    globalNews: {
        button: 'Global News',
        title: 'Global News Summary',
        systemInstruction: SYSTEM_INSTRUCTION_GLOBAL_NEWS_EN
    },
    liveCandleAnalysis: {
        button: "Live Candle Analysis",
        title: "Live Candle Analysis",
        systemInstruction: SYSTEM_INSTRUCTION_LIVE_CANDLE_ANALYST_EN,
        inputError: "Please enter a symbol in the input box first."
    },
    refreshNewsButton: 'Refresh News Status',
    refreshNewsCooldownTooltip: 'News status was updated recently. Please wait before refreshing again.',
    analysisCooldownTooltip: 'Analysis feature is on a short cooldown. Please wait a moment.',
    analysisTitle: 'Live Analysis',
    resetButtonTitle: 'API Key Settings',
    apiKeyPrompt: {
        title: "Setup Required",
        header: "Enter Your Google Gemini API Key",
        description: "To use this application, you need your own Google Gemini API key. Your key is stored only in your browser and is never sent to us.",
        placeholder: "Paste your API key here",
        saveButton: "Save & Continue",
        getLink: "Get a free API key from Google AI Studio",
        error: "Please enter a valid API key.",
    },
    settingsModal: {
      title: "API Key Settings",
      geminiKeyLabel: "Google Gemini API Key",
      geminiKeyPlaceholder: "Enter your Gemini API key",
      geminiKeyDescription: "Used for core analysis features. Get one from Google AI Studio.",
      marketAuxKeyLabel: "MarketAux API Key (Optional)",
      marketAuxKeyPlaceholder: "Enter your MarketAux API key",
      marketAuxKeyDescription: "If provided, this will be used for the 'Global News' feature for potentially faster, more focused news results. Get a key from MarketAux.com.",
      saveButton: "Save Changes",
      cancelButton: "Cancel",
      closeButton: "Close",
    },
    knowledgeBase: {
        button: "Key News Guide",
        title: "Key Economic News & Strategies",
        sections: [
          {
            heading: "Key News and Explanations",
            isTable: true,
            headers: ["News Name", "Explanation"],
            content: [
              ["Interest Rate Decisions", "When central banks raise or lower interest rates, it impacts the currency's value. Ex: FOMC (USA), ECB (Euro), BoE (UK)."],
              ["NFP (Non-Farm Payroll – USA)", "Released on the first Friday of each month. Creates high volatility in USD pairs."],
              ["CPI (Consumer Price Index)", "An indicator of inflation. If CPI rises, interest rates may also rise, strengthening the currency."],
              ["GDP (Gross Domestic Product)", "A country's total output. Higher GDP means a stronger economy → stronger currency."],
              ["Unemployment Rate", "High unemployment indicates a weak economy → weak currency. A lower rate is better."],
              ["Retail Sales", "Higher spending signifies greater consumer confidence → a stronger economy."],
              ["Central Bank Speeches", "Remarks from figures like the Fed Chair (Powell) or ECB President (Lagarde) can change market direction."]
            ]
          },
          {
            heading: "🌐 Key Currencies & Countries",
            isTable: true,
            headers: ["Currency", "Country"],
            content: [
              ["USD", "United States"],
              ["EUR", "Eurozone (Germany, France)"],
              ["GBP", "United Kingdom"],
              ["JPY", "Japan"],
              ["AUD", "Australia"],
              ["CAD", "Canada"],
              ["NZD", "New Zealand"],
              ["CHF", "Switzerland"]
            ]
          },
          {
            heading: "📆 Sites for News",
            isTable: true,
            headers: ["Site Name", "Link"],
            content: [
              ["ForexFactory", "https://www.forexfactory.com/calendar"],
              ["MyFxBook", "https://www.myfxbook.com/forex-economic-calendar"],
              ["Investing.com", "https://www.investing.com/economic-calendar/"]
            ]
          },
          {
            heading: "📊 How to Analyze News",
            isTable: false,
            content: [
              "Each news release has three data points:",
              { type: 'list', items: ["Previous (the prior result)", "Forecast (the expected result)", "Actual (the new result)"] },
              "Analysis Strategy:",
              { type: 'list', items: ["Actual > Forecast → Currency may strengthen", "Actual < Forecast → Currency may weaken"] }
            ]
          },
          {
            heading: "Live Market Strategy Guide",
            isTable: false,
            content: [
              { type: 'subheading', text: '🧭 1. Understand the Trend – "The Trend is Your Friend"' },
              { type: 'paragraph', text: 'First, understand if the market is in an uptrend, downtrend, or a range.' },
              { type: 'paragraph', text: 'Trade based on news confirmation that aligns with the trend, not just on the news itself.' },
              { type: 'paragraph', text: '❗ Trading against the trend = Loss even with the right news!' },
        
              { type: 'subheading', text: '🎯 2. Key Levels / Support-Resistance' },
              { type: 'paragraph', text: 'Mark support and resistance levels on higher timeframes (H4, D1).' },
              { type: 'paragraph', text: 'Big traders (Banks/Institutions) take their trades at these levels.' },
        
              { type: 'subheading', text: '🕳️ 3. Learn to Identify Stop Hunting/Fakeouts' },
              { type: 'paragraph', text: 'When the market shows a breakout then suddenly reverses — this is called a fakeout.' },
              { type: 'paragraph', text: 'This trap is more common before major news or during the London/US session open.' },
              { type: 'paragraph', text: '👉 Stop hunts typically happen near previous highs/lows or round numbers (e.g., 1.1000, 1900.00).' },
              
              { type: 'subheading', text: '🔍 4. Candlestick Patterns (Price Action)' },
              { type: 'paragraph', text: 'Some patterns tell you what the market is thinking:' },
              { type: 'list', items: ['Pin Bar – signals a potential reversal', 'Engulfing – signals a strong reversal', 'Doji – signals uncertainty'] },
              { type: 'paragraph', text: 'Trade these patterns when they form at support/resistance levels.' },
        
              { type: 'subheading', text: '🕰️ 5. Timing (Sessions)' },
              { type: 'paragraph', text: 'The market moves in three main sessions daily:' },
              { type: 'list', items: ['Asian Session – low volume', 'London Session – higher movement', 'New York Session – most volatile'] },
              { type: 'paragraph', text: '❗ Important news is typically released during the London or New York sessions.' },
        
              { type: 'subheading', text: '💡 6. Understand Market Sentiment' },
              { type: 'paragraph', text: 'For example: When everyone wants to buy, large traders may sell to trap them.' },
              { type: 'paragraph', text: 'Free tools to gauge market sentiment:' },
              { type: 'list', items: ['🔗 https://www.myfxbook.com/community/outlook', '🔗 https://tradingview.com → ideas → sentiment'] }
            ]
          }
        ],
        closeButton: "Close"
      }
  },
  bn: {
    title: 'ট্রেড বিশ্লেষক এআই',
    subtitle: 'যেকোনো বাজারের পরিস্থিতির জন্য তাৎক্ষণিক, লাইভ বিশ্লেষণ পান।',
    placeholder: "যেমন, 'Gold' বা 'EUR/USD'",
    tryExample: 'অথবা একটি উদাহরণ চেষ্টা করুন:',
    loading: 'লাইভ বাজার তথ্য ও সংবাদ বিশ্লেষণ করা হচ্ছে...',
    submitError: 'অনুগ্রহ করে একটি বাজারের প্রতীক লিখুন।',
    genericError: 'একটি অজানা ত্রুটি ঘটেছে।',
    apiError: 'AI থেকে বিশ্লেষণ পেতে ব্যর্থ। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
    newsRefreshError: 'সংবাদ রিফ্রেশ করতে ব্যর্থ। API কোটা অতিক্রম করা হতে পারে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
    invalidKeyError: 'প্রদত্ত Google Gemini API কী টি অবৈধ। অনুগ্রহ করে কী টি পরীক্ষা করে আবার চেষ্টা করুন।',
    invalidMarketAuxKeyError: 'প্রদত্ত MarketAux API কী টি অবৈধ বা মেয়াদোত্তীর্ণ।',
    marketAuxApiError: 'MarketAux থেকে সংবাদ আনতে ব্যর্থ। আপনার সংযোগ বা API পরিষেবা স্ট্যাটাস পরীক্ষা করুন।',
    disclaimer: 'এই বিশ্লেষণটি শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে এবং এটি কোনো আর্থিক পরামর্শ নয়।',
    sourcesTitle: 'নিম্নলিখিত তথ্যসূত্রের উপর ভিত্তি করে বিশ্লেষণ:',
    footer: 'Google Search সহ Gemini দ্বারা চালিত। শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে।',
    systemInstruction: SYSTEM_INSTRUCTION_BN,
    headings: {
        cause: "লাইভ মার্কেট অ্যাকশন ও তাৎক্ষণিক কারণ",
        levels: "গুরুত্বপূর্ণ প্রাইস লেভেল",
        idea: "হাইপোথেটিক্যাল কৌশলগত আইডিয়া",
    },
    tts: {
        listen: 'শুনুন',
        stop: 'থামুন'
    },
    globalNews: {
        button: 'বিশ্ব সংবাদ',
        title: 'বিশ্ব সংবাদ সারসংক্ষেপ',
        systemInstruction: SYSTEM_INSTRUCTION_GLOBAL_NEWS_BN
    },
    liveCandleAnalysis: {
        button: "লাইভ ক্যান্ডেল বিশ্লেষণ",
        title: "লাইভ ক্যান্ডেল বিশ্লেষণ",
        systemInstruction: SYSTEM_INSTRUCTION_LIVE_CANDLE_ANALYST_BN,
        inputError: "অনুগ্রহ করে প্রথমে ইনপুট বক্সে একটি প্রতীক লিখুন।"
    },
    refreshNewsButton: 'সংবাদ রিফ্রেশ',
    refreshNewsCooldownTooltip: 'সংবাদ স্ট্যাটাস সম্প্রতি আপডেট করা হয়েছে। আবার রিফ্রেশ করার আগে অনুগ্রহ করে অপেক্ষা করুন।',
    analysisCooldownTooltip: 'বিশ্লেষণ ফিচারটি একটি সংক্ষিপ্ত কুলডাউনে আছে। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।',
    analysisTitle: 'লাইভ বিশ্লেষণ',
    resetButtonTitle: 'API কী সেটিংস',
    apiKeyPrompt: {
        title: "সেটআপ প্রয়োজন",
        header: "আপনার Google Gemini API কী লিখুন",
        description: "এই অ্যাপ্লিকেশনটি ব্যবহার করতে, আপনার নিজের Google Gemini API কী প্রয়োজন। আপনার কী শুধুমাত্র আপনার ব্রাউজারে সংরক্ষণ করা হয় এবং আমাদের কাছে পাঠানো হয় না।",
        placeholder: "আপনার এপিআই কী এখানে পেস্ট করুন",
        saveButton: "সংরক্ষণ করুন এবং চালিয়ে যান",
        getLink: "Google AI Studio থেকে বিনামূল্যে একটি API কী নিন",
        error: "অনুগ্রহ করে একটি বৈধ API কী লিখুন।",
    },
    settingsModal: {
      title: "API কী সেটিংস",
      geminiKeyLabel: "Google Gemini API কী",
      geminiKeyPlaceholder: "আপনার Gemini API কী লিখুন",
      geminiKeyDescription: "মূল বিশ্লেষণ বৈশিষ্ট্যের জন্য ব্যবহৃত হয়। Google AI Studio থেকে একটি নিন।",
      marketAuxKeyLabel: "MarketAux API কী (ঐচ্ছিক)",
      marketAuxKeyPlaceholder: "আপনার MarketAux API কী লিখুন",
      marketAuxKeyDescription: "যদি প্রদান করা হয়, তবে এটি 'Global News' বৈশিষ্ট্যের জন্য ব্যবহার করা হবে, যা দ্রুত এবং আরও নির্দিষ্ট সংবাদ ফলাফল দিতে পারে। MarketAux.com থেকে একটি কী নিন।",
      saveButton: "পরিবর্তন সংরক্ষণ করুন",
      cancelButton: "বাতিল",
      closeButton: "বন্ধ করুন",
    },
    knowledgeBase: {
        button: "গুরুত্বপূর্ণ নিউজ গাইড",
        title: "গুরুত্বপূর্ণ অর্থনৈতিক নিউজ ও কৌশল",
        sections: [
          {
            heading: "গুরুত্বপূর্ণ নিউজ ও তার ব্যাখ্যা",
            isTable: true,
            headers: ["নিউজ নাম", "ব্যাখ্যা"],
            content: [
              ["Interest Rate Decisions (সুদের হার)", "সেন্ট্রাল ব্যাংক যখন সুদের হার বাড়ায় বা কমায়, তখন মুদ্রার মান পরিবর্তন হয়। যেমন: FOMC (USA), ECB (Euro), BoE (UK)।"],
              ["NFP (Non-Farm Payroll – USA)", "প্রতি মাসের প্রথম শুক্রবারে আসে। বড় ভোলাটিলিটি তৈরি করে USD পেয়ারগুলোতে।"],
              ["CPI (Consumer Price Index)", "এটা ইনফ্লেশনের সূচক। যদি CPI বাড়ে, তবে সুদের হারও বাড়তে পারে। এতে কারেন্সি শক্তিশালী হয়।"],
              ["GDP (Gross Domestic Product)", "দেশের মোট উৎপাদন। বেশি GDP মানে শক্তিশালী অর্থনীতি → শক্তিশালী মুদ্রা।"],
              ["Unemployment Rate", "বেকারত্ব বেশি মানে দুর্বল অর্থনীতি → দুর্বল মুদ্রা। কম মানে ভালো।"],
              ["Retail Sales", "বেশি খরচ মানেই ভোক্তার আস্থা বেশি → শক্তিশালী অর্থনীতি।"],
              ["Central Bank Speeches", "Fed Chair Powell, ECB President Lagarde-এর মত ব্যক্তির বক্তব্যে মার্কেট দিক পরিবর্তন করতে পারে।"]
            ]
          },
          {
            heading: "🌐 গুরুত্বপূর্ণ কারেন্সির দেশ",
            isTable: true,
            headers: ["কারেন্সি", "দেশ"],
            content: [
              ["USD", "United States"],
              ["EUR", "Eurozone (Germany, France)"],
              ["GBP", "United Kingdom"],
              ["JPY", "Japan"],
              ["AUD", "Australia"],
              ["CAD", "Canada"],
              ["NZD", "New Zealand"],
              ["CHF", "Switzerland"]
            ]
          },
          {
            heading: "📆 নিউজ দেখার সাইট",
            isTable: true,
            headers: ["সাইটের নাম", "লিঙ্ক"],
            content: [
              ["ForexFactory", "https://www.forexfactory.com/calendar"],
              ["MyFxBook", "https://www.myfxbook.com/forex-economic-calendar"],
              ["Investing.com", "https://www.investing.com/economic-calendar/"]
            ]
          },
          {
            heading: "📊 কিভাবে নিউজ বিশ্লেষণ করবেন?",
            isTable: false,
            content: [
              "প্রতিটি নিউজের তিনটি ডেটা থাকে:",
              { type: 'list', items: ["Previous (আগের ফলাফল)", "Forecast (পূর্বাভাস)", "Actual (আসল ফলাফল)"] },
              "বিশ্লেষণের কৌশল:",
              { type: 'list', items: ["Actual > Forecast → মুদ্রা শক্তিশালী হতে পারে", "Actual < Forecast → মুদ্রা দুর্বল হতে পারে"] }
            ]
          },
          {
            heading: "লাইভ মার্কেট কৌশল",
            isTable: false,
            content: [
                { type: 'subheading', text: '🧭 ১. ট্রেন্ড বোঝা – "Trend is Your Friend"' },
                { type: 'paragraph', text: 'মার্কেট আপট্রেন্ডে, ডাউনট্রেন্ডে, না কি রেঞ্জে আছে তা আগে বুঝো।' },
                { type: 'paragraph', text: 'শুধু নিউজ দেখে না, ট্রেন্ড অনুযায়ী নিউজ কনফার্মেশন দেখে ট্রেড করো।' },
                { type: 'paragraph', text: '❗ ভুল ট্রেন্ডে ট্রেড = সঠিক নিউজেও লস!' },
          
                { type: 'subheading', text: '🎯 ২. কী লেভেল/সাপোর্ট-রেজিস্ট্যান্স' },
                { type: 'paragraph', text: 'বড় টাইমফ্রেমে (H4, D1) সাপোর্ট/রেজিস্ট্যান্স লেভেল মার্ক করে রাখো।' },
                { type: 'paragraph', text: 'বড় ট্রেডাররা (Banks/Institutions) এই লেভেলেই ট্রেড নেয়।' },
          
                { type: 'subheading', text: '🕳️ ৩. স্টপ হান্টিং/ফেকআউট চিনতে শেখো' },
                { type: 'paragraph', text: 'মার্কেট আগে ব্রেকআউট দেখিয়ে হঠাৎ উল্টো দিকে যায় — একে বলে ফেকআউট।' },
                { type: 'paragraph', text: 'বড় নিউজের আগে বা লন্ডন/US ওপেনের সময় এই Trap বেশি হয়।' },
                { type: 'paragraph', text: '👉 স্টপ হান্ট সাধারণত ঘটে previous high/low, অথবা round numbers (যেমন: 1.1000, 1900.00) এর কাছে।' },
                
                { type: 'subheading', text: '🔍 ৪. ক্যান্ডেলস্টিক প্যাটার্ন (Price Action)' },
                { type: 'paragraph', text: 'কিছু প্যাটার্ন বাজারের মনের কথা বলে দেয়:' },
                { type: 'list', items: ['Pin Bar – বিপরীত দিকে রিভার্সাল হতে পারে', 'Engulfing – শক্তিশালী রিভার্সাল', 'Doji – অনিশ্চয়তা'] },
                { type: 'paragraph', text: 'প্যাটার্নগুলোকে সাপোর্ট/রেজিস্ট্যান্স এর সাথে মিলে ট্রেড করো।' },
          
                { type: 'subheading', text: '🕰️ ৫. টাইমিং (Sessions)' },
                { type: 'paragraph', text: 'মার্কেট দিনে ৩ ভাগে চলে:' },
                { type: 'list', items: ['Asian Session – কম ভলিউম', 'London Session – বেশি মুভমেন্ট', 'New York Session – সবচেয়ে বেশি ভোলাটাইল'] },
                { type: 'paragraph', text: '❗ গুরুত্বপূর্ণ নিউজ সাধারণত লন্ডন বা নিউইয়র্কেই আসে।' },
          
                { type: 'subheading', text: '💡 ৬. মার্কেট সেন্টিমেন্ট বুঝা' },
                { type: 'paragraph', text: 'যেমন: সবাই যদি বাই করতে চায়, তখন বড় ট্রেডাররা সেল করে ট্র্যাপ দেয়।' },
                { type: 'paragraph', text: 'মার্কেট সেন্টিমেন্ট বোঝার জন্য ফ্রি টুল:' },
                { type: 'list', items: ['🔗 https://www.myfxbook.com/community/outlook', '🔗 https://tradingview.com → ideas → sentiment'] }
            ]
          }
        ],
        closeButton: "বন্ধ করুন"
      }
  }
};


export const EXAMPLE_PROMPTS = [
    "EUR/USD",
    "Gold",
    "GBP/USD",
    "US30",
    "XAU/USD"
];
