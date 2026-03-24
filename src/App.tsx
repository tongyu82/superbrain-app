/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  Play, 
  Cpu, 
  Focus, 
  Palette, 
  Sparkles, 
  BrainCircuit, 
  Terminal, 
  GraduationCap, 
  Beaker, 
  Settings, 
  LayoutGrid, 
  Network, 
  ArrowRight, 
  Globe, 
  Award, 
  CheckCircle,
  Orbit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'home' | 'training' | 'assessment' | 'about';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  return (
    <div className="bg-background text-on-background font-body min-h-screen pb-24 relative overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 grid-pattern"></div>
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Top Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-transparent backdrop-blur-xl bg-gradient-to-b from-background to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-primary/20">
            <Brain className="text-primary w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-primary drop-shadow-[0_0_8px_rgba(129,236,255,0.5)] font-headline uppercase">
            {currentView === 'home' ? '超级大脑首页' : currentView === 'training' ? '神经训练课程' : currentView === 'assessment' ? '神经脉冲评估' : '全球愿景'}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-headline uppercase tracking-widest text-sm text-primary">等级 42</span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px]">
            <div className="w-full h-full rounded-full bg-surface-container-high overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmKERfBV-13IzuBHsymetVY0CHFAVpMxqqThU5gtro78B9iGdGwn9DgnhStMidpoYaBLmGoC5HqnKbpDVbRUvsAHxp7mhBKhgGt9C8WKh8bq_Ix-aQTn47WYqbELNkV0ZoLlxB5WTaytZs4SxqoeFBH-uh1jMH0DvwQoG1vnCYz_bxuLWIT7c1_6rK8RebZhuI6czTEbAuomjXtmVnAZ0y6eGzCiXXEmiaP-hVJoV95QTaIP3vFLDSAtgh5qvE0T97dHdukuJtVrM" 
                alt="Profile"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-24 px-6 max-w-7xl mx-auto min-h-screen">
        <AnimatePresence mode="wait">
          {currentView === 'home' && <HomeView key="home" />}
          {currentView === 'training' && <TrainingView key="training" />}
          {currentView === 'assessment' && <AssessmentView key="assessment" />}
          {currentView === 'about' && <AboutView key="about" />}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-8 pb-safe bg-surface-container/60 backdrop-blur-2xl rounded-t-[2rem] border-t border-white/5 shadow-[0_-4px_24px_rgba(129,236,255,0.1)]">
        <NavButton 
          active={currentView === 'home'} 
          onClick={() => setCurrentView('home')} 
          icon={<Brain className="w-6 h-6" />} 
        />
        <NavButton 
          active={currentView === 'training'} 
          onClick={() => setCurrentView('training')} 
          icon={<Orbit className="w-6 h-6" />} 
        />
        <NavButton 
          active={currentView === 'assessment'} 
          onClick={() => setCurrentView('assessment')} 
          icon={<TrendingUp className="w-6 h-6" />} 
        />
        <NavButton 
          active={currentView === 'about'} 
          onClick={() => setCurrentView('about')} 
          icon={<Settings className="w-6 h-6" />} 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center justify-center transition-all duration-300 ${
        active 
          ? 'text-primary drop-shadow-[0_0_12px_rgba(129,236,255,0.8)] scale-110' 
          : 'text-on-surface-variant opacity-50 hover:opacity-80'
      }`}
    >
      {icon}
    </button>
  );
}

function HomeView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col gap-12"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:min-h-[618px]">
        <div className="w-full lg:w-1/2 space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container/20 text-tertiary border border-tertiary/30">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
              <span className="text-[10px] uppercase font-label tracking-[0.2em]">神经信号已激活</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-[1.2] tracking-tight">
              开启您的 <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">右脑潜能</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-md font-body leading-relaxed">
              从线性逻辑转向侧向创造力。我们的AI驱动神经刺激优化您的半球同步，实现巅峰认知表现。
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-dim text-on-primary font-headline font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(129,236,255,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2">
              开始您的旅程
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full border border-outline-variant/30 text-on-surface font-headline font-bold uppercase tracking-wider hover:bg-surface-variant/50 transition-all duration-300">
              查看规格
            </button>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative order-1 lg:order-2 flex justify-center items-center">
          <div className="relative w-full aspect-square max-w-[500px]">
            <div className="absolute inset-0 rounded-full border border-primary/10 animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border border-secondary/5 animate-spin-slow-reverse"></div>
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative w-full h-full neural-glow group">
                <img 
                  className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(129,236,255,0.6)]" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALmUF94lt2IZu47wSqK2kb8ZJWy48TfZF1wC5Sci4XwQKdnPFqm2CoenZzotjzY7qPN9JCL_qA4SNYeJFPNdGR1EmB2Lcs6yoG3WUfdC26iAPbTcCMgF4N3Z85rGWNCvTHUTZT3PPdBRKkhlJA5_oFwE4btnO5TfE2Q4GGayeFTZ0WMOYjfnF7LKBIFb--6BgrP2iz5Gg5bCFm6tgwon09te7dPZk7I8ofTEcf1m9XP5BNc0RTJXkACrMp9tvbJm2Lzk2Koh54r_I" 
                  alt="Neural Network"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-1/4 right-0 glass-card px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                  <TrendingUp className="text-primary w-4 h-4" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-label text-on-surface-variant uppercase tracking-tighter">Alpha 流动</span>
                    <span className="text-sm font-headline font-bold">14.2 Hz</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="md:col-span-2 glass-card rounded-[2rem] p-8 relative overflow-hidden group border border-white/5 shadow-[0_-4px_24px_rgba(129,236,255,0.1)]">
          <div className="absolute top-0 left-0 w-32 h-32 bg-secondary/20 blur-[60px] -translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-headline font-bold text-on-surface">超级大脑</h3>
                <p className="text-on-surface-variant font-body">每日神经同步</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Orbit className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-12 flex items-end gap-1 h-32">
              {[40, 65, 45, 80, 95, 30, 20].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-lg transition-all duration-500 ${i === 4 ? 'bg-secondary/50' : 'bg-primary/20'}`} 
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-surface-container rounded-[2rem] p-8 flex flex-col gap-6 border border-white/5">
          <h4 className="font-label uppercase tracking-widest text-xs text-on-surface-variant">活跃区域</h4>
          <div className="flex flex-wrap gap-2">
            {['空间推理', '抽象逻辑', '创意合成'].map(tag => (
              <div key={tag} className="px-3 py-1.5 rounded-full bg-tertiary-container/30 text-on-tertiary-container text-xs font-label flex items-center gap-2 border border-tertiary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> {tag}
              </div>
            ))}
            <div className="px-3 py-1.5 rounded-full bg-surface-variant text-on-surface-variant text-xs font-label flex items-center gap-2 border border-outline-variant/20 opacity-50">
              模式识别
            </div>
          </div>
          <div className="mt-auto pt-6 border-t border-white/5">
            <p className="text-sm font-body text-on-surface-variant italic leading-snug">
              “创造力只是将事物联系起来。” — 突触 AI
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function TrainingView() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-12"
    >
      <section className="relative overflow-hidden rounded-[2rem] p-8 bg-surface-container-low border border-outline-variant/10">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,#81ecff_0%,transparent_70%)]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <span className="font-label text-secondary text-xs tracking-[0.2em] uppercase font-bold">教育矩阵</span>
            <h2 className="font-headline text-4xl font-bold text-on-surface leading-tight">阶段性<br/><span className="text-primary">学习流</span></h2>
          </div>
          <div className="flex gap-2">
            <button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors">8-11 岁</button>
            <button className="px-6 py-2 rounded-full bg-primary text-on-primary font-label text-xs uppercase tracking-wider font-bold shadow-[0_0_15px_rgba(129,236,255,0.4)]">12-15 岁</button>
            <button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors">高级</button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative group p-8 rounded-[2rem] bg-surface-container-high border border-outline-variant/10 backdrop-blur-xl overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-secondary/5 blur-[80px] rounded-full group-hover:bg-secondary/10 transition-colors"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-secondary w-5 h-5" />
                <span className="font-label text-xs tracking-widest uppercase text-on-surface-variant">强化开发阶段</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-2">神经扩张路径</h3>
              <p className="text-on-surface-variant max-w-md text-sm">针对前额叶皮层，在神经可塑性巅峰期加速逻辑处理和想象合成。</p>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex-1">
                <div className="flex justify-between text-[10px] font-label uppercase mb-2">
                  <span>优化水平</span>
                  <span className="text-primary">68%</span>
                </div>
                <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-primary shadow-[0_0_8px_rgba(129,236,255,0.6)]" style={{ width: '68%' }}></div>
                </div>
              </div>
              <button className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 transition-transform active:scale-95">
                <Play className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
        <div className="p-8 rounded-[2rem] bg-surface-container border border-outline-variant/5 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 mb-4 rounded-full bg-tertiary-container/20 flex items-center justify-center border border-tertiary/30">
            <TrendingUp className="text-tertiary w-10 h-10" />
          </div>
          <div className="font-headline text-3xl font-bold">14.2<span className="text-sm text-tertiary ml-1">GHz</span></div>
          <div className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant mt-1">突触活动</div>
        </div>
      </div>

      <h4 className="font-label text-xs uppercase tracking-[0.3em] mb-8 text-center text-on-surface-variant">活跃学习节点</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pb-12">
        <HexNode active icon={<Cpu className="w-8 h-8" />} label="记忆宫殿" color="primary" />
        <HexNode icon={<Focus className="w-8 h-8" />} label="深度专注" color="secondary" offset />
        <HexNode icon={<Palette className="w-8 h-8" />} label="创造力" color="tertiary" />
        <HexNode icon={<Sparkles className="w-8 h-8" />} label="合成" color="primary" offset />
        <HexNode icon={<BrainCircuit className="w-8 h-8" />} label="抽象" color="secondary" />
        <HexNode icon={<Terminal className="w-8 h-8" />} label="逻辑流" color="primary" offset />
      </div>

      <section className="mt-12 space-y-6">
        <h5 className="font-headline text-xl font-bold">模块概览：<span className="text-primary">记忆宫殿</span></h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ModuleCard icon={<GraduationCap className="text-primary w-6 h-6" />} title="概念基础" desc="掌握轨迹记忆法，在视觉空间环境中存储复杂的数据结构。" />
          <ModuleCard icon={<Beaker className="text-secondary w-6 h-6" />} title="神经模拟" desc="将脑电波模式映射到记忆检索速度的 VR 就绪练习。" />
        </div>
      </section>
    </motion.div>
  );
}

function HexNode({ icon, label, color, active, offset }: { icon: React.ReactNode, label: string, color: string, active?: boolean, offset?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-4 ${offset ? 'md:translate-y-12' : ''}`}>
      <div className={`w-32 h-36 hex-container relative group cursor-pointer transition-all duration-500 ${
        active 
          ? 'bg-primary-container shadow-[0_0_30px_rgba(0,227,253,0.3)] hover:shadow-[0_0_50px_rgba(0,227,253,0.5)]' 
          : 'bg-surface-container-highest border border-outline-variant/20'
      }`}>
        <div className={`absolute inset-0 flex items-center justify-center flex-col p-4 text-center ${
          active ? 'bg-primary text-on-primary' : 'group-hover:bg-opacity-20'
        }`}>
          <div className={active ? '' : `text-on-surface-variant group-hover:text-${color} transition-colors`}>
            {icon}
          </div>
          <span className={`font-label text-[10px] uppercase mt-2 ${active ? 'font-bold' : 'text-on-surface-variant'}`}>{label}</span>
        </div>
      </div>
      <div className={`w-1 h-8 bg-gradient-to-b from-${color} to-transparent opacity-50`}></div>
    </div>
  );
}

function ModuleCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-[2rem] bg-surface-container-low border border-outline-variant/10">
      <div className="flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <h6 className="font-headline font-bold mb-1">{title}</h6>
          <p className="text-sm text-on-surface-variant leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function AssessmentView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="flex flex-col items-center gap-16"
    >
      <section className="w-full max-w-4xl flex flex-col items-center">
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center mb-12">
          <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-pulse"></div>
          <div className="absolute inset-4 border border-secondary/10 rounded-full"></div>
          <div className="absolute inset-8 border border-primary/5 rounded-full"></div>
          <div className="relative z-10 w-full h-full p-8">
            <img 
              className="w-full h-full object-contain mix-blend-screen opacity-90" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_56Dn3jX-FnEqUpORWqm5GUKj2JyPv8AaqawtiiFLF7Wgo7YsSd4W_SmqIUdV8jyKEe2YAsMiGficldbvnFTtthzR648dJnzWUb4R36HX1xrmKZ9p2vHgHkmO47Q2E0aKE1zK6lQ0B3qLjtRbNOcxU4C-O0c6SGNk0iFYFuGHLj-nwpHLRChJTHjVmWfVn1JPku21FcqldE4AK0ausAcJTXJ3RJJYnVwMLRZ5BBloa8sat8zM3tFml83-d5-t0uoEbNAnCPVBlkQ" 
              alt="Neural Visual"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-0 left-0 text-[10px] font-headline text-primary/60 tracking-tighter">
              同步协议: 活跃<br/>信号强度: 98%
            </div>
            <div className="absolute bottom-0 right-0 text-[10px] font-headline text-secondary/60 text-right">
              神经指数: 4.82<br/>相位偏移: 0.02ms
            </div>
          </div>
          <div className="absolute inset-0 border-[4px] border-primary/40 rounded-full scale-110 opacity-20"></div>
          <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin-slow"></div>
        </div>
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-tight uppercase">扫描您的神经档案</h2>
          <p className="text-on-surface-variant max-w-md mx-auto">启动深层诊断，测量突触延迟和创意离散度。</p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        <div className="col-span-1 md:col-span-2 glass-card rounded-[2rem] p-8 border border-white/5 flex flex-col md:flex-row gap-8 items-center group cursor-pointer hover:bg-surface-container-high transition-all duration-500">
          <div className="relative w-32 h-32 flex-shrink-0">
            <div className="absolute inset-0 bg-secondary/20 blur-xl group-hover:bg-secondary/40 transition-all"></div>
            <div className="relative z-10 w-full h-full rounded-xl bg-surface-container-highest flex items-center justify-center border border-secondary/30">
              <LayoutGrid className="w-10 h-10 text-secondary" />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-headline font-bold uppercase">活跃</span>
              <span className="text-on-surface-variant text-[10px] font-headline uppercase tracking-widest">认知核心</span>
            </div>
            <h3 className="text-2xl font-headline font-bold text-on-surface mb-2 uppercase">记忆力挑战</h3>
            <p className="text-on-surface-variant mb-6 text-sm">序列识别测试。在突触网格中复制视觉模式峰值。</p>
            <button className="px-8 py-3 bg-gradient-to-r from-secondary to-secondary-dim text-on-secondary font-bold rounded-full uppercase text-sm tracking-wider transition-transform active:scale-95">开始校准</button>
          </div>
        </div>

        <div className="col-span-1 glass-card rounded-[2rem] p-8 border border-white/5 group cursor-pointer hover:bg-surface-container-high transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
              <Zap className="text-primary w-6 h-6" />
            </div>
            <div className="text-right">
              <div className="text-xs font-headline text-primary uppercase">稳定性</div>
              <div className="text-lg font-headline font-bold text-on-surface">84%</div>
            </div>
          </div>
          <h3 className="text-xl font-headline font-bold text-on-surface mb-2 uppercase">速度聚焦</h3>
          <p className="text-on-surface-variant text-sm mb-6">实时目标追踪，测量您的右脑反应速度。</p>
          <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary w-2/3 shadow-[0_0_10px_rgba(129,236,255,0.5)]"></div>
          </div>
        </div>

        <div className="col-span-1 glass-card rounded-[2rem] p-8 border border-white/5 group cursor-pointer hover:bg-surface-container-high transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center border border-tertiary/30">
              <Network className="text-tertiary w-6 h-6" />
            </div>
            <div className="text-right">
              <div className="text-xs font-headline text-tertiary uppercase">复杂度</div>
              <div className="text-lg font-headline font-bold text-on-surface">3 级</div>
            </div>
          </div>
          <h3 className="text-xl font-headline font-bold text-on-surface mb-2 uppercase">模式逻辑</h3>
          <p className="text-on-surface-variant text-sm mb-6">通过分形分析和几何补全进行抽象推理。</p>
          <div className="flex -space-x-2">
            {['红', '绿', '蓝'].map(c => (
              <div key={c} className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center text-[10px] text-on-surface-variant font-headline">{c}</div>
            ))}
          </div>
        </div>

        <div className="col-span-1 glass-card rounded-[2rem] p-8 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp className="w-16 h-16" />
          </div>
          <h3 className="text-sm font-headline text-on-surface-variant mb-4 uppercase tracking-widest">全球就绪度</h3>
          <div className="text-5xl font-headline font-bold text-on-surface mb-2">92<span className="text-primary text-2xl">.4</span></div>
          <p className="text-xs text-primary font-headline uppercase tracking-tighter flex items-center gap-1">
            <ArrowRight className="w-3 h-3 -rotate-90" /> 检测到最佳同步状态
          </p>
        </div>

        <div className="col-span-1 md:col-span-1 glass-card rounded-[2rem] p-6 border border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[10px] font-headline text-on-surface-variant uppercase">神经链接</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(129,236,255,0.8)]"></div>
              <span className="text-sm font-headline font-medium">稳定</span>
            </div>
          </div>
          <div className="w-24 h-8 flex items-end gap-1 px-2">
            {[0.5, 0.75, 1, 0.66, 0.5].map((h, i) => (
              <div key={i} className="flex-1 bg-primary rounded-t-sm" style={{ height: `${h * 100}%`, opacity: h }}></div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-8 text-center">
        <button className="group flex items-center gap-4 px-10 py-4 glass-card border border-primary/20 rounded-full hover:border-primary/50 transition-all duration-300">
          <span className="text-on-surface font-headline font-bold uppercase tracking-widest text-sm">查看历史数据</span>
          <ArrowRight className="text-primary group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

function AboutView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="flex flex-col gap-24"
    >
      <section className="relative">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-3/5">
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-none">
              构筑<span className="text-primary drop-shadow-[0_0_15px_rgba(129,236,255,0.4)]">人类潜能</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
              诞生于美国顶尖开发实验室，“超级大脑”是一项全球神经倡议，致力于解锁现代思维中隐藏的认知架构。
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 rounded-full bg-surface-container-highest border border-outline-variant/30 font-label text-xs tracking-widest uppercase text-tertiary">科学严谨</span>
              <span className="px-4 py-2 rounded-full bg-surface-container-highest border border-outline-variant/30 font-label text-xs tracking-widest uppercase text-secondary">全球影响</span>
              <span className="px-4 py-2 rounded-full bg-surface-container-highest border border-outline-variant/30 font-label text-xs tracking-widest uppercase text-primary">美国核心技术</span>
            </div>
          </div>
          <div className="w-full md:w-2/5 aspect-square relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
            <div className="relative h-full w-full rounded-full border border-white/10 p-4 flex items-center justify-center bg-surface-container-low/40 backdrop-blur-md overflow-hidden">
              <img 
                className="w-full h-full object-cover rounded-full opacity-60" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8enaxuGnzSYUexrHriA2wBrUla8H6MFp1drhFJEcm9yXLZGhU25jT4H5m0vWovqLJRFVcLlvvsFnLySvelP-aEpD5wdyQBb70KUMO7RG9mAfRV9V4yP08rawpLnrEYkCTzg8aEztISiTZqAJKDzFc2OExsNZ7wftpOfPcOTqz9_zq1FmXBAUe5QhMsRnmbTJeol2t5L4R8c7aC0nvx6gPtdd3iuriAkTqA5-YGWW8R9a-QVxzVM_87IFIypDJat8swkKNl8PQ7lU" 
                alt="Lab"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
              <div className="absolute bottom-12 text-center">
                <span className="font-headline text-3xl font-bold tracking-tighter block">始于 2024</span>
                <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary">硅谷核心</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tighter mb-4">全球神经网格</h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 mb-8"></div>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 aspect-[16/9] glass-card rounded-3xl border border-white/5 relative overflow-hidden group">
            <img 
              className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-[2000ms]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWtgex4pPduFxg34-Wljj4o_zceXPsO9XoMtlKVyXH24FHsiKQQucSauLa77p71yvWmRcGISiOGdeyzyDuwiXuWjY7BlvEd-6YNCcJpCzQ6ju5Ur3nf3nLe0ru-QzqxHOPR6QXy429H_GlF3bnZ6kmFkdJjAHd9evqJt4h9562u3csKtzKOXSXaPuux9QF3FSLYGP6xZLMvge0j2h6clRQ9VAzqYZt8R6G1kHsOZZYjF-yJBGacbArLVTbyE8AyV_A4taJS9g5HY8" 
              alt="Global Network"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="text-primary w-6 h-6" />
                <span className="font-headline font-bold text-xl">国际协同</span>
              </div>
              <p className="text-sm text-on-surface-variant max-w-xs">连接四大洲的顶尖研究机构，实现认知突破。</p>
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="p-8 glass-card rounded-3xl border border-white/5 hover:border-primary/20 transition-colors">
              <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary mb-4 block">传承与卓越</span>
              <h3 className="font-headline text-2xl font-bold mb-4">顶尖背书</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                我们的框架已被世界领袖、<span className="text-on-surface font-semibold">美国总统</span>和超过12位<span className="text-on-surface font-semibold">诺贝尔奖获得者</span>采用，用于优化战略思维和创意输出。
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center border border-outline-variant/20">
                  <Award className="text-secondary w-6 h-6" />
                </div>
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center border border-outline-variant/20">
                  <CheckCircle className="text-tertiary w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter">进化里程碑</h2>
          <p className="text-on-surface-variant">追踪神经演化的轨迹。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MilestoneCard num="01" title="神经图谱" desc="与斯坦福级实验室合作，首创“深层突触”算法，专注状态检测准确率达 98%。" color="primary" />
          <MilestoneCard num="02" title="双侧同步" desc="获得诺贝尔奖获得者验证，有效弥合分析逻辑与直觉创意之间的鸿沟。" color="secondary" />
          <MilestoneCard num="03" title="全球扩张" desc="无缝集成于 40 多个国家，创建了世界上第一个去中心化智能网络。" color="tertiary" />
        </div>
      </section>

      <section className="relative rounded-[3rem] p-12 overflow-hidden flex flex-col items-center text-center bg-surface-container mb-12">
        <div className="absolute inset-0">
          <img 
            className="w-full h-full object-cover opacity-20" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHBkFfi7sIKXnEu_zq9ysl8SQlQ5znFRHahXxusVqxmWKlViTMW_3yCNwmt9cZOArZ5ejs-4YCHlmSJs07oEchcx-9CyXqiDNAfFzDdgldqui8vHAqwvuMZriwBTBB374O6HF-NcSC2XAIhBPtMxDa07kBcvbmACjUiTN_j93tZE_Cbp3AwXQsg48kHawnqRH-SiKz_y60DPE24cEQp35T6JtXiV8hIrkylpiNFCdXRZWayaBcwv20THEfHSWqeRO4oVeUKaGAx_8" 
            alt="Revolution"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface"></div>
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-headline text-4xl font-bold tracking-tighter mb-6">加入智能革命</h2>
          <p className="text-on-surface-variant mb-10">体验专为顶尖 0.1% 思想家设计的界面。您的神经旅程从科学的前沿开始。</p>
          <button className="bg-gradient-to-r from-primary to-primary-dim text-on-primary font-headline font-bold uppercase tracking-[0.2em] px-10 py-5 rounded-full shadow-[0_0_20px_rgba(129,236,255,0.4)] hover:shadow-[0_0_30px_rgba(129,236,255,0.6)] transition-all active:scale-95">
            进入皮层
          </button>
        </div>
      </section>
    </motion.div>
  );
}

function MilestoneCard({ num, title, desc, color }: { num: string, title: string, desc: string, color: string }) {
  return (
    <div className="glass-card p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group">
      <div className={`absolute -top-12 -right-12 w-32 h-32 bg-${color}/5 rounded-full blur-2xl transition-all group-hover:bg-${color}/20`}></div>
      <span className="text-4xl font-headline font-extrabold text-outline-variant/20 mb-4 block">{num}</span>
      <h4 className="font-headline text-xl font-bold mb-3">{title}</h4>
      <p className="text-sm text-on-surface-variant leading-relaxed">{desc}</p>
    </div>
  );
}
