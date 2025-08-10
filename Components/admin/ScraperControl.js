
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";
import { VideoSource } from "@/entities/VideoSource";
import { ScraperLog } from "@/entities/ScraperLog";
import { CustomScraper } from "@/entities/CustomScraper";
import { motion } from "framer-motion";

export default function ScraperControl({ onScrapingComplete }) {
    const [isRunning, setIsRunning] = useState({});
    const [lastRun, setLastRun] = useState({});
    const [scrapers, setScrapers] = useState([]);

    useEffect(() => {
        loadScrapers();
    }, []);

    const loadScrapers = async () => {
        const data = await CustomScraper.filter({ is_active: true });
        setScrapers(data);
    };

    const generateMockVideoData = (platform, count = 10) => {
        const titles = {
            default: [
                "Amazing Compilation 2024", "Epic Moments", "Cooking Masterclass",
                "Travel Vlog: Hidden Gems", "Science Explained", "Music Video: Latest Hit",
                "Comedy Sketch", "DIY Home Improvement", "Documentary: Ocean Life", "Tech Review"
            ]
        };
        const channels = {
            default: ["ChannelPro", "CreatorHub", "StudioPlus", "GlobalMedia", "MakerSpace"]
        };

        return Array.from({ length: count }, (_, i) => ({
            platform: platform.platform_key,
            title: titles.default[i % titles.default.length] || `${platform.name} Video ${i + 1}`,
            thumbnail_url: `https://placehold.co/320x180/${platform.color_scheme.background.substring(1)}/${platform.color_scheme.primary.substring(1)}?text=${platform.name}`,
            video_url: `${platform.base_url}/watch?v=${Math.random().toString(36).substr(2, 9)}`,
            ranking_position: i + 1,
            view_count: `${Math.floor(Math.random() * 10000)}K views`,
            duration: `${Math.floor(Math.random() * 20) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            channel_name: channels.default[Math.floor(Math.random() * channels.default.length)],
            description: `A mock description for a top video from ${platform.name}. This content is generated for demonstration purposes.`,
            scraped_at: new Date().toISOString()
        }));
    };

    const runScraper = async (platform) => {
        const platformKey = platform.platform_key;
        setIsRunning(prev => ({ ...prev, [platformKey]: true }));
        const startTime = Date.now();

        try {
            const logEntry = await ScraperLog.create({
                platform: platformKey,
                status: "running",
                videos_scraped: 0
            });

            await new Promise(resolve => setTimeout(resolve, 2000));

            const mockVideos = generateMockVideoData(platform, 10);

            const existingVideos = await VideoSource.filter({ platform: platformKey });
            for (const video of existingVideos) {
                await VideoSource.delete(video.id);
            }

            for (const videoData of mockVideos) {
                await VideoSource.create(videoData);
            }

            const executionTime = (Date.now() - startTime) / 1000;
            await ScraperLog.update(logEntry.id, {
                status: "success",
                videos_scraped: mockVideos.length,
                execution_time: executionTime
            });

            setLastRun(prev => ({
                ...prev,
                [platformKey]: {
                    status: "success",
                    time: new Date(),
                    count: mockVideos.length
                }
            }));

            if (onScrapingComplete) {
                onScrapingComplete();
            }

        } catch (error) {
            await ScraperLog.create({
                platform: platformKey,
                status: "failed",
                error_message: error.message,
                execution_time: (Date.now() - startTime) / 1000
            });

            setLastRun(prev => ({
                ...prev,
                [platformKey]: {
                    status: "failed",
                    time: new Date(),
                    error: error.message
                }
            }));
        }

        setIsRunning(prev => ({ ...prev, [platformKey]: false }));
    };

    const runAllScrapers = async () => {
        for (const platform of scrapers) {
            await runScraper(platform);
        }
    };

    return (
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-100 p-6">
                <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg">
                            <RefreshCw className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900">Scraper Control</h3>
                            <p className="text-slate-600 text-sm">Manage video data collection</p>
                        </div>
                    </div>
                    <Button
                        onClick={runAllScrapers}
                        disabled={Object.values(isRunning).some(running => running)}
                        className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 shadow-lg"
                    >
                        <Play className="w-4 h-4 mr-2" />
                        Run All Scrapers
                    </Button>
                </CardTitle>
            </CardHeader>

            <CardContent className="p-6">
                <div className="grid gap-6">
                    {scrapers.map((platform, index) => (
                        <motion.div
                            key={platform.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                            <Card className="border border-gray-200 hover:shadow-md transition-all duration-300">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <Badge
                                                className="border px-3 py-2"
                                                style={{
                                                    backgroundColor: platform.color_scheme.background,
                                                    color: platform.color_scheme.primary,
                                                    borderColor: platform.color_scheme.secondary
                                                }}
                                            >
                                                {platform.name}
                                            </Badge>
                                            <div>
                                                {lastRun[platform.platform_key] && (
                                                    <div className="flex items-center gap-2 text-sm">
                                                        {lastRun[platform.platform_key].status === "success" ? (
                                                            <>
                                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                                <span className="text-green-700">
                                  Last run: {lastRun[platform.platform_key].count} videos scraped
                                </span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <AlertCircle className="w-4 h-4 text-red-500" />
                                                                <span className="text-red-700">
                                  Failed: {lastRun[platform.platform_key].error}
                                </span>
                                                            </>
                                                        )}
                                                        <span className="text-slate-500 ml-2">
                              {lastRun[platform.platform_key].time.toLocaleTimeString()}
                            </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <Button
                                            onClick={() => runScraper(platform)}
                                            disabled={isRunning[platform.platform_key]}
                                            variant="outline"
                                            className="hover:shadow-sm"
                                        >
                                            {isRunning[platform.platform_key] ? (
                                                <>
                                                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                                    Scraping...
                                                </>
                                            ) : (
                                                <>
                                                    <Play className="w-4 h-4 mr-2" />
                                                    Run Scraper
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
