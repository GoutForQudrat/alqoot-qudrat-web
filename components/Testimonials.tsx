import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: 'سارة الأحمد',
    role: 'طالبة ثانوية',
    content: 'بفضل الله ثم منصة القوت، ارتفعت درجتي من 75 إلى 92 في المحاولة الثانية. المساعد الذكي كان له دور كبير في فهمي للقسم اللفظي.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=2',
  },
  {
    id: 2,
    name: 'محمد العتيبي',
    role: 'طالب جامعي حالياً',
    content: 'التجربة المجانية أقنعتني فوراً. الأسئلة مشابهة جداً للاختبار الحقيقي، والتقارير كانت تساعدني أعرف وين نقاط ضعفي.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=3',
  },
  {
    id: 3,
    name: 'فهد الدوسري',
    role: 'طالب ثانوية',
    content: 'أفضل استثمار سويته لمستقبلي. المنصة سهلة وتفتح النفس للمذاكرة، والتحديات اليومية خلتني أذاكر وأنا مستمتع.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=4',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-dark-card/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            قصص نجاح <span className="text-primary">أبطالنا</span>
          </h2>
          <p className="text-gray-400">انضم للآلاف الذين حققوا أحلامهم مع القوت</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="glass-card p-8 rounded-2xl relative group hover:border-primary/30 transition-all">
              <Quote className="absolute top-6 left-6 w-8 h-8 text-white/10 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full border-2 border-primary object-cover"
                />
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-primary">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;