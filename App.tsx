
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { getTradingAnalysis, getGlobalNewsSummary, checkNewsForMultipleSymbols, initializeAi, API_KEY_NOT_SET_ERROR } from './services/geminiService';
import { getMarketAuxNews } from './services/marketAuxService';
import { translations, EXAMPLE_PROMPTS } from './constants';
import { ExamplePrompts } from './components/ExamplePrompts';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { SourcesDisplay } from './components/SourcesDisplay';
import { ApiKeyPrompt } from './components/ApiKeyPrompt';
import { SettingsModal } from './components/SettingsModal';
import { ArrowRightIcon } from './components/icons/ArrowRightIcon';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { SettingsIcon } from './components/icons/SettingsIcon';
import { CompassIcon } from './components/icons/CompassIcon';

const getInitialLanguage = (): 'en' | 'bn' => {
    if (typeof window !== 'undefined' && window.localStorage) {
        const savedLang = localStorage.getItem('tradeAnalystLanguage');
        if (savedLang === 'en' || savedLang === 'bn') {
            return savedLang;
        }
    }
    return 'en';
};

const NEWS_CACHE_KEY = 'tradeAnalystNewsStatusCache';
const NEWS_COOLDOWN_PERIOD_MS = 15 * 60 * 1000; // 15 minutes

const ANALYSIS_CACHE_KEY = 'tradeAnalystAnalysisCooldownCache';
const ANALYSIS_COOLDOWN_PERIOD_MS = 60 * 1000; // 1 minute

const API_KEY_STORAGE_KEY = 'tradeAnalystApiKey';
const MARKETAUX_API_KEY_STORAGE_KEY = 'marketAuxApiKey';

function App(): React.ReactNode {
  const [userInput, setUserInput] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [sources, setSources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'bn'>(getInitialLanguage);
  const [displayTitle, setDisplayTitle] = useState<string>('');
  const [analysisTimestamp, setAnalysisTimestamp] = useState<Date | null>(null);
  const [newsStatus, setNewsStatus] = useState<{ [symbol: string]: boolean }>({});
  const [isNewsLoading, setIsNewsLoading] = useState<boolean>(false);
  const [isRefreshDisabled, setIsRefreshDisabled] = useState<boolean>(false);
  const [isAnalysisDisabled, setIsAnalysisDisabled] = useState<boolean>(false);
  const [isApiKeyConfigured, setIsApiKeyConfigured] = useState<boolean>(false);
  const [marketAuxApiKey, setMarketAuxApiKey] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);


  const refreshTimeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);
  const analysisCooldownTimeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);
  const adBannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedApiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (savedApiKey) {
        initializeAi(savedApiKey);
        setIsApiKeyConfigured(true);
    }
    const savedMarketAuxKey = localStorage.getItem(MARKETAUX_API_KEY_STORAGE_KEY);
    if (savedMarketAuxKey) {
        setMarketAuxApiKey(savedMarketAuxKey);
    }
  }, []);


  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('tradeAnalystLanguage', language);
    }
  }, [language]);

  useEffect(() => {
    // News refresh cooldown logic
    const cachedNewsDataJSON = localStorage.getItem(NEWS_CACHE_KEY);
    if (cachedNewsDataJSON) {
        const cachedData = JSON.parse(cachedNewsDataJSON);
        setNewsStatus(cachedData.statuses);
        const timeSinceLastFetch = Date.now() - (cachedData.timestamp || 0);
        if (timeSinceLastFetch < NEWS_COOLDOWN_PERIOD_MS) {
            setIsRefreshDisabled(true);
            const timeRemaining = NEWS_COOLDOWN_PERIOD_MS - timeSinceLastFetch;
            refreshTimeoutId.current = setTimeout(() => setIsRefreshDisabled(false), timeRemaining);
        }
    }

    // Analysis cooldown logic
    const analysisCachedDataJSON = localStorage.getItem(ANALYSIS_CACHE_KEY);
    if (analysisCachedDataJSON) {
        const cachedData = JSON.parse(analysisCachedDataJSON);
        const timeSinceLastAnalysis = Date.now() - (cachedData.timestamp || 0);
        if (timeSinceLastAnalysis < ANALYSIS_COOLDOWN_PERIOD_MS) {
            setIsAnalysisDisabled(true);
            const timeRemaining = ANALYSIS_COOLDOWN_PERIOD_MS - timeSinceLastAnalysis;
            analysisCooldownTimeoutId.current = setTimeout(() => setIsAnalysisDisabled(false), timeRemaining);
        }
    }

    return () => {
        if (refreshTimeoutId.current) clearTimeout(refreshTimeoutId.current);
        if (analysisCooldownTimeoutId.current) clearTimeout(analysisCooldownTimeoutId.current);
    };
  }, []);

  useEffect(() => {
    if (isApiKeyConfigured && adBannerRef.current && adBannerRef.current.innerHTML.trim() === '') {
        const adContainer = adBannerRef.current;

        const scriptConfig = document.createElement('script');
        scriptConfig.type = 'text/javascript';
        scriptConfig.textContent = `
            atOptions = {
                'key' : 'df9483dd7324395635d19e2393bb7e81',
                'format' : 'iframe',
                'height' : 60,
                'width' : 468,
                'params' : {}
            };
        `;

        const scriptInvoke = document.createElement('script');
        scriptInvoke.type = 'text/javascript';
        scriptInvoke.src = '//www.highperformanceformat.com/df9483dd7324395635d19e2393bb7e81/invoke.js';
        scriptInvoke.async = true;

        adContainer.appendChild(scriptConfig);
        adContainer.appendChild(scriptInvoke);

        return () => {
            if (adContainer) {
                adContainer.innerHTML = '';
            }
        };
    }
  }, [isApiKeyConfigured]);

  const t = translations[language];

  const handleSaveSettings = ({ gemini, marketAux }: { gemini: string; marketAux: string }) => {
    setIsApiKeyConfigured(!!gemini);
    setMarketAuxApiKey(marketAux);
  };

  const handleError = (err: unknown) => {
      let errorMessage = t.genericError;
      if (err instanceof Error) {
          switch(err.message) {
              case 'INVALID_API_KEY':
                  errorMessage = t.invalidKeyError;
                  initializeAi('');
                  setIsApiKeyConfigured(false);
                  break;
              case 'INVALID_MARKETAUX_KEY':
                  errorMessage = t.invalidMarketAuxKeyError;
                  break;
              case 'MARKETAUX_API_ERROR':
                  errorMessage = t.marketAuxApiError;
                  break;
              case 'QUOTA_EXCEEDED':
                  errorMessage = t.newsRefreshError;
                  break;
              case 'API_ERROR':
                  errorMessage = t.apiError;
                  break;
              case API_KEY_NOT_SET_ERROR:
                  errorMessage = t.apiKeyPrompt.header;
                  setIsApiKeyConfigured(false);
                  break;
              default:
                  errorMessage = err.message;
          }
      }
      setError(errorMessage);
  };

  const clearState = () => {
    setIsLoading(true);
    setAnalysis('');
    setSources([]);
    setError(null);
    setDisplayTitle('');
    setAnalysisTimestamp(null);
  }

  const activateAnalysisCooldown = () => {
    localStorage.setItem(ANALYSIS_CACHE_KEY, JSON.stringify({ timestamp: Date.now() }));
    setIsAnalysisDisabled(true);
    if (analysisCooldownTimeoutId.current) clearTimeout(analysisCooldownTimeoutId.current);
    analysisCooldownTimeoutId.current = setTimeout(() => setIsAnalysisDisabled(false), ANALYSIS_COOLDOWN_PERIOD_MS);
  };

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement> | string) => {
    if (typeof e !== 'string') e.preventDefault();
    const prompt = typeof e === 'string' ? e : userInput;
    if (!prompt) { setError(t.submitError); return; }

    clearState();
    try {
      const result = await getTradingAnalysis(prompt, t.systemInstruction);
      setAnalysis(result.analysis);
      setSources(result.sources || []);
      const now = new Date();
      setAnalysisTimestamp(now);
      const timeString = now.toLocaleTimeString(language === 'bn' ? 'bn-BD' : 'en-US');
      const titleText = language === 'bn' ? `${prompt}-এর জন্য ${t.analysisTitle}` : `${t.analysisTitle} for ${prompt}`;
      setDisplayTitle(`${titleText} (${timeString})`);
      activateAnalysisCooldown();
    } catch (err) {
      handleError(err);
      setDisplayTitle('');
    } finally {
      setIsLoading(false);
    }
  }, [userInput, language, t]);

  const handleGetNews = useCallback(async () => {
    clearState();
    try {
        let result;
        if (marketAuxApiKey) {
            result = await getMarketAuxNews(marketAuxApiKey);
        } else {
            result = await getGlobalNewsSummary(t.globalNews.systemInstruction);
        }
        setAnalysis(result.analysis);
        setSources(result.sources || []);
        const now = new Date();
        setAnalysisTimestamp(now);
        const timeString = now.toLocaleTimeString(language === 'bn' ? 'bn-BD' : 'en-US');
        setDisplayTitle(`${t.globalNews.title} (${timeString})`);
        activateAnalysisCooldown();
    } catch(err) {
        handleError(err);
        setDisplayTitle('');
    } finally {
        setIsLoading(false);
    }
  }, [language, t, marketAuxApiKey]);

  const handleGetLiveCandleAnalysis = useCallback(async () => {
    if (!userInput) {
        setError(t.liveCandleAnalysis.inputError);
        return;
    }
    clearState();
    try {
        const result = await getTradingAnalysis(userInput, t.liveCandleAnalysis.systemInstruction);
        setAnalysis(result.analysis);
        setSources(result.sources || []);
        const now = new Date();
        setAnalysisTimestamp(now);
        const timeString = now.toLocaleTimeString(language === 'bn' ? 'bn-BD' : 'en-US');
        const titleText = language === 'bn' ? `${userInput}-এর জন্য ${t.liveCandleAnalysis.title}` : `${t.liveCandleAnalysis.title} for ${userInput}`;
        setDisplayTitle(`${titleText} (${timeString})`);
        activateAnalysisCooldown();
    } catch(err) {
        handleError(err);
        setDisplayTitle('');
    } finally {
        setIsLoading(false);
    }
  }, [userInput, language, t]);


  const handleExampleClick = (prompt: string) => {
    setUserInput(prompt);
    handleSubmit(prompt);
  };

  const handleRefreshNews = useCallback(async () => {
    setIsNewsLoading(true);
    setError(null);
    try {
        const statuses = await checkNewsForMultipleSymbols(EXAMPLE_PROMPTS);
        setNewsStatus(statuses);
        localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify({ statuses, timestamp: Date.now() }));
        setIsRefreshDisabled(true);
        if (refreshTimeoutId.current) clearTimeout(refreshTimeoutId.current);
        refreshTimeoutId.current = setTimeout(() => setIsRefreshDisabled(false), NEWS_COOLDOWN_PERIOD_MS);
    } catch (err) {
        console.error("Failed to fetch news status:", err);
        handleError(err);
    } finally {
        setIsNewsLoading(false);
    }
  }, [language, t]);

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        translations={t.settingsModal}
      />
      {!isApiKeyConfigured ? (
        <ApiKeyPrompt
          onSuccess={() => setIsApiKeyConfigured(true)}
          translations={t.apiKeyPrompt}
        />
      ) : (
        <div className="w-full max-w-2xl mx-auto">
          <header className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-white flex items-center justify-center gap-3">
              <SparklesIcon />
              {t.title}
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              {t.subtitle}
            </p>
          </header>
          
          <div className="flex justify-center flex-wrap gap-2 mb-6">
            <button onClick={() => setLanguage('en')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${language === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>English</button>
            <button onClick={() => setLanguage('bn')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${language === 'bn' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>বাংলা</button>
            <button onClick={handleGetNews} disabled={isLoading || isAnalysisDisabled} className="px-4 py-2 text-sm font-semibold rounded-md transition-colors bg-teal-600 text-white hover:bg-teal-500 disabled:bg-gray-600 disabled:cursor-not-allowed" title={isAnalysisDisabled ? t.analysisCooldownTooltip : ''}>{t.globalNews.button}</button>
            <button onClick={handleGetLiveCandleAnalysis} disabled={isLoading || isAnalysisDisabled || !userInput} className="px-4 py-2 text-sm font-semibold rounded-md transition-colors bg-orange-600 text-white hover:bg-orange-500 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center gap-2" title={isAnalysisDisabled ? t.analysisCooldownTooltip : (!userInput ? t.liveCandleAnalysis.inputError : '')}>
              <CompassIcon />
              <span>{t.liveCandleAnalysis.button}</span>
            </button>
            <button onClick={handleRefreshNews} disabled={isLoading || isNewsLoading || isRefreshDisabled} className="px-4 py-2 text-sm font-semibold rounded-md transition-colors bg-purple-600 text-white hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center gap-2" title={isRefreshDisabled ? t.refreshNewsCooldownTooltip : ''}>
              {isNewsLoading ? (<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>) : (<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>)}
              <span>{t.refreshNewsButton}</span>
            </button>
            <button onClick={() => setIsSettingsOpen(true)} className="p-2 text-sm font-semibold rounded-md transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600 flex items-center justify-center" title={t.resetButtonTitle}><SettingsIcon /></button>
          </div>

          <main>
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl shadow-blue-500/10 p-4 sm:p-6" title={isAnalysisDisabled ? t.analysisCooldownTooltip : ''}>
              <form onSubmit={handleSubmit} className="relative">
                <input type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)} placeholder={t.placeholder} className="w-full bg-gray-900 border border-gray-600 rounded-lg py-3 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200 disabled:cursor-not-allowed disabled:opacity-70" disabled={isLoading || isAnalysisDisabled} />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-md hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors" disabled={isLoading || isAnalysisDisabled}><ArrowRightIcon /></button>
              </form>
              <ExamplePrompts onExampleClick={handleExampleClick} isLoading={isLoading || isAnalysisDisabled} label={t.tryExample} newsStatus={newsStatus} />
            </div>

            <div className="mt-8">
              {isLoading && (<div className="flex justify-center items-center gap-3 bg-gray-800 border border-gray-700 rounded-xl p-6"><div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div><span className="text-gray-300">{t.loading}</span></div>)}
              {error && (<div className="bg-red-900/50 border border-red-700 text-red-300 rounded-xl p-4 text-center"><strong>Error:</strong> {error}</div>)}
              {displayTitle && !isLoading && !error && analysis && (<h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-4 animate-fade-in">{displayTitle}</h2>)}
              {analysis && !isLoading && (<AnalysisDisplay analysis={analysis} disclaimerText={t.disclaimer} headings={Object.values(t.headings)} language={language} listenText={t.tts.listen} stopText={t.tts.stop} />)}
              {sources.length > 0 && !isLoading && (<SourcesDisplay sources={sources} title={t.sourcesTitle} />)}
            </div>
          </main>
          
          <div ref={adBannerRef} className="my-8 flex justify-center items-center min-h-[60px] w-full max-w-[468px] mx-auto overflow-hidden"></div>

          <footer className="text-center mt-12 text-gray-500 text-sm">
              <p>{t.footer}</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
