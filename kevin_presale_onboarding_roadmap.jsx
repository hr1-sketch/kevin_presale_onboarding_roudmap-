import React, { useState, useEffect, useRef } from 'react';
import { Check, ExternalLink, Sparkles, Calendar, FileText, GraduationCap, MessageCircleQuestion, Mail, Rocket, BookOpen, PartyPopper, Lock, Award, Flag, Zap, Phone, Target, ScrollText } from 'lucide-react';

const STEPS = [
  {
    id: 'welcome',
    num: '01',
    title: 'Велком мітинг',
    desc: 'Знайомство з командою KEVIN, пояснення плану стажування і вступне слово. Перші враження і знайомство з тими, з ким ти будеш працювати щодня.',
    icon: Sparkles,
    duration: '~15 хвилин · 10:30',
    type: 'meeting',
    highlight: 'Зустріч проводить HRG / HRD',
  },
  {
    id: 'nda',
    num: '02',
    title: 'Підпис NDA',
    desc: 'Стандартна процедура — договір про нерозголошення комерційної інформації. Швидко і без зайвої бюрократії.',
    icon: FileText,
    duration: '~30 хвилин',
    type: 'document',
  },
  {
    id: 'questionnaire',
    num: '03',
    title: 'Заповнення анкети співробітника',
    desc: 'Коротка форма з персональними даними для HR-обліку. Заповнюється один раз — далі вся внутрішня логістика буде автоматизованою.',
    icon: FileText,
    duration: '~10 хвилин',
    type: 'form',
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSfzY86bA8ZYlU2tPurjt4hh0w59q_9_sVVMZTsubiYv8RzaKQ/viewform',
    linkLabel: 'Відкрити форму',
  },
  {
    id: 'company-course',
    num: '04',
    title: 'Курс «Про компанію KEVIN»',
    desc: 'Цінності, історія, продукт, як влаштована команда. Це фундамент — без розуміння компанії важко стати її частиною.',
    icon: BookOpen,
    duration: 'самостійне опрацювання',
    type: 'course',
    link: 'https://kevin-2024.kwiga.com/courses/kurs-pro-kompaniiu-kevin',
    linkLabel: 'Перейти до курсу',
  },
  {
    id: 'pro-course-day1',
    num: '05',
    title: 'Курс «Менеджер Pre-Sale» — День 1',
    desc: 'Перша частина профільного курсу твоєї ролі — вступ у роботу pre-sale менеджера, продукт, перші техніки продажу.',
    icon: GraduationCap,
    duration: '~6 хв (відеоформат)',
    type: 'course',
    link: 'https://kevin-2024.kwiga.com/courses/menedzher-z-prodazhu-pre-saleonbording-rwl',
    linkLabel: 'Перейти до курсу',
  },
  {
    id: 'script',
    num: '06',
    title: 'Вивчити скрипт',
    desc: 'Опрацюй скрипт продажу — це твій основний робочий інструмент. Розумій логіку кожного блоку, не просто завчай дослівно.',
    icon: ScrollText,
    duration: '~2 години',
    type: 'study',
    highlight: 'Звертай увагу на обробки заперечень — це найважче і найцінніше',
  },
  {
    id: 'script-test',
    num: '07',
    title: 'Здача скрипта тренеру',
    desc: 'Перша перевірка перед стартом дзвінків. Не хвилюйся — тренер дасть зворотний зв\'язок і допоможе доопрацювати слабкі місця.',
    icon: Target,
    duration: 'до 19:00 · 30 хв',
    type: 'meeting',
  },
  {
    id: 'pro-course-day2',
    num: '08',
    title: 'Курс «Менеджер Pre-Sale» — День 2',
    desc: 'Друга частина профільного курсу — поглиблення в техніки продажу, складніші заперечення, робота з різними типами клієнтів.',
    icon: GraduationCap,
    duration: 'самостійне опрацювання',
    type: 'course',
    link: 'https://kevin-2024.kwiga.com/courses/menedzher-z-prodazhu-pre-saleonbording-rwl',
    linkLabel: 'Перейти до курсу',
  },
  {
    id: 'qa',
    num: '09',
    title: 'QA-сесія з тренером',
    desc: 'Жива сесія Q&A — твій час задати всі питання, що накопичились після курсу і вивчення скрипта. Підготуй список — це найкорисніша година твого онбордингу.',
    icon: MessageCircleQuestion,
    duration: '~30 хвилин',
    type: 'meeting',
    highlight: 'Підготуй питання заздалегідь!',
  },
  {
    id: 'launch',
    num: '10',
    title: 'Перший робочий день',
    desc: 'Старт о 10:00 — робота з реальними клієнтами. Ціль на день: 10 дзвінків (від 30 секунд кожен), 1 запис на діагностику. О 19:00 — заповнення звіту з результатами дня. 🚀',
    icon: Rocket,
    duration: '10:00 → 19:00',
    type: 'final',
  },
];

const COURSES = [
  {
    id: 'about',
    title: 'Про компанію KEVIN',
    desc: 'Базовий курс для всіх нових співробітників. Місія, цінності, продукт, команда.',
    link: 'https://kevin-2024.kwiga.com/courses/kurs-pro-kompaniiu-kevin',
    icon: BookOpen,
    accent: '#FFD84D',
  },
  {
    id: 'presale',
    title: 'Курс «Менеджер Pre-Sale»',
    desc: 'Спеціалізований курс твоєї ролі. Скрипти, заперечення, техніки продажу, робота з клієнтами.',
    link: 'https://kevin-2024.kwiga.com/courses/menedzher-z-prodazhu-pre-saleonbording-rwl',
    icon: Phone,
    accent: '#1A1A1A',
  },
];

const STORAGE_KEY = 'kevin_presale_onboarding_progress_v1';

export default function OnboardingRoadmap() {
  const [completed, setCompleted] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [expandedStep, setExpandedStep] = useState(null);
  const prevAllDone = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result && result.value) {
          const data = JSON.parse(result.value);
          setCompleted(data.completed || {});
        }
      } catch (e) { /* nothing saved yet */ }
      setLoaded(true);
    })();
  }, []);

  const completedCount = Object.values(completed).filter(Boolean).length;
  const progress = Math.round((completedCount / STEPS.length) * 100);
  const allDone = completedCount === STEPS.length;

  useEffect(() => {
    if (allDone && !prevAllDone.current && loaded) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
    prevAllDone.current = allDone;
  }, [allDone, loaded]);

  const toggle = async (id) => {
    const next = { ...completed, [id]: !completed[id] };
    if (!next[id]) delete next[id];
    setCompleted(next);
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify({ completed: next, updatedAt: Date.now() }));
    } catch (e) { /* fail silently */ }
  };

  const reset = async () => {
    if (!window.confirm('Скинути весь прогрес? Це не можна буде скасувати.')) return;
    setCompleted({});
    try { await window.storage.delete(STORAGE_KEY); } catch (e) {}
  };

  return (
    <div style={{
      fontFamily: "'Manrope', -apple-system, sans-serif",
      background: '#FAFAF0',
      minHeight: '100vh',
      color: '#1A1A1A',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800;9..144,900&family=Manrope:wght@400;500;600;700;800&display=swap');
        
        * { box-sizing: border-box; }
        
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes confetti-fall {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        @keyframes pop-in {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes slide-up {
          0% { transform: translateY(40px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes draw-line {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        
        .step-card {
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .step-card:hover {
          transform: translateY(-4px);
        }
        
        .checkbox-btn {
          transition: all 0.2s ease;
        }
        
        .checkbox-btn:hover {
          transform: scale(1.08);
        }
        
        .checkbox-btn:active {
          transform: scale(0.92);
        }
        
        .link-btn {
          transition: all 0.2s ease;
          position: relative;
        }
        
        .link-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.05);
          opacity: 0;
          transition: opacity 0.2s;
          border-radius: inherit;
        }
        
        .link-btn:hover::after { opacity: 1; }
        .link-btn:active { transform: translate(2px, 2px); box-shadow: 0 0 0 0 #1A1A1A !important; }
        
        .progress-fill {
          background: linear-gradient(90deg, #FFD84D 0%, #F5C800 50%, #FFD84D 100%);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        
        .hero-blob {
          animation: float 6s ease-in-out infinite;
        }
        
        .pulse-dot {
          animation: pulse-ring 2s ease-out infinite;
        }
        
        .confetti-piece {
          position: fixed;
          width: 12px;
          height: 12px;
          top: -20px;
          z-index: 100;
          animation: confetti-fall 3s linear forwards;
        }
        
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
        
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>

      {/* Decorative background grain */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle at 10% 20%, rgba(255,216,77,0.15) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(255,216,77,0.1) 0%, transparent 50%)',
        zIndex: 0,
      }} />

      {/* Confetti */}
      {showConfetti && (
        <>
          {Array.from({ length: 80 }).map((_, i) => {
            const colors = ['#FFD84D', '#1A1A1A', '#F5C800', '#E8522A', '#2E8B47'];
            return (
              <div key={i} className="confetti-piece" style={{
                left: `${Math.random() * 100}%`,
                background: colors[Math.floor(Math.random() * colors.length)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                width: `${8 + Math.random() * 8}px`,
                height: `${8 + Math.random() * 8}px`,
              }} />
            );
          })}
        </>
      )}

      {/* Sticky progress bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(250, 250, 240, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '2px solid #1A1A1A',
        padding: '12px 0',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}>
            KEVIN <span style={{ background: '#FFD84D', padding: '2px 8px', borderRadius: 4 }}>·</span> Pre-Sale
          </div>
          <div style={{ flex: 1, height: 14, background: '#1A1A1A', borderRadius: 100, padding: 2, position: 'relative', overflow: 'hidden' }}>
            <div className="progress-fill" style={{
              width: `${progress}%`,
              height: '100%',
              borderRadius: 100,
              transition: 'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              minWidth: progress > 0 ? 14 : 0,
            }} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap', minWidth: 65, textAlign: 'right' }}>
            {completedCount}/{STEPS.length} <span style={{ color: '#888' }}>· {progress}%</span>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section style={{ position: 'relative', padding: '80px 20px 60px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="hero-blob" style={{
          position: 'absolute', top: 40, right: -80,
          width: 280, height: 280,
          background: '#FFD84D',
          borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%',
          opacity: 0.6,
          zIndex: 0,
          filter: 'blur(2px)',
        }} className="desktop-only" />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#1A1A1A', color: '#FAFAF0',
            padding: '6px 14px', borderRadius: 100,
            fontSize: 12, fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 24,
            animation: 'slide-up 0.6s ease-out',
          }}>
            <Flag size={14} /> Програма стажування
          </div>

          <h1 style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 900,
            fontSize: 'clamp(44px, 9vw, 96px)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            margin: 0,
            animation: 'slide-up 0.7s ease-out',
          }}>
            Привіт у команді<br/>
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ position: 'relative', zIndex: 1 }}>KEVIN</span>
              <span style={{
                position: 'absolute', left: '-4px', right: '-4px', bottom: '8%', height: '38%',
                background: '#FFD84D', zIndex: 0,
              }} />
            </span>
            <span style={{ display: 'inline-block', marginLeft: 12, fontStyle: 'italic', fontWeight: 400 }}>👋</span>
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            lineHeight: 1.5,
            maxWidth: 600,
            margin: '32px 0 0',
            color: '#2A2A2A',
            animation: 'slide-up 0.8s ease-out',
          }}>
            Це твій <strong>персональний роудмап стажування</strong> на позицію Pre-Sale менеджера. 
            10 кроків — від першого мітингу до перших дзвінків з реальними клієнтами. 
            Прогрес зберігається автоматично, можеш повертатися сюди з будь-якого пристрою.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32, animation: 'slide-up 0.9s ease-out' }}>
            {[
              { label: '10 кроків', icon: Flag },
              { label: '3 дні адаптації', icon: Calendar },
              { label: '2 курси на Kwiga', icon: BookOpen },
              { label: 'Прогрес зберігається', icon: Check },
            ].map((tag, i) => (
              <div key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'white',
                border: '1.5px solid #1A1A1A',
                padding: '8px 14px',
                borderRadius: 100,
                fontSize: 13,
                fontWeight: 600,
              }}>
                <tag.icon size={14} /> {tag.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section style={{ position: 'relative', padding: '40px 20px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: 48, position: 'relative' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.15em', color: '#888', textTransform: 'uppercase', marginBottom: 8 }}>
            Стежка стажування
          </div>
          <h2 style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 44px)',
            margin: 0,
            letterSpacing: '-0.02em',
          }}>
            Твій маршрут — крок за кроком
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical connecting line */}
          <div style={{
            position: 'absolute',
            left: 'clamp(28px, 5vw, 50px)',
            top: 30,
            bottom: 30,
            width: 3,
            background: `repeating-linear-gradient(to bottom, #1A1A1A 0 8px, transparent 8px 16px)`,
            zIndex: 0,
          }} />

          {STEPS.map((step, idx) => {
            const isDone = !!completed[step.id];
            const isExpanded = expandedStep === step.id;
            const Icon = step.icon;
            const isFinal = step.type === 'final';
            return (
              <div key={step.id} className="step-card" style={{
                position: 'relative',
                display: 'flex',
                gap: 'clamp(16px, 3vw, 28px)',
                marginBottom: 24,
                animation: `slide-up 0.5s ease-out both`,
                animationDelay: `${idx * 80}ms`,
              }}>
                {/* Node circle */}
                <div style={{
                  position: 'relative',
                  width: 'clamp(56px, 10vw, 100px)',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  zIndex: 1,
                }}>
                  <div style={{
                    width: 'clamp(56px, 10vw, 100px)',
                    height: 'clamp(56px, 10vw, 100px)',
                    borderRadius: isFinal ? '20px' : '50%',
                    background: isDone ? '#1A1A1A' : (isFinal ? '#FFD84D' : 'white'),
                    border: '3px solid #1A1A1A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 900,
                    fontSize: 'clamp(20px, 3vw, 32px)',
                    color: isDone ? '#FFD84D' : '#1A1A1A',
                    boxShadow: isDone ? '4px 4px 0 #FFD84D' : (isFinal ? '4px 4px 0 #1A1A1A' : '4px 4px 0 #FFD84D'),
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    position: 'relative',
                  }}>
                    {isDone ? <Check size={32} strokeWidth={3} /> : (isFinal && allDone ? <Rocket size={36} /> : step.num)}
                    {isFinal && !isDone && (
                      <div className="pulse-dot" style={{
                        position: 'absolute', inset: -3,
                        borderRadius: '20px',
                        border: '3px solid #1A1A1A',
                      }} />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div style={{
                  flex: 1,
                  background: isDone ? '#FFFDF0' : 'white',
                  border: '2.5px solid #1A1A1A',
                  borderRadius: 16,
                  padding: 'clamp(20px, 2.5vw, 28px)',
                  position: 'relative',
                  boxShadow: isDone ? '6px 6px 0 #1A1A1A' : '6px 6px 0 #FFD84D',
                  transition: 'all 0.3s ease',
                  opacity: isDone ? 0.92 : 1,
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: '#FFD84D',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={20} strokeWidth={2.5} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{
                        fontFamily: "'Fraunces', serif",
                        fontWeight: 700,
                        fontSize: 'clamp(18px, 2.4vw, 24px)',
                        margin: 0,
                        lineHeight: 1.2,
                        letterSpacing: '-0.01em',
                        textDecoration: isDone ? 'line-through' : 'none',
                        textDecorationColor: '#FFD84D',
                        textDecorationThickness: 3,
                      }}>
                        {step.title}
                      </h3>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        marginTop: 6,
                        fontSize: 12, fontWeight: 600, color: '#666',
                      }}>
                        <Calendar size={12} /> {step.duration}
                      </div>
                    </div>
                  </div>

                  <p style={{
                    fontSize: 'clamp(14px, 1.6vw, 15.5px)',
                    lineHeight: 1.55,
                    margin: '12px 0 0',
                    color: '#2A2A2A',
                  }}>
                    {step.desc}
                  </p>

                  {step.highlight && (
                    <div style={{
                      marginTop: 14,
                      padding: '10px 14px',
                      background: '#FFF4C2',
                      borderLeft: '4px solid #C49A00',
                      borderRadius: '0 8px 8px 0',
                      fontSize: 13,
                      fontWeight: 600,
                      fontStyle: 'italic',
                      color: '#5C4500',
                    }}>
                      💡 {step.highlight}
                    </div>
                  )}

                  {/* Action row */}
                  <div style={{
                    display: 'flex', alignItems: 'stretch', gap: 10, marginTop: 18, flexWrap: 'wrap',
                  }}>
                    {step.link && (
                      <a
                        href={step.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-btn"
                        style={{
                          flex: '1 1 auto',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          background: '#1A1A1A',
                          color: '#FFD84D',
                          padding: '14px 20px',
                          borderRadius: 12,
                          fontWeight: 700,
                          fontSize: 14,
                          textDecoration: 'none',
                          minHeight: 52,
                          border: '2.5px solid #1A1A1A',
                          boxShadow: '4px 4px 0 #FFD84D',
                          textAlign: 'center',
                        }}
                      >
                        <ExternalLink size={16} strokeWidth={2.5} />
                        {step.linkLabel}
                      </a>
                    )}
                    <button
                      onClick={() => toggle(step.id)}
                      className="checkbox-btn"
                      aria-label={isDone ? 'Скасувати виконання' : 'Позначити виконано'}
                      style={{
                        flex: step.link ? '0 0 auto' : '1 1 auto',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        background: isDone ? '#FFD84D' : 'white',
                        color: '#1A1A1A',
                        padding: '14px 20px',
                        borderRadius: 12,
                        fontWeight: 700,
                        fontSize: 14,
                        border: '2.5px solid #1A1A1A',
                        minHeight: 52,
                        minWidth: 56,
                        boxShadow: isDone ? '4px 4px 0 #1A1A1A' : '4px 4px 0 #888',
                        fontFamily: 'inherit',
                      }}
                    >
                      {isDone ? <><Check size={18} strokeWidth={3} /> Виконано</> : <>Позначити готово</>}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* COURSES */}
      <section style={{
        background: '#1A1A1A',
        padding: '80px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.15em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 8 }}>
              Бібліотека курсів
            </div>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 800,
              fontSize: 'clamp(28px, 4vw, 44px)',
              margin: 0,
              color: '#FAFAF0',
              letterSpacing: '-0.02em',
            }}>
              Усі матеріали — в одному місці
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {COURSES.map((course, i) => (
              <a
                key={course.id}
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn"
                style={{
                  background: course.accent === '#1A1A1A' ? '#2A2A2A' : course.accent,
                  border: `2.5px solid ${course.accent === '#1A1A1A' ? '#FFD84D' : '#1A1A1A'}`,
                  borderRadius: 20,
                  padding: 28,
                  textDecoration: 'none',
                  color: course.accent === '#1A1A1A' ? '#FAFAF0' : '#1A1A1A',
                  display: 'block',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: course.accent === '#1A1A1A' ? '6px 6px 0 #FFD84D' : '6px 6px 0 #1A1A1A',
                }}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: 14,
                  background: course.accent === '#1A1A1A' ? '#FFD84D' : '#1A1A1A',
                  color: course.accent === '#1A1A1A' ? '#1A1A1A' : '#FFD84D',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <course.icon size={28} strokeWidth={2.5} />
                </div>
                <h3 style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 700,
                  fontSize: 24,
                  margin: '0 0 12px',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.15,
                }}>
                  {course.title}
                </h3>
                <p style={{
                  fontSize: 14.5,
                  lineHeight: 1.55,
                  margin: '0 0 24px',
                  opacity: 0.85,
                }}>
                  {course.desc}
                </p>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontWeight: 700, fontSize: 14,
                  borderBottom: `2px solid ${course.accent === '#1A1A1A' ? '#FFD84D' : '#1A1A1A'}`,
                  paddingBottom: 2,
                }}>
                  Відкрити курс <ExternalLink size={14} strokeWidth={2.5} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLETION / RESET */}
      <section style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        {allDone ? (
          <div style={{ animation: 'pop-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 120, height: 120,
              borderRadius: '50%',
              background: '#FFD84D',
              border: '4px solid #1A1A1A',
              boxShadow: '8px 8px 0 #1A1A1A',
              marginBottom: 32,
            }}>
              <PartyPopper size={56} strokeWidth={2.5} />
            </div>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(36px, 6vw, 64px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              margin: '0 0 16px',
            }}>
              Стажування завершено! 🎉
            </h2>
            <p style={{ fontSize: 18, color: '#555', maxWidth: 500, margin: '0 auto 32px' }}>
              Усі 10 кроків позаду. Ласкаво просимо в команду KEVIN — час показати, на що ти здатний(на) у роботі з реальними клієнтами.
            </p>
            <button
              onClick={reset}
              className="link-btn"
              style={{
                background: 'white', border: '2.5px solid #1A1A1A',
                padding: '14px 28px', borderRadius: 12,
                fontWeight: 700, fontSize: 14, cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: '4px 4px 0 #888',
              }}
            >
              Скинути прогрес
            </button>
          </div>
        ) : (
          <div>
            <div style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(20px, 3vw, 28px)',
              color: '#555',
              marginBottom: 24,
              maxWidth: 600,
              margin: '0 auto 24px',
            }}>
              «Кожен експерт колись був новачком. Ти на правильному шляху.»
            </div>
            {completedCount > 0 && (
              <button
                onClick={reset}
                className="link-btn"
                style={{
                  background: 'transparent', border: '1.5px solid #888',
                  padding: '10px 20px', borderRadius: 100, color: '#666',
                  fontWeight: 600, fontSize: 13, cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Скинути прогрес
              </button>
            )}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: '2px solid #1A1A1A',
        padding: '24px 20px',
        textAlign: 'center',
        fontSize: 13,
        color: '#666',
      }}>
        KEVIN · План стажування Pre-Sale менеджера · 2026
      </footer>
    </div>
  );
}
