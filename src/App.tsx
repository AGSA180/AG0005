import React, { useState, useMemo } from 'react';
import { Upload, Plus, Trash2, CheckCircle, FileText, Users, Target, BarChart, BookOpen, LayoutDashboard, Award, Shield, CheckSquare } from 'lucide-react';

const DOMAINS = [
  {
    id: 'admin',
    title: 'مجال الإدارة المدرسية',
    icon: <LayoutDashboard className="w-6 h-6" />,
    standards: [
      { id: 'admin_1', title: 'التخطيط' },
      { id: 'admin_2', title: 'قيادة العملية التعليمية' },
      { id: 'admin_3', title: 'المجتمع المدرسي' },
      { id: 'admin_4', title: 'التطوير المؤسسي' },
      { id: 'admin_5', title: 'حقوق المتعلم وحمايته' },
    ]
  },
  {
    id: 'teaching',
    title: 'مجال التعليم والتعلم',
    icon: <BookOpen className="w-6 h-6" />,
    standards: [
      { id: 'teaching_1', title: 'بناء خبرات التعلم' },
      { id: 'teaching_2', title: 'تقويم التعلم' },
    ]
  },
  {
    id: 'outcomes',
    title: 'مجال نواتج التعلم',
    icon: <BarChart className="w-6 h-6" />,
    standards: [
      { id: 'outcomes_1', title: 'التحصيل التعليمي' },
      { id: 'outcomes_2', title: 'التطور الشخصي والصحي والاجتماعي' },
    ]
  },
  {
    id: 'environment',
    title: 'مجال البيئة المدرسية',
    icon: <Target className="w-6 h-6" />,
    standards: [
      { id: 'env_1', title: 'المبنى المدرسي' },
      { id: 'env_2', title: 'الأمن والسلامة' },
    ]
  }
];

export default function App() {
  const [standardsData, setStandardsData] = useState<Record<string, { indicators: string[]; fileName: string | null }>>({});
  const [teamMembers, setTeamMembers] = useState<{ id: number; name: string; task: string }[]>([
    { id: Date.now(), name: '', task: '' }
  ]);

  const handleIndicatorChange = (standardId: string, index: number, value: string) => {
    setStandardsData(prev => {
      const current = prev[standardId] || { indicators: [''], fileName: null };
      const newIndicators = [...current.indicators];
      newIndicators[index] = value;
      return {
        ...prev,
        [standardId]: { ...current, indicators: newIndicators }
      };
    });
  };

  const addIndicator = (standardId: string) => {
    setStandardsData(prev => {
      const current = prev[standardId] || { indicators: [''], fileName: null };
      return {
        ...prev,
        [standardId]: { ...current, indicators: [...current.indicators, ''] }
      };
    });
  };

  const removeIndicator = (standardId: string, index: number) => {
    setStandardsData(prev => {
      const current = prev[standardId] || { indicators: [''], fileName: null };
      const newIndicators = current.indicators.filter((_, i) => i !== index);
      if (newIndicators.length === 0) newIndicators.push('');
      return {
        ...prev,
        [standardId]: { ...current, indicators: newIndicators }
      };
    });
  };

  const handleFileUpload = (standardId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setStandardsData(prev => {
        const current = prev[standardId] || { indicators: [''], fileName: null };
        return {
          ...prev,
          [standardId]: { ...current, fileName: file.name }
        };
      });
    }
  };

  const addTeamMember = () => {
    setTeamMembers(prev => [...prev, { id: Date.now(), name: '', task: '' }]);
  };

  const updateTeamMember = (id: number, field: 'name' | 'task', value: string) => {
    setTeamMembers(prev => prev.map(member => member.id === id ? { ...member, [field]: value } : member));
  };

  const removeTeamMember = (id: number) => {
    setTeamMembers(prev => prev.filter(member => member.id !== id));
  };

  const totalStandards = DOMAINS.reduce((acc, domain) => acc + domain.standards.length, 0);
  
  const completedStandards = useMemo(() => {
    return Object.values(standardsData).filter(data => data.fileName !== null).length;
  }, [standardsData]);

  const completionPercentage = Math.round((completedStandards / totalStandards) * 100) || 0;

  let performanceLevel = '';
  let performanceColor = '';
  
  if (completionPercentage >= 90) {
    performanceLevel = 'التميز';
    performanceColor = 'bg-emerald-500';
  } else if (completionPercentage >= 75) {
    performanceLevel = 'التقدم';
    performanceColor = 'bg-blue-500';
  } else if (completionPercentage >= 50) {
    performanceLevel = 'الانطلاق';
    performanceColor = 'bg-amber-500';
  } else {
    performanceLevel = 'التهيئة';
    performanceColor = 'bg-red-500';
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-24 selection:bg-emerald-200 selection:text-emerald-900">
      {/* Hero Section */}
      <header className="relative pt-16 pb-32 md:pt-24 md:pb-40 px-4 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
          <div className="absolute top-0 -left-40 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-40 left-20 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-50"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center animate-fade-in-up">
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 text-emerald-300 text-sm font-bold tracking-wider mb-6 md:mb-8 border border-emerald-500/20 backdrop-blur-sm">
            <Award className="w-4 h-4" />
            ثانوية الأمير عبدالمجيد الأولى
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4 md:mb-6 text-white tracking-tight leading-tight drop-shadow-lg">
            التقويم المدرسي <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">للعام 1447هـ</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed font-medium px-4">
            عمليات منهجية مستمرة لجمع البيانات عن أداء مدارس التعليم العام بأساليب وأدوات تقويم متنوعة لتحليلها وتحديد مستوى جودة أدائها.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 -mt-16 md:-mt-24 relative z-20 space-y-10 md:space-y-12">
        
        {/* Objectives */}
        <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 px-2">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-emerald-600 shrink-0">
              <CheckCircle className="w-5 h-5 md:w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">أهداف التقويم الذاتي</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {[
              'تبني ثقافة التقويم الذاتي وترسيخها في المدرسة',
              'دعم التطوير الذاتي والتحسين المستمر لأداء المدرسة',
              'دعم الاستثمار الأمثل للموارد المادية والبشرية',
              'تعزيز مشاركة أصحاب المصلحة في عمليات التقويم',
              'إيجاد حلول مبتكرة لتلبية احتياجات المدرسة',
              'رفع مستوى الجاهزية للتقويم الخارجي وتحقيق التميز'
            ].map((objective, idx) => (
              <div key={idx} className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-3 md:gap-4 group">
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <span className="font-bold text-sm">{idx + 1}</span>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed pt-1 text-sm md:text-base">{objective}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Performance Level Infographic */}
        <section className="glass-panel rounded-3xl md:rounded-[2.5rem] p-5 sm:p-8 md:p-12 animate-fade-in-up relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -ml-32 -mb-32 opacity-50 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 md:gap-4 mb-8 md:mb-10">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 text-white shrink-0">
                <Target className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-800">مستوى الأداء المدرسي</h2>
                <p className="text-slate-500 font-medium mt-1 text-sm md:text-base">يتم التحديث تلقائياً بناءً على اكتمال الشواهد</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Main Gauge */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-white/50 rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white shadow-sm">
                <div className="relative w-full max-w-[240px] sm:max-w-[280px] aspect-[2/1.2]">
                  <svg viewBox="0 0 200 130" className="w-full h-full overflow-visible drop-shadow-xl">
                    <defs>
                      <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={
                          completionPercentage >= 90 ? '#34d399' :
                          completionPercentage >= 75 ? '#60a5fa' :
                          completionPercentage >= 50 ? '#fbbf24' : '#f87171'
                        } />
                        <stop offset="100%" stopColor={
                          completionPercentage >= 90 ? '#059669' :
                          completionPercentage >= 75 ? '#2563eb' :
                          completionPercentage >= 50 ? '#d97706' : '#dc2626'
                        } />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 20 110 A 80 80 0 0 1 180 110"
                      fill="none"
                      stroke="#f1f5f9"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    
                    <path
                      d="M 20 110 A 80 80 0 0 1 180 110"
                      fill="none"
                      stroke="url(#gaugeGradient)"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeDasharray={251.327}
                      strokeDashoffset={251.327 - (completionPercentage / 100) * 251.327}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  
                  <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end pb-2">
                    <span className={`text-4xl sm:text-5xl font-black mb-2 tracking-tight ${
                      completionPercentage >= 90 ? 'text-emerald-600' :
                      completionPercentage >= 75 ? 'text-blue-600' :
                      completionPercentage >= 50 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {completionPercentage}%
                    </span>
                    <span className={`text-base sm:text-lg font-bold px-4 sm:px-5 py-1 sm:py-1.5 rounded-full shadow-sm ${
                      completionPercentage >= 90 ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                      completionPercentage >= 75 ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                      completionPercentage >= 50 ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-red-100 text-red-800 border border-red-200'
                    }`}>
                      {performanceLevel}
                    </span>
                  </div>
                </div>
                
                <div className="mt-8 text-center w-full">
                  <div className="flex justify-between items-center px-4 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <span className="text-slate-500 font-medium">الشواهد المكتملة</span>
                    <span className="text-xl font-black text-slate-800">{completedStandards} <span className="text-sm text-slate-400 font-medium">/ {totalStandards}</span></span>
                  </div>
                </div>
              </div>

              {/* Domains Breakdown */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {DOMAINS.map((domain, index) => {
                  const total = domain.standards.length;
                  const completed = domain.standards.filter(s => standardsData[s.id]?.fileName !== null).length;
                  const percentage = Math.round((completed / total) * 100) || 0;
                  
                  return (
                    <div key={domain.id} className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group">
                      <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-5">
                        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-colors shrink-0 ${percentage === 100 ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20' : 'bg-slate-50 text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600'}`}>
                          {domain.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-slate-800 text-xs sm:text-sm mb-1">{index + 1}. {domain.title}</h3>
                          <span className={`text-lg md:text-xl font-black ${percentage === 100 ? 'text-emerald-600' : 'text-slate-400'}`}>{percentage}%</span>
                        </div>
                      </div>
                      
                      <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                        <div 
                          className={`absolute top-0 right-0 h-full rounded-full transition-all duration-1000 ease-out ${
                            percentage === 100 ? 'bg-gradient-to-l from-emerald-400 to-emerald-600' : 'bg-gradient-to-l from-blue-400 to-blue-600'
                          }`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs font-medium text-slate-500">
                        <span>مكتمل: <strong className="text-slate-700">{completed}</strong></span>
                        <span>متبقي: <strong className="text-slate-700">{total - completed}</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 md:mt-10 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-emerald-500 shadow-sm"></div>
                <span className="font-medium text-slate-600 text-xs sm:text-sm">التميز (90% فأعلى)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-blue-500 shadow-sm"></div>
                <span className="font-medium text-slate-600 text-xs sm:text-sm">التقدم (75% - 89%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-amber-500 shadow-sm"></div>
                <span className="font-medium text-slate-600 text-xs sm:text-sm">الانطلاق (50% - 74%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-red-500 shadow-sm"></div>
                <span className="font-medium text-slate-600 text-xs sm:text-sm">التهيئة (أقل من 50%)</span>
              </div>
            </div>
          </div>
        </section>

        {/* Evaluation Domains */}
        <section className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 px-2">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-emerald-600 shrink-0">
              <LayoutDashboard className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">مجالات التقويم المدرسي</h2>
          </div>

          <div className="space-y-8">
            {DOMAINS.map((domain, index) => (
              <div key={domain.id} className="bg-white rounded-3xl md:rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="bg-gradient-to-r from-slate-50 to-white px-5 py-4 sm:px-8 sm:py-6 border-b border-slate-100 flex items-center gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 text-emerald-600 flex items-center justify-center shrink-0">
                    {domain.icon}
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-emerald-600 tracking-wider uppercase mb-1 block">المجال {index + 1}</span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-800">{domain.title}</h3>
                  </div>
                </div>
                
                <div className="p-4 sm:p-8 space-y-4 sm:space-y-6 bg-slate-50/50">
                  {domain.standards.map((standard) => {
                    const data = standardsData[standard.id] || { indicators: [''], fileName: null };
                    const isCompleted = data.fileName !== null;

                    return (
                      <div key={standard.id} className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 transition-all duration-300 ${isCompleted ? 'bg-emerald-50/50 border-emerald-200 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200'}`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6">
                          <h4 className="text-lg sm:text-xl font-bold text-slate-800 flex items-start sm:items-center gap-3">
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 ${isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                              <CheckSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                            </div>
                            {standard.title}
                          </h4>
                          {isCompleted && <span className="text-xs sm:text-sm font-bold bg-emerald-100 text-emerald-700 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-emerald-200 shadow-sm self-start sm:self-auto">مكتمل</span>}
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
                          {/* Indicator Input */}
                          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                            <div className="flex items-center justify-between mb-4">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-slate-400" />
                                المؤشرات
                              </label>
                              <button 
                                onClick={() => addIndicator(standard.id)}
                                className="text-xs font-bold flex items-center gap-1.5 text-emerald-600 hover:text-white bg-emerald-50 hover:bg-emerald-500 px-3 py-1.5 rounded-full transition-all shadow-sm"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                إضافة مؤشر
                              </button>
                            </div>
                            <div className="space-y-3">
                              {data.indicators.map((indicator, idx) => (
                                <div key={idx} className="flex gap-2 group">
                                  <textarea 
                                    rows={2}
                                    placeholder={`اكتب المؤشر ${idx + 1} هنا...`}
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all resize-none shadow-sm text-sm font-medium"
                                    value={indicator}
                                    onChange={(e) => handleIndicatorChange(standard.id, idx, e.target.value)}
                                  />
                                  {data.indicators.length > 1 && (
                                    <button 
                                      onClick={() => removeIndicator(standard.id, idx)}
                                      className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0 h-fit opacity-0 group-hover:opacity-100 focus:opacity-100"
                                      title="حذف المؤشر"
                                    >
                                      <Trash2 className="w-5 h-5" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Evidence Upload */}
                          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-4">
                              <Upload className="w-4 h-4 text-slate-400" />
                              الشاهد (ملف)
                            </label>
                            <div className="relative h-[calc(100%-2rem)] min-h-[120px]">
                              <input 
                                type="file" 
                                id={`file-${standard.id}`}
                                className="hidden"
                                onChange={(e) => handleFileUpload(standard.id, e)}
                              />
                              <label 
                                htmlFor={`file-${standard.id}`}
                                className={`flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                                  data.fileName 
                                    ? 'border-emerald-400 bg-emerald-50/50 hover:bg-emerald-100/50' 
                                    : 'border-slate-300 bg-white hover:border-emerald-400 hover:bg-emerald-50/30'
                                }`}
                              >
                                {data.fileName ? (
                                  <div className="flex flex-col items-center gap-3 text-emerald-700 p-4 text-center">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                                    </div>
                                    <span className="font-bold text-sm truncate max-w-[200px]">{data.fileName}</span>
                                    <span className="text-xs text-emerald-600/70 font-medium">اضغط لتغيير الملف</span>
                                  </div>
                                ) : (
                                  <div className="flex flex-col items-center gap-3 text-slate-500 p-4 text-center">
                                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                                      <Upload className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <div>
                                      <span className="font-bold text-sm block mb-1">اختر ملفاً لرفعه</span>
                                      <span className="text-xs text-slate-400">PDF, Word, Excel, Images</span>
                                    </div>
                                  </div>
                                )}
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Tools */}
        <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 px-2">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-emerald-600 shrink-0">
              <Shield className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">أدوات فريق التقويم الذاتي</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {[
              { title: 'تحليل الوثائق', desc: 'مراجعة السجلات والملفات', icon: <FileText className="w-6 h-6 md:w-7 md:h-7" />, color: 'emerald' },
              { title: 'الاستبانات', desc: 'المتعلم، المعلم، ولي الأمر', icon: <BarChart className="w-6 h-6 md:w-7 md:h-7" />, color: 'blue' },
              { title: 'الملاحظات', desc: 'الملاحظة الصفية والبيئة', icon: <Target className="w-6 h-6 md:w-7 md:h-7" />, color: 'amber' },
              { title: 'المقابلات', desc: 'المتعلمين، المعلمين، الإدارة', icon: <Users className="w-6 h-6 md:w-7 md:h-7" />, color: 'purple' }
            ].map((tool, idx) => (
              <div key={idx} className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-5 transition-colors
                  ${tool.color === 'emerald' ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white' : ''}
                  ${tool.color === 'blue' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-500 group-hover:text-white' : ''}
                  ${tool.color === 'amber' ? 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white' : ''}
                  ${tool.color === 'purple' ? 'bg-purple-50 text-purple-600 group-hover:bg-purple-500 group-hover:text-white' : ''}
                `}>
                  {tool.icon}
                </div>
                <h3 className="font-black text-base md:text-lg text-slate-800 mb-1 md:mb-2">{tool.title}</h3>
                <p className="text-xs md:text-sm text-slate-500 font-medium">{tool.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-white rounded-3xl md:rounded-[2.5rem] shadow-sm border border-slate-100 p-5 sm:p-8 md:p-10 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-3 md:gap-4 mb-8 md:mb-10">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-emerald-600 shrink-0">
              <Users className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">فريق التقويم الذاتي</h2>
          </div>

          <div className="bg-gradient-to-l from-emerald-50 to-teal-50/30 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 mb-8 md:mb-10 border border-emerald-100/50 flex flex-col sm:flex-row items-center sm:items-start gap-5 md:gap-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-emerald-100 relative z-10">
              <Award className="w-8 h-8 md:w-10 md:h-10 text-emerald-500" />
            </div>
            <div className="text-center sm:text-right relative z-10">
              <h3 className="text-[10px] md:text-xs font-black text-emerald-600 uppercase tracking-widest mb-2 bg-emerald-100/50 inline-block px-3 py-1 rounded-full">منسق فريق التقويم الذاتي</h3>
              <p className="text-xl md:text-2xl font-black text-slate-800 mb-1">عبدالله جمعان الشهري</p>
              <p className="text-sm md:text-base text-slate-500 font-medium">وكيل الشؤون المدرسية</p>
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
              <h3 className="text-lg md:text-xl font-black text-slate-800">أعضاء فريق التميز</h3>
              <button 
                onClick={addTeamMember}
                className="flex items-center justify-center gap-2 text-sm font-bold text-white bg-slate-800 hover:bg-emerald-600 px-5 py-2.5 rounded-xl md:rounded-full transition-all shadow-sm hover:shadow-md w-full sm:w-auto"
              >
                <Plus className="w-4 h-4" />
                إضافة عضو جديد
              </button>
            </div>
            
            <div className="space-y-4">
              {teamMembers.map((member, index) => (
                <div key={member.id} className="flex flex-col md:flex-row gap-4 items-start md:items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-slate-400 shrink-0 shadow-sm border border-slate-100">
                    {index + 1}
                  </div>
                  <div className="flex-1 w-full relative">
                    <Users className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="اسم العضو"
                      className="w-full pr-11 pl-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-medium text-sm shadow-sm"
                      value={member.name}
                      onChange={(e) => updateTeamMember(member.id, 'name', e.target.value)}
                    />
                  </div>
                  <div className="flex-1 w-full relative">
                    <Target className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="المهمة الموكلة"
                      className="w-full pr-11 pl-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-medium text-sm shadow-sm"
                      value={member.task}
                      onChange={(e) => updateTeamMember(member.id, 'task', e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => removeTeamMember(member.id)}
                    className="p-3 text-slate-400 hover:text-white hover:bg-red-500 rounded-xl transition-all shrink-0 w-full md:w-auto flex justify-center"
                    title="حذف العضو"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
              {teamMembers.length === 0 && (
                <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                  <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="font-medium">لا يوجد أعضاء مضافين حالياً</p>
                  <p className="text-sm mt-1 text-slate-400">اضغط على "إضافة عضو جديد" للبدء في تشكيل الفريق</p>
                </div>
              )}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
