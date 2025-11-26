import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '../components/ui';
import {
  AnalyzerHeader,
  InputSection,
  ScoreGauge,
  NoteDetails,
  RiskAnalysis,
  MarketAnalysis,
  PortfolioFit,
} from '../components/analyze';
import { demoAnalysisAcquire, demoAnalysisPass } from '../data/dummyData';

const loadingSteps = [
  'Analyzing note terms...',
  'Evaluating market data...',
  'Calculating portfolio fit...',
];

const Analyze = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisTime, setAnalysisTime] = useState(0);
  const [hasStartedAnalysis, setHasStartedAnalysis] = useState(false);
  const analysisSectionRef = useRef(null);

  // Scroll to analysis section when analysis starts
  useEffect(() => {
    if (hasStartedAnalysis && analysisSectionRef.current) {
      setTimeout(() => {
        const headerHeight = 64;
        const elementPosition = analysisSectionRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 100);
    }
  }, [hasStartedAnalysis]);

  const handleAnalyze = (input) => {
    setIsLoading(true);
    setHasStartedAnalysis(true);
    setAnalysisResult(null);
    setLoadingStep(0);

    // Simulate loading steps
    const startTime = Date.now();
    const stepInterval = setInterval(() => {
      setLoadingStep(prev => Math.min(prev + 1, loadingSteps.length - 1));
    }, 700);

    // Determine which demo to show based on input
    setTimeout(() => {
      clearInterval(stepInterval);
      setIsLoading(false);
      setAnalysisTime(((Date.now() - startTime) / 1000).toFixed(1));
      
      // Check input to determine result
      const inputLower = input.toLowerCase();
      if (inputLower.includes('lamesa') || inputLower.includes('tx') || inputLower.includes('rural') || inputLower.includes('risky')) {
        setAnalysisResult(demoAnalysisPass);
      } else {
        setAnalysisResult(demoAnalysisAcquire);
      }
    }, 2300);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      {/* Simple Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-navy-950/80 backdrop-blur-md border-b border-slate-200 dark:border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">
                Note<span className="text-amber-500">Stream</span>
              </span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnalyzerHeader />

        {/* Input Section */}
        <div className="mb-8">
          <InputSection onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* Analysis Section - Always present, acts as scroll anchor */}
        <div 
          ref={analysisSectionRef}
          id="analysis-results"
        >
          {/* Loading State */}
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-16"
              >
                <div className="inline-flex flex-col items-center">
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full" />
                    <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin" />
                  </div>
                  <p className="text-lg font-medium text-slate-800 dark:text-white mb-2">
                    {loadingSteps[loadingStep]}
                  </p>
                  <div className="flex gap-1">
                    {loadingSteps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index <= loadingStep ? 'bg-amber-500' : 'bg-slate-300 dark:bg-navy-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Results */}
            {analysisResult && !isLoading && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Score Gauge */}
                <ScoreGauge
                  score={analysisResult.overallScore}
                  recommendation={analysisResult.recommendation}
                  analysisTime={analysisTime}
                />

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <NoteDetails note={analysisResult.note} />
                  <RiskAnalysis riskFactors={analysisResult.riskFactors} />
                </div>

                {/* Market Analysis - Full Width */}
                <MarketAnalysis marketAnalysis={analysisResult.marketAnalysis} />

                {/* Portfolio Fit */}
                <PortfolioFit
                  portfolioFit={analysisResult.portfolioFit}
                  recommendation={analysisResult.recommendation}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Analyze;
