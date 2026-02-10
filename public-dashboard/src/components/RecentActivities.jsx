import React from 'react'
import { MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { recentActivities } from '../services/dataService'

export default function RecentActivities() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900">Recent Activities</h4>
                <button className="text-xs text-primary-green font-medium flex items-center gap-1 hover:underline">
                    View all <ArrowUpRight className="w-3 h-3" />
                </button>
            </div>

            <div className="space-y-4">
                {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex gap-4 group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors">
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 shadow-sm transition-transform group-hover:scale-105">
                            <img src={activity.image} alt={activity.user} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{activity.user}</p>
                            <p className="text-xs text-slate-600 mt-0.5">{activity.action}</p>
                            <div className="flex items-center gap-3 mt-2">
                                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                    <MapPin className="w-3 h-3" />
                                    {activity.location}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                    <Clock className="w-3 h-3" />
                                    {activity.time}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
