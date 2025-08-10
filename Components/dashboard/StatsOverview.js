import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, TrendingUp, Clock, Database } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsOverview({ totalVideos, lastUpdate, platforms }) {
    const stats = [
        {
            title: "Total Videos",
            value: totalVideos,
            icon: Video,
            color: "from-blue-500 to-blue-600",
            bgColor: "bg-blue-50"
        },
        {
            title: "Active Platforms",
            value: platforms,
            icon: Database,
            color: "from-green-500 to-green-600",
            bgColor: "bg-green-50"
        },
        {
            title: "Trending Now",
            value: "Live",
            icon: TrendingUp,
            color: "from-purple-500 to-purple-600",
            bgColor: "bg-purple-50"
        },
        {
            title: "Last Updated",
            value: lastUpdate,
            icon: Clock,
            color: "from-orange-500 to-orange-600",
            bgColor: "bg-orange-50"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <Card className="overflow-hidden shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                        <CardHeader className={`${stat.bgColor} p-6`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-slate-600">{stat.title}</p>
                                    <CardTitle className="text-3xl font-bold mt-2 text-slate-900">
                                        {stat.value}
                                    </CardTitle>
                                </div>
                                <div className={`p-4 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                                    <stat.icon className="w-8 h-8 text-white" />
                                </div>
                            </div>
                        </CardHeader>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}