import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch, onClear, isSearching, initialQuery = '' }) {
    const [query, setQuery] = useState(initialQuery);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    const handleClear = () => {
        setQuery('');
        onClear();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
        >
            <form onSubmit={handleSearch} className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <Search className="w-5 h-5 text-gray-400" />
                </div>
                <Input
                    type="search"
                    placeholder="Search for videos across all platforms..."
                    className="w-full p-4 pl-12 h-16 text-lg rounded-xl shadow-lg border-2 border-transparent focus:border-blue-500 transition-all"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={isSearching}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                    {query && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={handleClear}
                            className="mr-2 text-gray-500 hover:text-gray-800"
                            disabled={isSearching}
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    )}
                    <Button
                        type="submit"
                        className="h-12 w-32 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg text-white"
                        disabled={isSearching || !query.trim()}
                    >
                        {isSearching ? "Searching..." : "Search"}
                    </Button>
                </div>
            </form>
        </motion.div>
    );
}