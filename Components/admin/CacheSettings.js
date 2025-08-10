import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SystemSetting } from "@/entities/SystemSetting";
import { Settings, Save, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Alert, AlertDescription } from '@/components/ui/alert';

const CACHE_KEY = "cache_duration_minutes";

export default function CacheSettings() {
    const [duration, setDuration] = useState(60);
    const [settingId, setSettingId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        loadSetting();
    }, []);

    const loadSetting = async () => {
        setIsLoading(true);
        const settings = await SystemSetting.filter({ key: CACHE_KEY });
        if (settings.length > 0) {
            setDuration(parseInt(settings[0].value, 10));
            setSettingId(settings[0].id);
        } else {
            setDuration(60); // Default value
        }
        setIsLoading(false);
    };

    const handleSave = async () => {
        setIsSaving(true);
        setMessage(null);
        try {
            const data = { key: CACHE_KEY, value: duration.toString() };
            if (settingId) {
                await SystemSetting.update(settingId, data);
            } else {
                const newSetting = await SystemSetting.create(data);
                setSettingId(newSetting.id);
            }
            setMessage({ type: 'success', text: 'Cache settings saved successfully!' });
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to save settings.' });
            console.error("Error saving cache settings:", error);
        }
        setIsSaving(false);
    };

    return (
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-teal-100 p-6">
                <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
                        <Settings className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">Cache Settings</h3>
                        <p className="text-slate-600 text-sm">Configure search results caching</p>
                    </div>
                </CardTitle>
            </CardHeader>

            <CardContent className="p-6">
                {isLoading ? (
                    <div className="animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-1/4 mb-2"></div>
                        <div className="h-10 bg-gray-200 rounded w-full"></div>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <Label htmlFor="cache-duration" className="text-lg font-medium">
                            Cache Duration (minutes)
                        </Label>
                        <p className="text-sm text-slate-500">
                            How long to store search results before fetching new ones.
                        </p>
                        <Input
                            id="cache-duration"
                            type="number"
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value, 10) || 0)}
                            className="mt-2 text-lg h-12"
                            min="0"
                        />
                    </div>
                )}
            </CardContent>

            <CardFooter className="flex flex-col items-start gap-4 p-6 border-t">
                {message && (
                    <Alert variant={message.type === 'error' ? 'destructive' : 'default'} className={message.type === 'success' ? "bg-green-50 border-green-200" : ""}>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className={message.type === 'success' ? "text-green-800" : ""}>
                            {message.text}
                        </AlertDescription>
                    </Alert>
                )}
                <Button onClick={handleSave} disabled={isSaving || isLoading}>
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? 'Saving...' : 'Save Settings'}
                </Button>
            </CardFooter>
        </Card>
    );
}