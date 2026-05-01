/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  LayoutDashboard, 
  Grid, 
  Keyboard, 
  Rocket, 
  FileSignature, 
  Wrench, 
  Clipboard, 
  Settings,
  Search,
  HelpCircle,
  Bell,
  ChevronRight,
  Plus,
  ArrowRight,
  Trash2,
  AlertTriangle,
  X,
  Info,
  Maximize2,
  MousePointer2,
  Power,
  Moon,
  RefreshCw,
  Pipette,
  Terminal,
  Calculator,
  Languages,
  FolderOpen,
  Monitor,
  History,
  Copy,
  MoreVertical,
  Download,
  Shield,
  HardDrive,
  Users,
  Share2,
  Coffee,
  Ruler,
  Maximize,
  Database,
  Code,
  Activity,
  Box,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, ReactNode, useMemo, useEffect } from 'react';

// --- Types ---
type Screen = 'DASHBOARD' | 'FANCY_ZONES' | 'KEYBOARD' | 'LAUNCHER' | 'FILE_RENAMER' | 'COLOR_PICKER' | 'CLIPBOARD' | 'AWAKE' | 'IMAGE_RESIZER' | 'SCREEN_RULER' | 'SETTINGS';

interface NavItem {
  id: Screen;
  label: string;
  icon: any;
  category: 'System' | 'Utilities' | 'Configure';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'DASHBOARD', label: 'General', icon: LayoutDashboard, category: 'System' },
  { id: 'FANCY_ZONES', label: 'FancyZones', icon: Grid, category: 'Utilities' },
  { id: 'KEYBOARD', label: 'Keyboard Manager', icon: Keyboard, category: 'Utilities' },
  { id: 'LAUNCHER', label: 'Power Launcher', icon: Rocket, category: 'Utilities' },
  { id: 'FILE_RENAMER', label: 'PowerRename', icon: FileSignature, category: 'Utilities' },
  { id: 'COLOR_PICKER', label: 'Color Picker', icon: Pipette, category: 'Utilities' },
  { id: 'IMAGE_RESIZER', label: 'Image Resizer', icon: Maximize, category: 'Utilities' },
  { id: 'SCREEN_RULER', label: 'Screen Ruler', icon: Ruler, category: 'Utilities' },
  { id: 'AWAKE', label: 'Power Awake', icon: Coffee, category: 'Utilities' },
  { id: 'CLIPBOARD', label: 'Clipboard History', icon: Clipboard, category: 'Utilities' },
  { id: 'SETTINGS', label: 'Advanced Settings', icon: Settings, category: 'Configure' },
];

// --- Shared Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void, key?: string }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-6 py-2.5 transition-all duration-150 ease-in-out border-l-4 ${
      active 
        ? 'bg-sky-500/10 text-sky-400 border-sky-500' 
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-transparent'
    }`}
  >
    <Icon size={18} />
    <span className="text-[11px] font-medium uppercase tracking-wider">{label}</span>
  </button>
);

const Card = ({ children, className = "" }: { children: ReactNode, className?: string, key?: React.Key }) => (
  <div className={`bg-surface-container border border-white/5 rounded-xl overflow-hidden ${className}`}>
    {children}
  </div>
);

const Switch = ({ checked, onChange }: { checked: boolean, onChange?: () => void }) => (
  <button 
    onClick={onChange}
    className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-sky-500' : 'bg-surface-container-highest'}`}
  >
    <span
      className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`}
    />
  </button>
);

// --- Content Screens ---

const DashboardScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-12">
    <header>
      <h1 className="text-[56px] font-bold tracking-tight leading-[1.1] mb-4">
        Welcome to <span className="text-[#5fb2f2]">PowerSuite</span>
      </h1>
      <p className="text-xl text-slate-400 max-w-2xl font-medium">
        Your unified command center for high-performance Windows productivity. 
        All modules are loaded and the runner is operating at peak efficiency.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card className="hover:border-[#5fb2f2]/30 transition-all group p-6 space-y-4">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-[#5fb2f2]/10 rounded-lg text-[#5fb2f2]">
               <Activity size={20} />
            </div>
            <h3 className="font-bold">Runner Status</h3>
         </div>
         <div className="flex items-end justify-between">
            <span className="text-3xl font-bold font-mono">99.8<span className="text-sm opacity-50">%</span></span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest px-2 py-1 bg-emerald-400/10 rounded">Optimal</span>
         </div>
         <p className="text-[10px] text-slate-500">Processing IPC queue at 2.4ms latency</p>
      </Card>

      <Card className="p-6 space-y-4">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
               <Shield size={20} />
            </div>
            <h3 className="font-bold">Modules Loaded</h3>
         </div>
         <div className="flex items-end justify-between">
            <span className="text-3xl font-bold font-mono">12/12</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active</span>
         </div>
         <div className="flex gap-1.5 overflow-hidden">
            {[1,1,1,1,1,0].map((s, i) => <div key={i} className={`h-1 flex-1 rounded-full ${s ? 'bg-[#5fb2f2]' : 'bg-white/5'}`}></div>)}
         </div>
      </Card>

      <Card className="p-6 space-y-4 bg-gradient-to-br from-surface-container to-[#34424d]/10">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
               <AlertTriangle size={20} />
            </div>
            <h3 className="font-bold">Hotkeys</h3>
         </div>
         <div className="flex items-end justify-between">
            <span className="text-3xl font-bold font-mono">0</span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Conflicts</span>
         </div>
         <p className="text-[10px] text-slate-500">Registry integrity verified across all modules.</p>
      </Card>
    </div>

    <section className="space-y-6">
       <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Enabled Features</h3>
          <button className="text-xs font-bold text-[#5fb2f2] uppercase tracking-widest">Manage All</button>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'FancyZones', desc: 'Active Layout: Columns (3)', icon: Grid },
            { title: 'Power Awake', desc: 'Mode: Indefinite (Screen On)', icon: Coffee },
            { title: 'Keyboard Manager', desc: '3 active remappings', icon: Keyboard },
            { title: 'Clipboard History', desc: '42 items in database', icon: Clipboard },
          ].map((feat, i) => (
            <Card key={i} className="hover:bg-white/5 transition-all cursor-pointer">
               <div className="p-5 flex items-center gap-4">
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[#5fb2f2]">
                    <feat.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{feat.title}</h4>
                    <p className="text-[11px] text-slate-400">{feat.desc}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#52c41a]"></div>
               </div>
            </Card>
          ))}
       </div>
    </section>

    <Card className="info-bar p-8 border-none relative overflow-hidden">
       <div className="relative z-10 space-y-4">
          <h3 className="text-2xl font-bold">Runner v0.81.4 Build Stable</h3>
          <p className="text-sm text-slate-400 max-w-xl">
             The PowerSuite core runner handles system-wide events and provides the glue for all utility modules. 
             It is currently communicating with this UI via the PowerSuite_Settings named pipe.
          </p>
          <div className="flex gap-4 pt-2">
             <button className="text-[11px] font-bold uppercase tracking-widest border border-white/10 px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Restart Core</button>
             <button className="text-[11px] font-bold uppercase tracking-widest text-[#5fb2f2] hover:underline">View Runner Logs</button>
          </div>
       </div>
       <Rocket className="absolute -right-8 -bottom-8 w-48 h-48 text-white opacity-5 rotate-12" />
    </Card>
  </div>
);

const FancyZonesScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-[40px] font-semibold leading-tight mb-2">FancyZones</h1>
        <p className="text-slate-400 text-sm">Create window layouts to help make multi-tasking easy.</p>
      </div>
      <div className="flex items-center gap-3 bg-surface-container-high p-3 rounded-xl border border-white/5">
        <span className="text-xs font-semibold">Enable FancyZones</span>
        <Switch checked={true} />
      </div>
    </header>

    <div className="info-bar p-4 rounded-xl flex items-center gap-3">
      <Info size={18} className="text-[#5fb2f2]" />
      <span className="text-xs font-medium">FancyZones detects your monitor configuration automatically. Click "Edit Layouts" to customize zones for each display.</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2">
        <Card className="h-full">
          <div className="p-6 h-full flex flex-col">
            <h3 className="font-bold mb-4">Active Layout Preview</h3>
            <div className="flex-1 bg-black/40 rounded-xl border border-white/10 p-6 flex items-center justify-center relative">
               <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full h-full">
                  <div className="bg-[#5fb2f2]/10 border-2 border-dashed border-[#5fb2f2]/40 rounded-xl col-span-2 row-span-2 flex items-center justify-center">
                    <span className="text-[10px] text-[#5fb2f2] font-bold uppercase tracking-widest">Main Zone</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Side B</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Side A</span>
                  </div>
               </div>
            </div>
            <button className="mt-6 w-full py-3 bg-[#5fb2f2] text-black font-bold rounded-lg hover:brightness-110 transition-all">
              Launch Layout Editor
            </button>
          </div>
        </Card>
      </div>
      <div className="space-y-4">
         <Card>
           <div className="p-4 space-y-4">
             <h4 className="text-sm font-bold">Zone Behavior</h4>
             <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Shift key activation</span>
                  <Switch checked={true} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Override Win+Arrow</span>
                  <Switch checked={false} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Relative sizing</span>
                  <Switch checked={true} />
                </div>
             </div>
           </div>
         </Card>
         <Card className="info-bar border-white/10">
           <div className="p-4">
             <h4 className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60">System Registry</h4>
             <p className="text-[10px] text-slate-300">Hotkeys: Win+Shift+Z to edit, Win+Enter to snap.</p>
           </div>
         </Card>
      </div>
    </div>
  </div>
);

const AwakeScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-[40px] font-semibold leading-tight mb-2">Power Awake</h1>
        <p className="text-slate-400 text-sm">Keep your computer awake on demand without messing with your system power plan.</p>
      </div>
      <Coffee size={40} className="text-[#5fb2f2] opacity-20" />
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="info-bar">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-white/10 rounded-xl text-[#5fb2f2]">
                  <Power size={24} />
               </div>
               <div>
                 <h3 className="font-bold">Enable Awake</h3>
                 <p className="text-xs text-slate-300">Override system sleep settings</p>
               </div>
            </div>
            <Switch checked={true} />
          </div>
          
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#5fb2f2]">Activity Mode</h4>
            <div className="grid grid-cols-1 gap-2">
              {['Passive (Follow plan)', 'Indefinite', 'Timed (2 hours)', 'Timed (User defined)'].map((mode, i) => (
                <button key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${i === 1 ? 'bg-[#5fb2f2]/20 border-[#5fb2f2] text-white' : 'bg-surface-container border-white/5 hover:bg-white/5 text-slate-400'}`}>
                  <span className="text-sm font-semibold">{mode}</span>
                  {i === 1 && <div className="w-2 h-2 rounded-full bg-[#5fb2f2] shadow-[0_0_10px_#5fb2f2]"></div>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <div className="p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Monitor size={18} className="text-orange-400" /> Display Control
            </h3>
            <div className="flex items-center justify-between p-4 bg-surface-container-high rounded-xl">
               <span className="text-sm font-medium">Keep screen on</span>
               <Switch checked={true} />
            </div>
            <p className="mt-4 text-[10px] text-slate-500 leading-relaxed">
              When enabled, your monitor will stay active even if you are not interacting with the computer. Useful for long downloads or monitoring processes.
            </p>
          </div>
        </Card>

        <div className="p-6 border border-dashed border-white/10 rounded-2xl flex flex-col items-center text-center">
           <Activity size={32} className="text-slate-600 mb-3" />
           <h4 className="text-sm font-bold text-slate-400">Current Status: Awake</h4>
           <p className="text-[10px] text-slate-600">Managing power requests for 14m 22s</p>
        </div>
      </div>
    </div>
  </div>
);

const ImageResizerScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header>
      <h1 className="text-[40px] font-semibold leading-tight mb-2">Image Resizer</h1>
      <p className="text-slate-400 text-sm">Resize images instantly from your File Explorer right-click menu.</p>
    </header>

    <div className="info-bar p-6 rounded-2xl flex items-center gap-6">
       <div className="p-4 bg-black/20 rounded-xl">
          <Maximize size={40} className="text-[#5fb2f2]" />
       </div>
       <div>
         <h3 className="text-lg font-bold">Extension Ready</h3>
         <p className="text-xs text-slate-300">The PowerSuite Image Resizer is active and registered with the Windows Shell. Simply select one or more images in Explorer and right-click to find the 'Resize pictures' option.</p>
       </div>
    </div>

    <section className="space-y-4">
      <h3 className="text-lg font-semibold px-1">Presets</h3>
      <Card>
        <div className="divide-y divide-white/5">
          {[
            { name: 'Small', w: 854, h: 480, fit: 'Fit' },
            { name: 'Medium', w: 1366, h: 768, fit: 'Fit' },
            { name: 'Large', w: 1920, h: 1080, fit: 'Fit' },
            { name: 'Phone', w: 320, h: 568, fit: 'Fill' },
          ].map((preset, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-slate-400">
                    <Box size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{preset.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono">{preset.w} × {preset.h} px ({preset.fit})</p>
                  </div>
               </div>
               <div className="flex gap-2">
                 <button className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Settings size={14} className="text-slate-400" /></button>
                 <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"><Trash2 size={14} className="text-slate-400 hover:text-red-400" /></button>
               </div>
            </div>
          ))}
          <button className="w-full py-4 text-xs font-bold text-[#5fb2f2] hover:bg-[#5fb2f2]/5 uppercase tracking-widest transition-all">
            + Add New Preset
          </button>
        </div>
      </Card>
    </section>

    <Card>
      <div className="p-6 space-y-6">
        <h3 className="font-bold">Encoding Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-xs text-slate-400">JPEG Quality Level</span>
               <span className="text-xs font-bold text-[#5fb2f2]">90%</span>
             </div>
             <input type="range" className="w-full accent-[#5fb2f2]" defaultValue={90} />
             <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-400">TIFF Compression</span>
                <select className="bg-surface-container-highest text-[10px] rounded px-2 py-1 outline-none border border-white/10">
                  <option>LZW</option>
                  <option>CCITT3</option>
                  <option>RLE</option>
                </select>
             </div>
           </div>
           <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">PNG Interlacing</span>
                <Switch checked={false} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Fallback to BMP</span>
                <Switch checked={true} />
              </div>
           </div>
        </div>
      </div>
    </Card>
  </div>
);

const ScreenRulerScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-[40px] font-semibold leading-tight mb-2">Screen Ruler</h1>
        <p className="text-slate-400 text-sm">Measure screen objects quickly in pixels based on image edge detection.</p>
      </div>
      <Ruler size={40} className="text-[#5fb2f2] opacity-20" />
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="border-sky-500/30">
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-[#5fb2f2]/10 rounded-full flex items-center justify-center text-[#5fb2f2] mb-6">
            <Maximize size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Bounds Tool</h3>
          <p className="text-xs text-slate-400 mb-6">Draw a rectangle anywhere on screen to measure its width and height instantly.</p>
          <button className="px-8 py-3 bg-[#5fb2f2] text-black font-bold rounded-xl hover:brightness-110">
            Activate Ruler (Win+Shift+M)
          </button>
        </div>
      </Card>

      <Card>
        <div className="p-8">
          <h3 className="font-bold mb-6">Ruler Styles</h3>
          <div className="space-y-4">
            {['Crosshair', 'Horizontal', 'Vertical', 'Box'].map((style, i) => (
              <div key={i} className={`p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${i === 3 ? 'bg-white/10 border-white/20' : 'bg-surface-container border-white/5 hover:bg-white/5'}`}>
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-[#5fb2f2]"></div>
                   <span className="text-sm font-semibold">{style}</span>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-white/20"></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>

    <Card className="info-bar">
      <div className="p-6">
        <h4 className="text-sm font-bold mb-4">Measurement Engine</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="space-y-1">
             <span className="text-[10px] uppercase font-bold text-slate-500">Edge Sensitivity</span>
             <p className="text-sm">High (Adaptive)</p>
           </div>
           <div className="space-y-1">
             <span className="text-[10px] uppercase font-bold text-slate-500">Measurement Unit</span>
             <p className="text-sm">Pixels (px)</p>
           </div>
           <div className="space-y-1">
             <span className="text-[10px] uppercase font-bold text-slate-500">Sync Pipeline</span>
             <p className="text-sm">Enabled (async)</p>
           </div>
        </div>
      </div>
    </Card>
  </div>
);

const OnboardingModal = ({ onComplete }: { onComplete: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="max-w-2xl w-full bg-surface-container-high rounded-[32px] border border-white/10 overflow-hidden shadow-2xl"
    >
      <div className="relative aspect-video bg-[#34424d] flex flex-col items-center justify-center overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-[#5fb2f2]/20 to-transparent"></div>
         <Rocket size={80} className="text-[#5fb2f2] drop-shadow-[0_0_30px_rgba(95,178,242,0.5)] mb-6" />
         <h2 className="text-3xl font-bold text-white relative z-10">Welcome to PowerSuite</h2>
         <p className="text-[#5fb2f2] font-mono text-sm relative z-10">Powering your Windows experience Since 2024</p>
      </div>
      <div className="p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
             <div className="shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#5fb2f2]">
                <Activity size={20} />
             </div>
             <div>
               <h4 className="font-bold text-sm">Background Runner</h4>
               <p className="text-[10px] text-slate-400">PowerSuite runs quietly in the tray, orchestrating your tools and hotkeys globally.</p>
             </div>
          </div>
          <div className="flex gap-4">
             <div className="shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-orange-400">
                <Box size={20} />
             </div>
             <div>
               <h4 className="font-bold text-sm">Modular Core</h4>
               <p className="text-[10px] text-slate-400">Every utility is a standalone module. Enable only what you need to save system resources.</p>
             </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
           <div className="flex gap-1">
             <div className="w-8 h-1.5 rounded-full bg-[#5fb2f2]"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
           </div>
           <button onClick={onComplete} className="px-10 py-3 bg-[#5fb2f2] text-black font-bold rounded-xl hover:brightness-110 transition-all">
             Let's Go
           </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const KeyboardManagerScreen = () => (
  <div className="space-y-8">
    <header>
      <h1 className="text-[40px] font-semibold leading-tight mb-2">Keyboard Manager</h1>
      <p className="text-slate-400 text-sm max-w-2xl">
        Reconfigure your keyboard by remapping keys and shortcuts. These changes are applied globally and take effect immediately.
      </p>
    </header>

    <div className="bg-red-400/10 border border-red-500/30 rounded-lg p-4 flex items-start gap-4">
      <AlertTriangle className="text-red-400" size={20} />
      <div className="flex-1">
        <h4 className="text-red-400 font-semibold text-sm mb-1">Shortcut Conflict Detected</h4>
        <p className="text-slate-300 text-xs">
          The shortcut <kbd className="bg-surface-container-highest px-1.5 py-0.5 rounded font-mono text-[10px] border border-white/10">Win + L</kbd> is currently mapped to 'System Lock' and cannot be overridden by Keyboard Manager. Please select a different combination.
        </p>
      </div>
      <button className="text-slate-500 hover:text-white"><X size={18} /></button>
    </div>

    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Keyboard className="text-sky-400" size={20} />
          <h2 className="text-lg font-semibold">Remap Key</h2>
        </div>
        <button className="bg-sky-500 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-sky-400 flex items-center gap-2">
          <Plus size={14} /> Add new
        </button>
      </div>
      <Card>
        <div className="grid grid-cols-12 text-[11px] font-medium uppercase text-slate-500 tracking-wider bg-surface-container-high px-4 py-2 border-b border-white/5">
          <div className="col-span-5">Original Key</div>
          <div className="col-span-1"></div>
          <div className="col-span-5">Mapped To</div>
          <div className="col-span-1"></div>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { from: "Caps Lock", to: "Escape", color: "text-sky-400" },
            { from: "Right Alt", to: "Apps", color: "text-orange-400" },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-12 px-4 py-4 items-center">
              <div className="col-span-5">
                <kbd className="px-2 py-1 bg-surface-container-highest border border-white/10 rounded font-mono text-sm text-sky-400">{row.from}</kbd>
              </div>
              <div className="col-span-1 flex justify-center text-slate-500">
                <ArrowRight size={16} />
              </div>
              <div className="col-span-5">
                <kbd className="px-2 py-1 bg-surface-container-highest border border-white/10 rounded font-mono text-sm text-orange-400">{row.to}</kbd>
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>

    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Rocket className="text-sky-400" size={20} />
          <h2 className="text-lg font-semibold">Remap Shortcut</h2>
        </div>
        <button className="bg-sky-500 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-sky-400 flex items-center gap-2">
          <Plus size={14} /> Add new
        </button>
      </div>
      <Card>
        <div className="grid grid-cols-12 text-[11px] font-medium uppercase text-slate-500 tracking-wider bg-surface-container-high px-4 py-2 border-b border-white/5">
          <div className="col-span-5">Original Shortcut</div>
          <div className="col-span-1"></div>
          <div className="col-span-5">Action / Shortcut</div>
          <div className="col-span-1"></div>
        </div>
        <div className="divide-y divide-white/5">
          <div className="grid grid-cols-12 px-4 py-4 items-center">
            <div className="col-span-5 flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 bg-surface-container-highest border border-white/10 rounded font-mono text-sm">Win</kbd>
              <span className="text-slate-500 text-sm">+</span>
              <kbd className="px-1.5 py-0.5 bg-surface-container-highest border border-white/10 rounded font-mono text-sm">C</kbd>
            </div>
            <div className="col-span-1 flex justify-center text-slate-500">
              <ArrowRight size={16} />
            </div>
            <div className="col-span-5 flex items-center gap-2 text-sky-400">
              <Calculator size={14} />
              <span className="text-sm">Launch Calculator</span>
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-12 px-4 py-4 items-center bg-red-400/5">
            <div className="col-span-5 flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 bg-surface-container-highest border border-red-500/20 rounded font-mono text-sm text-red-400">Win</kbd>
              <span className="text-slate-500 text-sm">+</span>
              <kbd className="px-1.5 py-0.5 bg-surface-container-highest border border-red-500/20 rounded font-mono text-sm text-red-400">L</kbd>
              <AlertTriangle size={12} className="text-red-400 ml-1" />
            </div>
            <div className="col-span-1 flex justify-center text-slate-500">
              <ArrowRight size={16} />
            </div>
            <div className="col-span-5 text-slate-500 italic text-sm">
              Remapping failed (System Reserved)
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
        </div>
      </Card>
    </section>

    <div className="grid grid-cols-2 gap-6">
      <div className="bg-surface-container p-6 rounded-xl border border-white/5 hover:border-sky-500/30 transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded bg-sky-500/10 flex items-center justify-center text-sky-400">
            <Rocket size={18} />
          </div>
          <ChevronRight size={18} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
        </div>
        <h3 className="font-semibold mb-2">Game Mode Auto-Toggle</h3>
        <p className="text-xs text-slate-400">Disable remaps automatically when a full-screen game is detected to prevent input lag.</p>
      </div>
      <div className="bg-surface-container p-6 rounded-xl border border-white/5 hover:border-orange-500/30 transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded bg-orange-500/10 flex items-center justify-center text-orange-400">
            <Clipboard size={18} />
          </div>
          <ChevronRight size={18} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
        </div>
        <h3 className="font-semibold mb-2">Export Configuration</h3>
        <p className="text-xs text-slate-400">Save your keyboard remaps to a .ptconfig file to share or use on another machine.</p>
      </div>
    </div>
  </div>
);

const WindowManagementScreen = () => (
  <div className="space-y-8">
    <header className="flex justify-between items-start">
      <div>
        <h1 className="text-[40px] font-semibold leading-tight mb-2">Window Grid Snapper</h1>
        <p className="text-slate-400 text-sm">Create window layouts to help make multi-tasking easy.</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-400">Enable Grid Snapper</span>
        <Switch checked={true} />
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-surface-container-low rounded-xl p-6 border border-white/5">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-semibold">Active Layout</h3>
            <p className="text-slate-400 text-xs">2x2 Balanced Grid</p>
          </div>
          <button className="bg-sky-500/20 text-sky-400 px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-sky-500/30 flex items-center gap-2 border border-sky-500/30">
            <FileSignature size={14} /> Edit Layouts
          </button>
        </div>
        <div className="aspect-video bg-black/40 rounded-xl border border-white/10 p-4 relative group overflow-hidden">
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-full">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-sky-500/10 border-2 border-dashed border-sky-500/30 rounded-lg flex items-center justify-center group-hover:bg-sky-500/20 transition-all">
                <Maximize2 size={24} className="text-sky-500/40" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="bg-surface-container rounded-t-xl p-5 border border-white/5">
          <h3 className="font-semibold text-sm mb-4">Appearance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-400">Zone Opacity</span>
                <span className="text-sky-400 font-semibold">65%</span>
              </div>
              <input type="range" className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-sky-500" defaultValue={65} />
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-2">Highlight Color</span>
              <div className="flex items-center gap-3 p-2 bg-surface-container-low rounded border border-white/10">
                <div className="w-8 h-8 rounded bg-[#5fb2f2] border border-white/20"></div>
                <span className="font-mono text-xs text-slate-300">#5FB2F2</span>
                <Pipette size={14} className="ml-auto text-slate-400 cursor-pointer hover:text-white" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-surface-container rounded-b-xl p-5 border border-white/5 flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold">Flash Zones</h4>
            <p className="text-[10px] text-slate-400">Show zones when dragging</p>
          </div>
          <Switch checked={false} />
        </div>
      </div>
    </div>

    <section>
      <div className="flex items-center gap-2 mb-4">
        <Settings size={18} className="text-sky-400" />
        <h3 className="font-semibold">Behavior</h3>
      </div>
      <Card>
        <div className="divide-y divide-white/5">
          {[
            { icon: Grid, title: "Move windows between zones", desc: "Allow switching active window to adjacent zones using shortcuts", checked: true },
            { icon: Maximize2, title: "Keep windows in their zones", desc: "Attempt to restore windows to their last known zone on launch", checked: false },
          ].map((item, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded bg-surface-container-highest text-slate-400"><item.icon size={18} /></div>
                <div>
                  <h4 className="text-sm font-semibold">{item.title}</h4>
                  <p className="text-[10px] text-slate-400">{item.desc}</p>
                </div>
              </div>
              <Switch checked={item.checked} />
            </div>
          ))}
          <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded bg-surface-container-highest text-slate-400"><MousePointer2 size={18} /></div>
              <div>
                <h4 className="text-sm font-semibold">Mouse primary activation</h4>
                <p className="text-[10px] text-slate-400">Activation method: Hold Shift key while dragging</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Card>
    </section>

    <div className="bg-sky-500/5 border border-sky-500/20 rounded-lg p-4 flex gap-4">
      <Info size={18} className="text-sky-500 shrink-0" />
      <div>
        <h5 className="text-sky-500 font-bold text-xs mb-1 uppercase tracking-wider">Quick Tip</h5>
        <p className="text-xs text-slate-400">
          Press <kbd className="px-1.5 py-0.5 rounded bg-surface-container-highest border border-white/10 font-mono text-[10px]">Win + Shift + Z</kbd> to quickly toggle the zone editor on your active monitor.
        </p>
      </div>
    </div>
  </div>
);

const LauncherScreen = () => (
  <div className="space-y-8">
    <header>
      <h1 className="text-[40px] font-semibold leading-tight mb-2">Power Launcher</h1>
      <p className="text-slate-400 text-sm max-w-2xl">A quick-start utility for power users. Search for files, applications, and processes instantly with a minimalist command interface.</p>
    </header>

    <div className="relative group max-w-2xl mx-auto">
      <div className="absolute inset-0 bg-sky-500/10 blur-3xl -z-10 rounded-full opacity-50"></div>
      <div className="bg-surface-container rounded-xl overflow-hidden shadow-2xl p-8 flex flex-col items-center justify-center min-h-[300px] border border-white/5">
        <div className="w-full max-w-md bg-surface-container-highest rounded-lg shadow-2xl border border-white/10 p-4 space-y-3">
          <div className="flex items-center gap-3 text-sky-500">
            <Search size={22} />
            <span className="text-sm text-slate-500">Search for apps, files, and more...</span>
          </div>
          <div className="h-px bg-white/5 w-full"></div>
          <div className="space-y-1">
            <div className="flex items-center gap-3 p-2 bg-sky-500/10 rounded border-l-2 border-sky-500">
              <Terminal size={14} className="text-sky-500" />
              <span className="text-sm">Windows Terminal</span>
              <span className="ml-auto text-[10px] text-slate-500">Alt+T</span>
            </div>
            <div className="flex items-center gap-3 p-2 hover:bg-white/5 rounded transition-colors">
              <FileSignature size={14} className="text-slate-400" />
              <span className="text-sm">project_specs.docx</span>
              <span className="ml-auto text-[10px] text-slate-500">Documents</span>
            </div>
          </div>
        </div>
        <p className="mt-6 text-[10px] text-slate-500 italic">Live Preview: Current visual style of the command palette</p>
      </div>
    </div>

    <section>
      <h2 className="text-lg font-semibold mb-4">General Settings</h2>
      <Card>
        <div className="divide-y divide-white/5">
          <div className="p-4 flex items-center justify-between hover:bg-white/5">
            <div>
              <h4 className="text-sm font-semibold">Activation Shortcut</h4>
              <p className="text-[10px] text-slate-400">The keyboard combination to toggle the launcher</p>
            </div>
            <div className="flex items-center gap-2">
              <input readOnly className="bg-surface-container-highest border-none rounded px-3 py-1.5 text-xs text-sky-400 font-mono w-32 text-center" value="Alt + Space" />
              <button className="p-1.5 hover:bg-white/10 rounded transition-colors"><FileSignature size={14} /></button>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between hover:bg-white/5">
            <div>
              <h4 className="text-sm font-semibold">Maximum results</h4>
              <p className="text-[10px] text-slate-400">Number of suggestions shown in the dropdown</p>
            </div>
            <input type="number" className="bg-surface-container-highest border-none rounded px-3 py-1.5 text-xs w-20 text-center" defaultValue={5} />
          </div>
          <div className="p-4 flex items-center justify-between hover:bg-white/5">
            <div>
              <h4 className="text-sm font-semibold">Clear history</h4>
              <p className="text-[10px] text-slate-400">Reset frequently used apps and search patterns</p>
            </div>
            <button className="bg-surface-container-high text-xs px-4 py-1.5 rounded-lg border border-white/5 hover:bg-white/10">Clear history</button>
          </div>
        </div>
      </Card>
    </section>

    <section>
      <h2 className="text-lg font-semibold mb-4">Enabled Plugins</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { icon: Languages, title: "Web Search", desc: "Search the internet directly", checked: true, color: "text-sky-400", bg: "bg-sky-500/10" },
          { icon: FolderOpen, title: "Files", desc: "Index and search local files", checked: true, color: "text-orange-400", bg: "bg-orange-500/10" },
          { icon: Calculator, title: "Calculator", desc: "Solve math expressions", checked: true, color: "text-slate-200", bg: "bg-white/10" },
          { icon: Terminal, title: "Shell", desc: "Run terminal commands", checked: false, color: "text-red-400", bg: "bg-red-500/10" },
        ].map((plugin, i) => (
          <div key={i} className="p-4 rounded-xl border border-white/5 bg-surface-container hover:bg-surface-container-high transition-colors flex items-start justify-between">
            <div className="flex gap-4">
              <div className={`${plugin.bg} p-2 rounded-lg ${plugin.color}`}>
                <plugin.icon size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{plugin.title}</span>
                <span className="text-[10px] text-slate-500 line-clamp-1">{plugin.desc}</span>
              </div>
            </div>
            <Switch checked={plugin.checked} />
          </div>
        ))}
      </div>
    </section>
  </div>
);

const FileRenamerScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header className="flex items-center gap-6 mb-8">
      <div className="p-4 bg-[#5fb2f2]/10 rounded-2xl border border-[#5fb2f2]/20 shadow-lg">
        <FileSignature size={48} className="text-[#5fb2f2]" />
      </div>
      <div>
        <h1 className="text-3xl font-bold mb-1">PowerRename</h1>
        <p className="text-slate-400 text-sm max-w-2xl">A Windows Shell extension for bulk renaming, searching and replacing file names using simple search or regular expressions.</p>
      </div>
    </header>

    <div className="info-bar p-4 rounded-xl flex items-center justify-between border-none">
       <div className="flex items-center gap-3">
         <Shield size={18} className="text-[#5fb2f2]" />
         <span className="text-xs font-medium">Shell Extension correctly registered. Logs at %LOCALAPPDATA%\PowerSuite\Logs\PowerRename.log</span>
       </div>
       <button className="text-[10px] font-bold uppercase tracking-widest hover:underline text-[#5fb2f2]">Restart Service</button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <div className="p-6">
          <h3 className="font-bold mb-4">Rename Settings</h3>
          <div className="space-y-4">
             {[
               { title: "Regex Support", desc: "Use .NET regex patterns", checked: true },
               { title: "Case Sensitive", desc: "Match casing exactly", checked: false },
               { title: "Match All", desc: "Find all instances in string", checked: true },
               { title: "Format to PascalCase", desc: "Auto-format result to PascalCase", checked: false },
             ].map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div>
                   <h4 className="text-xs font-bold">{item.title}</h4>
                   <p className="text-[9px] text-slate-500">{item.desc}</p>
                 </div>
                 <Switch checked={item.checked} />
               </div>
             ))}
          </div>
        </div>
      </Card>

      <Card className="info-bar border-white/10">
        <div className="p-6">
          <h3 className="font-bold mb-4">File List Interaction</h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-xs text-slate-300">Show icons in list</span>
               <Switch checked={true} />
             </div>
             <div className="flex items-center justify-between">
               <span className="text-xs text-slate-300">Highlight changes</span>
               <Switch checked={true} />
             </div>
             <div className="pt-4">
               <span className="text-[10px] font-bold uppercase tracking-widest text-[#5fb2f2] block mb-2">Maximum Files</span>
               <input type="number" defaultValue={5000} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none font-mono" />
             </div>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

const UtilitiesScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header>
      <h1 className="text-[40px] font-semibold leading-tight mb-2">Color Picker</h1>
      <p className="text-slate-400 text-sm">System-wide color selection with support for multiple design formats.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <div className="p-6 space-y-6">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-[#5fb2f2]/10 rounded-lg text-[#5fb2f2]">
                    <Pipette size={20} />
                 </div>
                 <h3 className="font-bold">Enable Picker</h3>
              </div>
              <Switch checked={true} />
           </div>
           
           <div className="space-y-4 pt-4 border-t border-white/5">
             <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Pick Shortcut</h4>
             <div className="flex items-center justify-between p-4 bg-surface-container-high rounded-xl border border-white/5">
                <div className="flex gap-1.5 font-mono text-xs">
                  <span className="px-1.5 py-0.5 bg-black/40 rounded border border-white/10">Win</span>
                  <span className="opacity-50">+</span>
                  <span className="px-1.5 py-0.5 bg-black/40 rounded border border-white/10">Shift</span>
                  <span className="opacity-50">+</span>
                  <span className="px-1.5 py-0.5 bg-black/40 rounded border border-white/10">C</span>
                </div>
                <button className="text-[10px] font-bold text-[#5fb2f2] uppercase">Change</button>
             </div>
           </div>
        </div>
      </Card>

      <Card className="info-bar border-none shadow-2xl">
        <div className="p-6 flex flex-col items-center justify-center h-full min-h-[200px]">
           <div className="w-20 h-20 rounded-full border-4 border-white/20 shadow-2xl flex items-center justify-center text-white mb-4" style={{ backgroundColor: '#5fb2f2' }}>
              <Pipette size={32} />
           </div>
           <h3 className="text-2xl font-mono font-bold">#5FB2F2</h3>
           <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Sample Color</p>
        </div>
      </Card>
    </div>

    <section className="space-y-4">
      <h3 className="text-lg font-semibold px-1">Formats</h3>
      <Card>
        <div className="divide-y divide-white/5">
          {['HEX', 'RGB', 'CMYK', 'HSL', 'HSV'].map((format, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5">
               <div className="flex items-center gap-4">
                  <span className="w-10 text-xs font-bold text-slate-500">{format}</span>
                  <span className="text-xs font-mono opacity-80">{i === 0 ? '#5FB2F2' : 'Sample Value'}</span>
               </div>
               <Switch checked={i < 3} />
            </div>
          ))}
        </div>
      </Card>
    </section>
  </div>
);

const ClipboardHistoryScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-[40px] font-semibold leading-tight mb-2">Clipboard History</h1>
        <p className="text-slate-400 text-sm">Access and manage recently copied items across your system.</p>
      </div>
      <div className="flex gap-2">
         <button className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all">
            <Trash2 size={20} className="text-red-400" />
         </button>
         <button className="px-6 py-3 bg-[#5fb2f2] text-black font-bold rounded-xl hover:brightness-110 shadow-lg shadow-sky-500/20">
            Open Clipboard (Win+V)
         </button>
      </div>
    </header>

    <div className="info-bar p-4 rounded-xl flex items-center gap-3">
       <Shield size={18} className="text-[#5fb2f2]" />
       <span className="text-xs font-medium">Enhanced encryption is enabled for clipboard items containing passwords or sensitive patterns.</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { type: 'Text', val: 'https://ais-dev-powersuite.com', time: '12:45 PM' },
        { type: 'Image', val: 'screenshot_2024.png', time: '11:20 AM' },
        { type: 'Code', val: 'git commit -m "feat: WinUI 3"', time: '10:05 AM' },
        { type: 'Text', val: '#FF34424D', time: 'Yesterday' },
        { type: 'Link', val: 'PowerSuite-Documentation.pdf', time: 'Yesterday' },
      ].map((item, i) => (
        <Card key={i} className="group hover:border-[#5fb2f2]/30 transition-all cursor-pointer">
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center">
               <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.type}</span>
               <span className="text-[9px] text-slate-600 font-mono">{item.time}</span>
            </div>
            <div className="h-20 bg-black/20 rounded-lg p-3 font-mono text-xs text-slate-300 line-clamp-3 border border-white/5 group-hover:border-white/10 transition-colors">
              {item.val}
            </div>
            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"><Copy size={14} /></button>
               <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"><Share2 size={14} /></button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const SettingsScreen = () => (
  <div className="max-w-[1000px] mx-auto space-y-12">
    <header>
      <h1 className="text-[40px] font-semibold leading-tight mb-2">Advanced Settings</h1>
      <p className="text-slate-400 text-sm">Fine-tune the PowerSuite backend runner and module communication.</p>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
       <section className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-3">
             <Activity size={20} className="text-[#5fb2f2]" /> IPC Infrastructure
          </h3>
          <Card>
            <div className="divide-y divide-white/5">
               <div className="p-4 flex items-center justify-between">
                 <div>
                   <h4 className="text-sm font-bold">Named Pipes Async</h4>
                   <p className="text-[10px] text-slate-500">Enable high-performance messaging</p>
                 </div>
                 <Switch checked={true} />
               </div>
               <div className="p-4">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-2">Queue size</span>
                 <input type="range" className="w-full accent-[#5fb2f2]" defaultValue={64} />
               </div>
            </div>
          </Card>
       </section>

       <section className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-3">
             <Database size={20} className="text-orange-400" /> Storage & Persistence
          </h3>
          <Card>
            <div className="p-4 space-y-4">
               {[
                 { title: "JSON Compression", checked: false },
                 { title: "Auto-Backup (.bak)", checked: true },
                 { title: "Atomic Writes", checked: true },
               ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between">
                   <span className="text-xs font-bold">{item.title}</span>
                   <Switch checked={item.checked} />
                 </div>
               ))}
            </div>
          </Card>
       </section>
    </div>
    
    <section className="space-y-6">
       <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-3">
             <Code size={20} className="text-emerald-400" /> Module Execution
          </h3>
          <button className="text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest">Reload all DLLs</button>
       </div>
       <Card>
          <div className="divide-y divide-white/5">
             {[
               { id: 'fancyzones.dll', status: 'LOADED', color: 'text-emerald-400' },
               { id: 'keyboard.dll', status: 'LOADED', color: 'text-emerald-400' },
               { id: 'launcher.dll', status: 'LOADED', color: 'text-emerald-400' },
               { id: 'semantic_stub.dll', status: 'STUBBED', color: 'text-amber-400' },
               { id: 'experimental.dll', status: 'FAILED', color: 'text-red-400' },
             ].map((dll, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                   <span className="text-[11px] font-mono font-bold opacity-80">{dll.id}</span>
                   <span className={`text-[9px] font-bold px-2 py-0.5 rounded border border-white/5 ${dll.color} bg-white/5`}>{dll.status}</span>
                </div>
             ))}
          </div>
       </Card>
    </section>

    <div className="pt-10 flex flex-col items-center">
       <button className="bg-red-500/10 text-red-500 border border-red-500/20 px-8 py-3 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest">
          Factory Reset PowerSuite
       </button>
       <p className="mt-4 text-[10px] text-slate-500">This will wipe all module configurations in %LOCALAPPDATA%</p>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('DASHBOARD');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [runnerStatus, setRunnerStatus] = useState<'IDLE' | 'BUSY' | 'ALERT'>('IDLE');
  const [logs, setLogs] = useState<string[]>(['[09:00:01] PowerSuite Runner initialized', '[09:00:02] Pipe server started on \\\\.\\pipe\\PowerSuite_Settings']);

  useEffect(() => {
    // Check if first run
    const isFirstRun = !localStorage.getItem('powersuite_onboarded');
    if (isFirstRun) {
      setShowOnboarding(true);
    }

    // Simulate Runner heartbeat
    const interval = setInterval(() => {
      setRunnerStatus(prev => prev === 'IDLE' ? 'BUSY' : 'IDLE');
      setTimeout(() => setRunnerStatus('IDLE'), 1000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem('powersuite_onboarded', 'true');
    setShowOnboarding(false);
  };

  const filteredNavItems = useMemo(() => {
    return NAV_ITEMS.filter(item => 
      item.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'DASHBOARD': return <DashboardScreen />;
      case 'FANCY_ZONES': return <FancyZonesScreen />;
      case 'KEYBOARD': return <KeyboardManagerScreen />;
      case 'LAUNCHER': return <LauncherScreen />;
      case 'FILE_RENAMER': return <FileRenamerScreen />;
      case 'COLOR_PICKER': return <UtilitiesScreen />;
      case 'CLIPBOARD': return <ClipboardHistoryScreen />;
      case 'AWAKE': return <AwakeScreen />;
      case 'IMAGE_RESIZER': return <ImageResizerScreen />;
      case 'SCREEN_RULER': return <ScreenRulerScreen />;
      case 'SETTINGS': return <SettingsScreen />;
      default: return <DashboardScreen />;
    }
  };

  return (
    <div className="flex h-screen bg-surface selection:bg-[#5fb2f2] selection:text-black">
      <AnimatePresence>
        {showOnboarding && <OnboardingModal onComplete={completeOnboarding} />}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="w-72 mica-effect border-r border-white/5 flex flex-col z-20">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5fb2f2] to-[#34424d] flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Rocket size={18} className="text-white" />
            </div>
            <div>
               <h1 className="text-sm font-bold tracking-tight">PowerSuite</h1>
               <span className="text-[10px] text-slate-500 font-mono tracking-tighter">WinUI 3 (Stable v1.6)</span>
            </div>
          </div>
          
          <div className="relative mb-6 group">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#5fb2f2] transition-colors" />
            <input 
              type="text" 
              placeholder="Search settings..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/5 focus:border-[#5fb2f2]/30 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none transition-all"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto custom-scrollbar pb-8">
          {(['System', 'Utilities', 'Configure'] as const).map(category => {
            const items = filteredNavItems.filter(item => item.category === category);
            if (items.length === 0) return null;
            
            return (
              <div key={category} className="mb-6">
                <h3 className="px-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{category}</h3>
                <div className="space-y-0.5">
                  {items.map(item => (
                    <SidebarItem 
                      key={item.id}
                      icon={item.icon}
                      label={item.label}
                      active={activeScreen === item.id}
                      onClick={() => setActiveScreen(item.id)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5">
           <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Background Runner</span>
              <div className="flex items-center gap-1.5">
                <motion.div 
                  animate={{ scale: runnerStatus === 'BUSY' ? [1, 1.2, 1] : 1 }}
                  className={`w-2 h-2 rounded-full ${runnerStatus === 'IDLE' ? 'bg-emerald-500' : 'bg-[#5fb2f2] animate-pulse'}`} 
                />
                <span className="text-[9px] font-bold text-slate-400">IPC ACTIVE</span>
              </div>
           </div>
           <div className="bg-black/40 rounded-xl p-3 font-mono text-[9px] text-slate-500 h-20 overflow-hidden leading-relaxed border border-white/5 shadow-inner">
             <div className="animate-pulse mb-1 text-sky-500/50">C:\Users\PowerSuite\Runner.exe --id 8824</div>
             {logs.map((log, i) => <div key={i} className="truncate">{log}</div>)}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar relative">
        <header className="sticky top-0 z-10 mica-effect px-12 py-4 flex items-center justify-end gap-6 border-b border-white/5">
           <div className="flex items-center gap-2 text-slate-400 hover:text-white cursor-pointer transition-colors">
              <Bell size={18} />
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 ring-4 ring-red-400/20"></div>
           </div>
           <div className="h-6 w-px bg-white/5"></div>
           <div className="flex items-center gap-3 group cursor-pointer">
              <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">ms-power-runner</span>
              <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky" alt="Runner" />
              </div>
           </div>
        </header>

        <div className="px-12 py-10 pb-24">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {renderScreen()}
          </motion.div>
        </div>

        {/* Global Action Bar */}
        <div className="fixed bottom-8 right-8 flex gap-3 z-30">
          <button className="w-12 h-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all shadow-2xl">
            <HelpCircle size={22} />
          </button>
          <button className="px-6 h-12 bg-[#5fb2f2] text-black font-bold rounded-2xl flex items-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-sky-500/20">
            <Box size={20} />
            <span>Open Runner Shell</span>
          </button>
        </div>
      </main>
    </div>
  );
}
