/** Replaceable AI services. Every call reports its cost so it can be tracked. */
export interface Result<T> { value: T; costUsd: number; provider: string }

export interface TextProvider { generate(prompt: string): Promise<Result<string>> }
export interface SpeechProvider { speak(text: string, outPath: string): Promise<Result<{ seconds: number }>> }
export interface TranscriptionProvider {
  transcribe(audioPath: string): Promise<Result<{ start: number; end: number; text: string }[]>>;
}
export interface VisualProvider {
  find(prompt: string, outDir: string): Promise<Result<{ path: string; license: string; sourceUrl?: string }>>;
}
