/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Users, 
  Megaphone, 
  Music, 
  BookOpen, 
  HeartHandshake, 
  Sparkles,
  UserCircle2,
  Plus,
  X,
  Building2,
  Calendar,
  DollarSign,
  Clock,
  AlignLeft,
  ChevronRight,
  TrendingUp,
  Link as LinkIcon,
  Youtube,
  Users2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type EntryType = 'work' | 'learning' | 'teaching' | 'brand';

type Entry = {
  id: string;
  type: EntryType;
  
  // Common
  startDate?: string;
  endDate?: string;
  duration?: string;
  date?: string; // For brand updates
  
  // Work
  entityName?: string;
  revenue?: number;
  task?: string;
  
  // Learning
  teacherName?: string;
  spend?: number;
  title?: string;
  attachmentUrl?: string;
  team?: string;
  topic?: string;
  
  // Teaching
  studentName?: string;
  description?: string;
  caseStudyUrl?: string;
  
  // Brand
  channel?: string;
  followers?: number;
};

type Area = {
  id: string;
  type: EntryType;
  title: string;
  description: string;
  icon: any;
  bgClass: string;
  textClass: string;
  colorHex: string;
  entries: Entry[];
};

type Category = {
  title: string;
  category: string;
  areas: Area[];
};

type DashboardData = {
  professional: Category;
  music: Category;
};

const INITIAL_DATA: DashboardData = {
  professional: {
    title: "Developer & Product",
    category: "Professional Field",
    areas: [
      { 
        id: 'p1', type: 'work', title: "Work for a Company", description: "Be paid for it", icon: Briefcase, bgClass: "bg-blue-500/20", textClass: "text-blue-400", colorHex: "#3b82f6",
        entries: [
          { id: 'e1', type: 'work', entityName: 'TechFlow Inc.', revenue: 4000, startDate: '2023-01', endDate: '2023-03', duration: '3 months', task: 'Frontend Developer' },
          { id: 'e2', type: 'work', entityName: 'StartupX', revenue: 6500, startDate: '2023-04', endDate: '2023-07', duration: '4 months', task: 'MVP Development' },
          { id: 'e3', type: 'work', entityName: 'MegaCorp', revenue: 12000, startDate: '2023-08', endDate: '2023-12', duration: '5 months', task: 'Lead Product Engineer' }
        ]
      },
      { 
        id: 'p2', type: 'learning', title: "Learning", description: "I pay for it", icon: GraduationCap, bgClass: "bg-indigo-500/20", textClass: "text-indigo-400", colorHex: "#6366f1", 
        entries: [
          { id: 'e7', type: 'learning', title: 'Advanced React Patterns', teacherName: 'Jane Doe', team: 'Frontend Guild', topic: 'React', spend: 150, startDate: '2023-02', endDate: '2023-03', duration: '1 month', attachmentUrl: 'https://example.com/cert' }
        ] 
      },
      { 
        id: 'p3', type: 'teaching', title: "Teach Someone", description: "It's free for me", icon: Users, bgClass: "bg-violet-500/20", textClass: "text-violet-400", colorHex: "#8b5cf6", 
        entries: [
          { id: 'e8', type: 'teaching', studentName: 'Alex Smith', title: 'Intro to Web Dev', description: 'Mentoring a junior developer', startDate: '2023-05', endDate: '2023-08', duration: '3 months', caseStudyUrl: 'https://example.com/case-study' }
        ] 
      },
      { 
        id: 'p4', type: 'brand', title: "Personal Brand", description: "Professional brand", icon: Megaphone, bgClass: "bg-purple-500/20", textClass: "text-purple-400", colorHex: "#a855f7", 
        entries: [
          { id: 'e9', type: 'brand', channel: 'LinkedIn', followers: 500, date: '2023-01' },
          { id: 'e10', type: 'brand', channel: 'LinkedIn', followers: 850, date: '2023-06' },
          { id: 'e11', type: 'brand', channel: 'Twitter', followers: 200, date: '2023-06' },
          { id: 'e12', type: 'brand', channel: 'LinkedIn', followers: 1200, date: '2023-12' }
        ] 
      },
    ]
  },
  music: {
    title: "Percussionist",
    category: "Music Scene",
    areas: [
      { 
        id: 'm1', type: 'work', title: "Play for a Band", description: "Be paid for it", icon: Music, bgClass: "bg-emerald-500/20", textClass: "text-emerald-400", colorHex: "#10b981",
        entries: [
          { id: 'e4', type: 'work', entityName: 'Local Pub', revenue: 300, startDate: '2023-02', endDate: '2023-02', duration: '1 night', task: 'Live set' },
          { id: 'e5', type: 'work', entityName: 'Jazz Festival', revenue: 1200, startDate: '2023-06', endDate: '2023-06', duration: 'Weekend', task: 'Main stage percussion' },
          { id: 'e6', type: 'work', entityName: 'The Groove Collective', revenue: 2500, startDate: '2023-08', endDate: '2023-10', duration: '3 months', task: 'Summer Tour' }
        ]
      },
      { id: 'm2', type: 'learning', title: "Learn", description: "I pay for it", icon: BookOpen, bgClass: "bg-teal-500/20", textClass: "text-teal-400", colorHex: "#14b8a6", entries: [] },
      { id: 'm3', type: 'teaching', title: "Teach Someone", description: "This is free", icon: HeartHandshake, bgClass: "bg-cyan-500/20", textClass: "text-cyan-400", colorHex: "#06b6d4", entries: [] },
      { id: 'm4', type: 'brand', title: "Personal Brand", description: "Musician brand", icon: Sparkles, bgClass: "bg-sky-500/20", textClass: "text-sky-400", colorHex: "#0ea5e9", entries: [] },
    ]
  }
};

export default function App() {
  const [data, setData] = useState<DashboardData>(INITIAL_DATA);
  const [selectedAreaInfo, setSelectedAreaInfo] = useState<{categoryId: 'professional' | 'music', areaId: string} | null>(null);

  const addEntry = (categoryId: 'professional' | 'music', areaId: string, entry: Omit<Entry, 'id'>) => {
    setData(prev => {
      const newData = { ...prev };
      const category = { ...newData[categoryId] };
      const areas = [...category.areas];
      const areaIndex = areas.findIndex(a => a.id === areaId);
      
      if (areaIndex !== -1) {
        const newEntry = { ...entry, id: Math.random().toString(36).substr(2, 9) } as Entry;
        areas[areaIndex] = { 
          ...areas[areaIndex], 
          entries: [...areas[areaIndex].entries, newEntry] 
        };
        category.areas = areas;
        newData[categoryId] = category;
      }
      return newData;
    });
  };

  const selectedArea = selectedAreaInfo 
    ? data[selectedAreaInfo.categoryId].areas.find(a => a.id === selectedAreaInfo.areaId) 
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-zinc-800 pb-20">
      <div className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Header / Avatar */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center mb-16"
        >
          <div className="relative group">
            <div className="w-28 h-28 rounded-full bg-zinc-900 border-4 border-zinc-800 flex items-center justify-center overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-105">
              <UserCircle2 className="w-16 h-16 text-zinc-500" strokeWidth={1.5} />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-zinc-800 border-4 border-zinc-950 rounded-full p-2 shadow-lg">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">Focus Dashboard</h1>
          <p className="text-zinc-400 mt-2 font-medium tracking-wide uppercase text-sm">Dual Path Progression</p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Professional Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900/40 border border-zinc-800/60 rounded-3xl p-6 backdrop-blur-sm"
          >
            <div className="mb-8">
              <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-1">{data.professional.category}</h2>
              <h3 className="text-2xl font-semibold text-zinc-100">{data.professional.title}</h3>
            </div>
            
            <div className="space-y-4">
              {data.professional.areas.map((area) => (
                <AreaCard 
                  key={area.id} 
                  area={area} 
                  onOpenDetails={() => setSelectedAreaInfo({ categoryId: 'professional', areaId: area.id })}
                />
              ))}
            </div>
          </motion.div>

          {/* Music Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/40 border border-zinc-800/60 rounded-3xl p-6 backdrop-blur-sm"
          >
            <div className="mb-8">
              <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-1">{data.music.category}</h2>
              <h3 className="text-2xl font-semibold text-zinc-100">{data.music.title}</h3>
            </div>
            
            <div className="space-y-4">
              {data.music.areas.map((area) => (
                <AreaCard 
                  key={area.id} 
                  area={area} 
                  onOpenDetails={() => setSelectedAreaInfo({ categoryId: 'music', areaId: area.id })}
                />
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedAreaInfo && selectedArea && (
          <DetailsModal 
            area={selectedArea} 
            categoryId={selectedAreaInfo.categoryId}
            onClose={() => setSelectedAreaInfo(null)} 
            onAddEntry={(entry) => addEntry(selectedAreaInfo.categoryId, selectedArea.id, entry)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AreaCard({ area, onOpenDetails }: { area: Area, onOpenDetails: () => void }) {
  const Icon = area.icon;
  
  let entityLabel = '';
  let entityCount = area.entries.length;
  let metricLabel = '';
  let metricValue = '';
  let chartData: any[] = [];
  let yAxisPrefix = '';

  if (area.type === 'work') {
    entityLabel = 'Clients';
    metricLabel = 'Revenue';
    const total = area.entries.reduce((sum, e) => sum + (e.revenue || 0), 0);
    metricValue = `$${total.toLocaleString()}`;
    yAxisPrefix = '$';
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => ({
      name: e.startDate || `Job ${i+1}`,
      value: e.revenue,
      label: e.entityName
    }));
  } else if (area.type === 'learning') {
    entityLabel = 'Formations';
    metricLabel = 'Spend';
    const total = area.entries.reduce((sum, e) => sum + (e.spend || 0), 0);
    metricValue = `$${total.toLocaleString()}`;
    yAxisPrefix = '$';
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => ({
      name: e.startDate || `Formation ${i+1}`,
      value: e.spend,
      label: e.title
    }));
  } else if (area.type === 'teaching') {
    entityLabel = 'Students';
    metricLabel = 'Total Taught';
    metricValue = `${area.entries.length}`;
    let cumulative = 0;
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => {
      cumulative += 1;
      return {
        name: e.startDate || `Student ${i+1}`,
        value: cumulative,
        label: e.studentName
      };
    });
  } else if (area.type === 'brand') {
    entityLabel = 'Channels';
    const uniqueChannels = new Set(area.entries.map(e => e.channel)).size;
    entityCount = uniqueChannels;
    metricLabel = 'Total Followers';
    
    const latestFollowers: Record<string, number> = {};
    area.entries.forEach(e => {
      if (e.channel && e.followers !== undefined) {
        latestFollowers[e.channel] = e.followers;
      }
    });
    const total = Object.values(latestFollowers).reduce((sum, val) => sum + val, 0);
    metricValue = total.toLocaleString();
    
    let currentFollowers: Record<string, number> = {};
    chartData = [...area.entries].sort((a, b) => (a.date || '').localeCompare(b.date || '')).map((e, i) => {
      if (e.channel && e.followers !== undefined) {
        currentFollowers[e.channel] = e.followers;
      }
      const currentTotal = Object.values(currentFollowers).reduce((sum, val) => sum + val, 0);
      return {
        name: e.date || `Update ${i+1}`,
        value: currentTotal,
        label: 'Total Community'
      };
    });
  }

  return (
    <div 
      onClick={onOpenDetails}
      className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-5 hover:border-zinc-700/50 transition-colors cursor-pointer group flex flex-col"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-xl ${area.bgClass}`}>
            <Icon className={`w-6 h-6 ${area.textClass}`} strokeWidth={2} />
          </div>
          <div>
            <h4 className="font-semibold text-zinc-200 text-lg group-hover:text-white transition-colors flex items-center gap-2">
              {area.title}
              <ChevronRight className="w-4 h-4 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h4>
            <p className="text-sm text-zinc-500 mt-0.5">{area.description}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-zinc-800/50">
        <div className="flex items-center justify-between text-sm mb-3">
          <span className="text-zinc-400 flex items-center gap-1.5"><Users2 className="w-4 h-4"/> {entityCount} {entityLabel}</span>
          <span className="text-zinc-100 font-medium flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-emerald-500"/> {metricValue} {metricLabel}</span>
        </div>
        
        <div className="h-16 w-full">
          {chartData.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line type="monotone" dataKey="value" stroke={area.colorHex} strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-zinc-600 border border-dashed border-zinc-800/50 rounded-lg bg-zinc-900/20">
              {chartData.length === 1 ? 'Add more entries for trend' : 'No data yet'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label, yAxisPrefix }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-lg shadow-xl">
        <p className="text-zinc-400 text-xs mb-1">{label}</p>
        <p className="text-zinc-100 font-medium">{payload[0].payload.label}</p>
        <p className="text-emerald-400 font-bold mt-1">{yAxisPrefix}{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

function DetailsModal({ area, categoryId, onClose, onAddEntry }: { area: Area, categoryId: string, onClose: () => void, onAddEntry: (entry: Omit<Entry, 'id'>) => void }) {
  const Icon = area.icon;
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Entry>>({
    type: area.type,
    entityName: '',
    revenue: 0,
    startDate: '',
    endDate: '',
    duration: '',
    task: '',
    teacherName: '',
    spend: 0,
    title: '',
    attachmentUrl: '',
    team: '',
    topic: '',
    studentName: '',
    description: '',
    caseStudyUrl: '',
    channel: '',
    followers: 0,
    date: ''
  });

  let entityLabel = '';
  let entityCount = area.entries.length;
  let metricLabel = '';
  let metricValue = '';
  let chartData: any[] = [];
  let yAxisPrefix = '';

  if (area.type === 'work') {
    entityLabel = 'Clients';
    metricLabel = 'Total Revenue';
    const total = area.entries.reduce((sum, e) => sum + (e.revenue || 0), 0);
    metricValue = `$${total.toLocaleString()}`;
    yAxisPrefix = '$';
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => ({
      name: e.startDate || `Job ${i+1}`,
      value: e.revenue,
      label: e.entityName
    }));
  } else if (area.type === 'learning') {
    entityLabel = 'Formations';
    metricLabel = 'Total Spend';
    const total = area.entries.reduce((sum, e) => sum + (e.spend || 0), 0);
    metricValue = `$${total.toLocaleString()}`;
    yAxisPrefix = '$';
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => ({
      name: e.startDate || `Formation ${i+1}`,
      value: e.spend,
      label: e.title
    }));
  } else if (area.type === 'teaching') {
    entityLabel = 'Students';
    metricLabel = 'Total Taught';
    metricValue = `${area.entries.length}`;
    let cumulative = 0;
    chartData = [...area.entries].sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).map((e, i) => {
      cumulative += 1;
      return {
        name: e.startDate || `Student ${i+1}`,
        value: cumulative,
        label: e.studentName
      };
    });
  } else if (area.type === 'brand') {
    entityLabel = 'Channels';
    const uniqueChannels = new Set(area.entries.map(e => e.channel)).size;
    entityCount = uniqueChannels;
    metricLabel = 'Total Followers';
    
    const latestFollowers: Record<string, number> = {};
    area.entries.forEach(e => {
      if (e.channel && e.followers !== undefined) {
        latestFollowers[e.channel] = e.followers;
      }
    });
    const total = Object.values(latestFollowers).reduce((sum, val) => sum + val, 0);
    metricValue = total.toLocaleString();
    
    let currentFollowers: Record<string, number> = {};
    chartData = [...area.entries].sort((a, b) => (a.date || '').localeCompare(b.date || '')).map((e, i) => {
      if (e.channel && e.followers !== undefined) {
        currentFollowers[e.channel] = e.followers;
      }
      const currentTotal = Object.values(currentFollowers).reduce((sum, val) => sum + val, 0);
      return {
        name: e.date || `Update ${i+1}`,
        value: currentTotal,
        label: 'Total Community'
      };
    });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEntry(formData as Omit<Entry, 'id'>);
    setIsAdding(false);
    setFormData({ type: area.type });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800/50 bg-zinc-900/20">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${area.bgClass}`}>
              <Icon className={`w-6 h-6 ${area.textClass}`} strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-100">{area.title} Details</h2>
              <p className="text-sm text-zinc-400">{area.description}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4 flex items-center gap-4">
              <div className="p-3 bg-zinc-800/50 rounded-xl text-zinc-400">
                <Users2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Total {entityLabel}</p>
                <p className="text-2xl font-bold text-zinc-100">{entityCount}</p>
              </div>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4 flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{metricLabel}</p>
                <p className="text-2xl font-bold text-zinc-100">{metricValue}</p>
              </div>
            </div>
          </div>

          {/* Line Chart */}
          {chartData.length > 0 && (
            <div className="h-64 w-full bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4 mb-8">
              <h3 className="text-sm font-medium text-zinc-400 mb-4">Progress Trend Over Time</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${yAxisPrefix}${value}`} />
                  <Tooltip content={<CustomTooltip yAxisPrefix={yAxisPrefix} />} cursor={{ stroke: '#3f3f46', strokeWidth: 1, strokeDasharray: '3 3' }} />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    name="Value" 
                    stroke={area.colorHex} 
                    strokeWidth={3} 
                    dot={{ fill: area.colorHex, strokeWidth: 2, r: 4, stroke: '#18181b' }} 
                    activeDot={{ r: 6, stroke: '#18181b', strokeWidth: 2 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-zinc-200">History & Log</h3>
            {!isAdding && (
              <button 
                onClick={() => setIsAdding(true)}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-900 rounded-lg font-medium text-sm hover:bg-white transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Entry
              </button>
            )}
          </div>

          {/* Add Entry Form */}
          <AnimatePresence>
            {isAdding && (
              <motion.form 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSubmit}
                className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 mb-6 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  
                  {area.type === 'work' && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Company/Band Name</label>
                        <input required type="text" value={formData.entityName || ''} onChange={e => setFormData({...formData, entityName: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Revenue ($)</label>
                        <input type="number" value={formData.revenue || ''} onChange={e => setFormData({...formData, revenue: Number(e.target.value)})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Start Date</label>
                        <input type="month" value={formData.startDate || ''} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">End Date</label>
                        <input type="month" value={formData.endDate || ''} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Duration</label>
                        <input type="text" value={formData.duration || ''} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" placeholder="e.g. 6 months" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Task / Job Description</label>
                        <textarea value={formData.task || ''} onChange={e => setFormData({...formData, task: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600 min-h-[80px]" />
                      </div>
                    </>
                  )}

                  {area.type === 'learning' && (
                    <>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Formation Name</label>
                        <input required type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Teacher Name</label>
                        <input type="text" value={formData.teacherName || ''} onChange={e => setFormData({...formData, teacherName: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Team</label>
                        <input type="text" value={formData.team || ''} onChange={e => setFormData({...formData, team: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Topic</label>
                        <input type="text" value={formData.topic || ''} onChange={e => setFormData({...formData, topic: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Cost ($)</label>
                        <input type="number" value={formData.spend || ''} onChange={e => setFormData({...formData, spend: Number(e.target.value)})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Start Date</label>
                        <input type="month" value={formData.startDate || ''} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">End Date (Optional)</label>
                        <input type="month" value={formData.endDate || ''} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Duration</label>
                        <input type="text" value={formData.duration || ''} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" placeholder="e.g. 6 months" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Attachment / Proof URL</label>
                        <input type="url" value={formData.attachmentUrl || ''} onChange={e => setFormData({...formData, attachmentUrl: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" placeholder="https://..." />
                      </div>
                    </>
                  )}

                  {area.type === 'teaching' && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Student Name (Alumno)</label>
                        <input required type="text" value={formData.studentName || ''} onChange={e => setFormData({...formData, studentName: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">What are you teaching? (Title)</label>
                        <input required type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Start Date</label>
                        <input type="month" value={formData.startDate || ''} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">End Date</label>
                        <input type="month" value={formData.endDate || ''} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Description</label>
                        <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600 min-h-[80px]" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Case Study / Video URL</label>
                        <input type="url" value={formData.caseStudyUrl || ''} onChange={e => setFormData({...formData, caseStudyUrl: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" placeholder="https://..." />
                      </div>
                    </>
                  )}

                  {area.type === 'brand' && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Channel (e.g. YouTube, LinkedIn)</label>
                        <input required type="text" value={formData.channel || ''} onChange={e => setFormData({...formData, channel: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Followers Count</label>
                        <input required type="number" value={formData.followers || ''} onChange={e => setFormData({...formData, followers: Number(e.target.value)})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Date Recorded</label>
                        <input required type="month" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600" />
                      </div>
                    </>
                  )}

                </div>
                <div className="flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-zinc-100 text-zinc-900 rounded-lg font-medium text-sm hover:bg-white transition-colors"
                  >
                    Save Entry
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Entries List */}
          <div className="space-y-3">
            {area.entries.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl">
                <p className="text-zinc-500 text-sm">No entries yet. Add one to start tracking.</p>
              </div>
            ) : (
              area.entries.map(entry => (
                <div key={entry.id} className="bg-zinc-900/30 border border-zinc-800/50 rounded-xl p-4 hover:border-zinc-700/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    
                    {entry.type === 'work' && (
                      <>
                        <div>
                          <h4 className="font-semibold text-zinc-200 text-lg">{entry.entityName}</h4>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-zinc-500">
                            {(entry.startDate || entry.endDate) && (
                              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{entry.startDate || '?'} - {entry.endDate || 'Present'}</span>
                            )}
                            {entry.duration && (
                              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{entry.duration}</span>
                            )}
                          </div>
                          {entry.task && <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{entry.task}</p>}
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-medium text-sm">
                            <DollarSign className="w-4 h-4" />{(entry.revenue || 0).toLocaleString()}
                          </div>
                        </div>
                      </>
                    )}

                    {entry.type === 'learning' && (
                      <>
                        <div>
                          <h4 className="font-semibold text-zinc-200 text-lg">{entry.title}</h4>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-zinc-400">
                            {entry.teacherName && <span>Teacher: <span className="text-zinc-300">{entry.teacherName}</span></span>}
                            {entry.team && <span>Team: <span className="text-zinc-300">{entry.team}</span></span>}
                            {entry.topic && <span>Topic: <span className="text-zinc-300">{entry.topic}</span></span>}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-zinc-500">
                            {(entry.startDate || entry.endDate) && (
                              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{entry.startDate || '?'} - {entry.endDate || 'Present'}</span>
                            )}
                            {entry.duration && (
                              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{entry.duration}</span>
                            )}
                          </div>
                          {entry.attachmentUrl && (
                            <a href={entry.attachmentUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                              <LinkIcon className="w-4 h-4" /> View Attachment
                            </a>
                          )}
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 font-medium text-sm">
                            <DollarSign className="w-4 h-4" />{(entry.spend || 0).toLocaleString()}
                          </div>
                        </div>
                      </>
                    )}

                    {entry.type === 'teaching' && (
                      <>
                        <div>
                          <h4 className="font-semibold text-zinc-200 text-lg">{entry.title}</h4>
                          <p className="text-sm text-zinc-400 mt-1">Student: <span className="text-zinc-300">{entry.studentName}</span></p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-zinc-500">
                            {(entry.startDate || entry.endDate) && (
                              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{entry.startDate || '?'} - {entry.endDate || 'Present'}</span>
                            )}
                          </div>
                          {entry.description && <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{entry.description}</p>}
                          {entry.caseStudyUrl && (
                            <a href={entry.caseStudyUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                              <Youtube className="w-4 h-4" /> View Case Study/Video
                            </a>
                          )}
                        </div>
                      </>
                    )}

                    {entry.type === 'brand' && (
                      <>
                        <div>
                          <h4 className="font-semibold text-zinc-200 text-lg">{entry.channel}</h4>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-zinc-500">
                            {entry.date && (
                              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{entry.date}</span>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-400 font-medium text-sm">
                            <Users2 className="w-4 h-4" />{(entry.followers || 0).toLocaleString()}
                          </div>
                        </div>
                      </>
                    )}

                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </motion.div>
    </div>
  );
}
