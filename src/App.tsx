/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  MapPin,
  Phone,
  Calendar as CalendarIcon,
  ChevronDown,
  HandCoins,
  UserRound,
  MessageCircle,
  CheckCircle2,
  Send,
  Share2,
  Facebook,
  Plus,
  Minus,
  Star,
  StarHalf,
  Quote,
  MessageSquareQuote,
  AlertCircle,
  FileText,
  Upload,
  Check as CheckIcon,
} from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-soft-canary/20 rounded-2xl overflow-hidden bg-white/5 transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-right gap-4 hover:bg-white/5 transition-colors cursor-pointer"
      >
        <span className="text-soft-canary font-bold text-lg">{question}</span>
        {isOpen ? (
          <Minus className="w-5 h-5 text-soft-canary flex-shrink-0" />
        ) : (
          <Plus className="w-5 h-5 text-soft-canary flex-shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-4 pt-0 text-slate-300 text-sm leading-relaxed border-t border-soft-canary/10">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DR_PHONE = '201226790632';

const Logo = () => (
  <svg className="w-32 h-32 drop-shadow-[0_0_15px_rgba(254,240,138,0.4)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="54" cy="15" r="1.2" fill="white" />
    <circle cx="52" cy="18" r="1.5" fill="white" />
    <circle cx="50" cy="22" r="2" fill="white" />
    <circle cx="48" cy="27" r="2.5" fill="white" />
    <circle cx="47" cy="33" r="3.2" fill="white" />
    <circle cx="48" cy="40" r="3.8" fill="white" />
    <circle cx="50" cy="48" r="3.5" fill="white" />
    <circle cx="52" cy="56" r="3.2" fill="white" />
    <circle cx="53" cy="64" r="2.8" fill="white" />
    <circle cx="51" cy="72" r="2.2" fill="white" />
    <circle cx="49" cy="78" r="1.8" fill="white" />
    <circle cx="48" cy="84" r="1.4" fill="white" />
    <circle cx="47" cy="89" r="1" fill="white" />
    <path d="M38 35C30 45 40 65 62 65C75 65 65 45 58 40" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" className="opacity-90" />
    <path d="M41 40C35 48 43 62 60 62C70 62 62 48 56 44" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" className="opacity-70" />
  </svg>
);

export default function App() {
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    complaint: '',
    bookingDate: '',
    preferredTime: '',
    hasFiles: false,
    fileCount: 0,
  });
  const [dateError, setDateError] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSharedUrl, setIsSharedUrl] = useState(false);
  const [isDoctor, setIsDoctor] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (window.location.hostname.includes('-pre-')) {
      setIsSharedUrl(true);
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('doctor') === 'true') {
      setIsDoctor(true);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;

    if (id === 'bookingDate') {
      const date = new Date(value);
      const localDay = date.getDay();
      const allowedDays = [1, 3, 6];

      if (!allowedDays.includes(localDay)) {
        setDateError('عذراً، الدكتور متاح فقط أيام: السبت، الاثنين، الأربعاء. يرجى اختيار تاريخ آخر.');
        setFormData(prev => ({ ...prev, [id]: '' }));
        return;
      }

      setDateError('');
    }

    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFiles(files);
      setFormData(prev => ({ ...prev, hasFiles: true, fileCount: files.length }));
    } else {
      setSelectedFiles(null);
      setFormData(prev => ({ ...prev, hasFiles: false, fileCount: 0 }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { patientName, patientPhone, bookingDate, complaint, preferredTime, hasFiles, fileCount } = formData;

    const dateObj = new Date(`${bookingDate}T00:00:00`);
    const dayName = dateObj.toLocaleDateString('ar-EG', { weekday: 'long' });

    let fileInfo = '';
    if (hasFiles) {
      fileInfo = `\n📎 *مرفقات:* يوجد عدد (${fileCount}) ملفات/أشعة جاهزة للإرسال.`;
    }

    const text = `*طلب حجز جلسة جديد - مركز بالانس*\n` +
      `━━━━━━━━━━━━━━\n` +
      `👤 *المريض:* ${patientName}\n` +
      `📞 *رقم الهاتف:* ${patientPhone}\n` +
      `📅 *التاريخ:* ${dayName} ${bookingDate}\n` +
      `⏰ *الموعد المفضل:* ${preferredTime}\n` +
      `💬 *الشكوى:* ${complaint}\n` +
      `━━━━━━━━━━━━━━\n` +
      fileInfo +
      `_الموعد استرشادي وسيتم التأكيد عبر الواتس._`;

    const whatsappUrl = `https://wa.me/${DR_PHONE}?text=${encodeURIComponent(text)}`;

    const newWindow = window.open(whatsappUrl, '_blank');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = whatsappUrl;
    }
  };

  const handleShare = async () => {
    const currentOrigin = window.location.origin;
    const publicUrl = currentOrigin.includes('-dev-') ? currentOrigin.replace('-dev-', '-pre-') : currentOrigin;

    const shareMessage = `Balance Physiotherapy Center ⚕️
د. جرجس وصفي | أخصائي العلاج الطبيعي والتأهيل

خطوتك الأولي نحو حياة تستحقها..
بخصوصية تامة ورعاية طبية متكاملة.

📍 الموقع: اسوان - الشارع الجديد
🔗 احجز موعدك الآن:
${publicUrl}`;

    try {
      if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        await navigator.share({
          title: 'مركز بالانس للعلاج الطبيعي - د/ جرجس وصفي',
          text: shareMessage,
          url: publicUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = shareMessage;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const directWhatsappUrl = `https://wa.me/${DR_PHONE}`;

  const services = [
    'علاج الانزلاق الغضروفي العنقي والقطني دون جراحة',
    'علاج آلام الظهر والرقبة والكتف',
    'علاج التهاب وانزلاق مفصل الفك',
    'علاج نهائي للصداع الإجهادي',
    'علاج خشونة الركبة والظهر',
    'تأهيل ما بعد العمليات وحالات التيبس',
    'تأهيل الجلطات والسكتات الدماغية',
    'تأهيل التهاب العصب السابع',
    'تأهيل كبار السن وضعف الحركة',
    'تسريع عملية التئام الكسور',
  ];

  return (
    <div className="min-h-screen pb-12 font-sans overflow-x-hidden">
      <AnimatePresence>
        {isSharedUrl && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="bg-soft-canary text-dark-blue py-2 px-4 text-center text-xs font-bold flex items-center justify-center gap-2 sticky top-0 z-[100] shadow-md"
          >
            <AlertCircle className="w-3 h-3" />
            أنت الآن تتصفح رابط المشاركة الرسمي لمركز بالانس
          </motion.div>
        )}
      </AnimatePresence>

      <header className="py-8 text-center px-4">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4 flex justify-center">
          <Logo />
        </motion.div>

        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-4xl md:text-5xl font-bold mb-2 text-soft-canary tracking-tight">
          مركز بالانس للعلاج الطبيعي
        </motion.h1>

        <p className="text-sm md:text-base font-light text-blue-100 opacity-60 uppercase tracking-widest mb-2">
          Balance Physiotherapy Center
        </p>

        <div className="flex items-center justify-center gap-1 mb-6">
          <StarHalf className="w-4 h-4 fill-soft-canary text-soft-canary -scale-x-100" />
          {[1, 2, 3, 4].map(i => (
            <Star key={i} className="w-4 h-4 fill-soft-canary text-soft-canary" />
          ))}
          <span className="text-soft-canary/80 text-xs font-bold mr-2">4.8/5 (تقييم المرضى)</span>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="inline-block mx-auto mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white italic">د/ جرجس وصفي</h2>
          <p className="text-yellow-200/80 mt-1 text-lg font-medium">أخصائي العلاج الطبيعي والتأهيل</p>
          <p className="text-yellow-100/60 text-sm md:text-base mt-1 max-w-xs mx-auto">مُشرف أقسام العلاج الطبيعي بمستشفيات هيئة الرعاية الصحية بأسوان</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="max-w-2xl mx-auto bg-white/5 border border-soft-canary/10 rounded-[1.5rem] p-6 text-right">
          <h4 className="text-center text-soft-canary font-bold mb-4 border-b border-yellow-500/20 pb-2">الخدمات العلاجية المتوفرة:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm md:text-base text-gray-200">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-2">
                <Check className="text-soft-canary w-3 h-3" />
                {service}
              </div>
            ))}
          </div>
        </motion.div>
      </header>

      <main className="max-w-xl mx-auto px-4 mt-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="bg-white text-slate-800 rounded-[2rem] border-t-[10px] border-soft-canary shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] p-6 md:p-8">
          <h3 className="text-xl font-bold text-center mb-8 text-slate-800 border-b pb-4 italic">طلب حجز موعد جلسة</h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-bold mb-2 text-slate-700 text-sm">
                اسم المريض (ثلاثي) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="patientName"
                required
                placeholder="أدخل اسمك بالكامل"
                value={formData.patientName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl font-medium bg-slate-50 border-2 border-slate-200 focus:border-dark-blue focus:bg-white outline-none transition-all"
              />
            </div>

            <div>
              <label className="block font-bold mb-2 text-slate-700 text-sm">
                رقم الهاتف للتواصل <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="patientPhone"
                required
                placeholder="رقم الموبايل"
                value={formData.patientPhone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl font-medium bg-slate-50 border-2 border-slate-200 focus:border-dark-blue focus:bg-white outline-none transition-all text-right"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block font-bold mb-2 text-slate-700 text-sm">
                وصف الشكوى أو الحالة <span className="text-red-500">*</span>
              </label>
              <textarea
                id="complaint"
                required
                rows={2}
                placeholder="اشرح باختصار مما تعاني.."
                value={formData.complaint}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl font-medium bg-slate-50 border-2 border-slate-200 focus:border-dark-blue focus:bg-white outline-none transition-all"
              />
            </div>

            <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-4 rounded-2xl">
              <label className="block font-bold mb-2 text-slate-700 text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                إضافة ملفات / صور أشعة / طلبات (اختياري)
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="files"
                  multiple
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center py-4 border-2 border-dashed border-slate-300 rounded-xl bg-white hover:bg-slate-50 transition-colors">
                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                  <p className="text-xs text-slate-500 font-medium">{formData.hasFiles ? `تم اختيار ${formData.fileCount} ملفات` : 'اضغط هنا لاختيار الصور أو الملفات'}</p>
                  <p className="text-[10px] text-slate-400 mt-1">يمكنك اختيار أكثر من ملف (صور أو PDF)</p>
                </div>
              </div>
              {formData.hasFiles && (
                <div className="mt-3 bg-blue-50 p-2 rounded-lg border border-blue-100">
                  <p className="text-[10px] text-blue-700 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    تنبيه: يرجى إرسال الملفات يدوياً في محادثة الواتساب بعد الضغط على زر الحجز.
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b pb-6">
              <div>
                <label className="block font-bold mb-2 text-slate-700 text-xs">التاريخ المفضل</label>
                <input
                  type="date"
                  id="bookingDate"
                  required
                  min={today}
                  value={formData.bookingDate}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl font-medium bg-slate-50 border-2 ${dateError ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-dark-blue'} focus:bg-white outline-none transition-all`}
                />
                {dateError ? (
                  <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] text-red-600 mt-1 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {dateError}
                  </motion.p>
                ) : (
                  <p className="text-[10px] text-blue-700 mt-1 font-bold italic flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3" />
                    السبت - الاثنين - الأربعاء
                  </p>
                )}
              </div>
              <div>
                <label className="block font-bold mb-2 text-slate-700 text-xs">الساعة المفضلة</label>
                <div className="relative">
                  <select
                    id="preferredTime"
                    required
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl font-medium bg-slate-50 border-2 border-slate-200 focus:border-dark-blue focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      اختر ساعة..
                    </option>
                    <option value="06:00 مساءً">06:00 مساءً</option>
                    <option value="07:00 مساءً">07:00 مساءً</option>
                    <option value="08:00 مساءً">08:00 مساءً</option>
                    <option value="09:00 مساءً">09:00 مساءً</option>
                    <option value="10:00 مساءً">10:00 مساءً</option>
                    <option value="11:00 مساءً">11:00 مساءً</option>
                  </select>
                  <ChevronDown className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-r-4 border-blue-600 p-3 rounded-l-xl">
              <p className="text-blue-900 text-[10px] md:text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                تنبيه: المواعيد المتاحة حالياً هي الفترة المسائية فقط.
              </p>
            </div>

            <div className="bg-[#fffdf0] border border-dashed border-soft-canary p-5 rounded-2xl text-right mt-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-soft-canary p-2 rounded-full shadow-sm text-dark-blue">
                  <HandCoins className="w-5 h-5" />
                </div>
                <p className="font-bold text-xl text-slate-800">قيمة الجلسة: 150 ج.م</p>
              </div>

              <div className="space-y-2 bg-white/70 p-4 rounded-xl border border-yellow-100 text-xs md:text-sm">
                <p className="text-slate-700 font-bold leading-relaxed flex items-center gap-1">
                  <CheckCircle2 className="text-green-600 w-4 h-4" />
                  الثمن شامل (الكشف + الجلسة + المتابعة).
                </p>
                <p className="text-slate-700 font-bold leading-relaxed flex items-center gap-1">
                  <UserRound className="text-blue-600 w-4 h-4" />
                  الجلسة بالكامل تتم بمعرفة الطبيب.
                </p>
                <div className="pt-2 border-t border-yellow-200 mt-2">
                  <p className="text-blue-900 font-bold italic leading-relaxed flex items-center gap-1">
                    <Send className="w-3 h-3" />
                    الموعد المختار استرشادي فقط سيتم تأكيده معكم برسالة على الواتس فور استلام الطلب.
                  </p>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-soft-canary text-dark-blue py-5 font-bold rounded-2xl shadow-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
              <MessageCircle className="w-6 h-6" />
              إرسال طلب الحجز للطبيب
            </button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-16 mb-12 px-4">
          <h2 className="text-soft-canary text-2xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <MessageSquareQuote className="w-6 h-6" />
            بعض آراء المرضى
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'Bola Lotfy', text: 'كنت عامل عملية في صباعين في إيدي وكانوا شابكين في بعض 21 يوم وبعد ما فكيتهم مكانوش بيتنوا خالص.. وبفضل الله ثم مجهود دكتور جرجس الحركة رجعت طبيعية تماماً.', rating: 5 },
              { name: 'Omar Khaled', text: 'الدكتور جرجس إنسان محترف ومتمكن في شغله، ساعد والدتي تتحسن بشكل ملحوظ. كان متعاون، صبور، وبيهتم بالتفاصيل. شكرًا ليه على جهوده وأنصح بالتعامل معاه.', rating: 5 },
              { name: 'Abanoub Gaid Fawzy', text: 'ممتاز .. كان عندي مشكلة في ظهري و الألم راح تماما مع اول جلسة باستخدام تقنيات حديثة و بالعلاج اليدوي اللي بيهتم بيه الدكتور في المقام الأول.', rating: 5 },
              { name: 'أحمد محمود', text: 'دكتور جرجس ممتاز جداً وشاطر في تشخيص الحالة، والمركز نظيف جداً والأجهزة حديثة. تحسنت حالتي من ثالث جلسة بفضل الله.', rating: 5 },
              { name: 'سارة علي', text: 'تجربة ممتازة، الجلسة ساعة كاملة والدكتور بيتابع كل تفصيلة بنفسه. فرق كبير في آلام الظهر بعد أول أسبوع.', rating: 5 },
              { name: 'محمد حسن', text: 'أفضل مركز علاج طبيعي في أسوان، التزام بالمواعيد ومعاملة راقية جداً. شكراً دكتور جرجس على مجهودك.', rating: 5 },
              { name: 'منى إبراهيم', text: 'المركز مجهز بأحدث الأجهزة والتعامل مريح جداً. الدكتور بيشرح كل خطوة في العلاج وده بيطمن المريض.', rating: 5 },
              { name: 'يوسف كمال', text: 'كنت بعاني من إصابة ملاعب في الركبة، وبفضل الله ثم جلسات العلاج الطبيعي مع دكتور جرجس رجعت أمارس الرياضة تاني.', rating: 5 },
            ].map((review, idx) => (
              <motion.div key={idx} whileHover={{ y: -5 }} className="bg-white/5 border border-soft-canary/10 p-6 rounded-3xl relative">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-soft-canary/10 -scale-x-100" />
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-soft-canary text-soft-canary" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-soft-canary/20 flex items-center justify-center text-soft-canary font-bold text-xs">{review.name[0]}</div>
                  <span className="text-soft-canary font-bold text-sm">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-12 mb-8 px-4">
          <h2 className="text-soft-canary text-2xl font-bold mb-6 text-center flex items-center justify-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-4">
            {[
              { q: 'هل الجلسة مؤلمة؟', a: 'لا، العلاج الطبيعي يهدف لتقليل الألم وليس زيادته. نستخدم أحدث الأجهزة والتقنيات لضمان راحتك التامة.' },
              { q: 'كم تستغرق الجلسة؟', a: 'تستغرق الجلسة ساعة كاملة، لضمان حصولك على أقصى استفادة من البرنامج العلاجي المحدد لك.' },
              { q: 'هل أحتاج لإحضار أشعة معي؟', a: 'يفضل إحضار أي أشعة أو تقارير طبية سابقة لمساعدة الطبيب في التشخيص الدقيق ووضع الخطة العلاجية الأنسب.' },
              { q: 'كم عدد الجلسات التي أحتاجها؟', a: 'يختلف عدد الجلسات من حالة لأخرى. سيقوم الطبيب بتحديد ذلك بعد الكشف وتقييم الحالة في الزيارة الأولى.' },
              { q: 'هل يوجد فترة صباحية؟', a: 'لا، حالياً الطبيب يعمل فترة مسائية فقط لضمان التواجد الكامل والتركيز مع كل حالة.' },
              { q: 'هل يوجد تمريض متاح مع الطبيب بغرفة الجلسة؟', a: 'لا، الطبيب يعمل بمفرده ضماناً لحصول المريض على أكبر استفادة.. يرجى جلب مرافق في حالة الحاجة.' },
              { q: 'هل يشترك أكثر من مريض في نفس وقت الجلسة؟', a: 'لا، يتمتع المريض بخصوصية كاملة طوال وقت الجلسة بمفرده لضمان الحصول على الراحة النفسية والشعور بالاهتمام.' },
            ].map((faq, idx) => (
              <FAQItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 text-center border-t border-soft-canary/10 pt-6 px-4">
          <p className="text-soft-canary text-xl font-bold mb-1 flex items-center justify-center gap-2">
            <MapPin className="w-5 h-5" />
            أسوان - الشارع الجديد
          </p>
          <p className="text-slate-400 text-sm md:text-base">أمام صيدلية المناهري - عيادات أسوان التخصصية (الدور الثالث)</p>
          <a href="https://maps.app.goo.gl/Vd8h9y9Ut8aQA7THA" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-soft-canary hover:text-yellow-300 text-sm font-medium transition-colors underline underline-offset-4">
            <MapPin className="w-4 h-4" />
            عرض الموقع على الخريطة (Google Maps)
          </a>

          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-4">
              <a href={directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white bg-[#25D366] hover:bg-[#128C7E] flex items-center gap-3 text-base font-bold px-8 py-4 rounded-full transition-all shadow-xl active:scale-95">
                <MessageCircle className="w-5 h-5" />
                محادثة واتساب
              </a>
              <a href={`tel:+${DR_PHONE}`} className="text-dark-blue bg-soft-canary hover:bg-yellow-300 flex items-center gap-3 text-base font-bold px-8 py-4 rounded-full transition-all shadow-xl active:scale-95">
                <Phone className="w-5 h-5" />
                اتصال هاتفي للطبيب
              </a>
            </div>

            <div className="flex gap-4 mt-2">
              <a href="https://www.facebook.com/share/1QU3qyRGYZ/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white border border-[#1877F2]/20 text-[#1877F2] hover:bg-slate-100 transition-all shadow-md" title="Facebook">
                <Facebook className="w-5 h-5 fill-[#1877F2]" />
              </a>
            </div>

            <button onClick={handleShare} className="mt-4 w-full flex items-center justify-center gap-3 py-3 px-6 rounded-2xl border-2 border-soft-canary/30 text-soft-canary font-bold hover:bg-soft-canary hover:text-dark-blue transition-all active:scale-95 cursor-pointer shadow-lg">
              {copied ? (
                <>
                  <CheckIcon className="w-5 h-5" />
                  تم نسخ لينك الحجز بنجاح
                </>
              ) : (
                <>
                  <Share2 className="w-5 h-5" />
                  شارك لينك الحجز مع الآخرين
                </>
              )}
            </button>
          </div>
        </motion.div>
      </main>

      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom left' }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="mb-4 w-72 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
              <div className="bg-[#075E54] p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                  <Logo />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">دكتور جرجس</h4>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <span className="text-white/80 text-[10px]">متصل الآن</span>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="mr-auto text-white/50 hover:text-white transition-colors">
                  <Minus className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-[#e5ddd5] min-h-[100px] relative">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-xs text-slate-700 leading-relaxed relative">
                  مرحباً بك في مركز Balance للعلاج الطبيعي.. كيف يمكن للدكتور جرجس مساعدتك اليوم؟
                  <div className="absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-t-white border-l-[10px] border-l-transparent"></div>
                </div>
              </div>

              <div className="p-3 bg-white">
                <a href={directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#128C7E] transition-all shadow-md">
                  <MessageCircle className="w-5 h-5" />
                  بدء المحادثة الآن
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button onClick={() => setIsChatOpen(!isChatOpen)} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }} className={`p-4 rounded-full shadow-2xl flex items-center justify-center transition-all relative ${isChatOpen ? 'bg-red-500 rotate-90' : 'bg-[#25D366]'}`}>
          {isChatOpen ? (
            <Plus className="w-7 h-7 text-white rotate-45" />
          ) : (
            <>
              <MessageCircle className="w-7 h-7 text-white fill-white/20" />
              <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}