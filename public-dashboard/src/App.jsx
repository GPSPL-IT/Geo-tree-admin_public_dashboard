import React, { useState } from 'react'
import {
  LayoutDashboard,
  Map,
  Trees,
  Building2,
  Settings,
  Menu,
  X,
  Search,
  Bell,
  BarChart3,
  ChevronRight,
  Filter,
  Download
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Components
import StatCard from './components/StatCard'
import { ZoneBarChart, SpeciesPieChart, MonthlyProgressChart } from './components/PlantationCharts'
import RecentActivities from './components/RecentActivities'

// Services
import { mockStats } from './services/dataService'

// Utility for tailwind classes
function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <div className="relative hidden md:block group">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-green transition-colors" />
              <input
                type="text"
                placeholder="Search zones or species..."
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-primary-green/20 w-80 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-full relative transition-colors">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l pl-4 border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">Admin Official</p>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">Geo Tree Global</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#15803d] to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-green-900/10">
                GT
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-8">
            <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-[#15803d] bg-green-50 px-3 py-1 rounded-full w-fit mb-2">
                  <Trees className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Geo Tree</span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Plantation Overview</h1>
                <p className="text-slate-500 mt-1 max-w-lg">Monitoring the progress of the Geo Tree Global Plantation Initiative across various zones and departments.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#15803d] text-white rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors shadow-lg shadow-green-900/20">
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockStats.map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Main Chart Section */}
              <div className="lg:col-span-8 space-y-6">
                <div className="glass-card p-6 min-h-[400px]">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Regional Performance</h3>
                      <p className="text-xs text-slate-500">Distribution of trees planted across top performing zones</p>
                    </div>
                    <select className="text-xs font-semibold bg-slate-50 border-none rounded-lg px-3 py-1.5 focus:ring-0">
                      <option>Last 30 Days</option>
                      <option>Last 6 Months</option>
                      <option>This Year</option>
                    </select>
                  </div>
                  <ZoneBarChart />
                </div>

                <div className="glass-card p-6">
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-slate-900">Temporal Growth</h3>
                    <p className="text-xs text-slate-500">Monthly progression of tree plantation activities</p>
                  </div>
                  <MonthlyProgressChart />
                </div>
              </div>

              {/* Sidebar Info Section */}
              <div className="lg:col-span-4 space-y-6">
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Flora Mix</h3>
                  <p className="text-xs text-slate-500 mb-6">Percentage breakdown by tree species</p>
                  <SpeciesPieChart />
                </div>

                <div className="glass-card p-6">
                  <RecentActivities />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function Sidebar({ isOpen, setIsOpen }) {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', active: true },
    { icon: Map, label: 'Zone Wise' },
    { icon: Trees, label: 'Plant Species' },
    { icon: Building2, label: 'Departments' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed inset-0 bg-slate-900/40 z-20 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? 260 : 0,
          opacity: isOpen ? 1 : 0
        }}
        className={cn(
          "bg-slate-900 text-white flex flex-col h-full overflow-hidden transition-all duration-300 relative z-30",
          !isOpen && "lg:w-20 lg:opacity-100"
        )}
      >
        <div className="h-20 flex items-center px-6 gap-3 shrink-0">
          <div className="w-10 h-10 bg-primary-green rounded-xl flex items-center justify-center">
            <Trees className="w-6 h-6 text-white" />
          </div>
          <span className={cn("font-bold text-xl tracking-tight whitespace-nowrap", !isOpen && "hidden lg:block lg:opacity-0")}>
            GeoTree
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                item.active
                  ? "bg-primary-green text-white shadow-lg shadow-green-900/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", item.active ? "text-white" : "group-hover:scale-110 transition-transform")} />
              <span className={cn("font-medium", !isOpen && "lg:hidden")}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 bg-slate-800/50 m-4 rounded-2xl">
          <div className={cn("flex items-center gap-3", !isOpen && "justify-center")}>
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden">
              <img src="https://flagcdn.com/w80/in.png" alt="India" className="w-full h-full object-cover" />
            </div>
            {isOpen && (
              <div>
                <p className="text-xs font-semibold">Geo Tree Network</p>
                <p className="text-[10px] text-slate-400">Green Initiative</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  )
}
