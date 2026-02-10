import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs) {
    return twMerge(clsx(inputs))
}

export default function StatCard({ label, value, trend, type = 'success' }) {
    const isUp = trend?.startsWith('+')
    const isNeutral = trend === 'Reached' || trend?.startsWith('total')

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="glass-card p-6 flex flex-col justify-between"
        >
            <div>
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-500">{label}</span>
                    <div className={cn(
                        "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full",
                        isUp ? "bg-green-100 text-green-700" :
                            isNeutral ? "bg-slate-100 text-slate-600" : "bg-red-100 text-red-700"
                    )}>
                        {isUp ? <TrendingUp className="w-3 h-3" /> :
                            isNeutral ? <Minus className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {trend}
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
            </div>

            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '70%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={cn(
                        "h-full rounded-full",
                        type === 'success' ? "bg-primary-green" :
                            type === 'info' ? "bg-sky-500" : "bg-amber-500"
                    )}
                />
            </div>
        </motion.div>
    )
}
