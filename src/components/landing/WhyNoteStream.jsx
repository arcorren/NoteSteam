import { motion } from 'framer-motion';
import { Home, Bot, BarChart2, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Home,
    title: 'Real Assets',
    description: 'Backed by American homes, not promises. Conservative LTV thresholds protect your investment.',
  },
  {
    icon: Bot,
    title: 'AI-Powered',
    description: 'ML models analyze 50+ market factors to select optimal notes for consistent returns.',
  },
  {
    icon: BarChart2,
    title: 'Full Transparency',
    description: 'See exactly what\'s in your portfolio. Real-time metrics and detailed reporting.',
  },
  {
    icon: ShieldCheck,
    title: 'Regulated & Secure',
    description: 'SEC-registered, audited quarterly, with fully insured investor funds.',
  },
];

const WhyNoteStream = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            Why NoteStream?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Built for investors who want yield without volatility
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-navy-900 rounded-xl border border-slate-200 dark:border-navy-800 p-6 hover:shadow-lg hover:border-amber-500/30 transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyNoteStream;

