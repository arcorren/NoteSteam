import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const SocialProof = () => {
  return (
    <section className="py-12 bg-slate-50 dark:bg-navy-900/50 border-y border-slate-200 dark:border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Stats */}
          <div className="text-center md:text-left">
            <p className="text-lg font-medium text-slate-800 dark:text-white">
              Trusted by <span className="text-amber-500 font-semibold">2,400+</span> investors across 48 states
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${star <= 4.8 ? 'text-amber-500 fill-amber-500' : 'text-amber-500/50 fill-amber-500/50'}`}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              4.8/5 average rating
            </span>
          </div>

          {/* Press logos (mocked) */}
          <div className="flex items-center gap-8">
            {['Bloomberg', 'TechCrunch', 'HousingWire'].map((name) => (
              <div 
                key={name}
                className="text-slate-400 dark:text-slate-500 font-semibold text-sm tracking-wide"
              >
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;


