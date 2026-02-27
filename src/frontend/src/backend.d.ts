import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VideoProgress {
    completed: boolean;
    unlocked: boolean;
    progress: bigint;
}
export interface UserProgress {
    video1: VideoProgress;
    video2: VideoProgress;
    video3: VideoProgress;
    video4: VideoProgress;
}
export interface backendInterface {
    getUserProgress(): Promise<UserProgress>;
    isVideoCompleted(videoId: bigint): Promise<boolean>;
    markVideoComplete(videoId: bigint): Promise<void>;
    unlockVideo(videoId: bigint): Promise<void>;
    updateProgress(videoId: bigint, progress: bigint): Promise<void>;
    verifyPassword(videoId: bigint, password: string): Promise<boolean>;
}
