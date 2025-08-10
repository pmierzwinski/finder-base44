import React, { useState, useEffect } from "react";
import { ScraperLog } from "@/entities/ScraperLog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const platformConfig = {
    youtube: "bg-red-50 text-red-600 border-red-200",
    dailymotion: "bg-blue-50 text-blue-600 border-blue-200",
    twitch: "bg-purple-50 text-purple-600 border-purple-200"
};

const statusConfig = {
    success: { icon: CheckCircle, color: "bg-green-50 text-green-700 border-green-200" },
    failed: { icon: XCircle, color: "bg-red-50 text-red-700 border-red-200" },
    running: { icon: Clock, color: "bg-yellow-50 text-yellow-700 border-yellow-200" }
};

export default function Logs() {
    const [logs, setLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        setIsLoading(true);
        try {
            const logEntries = await ScraperLog.list("-created_date", 50);
            setLogs(logEntries);
        } catch (error) {
            console.error("Error loading logs:", error);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50/30 p-8">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                <Activity className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-green-900 to-emerald-900 bg-clip-text text-transparent">
                                    Scraper Logs
                                </h1>
                                <p className="text-xl text-slate-600 mt-2">
                                    Monitor scraping activities and system performance
                                </p>
                            </div>
                        </div>

                        <Button
                            onClick={loadLogs}
                            disabled={isLoading}
                            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                        >
                            {isLoading ? (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                    Refreshing...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Refresh
                                </>
                            )}
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100 p-6">
                            <CardTitle className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                    <Activity className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900">Activity Log</h3>
                                    <p className="text-slate-600 text-sm">Recent scraper executions and results</p>
                                </div>
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="p-0">
                            {isLoading ? (
                                <div className="p-12 text-center">
                                    <RefreshCw className="w-12 h-12 text-gray-400 animate-spin mx-auto mb-4" />
                                    <p className="text-slate-500">Loading logs...</p>
                                </div>
                            ) : logs.length === 0 ? (
                                <div className="p-12 text-center">
                                    <Activity className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                                    <p className="text-slate-500 text-lg">No logs available</p>
                                    <p className="text-slate-400 text-sm mt-1">Run a scraper to see activity logs</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className="bg-gray-50">
                                                <TableHead>Platform</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Videos Scraped</TableHead>
                                                <TableHead>Execution Time</TableHead>
                                                <TableHead>Timestamp</TableHead>
                                                <TableHead>Details</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {logs.map((log, index) => {
                                                const StatusIcon = statusConfig[log.status]?.icon || Clock;
                                                return (
                                                    <TableRow
                                                        key={log.id}
                                                        className="hover:bg-gray-50/50 transition-colors"
                                                    >
                                                        <TableCell>
                                                            <Badge className={`${platformConfig[log.platform]} border px-3 py-1`}>
                                                                {log.platform?.charAt(0).toUpperCase() + log.platform?.slice(1)}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Badge className={`${statusConfig[log.status]?.color} border px-3 py-1 flex items-center gap-2 w-fit`}>
                                                                <StatusIcon className="w-3 h-3" />
                                                                {log.status?.charAt(0).toUpperCase() + log.status?.slice(1)}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                              <span className="font-medium">
                                {log.videos_scraped || 0}
                              </span>
                                                        </TableCell>
                                                        <TableCell>
                                                            {log.execution_time ? `${log.execution_time.toFixed(2)}s` : "-"}
                                                        </TableCell>
                                                        <TableCell>
                                                            {new Date(log.created_date).toLocaleString()}
                                                        </TableCell>
                                                        <TableCell>
                                                            {log.error_message ? (
                                                                <span className="text-red-600 text-sm">{log.error_message}</span>
                                                            ) : (
                                                                <span className="text-green-600 text-sm">Completed successfully</span>
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}