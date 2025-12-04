import React from 'react';
import { Twitter, Instagram, Linkedin, Mail, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="glass-nav border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                  <Zap className="text-white w-5 h-5" />
                </div>
              <span className="font-tajawal font-bold text-2xl text-white">
                القوت <span className="text-primary">للقدرات</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              منصتك الأولى للتدريب على اختبار القدرات العامة. نجمع بين التقنية الحديثة والمحتوى التعليمي المتميز لضمان مستقبلك.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-primary transition-colors">المميزات</a></li>
              <li><a href="#tests" className="text-gray-400 hover:text-primary transition-colors">الاختبارات التجريبية</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-primary transition-colors">باقات الاشتراك</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary" />
                <span>support@alqoot.sa</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                 <span className="w-2 h-2 rounded-full bg-green-500"></span>
                 <span>متاح 24/7 للرد على استفساراتكم</span>
              </li>
            </ul>
            <div className="mt-8">
                <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-xl transition-colors">
                    تحدث مع الدعم الفني
                </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} منصة القوت للقدرات. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;