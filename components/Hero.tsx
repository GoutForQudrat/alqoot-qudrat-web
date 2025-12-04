import React from 'react';
import { PlayCircle, ArrowLeft } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/20 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-72 h-72 bg-blue-600/20 rounded-full blur-[128px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-right">
            <div className="inline-block px-4 py-1.5 rounded-full glass-card border-primary/30 text-primary text-sm font-semibold mb-6 animate-pulse">
              🚀 منصة التدريب #1 في المملكة
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              القوت للقدرات <br />
              <span className="text-primary text-transparent bg-clip-text bg-gradient-to-l from-primary to-amber-200">
                طريقك للتفوق
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              منصة تدريب ذكية تجمع بين آلاف الأسئلة المحدثة ومساعد ذكي يرافقك في رحلة المذاكرة لضمان أعلى الدرجات في اختبار القدرات.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/25 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                ابدأ التجربة المجانية
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 text-white rounded-xl font-bold text-lg border border-white/20 transition-all flex items-center justify-center gap-2">
                شاهد كيف يعمل
                <PlayCircle className="w-5 h-5 text-primary" />
              </button>
            </div>
            
            <p className="mt-6 text-sm text-gray-400">
              * لا يلزم وجود بطاقة ائتمان للتجربة
            </p>
          </div>

          {/* Image/Visual Content */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 glass-card p-4 rounded-2xl border-white/10 shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-all duration-500">
              <img 
                src="https://picsum.photos/600/400?random=1" 
                alt="Student studying" 
                className="rounded-xl w-full h-auto object-cover shadow-lg"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl flex items-center gap-3 animate-bounce shadow-xl">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-2xl">📈</span>
                </div>
                <div>
                  <p className="text-xs text-gray-300">تحسن في المستوى</p>
                  <p className="text-lg font-bold text-white">+25%</p>
                </div>
              </div>
            </div>
            
            {/* Background Shape behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-dashed border-white/10 rounded-2xl -z-10 rotate-[4deg]"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;