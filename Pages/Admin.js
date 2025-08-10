import React, { useState } from "react";
import { Shield, AlertTriangle, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

import ScraperControl from "../components/admin/ScraperControl";
import CacheSettings from "../components/admin/CacheSettings";
import CustomScraperManager from "../components/admin/CustomScraperManager";

export default function Admin() {
    const [refreshKey, setRefreshKey] = useState(0);

    const handleScrapingComplete = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 p-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center shadow-lg">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-red-900 to-pink-900 bg-clip-text text-transparent">
                                Admin Panel
                            </h1>
                            <p className="text-xl text-slate-600 mt-2">
                                Manage video scrapers and data collection
                            </p>
                        </div>
                    </div>

                    <Alert className="border-amber-200 bg-amber-50">
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        <AlertDescription className="text-amber-800">
                            <strong>Important:</strong> This admin panel provides secure access to scraper controls.
                            Running scrapers will update the video database with the latest trending content.
                        </AlertDescription>
                    </Alert>
                </motion.div>

                <div className="space-y-8">
                    <div className="grid lg:grid-cols-5 gap-8">
                        <div className="lg:col-span-3 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <ScraperControl onScrapingComplete={handleScrapingComplete} />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                                    <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 p-6">
                                        <CardTitle className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                                <Info className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-slate-900">System Information</h3>
                                                <p className="text-slate-600 text-sm">Current system status and configuration</p>
                                            </div>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-4">
                                                <h4 className="font-semibold text-slate-900 text-lg">Scraper Configuration</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">Default Platforms:</span>
                                                        <span className="font-medium">YouTube, Dailymotion, Twitch</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">Videos per Platform:</span>
                                                        <span className="font-medium">Top 10</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">Update Frequency:</span>
                                                        <span className="font-medium">Manual</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <h4 className="font-semibold text-slate-900 text-lg">Data Storage</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">Database:</span>
                                                        <span className="font-medium">Managed Database</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">API Status:</span>
                                                        <span className="font-medium text-green-600">Active</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-600">Backup:</span>
                                                        <span className="font-medium text-green-600">Enabled</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                            >
                                <CacheSettings />
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                    >
                        <CustomScraperManager />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}