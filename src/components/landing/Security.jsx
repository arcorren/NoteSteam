import { motion } from 'framer-motion';
import { Shield, FileCheck, Building2 } from 'lucide-react';

const securityFeatures = [
  {
    icon: Shield,
    title: 'Bank-Level Encryption',
    description: '256-bit AES, SOC 2 Type II certified',
  },
  {
    icon: FileCheck,
    title: 'SEC Regulated',
    description: 'Reg D 506(c) compliant',
  },
  {
    icon: Building2,
    title: 'Independent Custody',
    description: 'Assets held with qualified custodian',
  },
];

const Security = () => {
  return (
    <section id="security" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            Your Investment, Protected
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Industry-leading security and regulatory compliance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center cursor-pointer"
            >
              <motion.div 
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
              >
                <feature.icon className="w-8 h-8 text-success" />
              </motion.div>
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

export default Security;

