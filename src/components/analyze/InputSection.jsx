import { useState } from 'react';
import { FileText, Upload, Link as LinkIcon, Loader2, TrendingUp, TrendingDown, Sparkles, MapPin, Home, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, Button, Input } from '../ui';

const tabs = [
  { id: 'paste', label: 'Paste Data', icon: FileText },
  { id: 'upload', label: 'Upload File', icon: Upload },
  { id: 'url', label: 'URL', icon: LinkIcon },
];

const demoExamples = [
  {
    id: 'phoenix',
    title: 'Phoenix, AZ — Strong Note',
    subtitle: 'Recommended for Acquisition',
    score: 84,
    color: 'success',
    icon: TrendingUp,
    details: [
      { label: 'Location', value: 'Phoenix, AZ', icon: MapPin },
      { label: 'Property', value: 'Single Family', icon: Home },
      { label: 'UPB', value: '$247,832', icon: DollarSign },
    ],
    tags: ['58% LTV', 'Perfect Payment History', 'Growing Market'],
  },
  {
    id: 'lamesa',
    title: 'LaMesa, TX — Risky Note',
    subtitle: 'Not Recommended',
    score: 38,
    color: 'error',
    icon: TrendingDown,
    details: [
      { label: 'Location', value: 'LaMesa, TX', icon: MapPin },
      { label: 'Property', value: 'Single Family', icon: Home },
      { label: 'UPB', value: '$72,747', icon: DollarSign },
    ],
    tags: ['71% LTV', 'Payment Issues', 'Rural Market'],
  },
];

const InputSection = ({ onAnalyze, isLoading }) => {
  const [activeTab, setActiveTab] = useState('paste');
  const [inputValue, setInputValue] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleAnalyze = () => {
    onAnalyze(inputValue);
  };

  return (
    <div className="space-y-6">
      {/* Demo Examples - Prominent Section */}
      <Card hover={false} className="bg-gradient-to-br from-navy-900 to-navy-950 dark:from-navy-900 dark:to-black border-amber-500/20">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">
              Try a Pre-Loaded Demo
            </h2>
            <p className="text-sm text-slate-400">
              See how the AI evaluates different mortgage notes
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {demoExamples.map((example) => {
            const Icon = example.icon;
            const isSuccess = example.color === 'success';
            
            return (
              <motion.button
                key={example.id}
                onClick={() => onAnalyze(example.id)}
                disabled={isLoading}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative p-5 pb-12 rounded-xl text-left transition-all disabled:opacity-50
                  ${isSuccess 
                    ? 'bg-success/5 border-2 border-success/30 hover:border-success/50' 
                    : 'bg-error/5 border-2 border-error/30 hover:border-error/50'
                  }
                `}
              >
                {/* Score Badge */}
                <div className={`
                  absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center
                  ${isSuccess ? 'bg-success/20' : 'bg-error/20'}
                `}>
                  <span className={`text-lg font-bold font-mono ${isSuccess ? 'text-success' : 'text-error'}`}>
                    {example.score}
                  </span>
                </div>

                {/* Header */}
                <div className="flex items-center gap-2 mb-2 pr-14">
                  <Icon className={`w-5 h-5 ${isSuccess ? 'text-success' : 'text-error'}`} />
                  <span className={`text-xs font-medium uppercase tracking-wide ${isSuccess ? 'text-success' : 'text-error'}`}>
                    {example.subtitle}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-3 pr-14">
                  {example.title}
                </h3>

                {/* Details */}
                <div className="space-y-1.5 mb-4">
                  {example.details.map((detail) => (
                    <div key={detail.label} className="flex items-center gap-2 text-sm">
                      <detail.icon className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-slate-400">{detail.label}:</span>
                      <span className="text-slate-300">{detail.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {example.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`
                        px-2 py-0.5 rounded text-xs font-medium
                        ${isSuccess ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}
                      `}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Click hint */}
                <div className={`
                  absolute bottom-4 right-4 text-xs font-medium
                  ${isSuccess ? 'text-success/60' : 'text-error/60'}
                `}>
                  Click to analyze →
                </div>
              </motion.button>
            );
          })}
        </div>
      </Card>

      {/* Custom Input Section */}
      <Card hover={false}>
        <button
          onClick={() => setShowCustomInput(!showCustomInput)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 dark:bg-navy-800 rounded-lg">
              <FileText className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-slate-800 dark:text-white">
                Analyze Your Own Note
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Paste listing data, upload a file, or enter a URL
              </p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: showCustomInput ? 180 : 0 }}
            className="text-slate-400"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </button>

        {/* Expandable Content */}
        <motion.div
          initial={false}
          animate={{ 
            height: showCustomInput ? 'auto' : 0,
            opacity: showCustomInput ? 1 : 0 
          }}
          className="overflow-hidden"
        >
          <div className="pt-6 mt-6 border-t border-slate-200 dark:border-navy-800">
            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${activeTab === tab.id
                      ? 'bg-amber-500/10 text-amber-500'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800'
                    }
                  `}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Input Area */}
            {activeTab === 'paste' && (
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste note listing data, property details, or loan information..."
                className="w-full h-32 px-4 py-3 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-600 dark:text-white placeholder:text-slate-400 resize-none"
              />
            )}

            {activeTab === 'url' && (
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="https://paperstac.com/for-sale/..."
                label="Enter listing URL (Paperstac, NotesDirect, etc.)"
              />
            )}

            {activeTab === 'upload' && (
              <div className="border-2 border-dashed border-slate-200 dark:border-navy-700 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                  Drag and drop a file here, or click to browse
                </p>
                <p className="text-xs text-slate-400">
                  Supports PDF, Excel, and CSV files
                </p>
              </div>
            )}

            {/* Analyze Button */}
            <div className="mt-4 flex justify-end">
              <Button 
                onClick={handleAnalyze} 
                disabled={isLoading || !inputValue.trim()}
                size="md"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Note →'
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </Card>
    </div>
  );
};

export default InputSection;
