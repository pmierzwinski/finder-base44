
import React, { useState, useEffect } from "react";
import { VideoSource } from "@/entities/VideoSource";
import { SearchCache } from "@/entities/SearchCache";
import { SystemSetting } from "@/entities/SystemSetting";
import { CustomScraper } from "@/entities/CustomScraper";
import { InvokeLLM } from "@/integrations/Core";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

import StatsOverview from "../components/dashboard/StatsOverview";
import PlatformSection from "../components/dashboard/PlatformSection";
import SearchBar from "../components/dashboard/SearchBar";

export default function Dashboard() {
    const [topVideos, setTopVideos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState(null);

    const [activeScrapers, setActiveScrapers] = useState([]);

    // Define default platform configurations to match CustomScraper structure
    const defaultPlatformConfigs = [
        {
            id: "youtube-default",
            platform_key: "youtube",
            name: "YouTube",
            base_url: "https://www.youtube.com",
            is_active: true,
            color_scheme: {
                primary: "#FF0000", // Red
                secondary: "#CC0000", // Darker Red
                background: "#FFFFFF", // White
            },
        },
        {
            id: "dailymotion-default",
            platform_key: "dailymotion",
            name: "Dailymotion",
            base_url: "https://www.dailymotion.com",
            is_active: true,
            color_scheme: {
                primary: "#0066FF", // Blue
                secondary: "#0033CC", // Darker Blue
                background: "#FFFFFF", // White
            },
        },
        {
            id: "twitch-default",
            platform_key: "twitch",
            name: "Twitch",
            base_url: "https://www.twitch.tv",
            is_active: true,
            color_scheme: {
                primary: "#9146FF", // Purple
                secondary: "#6A0DAD", // Darker Purple
                background: "#FFFFFF", // White
            },
        },
    ];

    useEffect(() => {
        loadTopVideos();
        loadActiveScrapers();
    }, []);

    const loadTopVideos = async () => {
        setIsLoading(true);
        try {
            const allVideos = await VideoSource.list("-scraped_at", 100);
            setTopVideos(allVideos);
        } catch (error) {
            console.error("Error loading videos:", error);
        }
        setIsLoading(false);
    };

    const loadActiveScrapers = async () => {
        try {
            const customScrapers = await CustomScraper.filter({ is_active: true });
            // Combine default platforms with custom ones
            // Custom scrapers take precedence if they happen to have the same platform_key as a default
            const combinedScrapers = [...defaultPlatformConfigs];
            customScrapers.forEach(cs => {
                const index = combinedScrapers.findIndex(dc => dc.platform_key === cs.platform_key);
                if (index !== -1) {
                    combinedScrapers[index] = cs; // Replace default with custom config
                } else {
                    combinedScrapers.push(cs); // Add new custom config
                }
            });
            setActiveScrapers(combinedScrapers);
        } catch (error) {
            console.error("Error loading active scrapers:", error);
        }
    };

    const handleSearch = async (query) => {
        setSearchQuery(query);
        setIsSearching(true);
        setSearchError(null);
        setSearchResults(null);

        try {
            // Check cache first
            const cacheSettings = await SystemSetting.filter({ key: "cache_duration_minutes" });
            const cacheDurationMinutes = cacheSettings.length > 0 ? parseInt(cacheSettings[0].value, 10) : 60;

            const cachedResults = await SearchCache.filter({ query });
            const now = new Date();
            const validCache = cachedResults.find(c => new Date(c.expires_at) > now);

            if (validCache) {
                setSearchResults(validCache.results);
                setIsSearching(false);
                return;
            }

            // Generate mock search results
            const generateSearchResults = (platform, query) => {
                const mockTitles = [
                    `${query} - Complete Guide`,
                    `Best ${query} Tutorial 2024`,
                    `${query} Tips and Tricks`,
                    `Amazing ${query} Compilation`,
                    `${query} - What You Need to Know`,
                    `Ultimate ${query} Review`,
                    `${query} - Step by Step`,
                    `${query} Explained Simply`,
                    `${query} - Advanced Techniques`,
                    `${query} - Beginner's Guide`
                ];

                return mockTitles.map((title, index) => ({
                    title,
                    // Use platform config for thumbnail and video URL
                    thumbnail_url: `https://placehold.co/320x180/${platform.color_scheme.background.substring(1)}/${platform.color_scheme.primary.substring(1)}?text=${platform.name}`,
                    video_url: `${platform.base_url}/search?q=${query}&v=mock${index}`,
                    ranking_position: index + 1,
                    view_count: `${Math.floor(Math.random() * 500 + 100)}K views`,
                    duration: `${Math.floor(Math.random() * 15) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
                    channel_name: `${query} Channel ${index + 1}`,
                    description: `A mock description for a search result video about ${query} on ${platform.name}. This content is generated for demonstration purposes.`
                }));
            };

            // Create search results for all active platforms
            const results = {};
            for (const platformConfig of activeScrapers) {
                results[platformConfig.platform_key] = generateSearchResults(platformConfig, query);
            }

            setSearchResults(results);

            // Save to cache
            const expires_at = new Date(now.getTime() + cacheDurationMinutes * 60000);
            await SearchCache.create({ query, results, expires_at });

        } catch (error) {
            console.error("Search failed:", error);
            setSearchError("Sorry, the search failed. Please try again.");
        }

        setIsSearching(false);
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        setSearchResults(null);
        setSearchError(null);
    };

    const getVideosByPlatform = (platformKey, source) => {
        return source
            .filter(video => video.platform === platformKey)
            .sort((a, b) => a.ranking_position - b.ranking_position)
            .slice(0, 10);
    };

    const getLastUpdateTime = () => {
        if (topVideos.length === 0) return "Never";
        const lastUpdate = new Date(Math.max(...topVideos.map(v => new Date(v.scraped_at || v.created_date))));
        return lastUpdate.toLocaleDateString();
    };

    const videosForStats = searchResults ? Object.values(searchResults).flat() : topVideos;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 p-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-4">
                        {searchQuery ? `Results for "${searchQuery}"` : "Top Videos Dashboard"}
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl">
                        {searchQuery
                            ? `Discovering the most relevant videos for your search.`
                            : "Discover the most trending videos across multiple platforms in real-time."
                        }
                    </p>
                </motion.div>

                <SearchBar onSearch={handleSearch} onClear={handleClearSearch} isSearching={isSearching} initialQuery={searchQuery} />

                {isSearching && (
                    <div className="flex justify-center items-center py-20">
                        <RefreshCw className="w-12 h-12 text-blue-500 animate-spin" />
                    </div>
                )}

                {searchError && (
                    <Alert variant="destructive" className="my-8">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{searchError}</AlertDescription>
                    </Alert>
                )}

                {!isSearching && (
                    <>
                        <StatsOverview
                            totalVideos={videosForStats.length}
                            lastUpdate={getLastUpdateTime()}
                            platforms={activeScrapers.length}
                        />

                        <div className="space-y-12">
                            {activeScrapers.map((scraperConfig, index) => (
                                <motion.div
                                    key={scraperConfig.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                                >
                                    <PlatformSection
                                        platform={scraperConfig.platform_key}
                                        videos={searchResults ? (searchResults[scraperConfig.platform_key] || []) : getVideosByPlatform(scraperConfig.platform_key, topVideos)}
                                        isLoading={isLoading || isSearching}
                                        sectionTitle={searchResults ? `Search Results on ${scraperConfig.name}` : undefined}
                                        customConfig={scraperConfig}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
