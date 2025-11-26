import { motion } from 'framer-motion';
import { Wallet, BarChart3, CalendarCheck } from 'lucide-react';

const steps = [
  {
    icon: Wallet,
    title: 'Fund Your Account',
    description: 'Connect your bank and deposit funds. Start with as little as $500.',
    number: '01',
  },
  {
    icon: BarChart3,
    title: 'Select Your Yield Tier',
    description: 'Choose your investment timeline. Longer commitments earn higher yields.',
    number: '02',
  },
  {
    icon: CalendarCheck,
    title: 'Earn Monthly Income',
    description: 'Our AI-powered system acquires quality notes. You receive monthly distributions.',
    number: '03',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Start earning passive income in three simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-amber-500/50 to-transparent" />
              )}

              <motion.div 
                whileHover={{ y: -4 }}
                className="relative bg-white dark:bg-navy-900 rounded-xl border border-slate-200 dark:border-navy-800 p-8 hover:shadow-lg transition-shadow cursor-pointer"
              >
                {/* Number badge */}
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                  <span className="text-navy-950 font-bold">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="w-7 h-7 text-amber-500" />
                </div>

                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

