import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, AlertTriangle, ArrowLeft, Clock, User, Share2, X, ChevronLeft } from 'lucide-react';
import SEO from '../components/layout/SEO';

export default function BlogPage() {
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  const articles = [
    { 
      id: 1,
      title: 'كيف تحافظ على تقويم أسنانك؟', 
      desc: 'دليل شامل للعناية اليومية بالتقويم لتجنب الالتهابات والحصول على أفضل نتائج خلال فترة العلاج.', 
      content: `العناية بتقويم الأسنان تتطلب صبراً ودقة. أولاً، يجب استخدام فرشاة أسنان مخصصة للتقويم للوصول إلى الزوايا الصعبة. 
      ثانياً، تجنب الأطعمة الصلبة والمطاطية التي قد تكسر الأسلاك. ثالثاً، لا تنسى استخدام خيط الأسنان المائي لضمان نظافة اللثة.
      هناك أيضاً أهمية كبيرة لمراجعة الطبيب في المواعيد المحددة بدقة. أي تأخير قد يؤدي إلى إطالة فترة العلاج. 
      نحن ننصح دائماً بحمل مجموعة العناية بالأسنان في حقيبتك لتنظيفها بعد كل وجبة خارج المنزل.`,
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1200',
      tag: 'نصائح طبية',
      author: 'د. محمد علي',
      date: '20 أبريل 2026'
    },
    { 
      id: 2,
      title: 'أضرار إهمال غسل الأسنان يومياً', 
      desc: 'تعرف على التبعات الخطيرة لتراكم الجير والبلاك على صحة الجسم بشكل عام وليس الأسنان فقط.', 
      content: `إهمال نظافة الفم لا يؤدي فقط للتسوس، بل قد يسبب التهابات اللثة الحادة التي ترتبط بأمراض القلب والسكري. 
      البكتيريا الموجودة في الفم يمكن أن تنتقل عبر مجرى الدم وتؤثر على أجزاء حيوية من جسمك. الاستمرار في غسل الأسنان مرتين يومياً هو خط الدفاع الأول.
      تراكم الجير يؤدي لتراجع اللثة وانكشاف جذور الأسنان، مما يسبب حساسية مفرطة وألماً حاداً عند شرب السوائل الباردة أو الساخنة.`,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=1200',
      tag: 'تحذير طبي',
      author: 'د. سارة كامل',
      date: '15 أبريل 2026'
    },
    { 
      id: 3,
      title: 'أحدث تقنيات تبييض الأسنان لعام 2026', 
      desc: 'مقارنة شاملة بين التبييض المنزلي والليزر في العيادة وأيهما الأنسب لحالتك الخاصة.', 
      content: `في عام 2026، تطورت تقنيات تبييض الأسنان لتصبح أسرع وأقل حساسية. الليزر البارد يعد الخيار الأفضل حالياً للأسنان الحساسة. 
      بينما تظل القوالب المنزلية الذكية خياراً مريحاً للمحافظة على النتائج لفترة أطول. تذكر دائماً أن التبييض لا يغير لون التيجان أو الحشوات التجميلية، لذا استشر طبيبك أولاً.`,
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1200',
      tag: 'جمال',
      author: 'د. أحمد سمير',
      date: '10 أبريل 2026'
    },
    { 
      id: 4,
      title: 'زراعة الأسنان الفورية: هل هي مناسبة لك؟', 
      desc: 'كل ما تحتاج معرفته عن الفرق بين الزراعة التقليدية والفورية والوقت المستغرق لكل منها.', 
      content: `الزراعة الفورية تسمح لك بالحصول على سن جديد في يوم واحد. لكنها تتطلب كثافة عظام معينة لضمان نجاح العملية. 
      استشاري زراعة الأسنان هو الشخص الوحيد القادر على تقييم حالتك وتحديد ما إذا كان هذا المسار متاحاً لك. التقنيات الحديثة قللت من الألم وفترة التعافي بشكل كبير.`,
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1200',
      tag: 'زراعة الأسنان',
      author: 'د. يحيى خليل',
      date: '5 أبريل 2026'
    },
    { 
      id: 5,
      title: 'رائحة الفم الكريهة: الأسباب والحلول', 
      desc: 'لماذا تحدث رائحة الفم وما هي أفضل الطرق المنزلية والطبية للتخلص منها نهائياً.', 
      content: `رائحة الفم غالباً ما تعود لبكتيريا اللسان أو جفاف الفم. شرب الماء بكثرة واستخدم كاشط اللسان هما أبسط الحلول. 
      إذا استمرت، فقد تكون علامة على التهاب لثة يحتاج تدخل من طبيب مختص. التدخين وبعض الأطعمة مثل الثوم والبصل تلعب دوراً كبيراً أيضاً.`,
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
      tag: 'صحة عامة',
      author: 'د. ليلى حسن',
      date: '2 أبريل 2026'
    },
    { 
      id: 6,
      title: 'أسنان الأطفال: متى تبدأ الزيارة الأولى؟', 
      desc: 'دليل الآباء للعناية بأسنان الأطفال اللبنية وضمان نمو الأسنان الدائمة بشكل سليم.', 
      content: `يُنصح بزيارة طبيب الأسنان بمجرد ظهور أول سن لبني. غرس عادات التنظيف الصحيحة منذ الصغر يقي طفلك من آلام التسوس المبكرة وعمليات الحشو المؤلمة. 
      من المهم أيضاً تقليل السكريات والاعتماد على الأغذية الصحية لتقوية مينا الأسنان لدى الأطفال.`,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=1200',
      tag: 'طب أطفال',
      author: 'د. منى زكي',
      date: '1 أبريل 2026'
    }
  ];

  const calculateReadTime = (itemContent: string) => {
    const wordsPerMinute = 200;
    const words = itemContent.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return articles
      .filter(a => a.id !== selectedArticle.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);
  }, [selectedArticle]);

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title={selectedArticle ? selectedArticle.title : "المدونة الطبية"} 
        description={selectedArticle ? selectedArticle.desc : "نصائح طبية متخصصة من أفضل استشاريي طب الأسنان في مصر."} 
      />
      
      {!selectedArticle ? (
        <>
          {/* Header Section */}
          <section className="pt-44 pb-20 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
              <BookOpen className="absolute -top-10 -right-10 w-96 h-96 text-primary rotate-12" />
            </div>
            <div className="container mx-auto px-8 relative z-10 text-center space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 bg-primary/10 px-6 py-2 rounded-full text-primary font-black text-xs uppercase tracking-[0.3em]"
              >
                المـدونــــة الـطبـيـــــة
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">مقالات ونصائح <span className="text-gradient">تخصصية</span></h1>
              <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">رواد طب الأسنان في مصر يشاركون خبراتهم للعناية بابتسامتكم</p>
            </div>
          </section>

          <section className="container mx-auto px-8 mt-16">
            <div className="grid lg:grid-cols-2 gap-12">
              {articles.map((article, i) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => {
                    setSelectedArticle(article);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden mb-8 shadow-2xl">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute top-8 right-8">
                      <span className="bg-white/90 backdrop-blur-md text-primary font-black px-6 py-2 rounded-2xl text-xs shadow-lg">
                        {article.tag}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4 px-4 text-right">
                    <div className="flex justify-end items-center gap-6 text-slate-400 text-sm font-bold">
                      <span className="flex items-center gap-2">
                        {article.date}
                        <Clock size={16} />
                      </span>
                      <span className="flex items-center gap-2">
                        {calculateReadTime(article.content)} دقائق قراءة
                        <BookOpen size={16} />
                      </span>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">
                      {article.desc}
                    </p>
                    <div className="pt-6 flex justify-end">
                       <button className="flex items-center gap-2 text-primary font-black group-hover:gap-4 transition-all">
                          إقرأ المقال كاملاً
                          <ArrowLeft size={20} />
                       </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pt-44"
        >
          <div className="container mx-auto px-8 max-w-4xl">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="flex items-center gap-3 text-slate-400 hover:text-primary font-black mb-12 transition-all group"
            >
              <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-primary/10 transition-colors">
                <X size={20} />
              </div>
              <span>العودة للمدونة</span>
            </button>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-12 text-right"
            >
              <div className="space-y-6">
                <span className="bg-primary/10 text-primary px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">{selectedArticle.tag}</span>
                <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">{selectedArticle.title}</h1>
                <div className="flex justify-end items-center gap-8 text-slate-400 text-sm font-bold">
                  <span className="flex items-center gap-2">
                    {selectedArticle.date}
                    <Clock size={18} />
                  </span>
                  <span className="flex items-center gap-2">
                     قراءة في {calculateReadTime(selectedArticle.content)} دقيقة
                    <BookOpen size={18} />
                  </span>
                  <span className="flex items-center gap-2">
                    بقلم {selectedArticle.author}
                    <User size={18} />
                  </span>
                </div>
              </div>

              <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
              </div>

              <div className="text-slate-600 text-xl font-medium leading-relaxed space-y-8 bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100">
                {selectedArticle.content.split('\n').map((para: string, i: number) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>

              {/* Related Articles Feature */}
              <div className="pt-20 border-t border-slate-100 space-y-12">
                <div className="flex justify-between items-center">
                  <div className="h-px bg-slate-100 flex-1 ml-12" />
                  <h3 className="text-3xl font-black text-slate-900">مقالات ذات صلة</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {relatedArticles.map(article => (
                    <motion.div
                      key={article.id}
                      onClick={() => {
                        setSelectedArticle(article);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white p-6 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all cursor-pointer group"
                    >
                      <div className="aspect-[2/1] rounded-2xl overflow-hidden mb-6">
                        <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors text-right mb-2">{article.title}</h4>
                      <div className="flex justify-end items-center gap-4 text-slate-400 text-xs font-bold">
                        <span className="flex items-center gap-1">{calculateReadTime(article.content)} دقايق <Clock size={14} /></span>
                        <span className="flex items-center gap-1">{article.tag} <Sparkles size={14} /></span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Newsletter */}
      <section className="container mx-auto px-8 mt-32">
        <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
          <h2 className="text-4xl md:text-5xl font-black text-white relative z-10">اشترك ليصلك جديد مقالاتنا</h2>
          <p className="text-white/60 text-lg font-medium relative z-10">نرسل فقط المحتوى الطبي الموثوق من أفضل استشاريينا</p>
          <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
            <button className="bg-primary text-white font-black px-12 py-5 rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all order-2 sm:order-1">
              اشترك الآن
            </button>
            <input 
              type="email" 
              placeholder="بريدك الإلكتروني" 
              className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-5 text-white text-right outline-none focus:ring-2 focus:ring-primary order-1 sm:order-2"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
