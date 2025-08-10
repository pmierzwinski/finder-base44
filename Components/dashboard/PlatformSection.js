
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

function VideoDescription({ description, maxLength = 150 }) {
    const [isExpanded, setIsExpanded] = React.useState(false);

    if (!description || description.length <= maxLength) {
        return <p className="text-sm text-slate-600 mt-2 leading-relaxed">{description}</p>;
    }

    const truncatedText = description.slice(0, maxLength) + '...';

    const toggleExpand = (e) => {
        e.stopPropagation(); // Prevents the parent link from being triggered
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="mt-2">
            <p className="text-sm text-slate-600 leading-relaxed">
                {isExpanded ? description : truncatedText}
            </p>
            <Button
                variant="ghost"
                size="sm"
                onClick={toggleExpand}
                className="mt-1 p-1 h-auto text-blue-600 hover:text-blue-800 hover:bg-blue-50"
            >
                {isExpanded ? (
                    <>
                        <ChevronUp className="w-3 h-3 mr-1" />
                        Show less
                    </>
                ) : (
                    <>
                        <ChevronDown className="w-3 h-3 mr-1" />
                        Read more
                    </>
                )}
            </Button>
        </div>
    );
}

export default function PlatformSection({ platform, videos, isLoading, sectionTitle, customConfig }) {
    const config = customConfig;

    if (!config) return null;

    const defaultTitle = `Top 10 Trending Videos`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Card className="overflow-hidden shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader
                    className="border-b p-6"
                    style={{
                        backgroundColor: config.color_scheme.background,
                        borderColor: config.color_scheme.secondary
                    }}
                >
                    <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                                style={{ background: `linear-gradient(to right, ${config.color_scheme.primary}, ${config.color_scheme.secondary})` }}
                            >
                                <Play className="w-6 h-6 text-white fill-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">{config.name}</h3>
                                <p className="text-slate-600 text-sm">{sectionTitle || defaultTitle}</p>
                            </div>
                        </div>
                        <Badge
                            className="border px-3 py-1"
                            style={{
                                backgroundColor: config.color_scheme.background,
                                color: config.color_scheme.primary,
                                borderColor: config.color_scheme.secondary
                            }}
                        >
                            {videos.length} videos
                        </Badge>
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-6">
                    {isLoading ? (
                        <div className="grid gap-4">
                            {Array(10).fill(0).map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="flex gap-4">
                                        <div className="w-32 h-20 bg-gray-200 rounded-lg"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : videos.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                                <Play className="w-12 h-12 text-gray-400" />
                            </div>
                            <p className="text-slate-500 text-lg">No videos found</p>
                            <p className="text-slate-400 text-sm mt-1">Try another search or run the scraper.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {videos.map((video, index) => (
                                <motion.div
                                    key={video.id || video.video_url || index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    onClick={() => video.video_url && window.open(video.video_url, '_blank', 'noopener,noreferrer')}
                                    className="cursor-pointer group"
                                >
                                    <Card className="hover:shadow-md transition-all duration-300 border border-gray-100 group-hover:border-blue-200 group-hover:bg-blue-50/30">
                                        <CardContent className="p-4">
                                            <div className="flex gap-4">
                                                <div className="relative flex-shrink-0">
                                                    <div className="w-32 h-20 rounded-lg overflow-hidden bg-gray-100">
                                                        <img
                                                            src={video.thumbnail_url || `https://placehold.co/320x180/EBF8FF/7F9CF5?text=${config.name}`}
                                                            alt={video.title}
                                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            onError={(e) => {
                                                                e.currentTarget.src = `https://placehold.co/320x180/EBF8FF/7F9CF5?text=Error`;
                                                            }}
                                                        />
                                                    </div>
                                                    <div
                                                        className="absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center shadow-lg"
                                                        style={{ background: `linear-gradient(to right, ${config.color_scheme.primary}, ${config.color_scheme.secondary})` }}
                                                    >
                                                        <span className="text-xs font-bold text-white">{video.ranking_position}</span>
                                                    </div>
                                                    {video.duration && (
                                                        <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                                            {video.duration}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                                                        {video.title}
                                                    </h4>

                                                    {video.channel_name && (
                                                        <p className="text-sm text-slate-600 mt-1">{video.channel_name}</p>
                                                    )}

                                                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                                                        {video.view_count && (
                                                            <div className="flex items-center gap-1">
                                                                <Eye className="w-3 h-3" />
                                                                {video.view_count}
                                                            </div>
                                                        )}
                                                        {(video.scraped_at || video.created_date) && (
                                                            <div className="flex items-center gap-1">
                                                                <Clock className="w-3 h-3" />
                                                                {new Date(video.scraped_at || video.created_date).toLocaleDateString()}
                                                            </div>
                                                        )}
                                                    </div>

                                                    {video.description && (
                                                        <VideoDescription description={video.description} />
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
}
