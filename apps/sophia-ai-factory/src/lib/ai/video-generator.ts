import { Tier } from "@/types";
import { ServiceFactory } from "@/lib/services/factory";
import { VideoStatus } from "@/lib/services/types";

interface GenerateVideoInput {
  script: unknown; // typed as ScriptOutput in practice
  tier: Tier;
}

interface VideoOutput {
  video_url: string;
  thumbnail_url: string;
}

/**
 * Starts a video generation job.
 * Returns a job ID (for HeyGen) or a mock ID.
 */
export async function startVideoGeneration(input: GenerateVideoInput): Promise<string> {
  const { script: rawScript } = input;
  const videoService = ServiceFactory.getVideoService();

  // Extract narration from script
  const script = rawScript as { scenes: Array<{ narration: string }> };
  const fullNarration = script.scenes.map(s => s.narration).join(' ');

  const avatarId = 'Anna_public_3_20240108'; // Valid HeyGen Public Avatar (Anna)
  const voiceId = '7c9fb372f5ae41cd851abff0af3abf9f'; // Valid HeyGen Voice ID (English Female)


  return await videoService.createVideo({
    avatarId,
    voiceId,
    script: fullNarration,
    title: `Sophia Campaign - ${new Date().toISOString()}`
  });
}

/**
 * Checks the status of a video generation job.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function checkVideoGenerationStatus(jobId: string, _tier: Tier): Promise<{ status: 'processing' | 'completed' | 'failed'; output?: VideoOutput; error?: string }> {
  const videoService = ServiceFactory.getVideoService();

  try {
    const status: VideoStatus = await videoService.getVideoStatus(jobId);

    if (status.status === 'completed') {
      if (!status.video_url) return { status: 'failed', error: 'Completed but no URL' };
      return {
        status: 'completed',
        output: {
          video_url: status.video_url,
          thumbnail_url: status.thumbnail_url || status.video_url.replace('.mp4', '.jpg')
        }
      };
    }

    if (status.status === 'failed') {
      return { status: 'failed', error: status.error || 'Video generation failed' };
    }

    return { status: 'processing' };
  } catch {
    // Return processing on transient errors so we retry
    return { status: 'processing' };
  }
}

/**
 * Legacy wrapper for backward compatibility if needed,
 * but Inngest function should use start/check pattern.
 */
export async function generateVideo(input: GenerateVideoInput): Promise<VideoOutput> {
  const jobId = await startVideoGeneration(input);

  // Poll until done
  const maxAttempts = 60;
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    const result = await checkVideoGenerationStatus(jobId, input.tier);

    if (result.status === 'completed' && result.output) {
      return result.output;
    }

    if (result.status === 'failed') {
      throw new Error(result.error || 'Video generation failed');
    }
  }

  throw new Error('Video generation timed out');
}


