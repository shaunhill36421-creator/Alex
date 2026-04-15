'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { UserProfileFormValues } from '@/lib/schemas/settings';

interface ApiKeysSectionProps {
  form: UseFormReturn<UserProfileFormValues>;
  isPending: boolean;
  defaultValues: UserProfileFormValues;
}

export function ApiKeysSection({ form, isPending, defaultValues }: ApiKeysSectionProps) {
  const { register } = form;
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleKeyVisibility = (key: string) => {
    setShowKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Keys</CardTitle>
        <CardDescription>
          Securely store your API keys. They are encrypted at rest. Leave
          empty to keep existing keys unchanged.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* ElevenLabs API Key */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="elevenlabs">ElevenLabs</Label>
            <a 
              href="https://elevenlabs.io" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline flex items-center"
            >
              Lấy key tại ElevenLabs <span className="ml-1">↗</span>
            </a>
          </div>
          <div className="relative">
            <Input
              id="elevenlabs"
              type={showKeys.elevenlabs ? 'text' : 'password'}
              placeholder={
                defaultValues.apiKeys.elevenlabs ? '********' : 'xi-...'
              }
              {...register('apiKeys.elevenlabs')}
              disabled={isPending}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => toggleKeyVisibility('elevenlabs')}
              aria-label={showKeys.elevenlabs ? 'Hide ElevenLabs API key' : 'Show ElevenLabs API key'}
            >
              {showKeys.elevenlabs ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        {/* HeyGen API Key */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="heygen">HeyGen</Label>
            <a 
              href="https://heygen.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline flex items-center"
            >
              Lấy key tại HeyGen <span className="ml-1">↗</span>
            </a>
          </div>
          <div className="relative">
            <Input
              id="heygen"
              type={showKeys.heygen ? 'text' : 'password'}
              placeholder={
                defaultValues.apiKeys.heygen ? '********' : 'sk-...'
              }
              {...register('apiKeys.heygen')}
              disabled={isPending}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => toggleKeyVisibility('heygen')}
              aria-label={showKeys.heygen ? 'Hide HeyGen API key' : 'Show HeyGen API key'}
            >
              {showKeys.heygen ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        {/* MuAPI (Media AI) API Key */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="muapi">MuAPI (Media AI)</Label>
            <a 
              href="https://muapi.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline flex items-center"
            >
              Lấy key tại MuAPI <span className="ml-1">↗</span>
            </a>
          </div>
          <div className="relative">
            <Input
              id="muapi"
              type={showKeys.muapi ? 'text' : 'password'}
              placeholder={
                defaultValues.apiKeys.muapi ? '********' : 'sk-...'
              }
              {...register('apiKeys.muapi')}
              disabled={isPending}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => toggleKeyVisibility('muapi')}
              aria-label={showKeys.muapi ? 'Hide MuAPI API key' : 'Show MuAPI API key'}
            >
              {showKeys.muapi ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        {/* OpenAI and Anthropic hidden to match screenshot, but kept in code for reference */}
        {/*
        <div className="space-y-2">
          <Label htmlFor="openai">OpenAI API Key</Label>
          ...
        </div>
        */}
      </CardContent>
    </Card>
  );
}
