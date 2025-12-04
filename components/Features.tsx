import React from 'react';
import { Bot, Layers, BarChart3, Gamepad2, Headphones, ShieldCheck } from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    id: 1,
    title: 'مساعد AI ذكي',
    description: 'مساعد شخصي يشرح لك الأسئلة الصعبة ويقدم لك النصائح في أي وقت.',
    icon: Bot,
  },
  {
    id: 2,
    title: '10,000+ سؤال متنوع',
    description: 'بنك أسئلة ضخم يغطي جميع أقسام الكمي واللفظي بتحديثات يومية.',
    icon: Layers,
  },
  {
    id: 3,
    title: 'تقارير مفصلة',
    description: 'لوحة تحكم تعرض نقاط قوتك وضعفك لتطوير مستواك بشكل دقيق.',
    icon: BarChart3,
  },
  {
    id: 4,
    title: 'نظام Gamification',
    description: 'تعلم بمتعة من خلال جمع النقاط والشارات والتنافس مع أصدقائك.',
    icon: Gamepad2,
  },
  {
    id: 5,
    title: 'دعم فوري 24/7',
    description: 'فريق دعم فني وأكاديمي جاهز للإجابة على استفساراتك في أي وقت.',
    icon: Headphones,
  },
  {
    id: 6,
    title: 'محاكاة حقيقية',
    description: 'اختبارات تجريبية تحاكي بيئة اختبار قياس الحقيقي بدقة متناهية.',
    icon: ShieldCheck,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            لماذا يختار الطلاب <span className="text-primary">القوت؟</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            نقدم لك أدوات تعليمية متطورة صممت خصيصاً لرفع درجتك في اختبار القدرات بأقصر وقت ممكن.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-amber-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;