import React from 'react';
import { Users, BookOpen, Trophy, Gift } from 'lucide-react';
import { StatItem } from '../types';

const stats: StatItem[] = [
  { id: 1, label: 'تجربة مجانية', value: '14 يوم', icon: Gift },
  { id: 2, label: 'طالب نشط', value: '+5,000', icon: Users },
  { id: 3, label: 'سؤال تدريبي', value: '+10,000', icon: BookOpen },
  { id: 4, label: 'دوريات تنافسية', value: '5 دوريات', icon: Trophy },
];

const Stats: React.FC = () => {
  return (
    <section className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.id} className="glass-card p-6 rounded-2xl border-t border-white/10 hover:bg-white/10 transition-colors group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="text-5xl font-bold opacity-5 text-white">{stat.id}</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-1 font-inter">{stat.value}</h3>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;