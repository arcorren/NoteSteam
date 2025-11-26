import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui';

const FinalCTA = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 dark:from-navy-950 dark:via-black dark:to-navy-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Start Building Passive Income Today
          </h2>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Join 2,400+ investors earning stable monthly returns backed by real American homes.
          </p>

          <Link to="/dashboard">
            <Button size="lg" className="text-lg px-10 py-4">
              Create Free Account
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>

          <p className="text-sm text-slate-500 mt-6">
            No fees until you invest. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;


