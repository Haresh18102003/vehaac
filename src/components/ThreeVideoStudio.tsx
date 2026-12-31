import React, { useState, useEffect, useRef } from 'react';
import { SUBJECT_3D_VIDEOS } from '../data/video3DData';
import { Subject3DVideo, Subject, NavTab } from '../types';
import { ThreeVideoCanvas } from './three/ThreeVideoCanvas';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Camera,
  Clock,
  BookOpen,
  Heart,
  FlaskConical,
  Atom,
  Calculator,
  CheckCircle2,
  ChevronRight,
  FileText,
  Lightbulb,
} from 'lucide-react';

interface ThreeVideoStudioProps {
  onNavigate: (tab: NavTab) => void;
  onAskAIAboutTopic?: (prompt: string) => void;
  onOpenTopicNotes?: (topicId: string) => void;
  initialVideoId?: string;
}

const SUBJECT_META: Record<
  Subject,
  {
    label: string;
    accentText: string;
    iconBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  biology: {
    label: 'Biology',
    accentText: 'text-emerald-700',
    iconBg: 'bg-emerald-50 text-emerald-700',
    icon: Heart,
  },
  chemistry: {
    label: 'Chemistry',
    accentText: 'text-teal-700',
    iconBg: 'bg-teal-50 text-teal-700',
    icon: FlaskConical,
  },
  physics: {
    label: 'Physics',
    accentText: 'text-blue-700',
    iconBg: 'bg-blue-50 text-blue-700',
    icon: Atom,
  },
  mathematics: {
    label: 'Mathematics',
    accentText: 'text-amber-700',
    iconBg: 'bg-amber-50 text-amber-700',
    icon: Calculator,
  },
};

export const ThreeVideoStudio: React.FC<ThreeVideoStudioProps> = ({
  onNavigate,
  onAskAIAboutTopic,
  onOpenTopicNotes,
  initialVideoId,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'all' | Subject>('all');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    initialVideoId || SUBJECT_3D_VIDEOS[0].id
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isVoiceNarratorEnabled, setIsVoiceNarratorEnabled] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<'cinematic' | 'front' | 'top' | 'closeup'>(
    'cinematic'
  );

  useEffect(() => {
    if (initialVideoId) {
      setActiveVideoId(initialVideoId);
      setCurrentTime(0);
      setIsPlaying(true);
      const target = SUBJECT_3D_VIDEOS.find((v) => v.id === initialVideoId);
      if (target) {
        setSelectedSubject(target.subject);
      }
    }
  }, [initialVideoId]);

  const activeVideo: Subject3DVideo =
    SUBJECT_3D_VIDEOS.find((v) => v.id === activeVideoId) || SUBJECT_3D_VIDEOS[0];

  const filteredVideos = SUBJECT_3D_VIDEOS.filter((v) =>
    selectedSubject === 'all' ? true : v.subject === selectedSubject
  );

  useEffect(() => {
    let interval: number | null = null;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= activeVideo.durationSeconds) return 0;
          return prev + 0.25 * playbackSpeed;
        });
      }, 250);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, playbackSpeed, activeVideo.durationSeconds]);

  const currentCue =
    [...activeVideo.narrationScript]
      .reverse()
      .find((cue) => currentTime >= cue.timeSeconds) || activeVideo.narrationScript[0];

  const lastSpokenCueRef = useRef<string>('');

  useEffect(() => {
    if (
      !isVoiceNarratorEnabled ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    if (currentCue && currentCue.text !== lastSpokenCueRef.current) {
      lastSpokenCueRef.current = currentCue.text;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentCue.text);
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentCue, isVoiceNarratorEnabled]);

  const handleSelectVideo = (video: Subject3DVideo) => {
    setActiveVideoId(video.id);
    setCurrentTime(0);
    setIsPlaying(true);
    lastSpokenCueRef.current = '';
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleAskAI = () => {
    if (onAskAIAboutTopic) {
      onAskAIAboutTopic(activeVideo.suggestedAIQuestion);
    } else {
      onNavigate('ai-mentor');
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const activeMeta = SUBJECT_META[activeVideo.subject];

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-slate-900 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Clean Editorial Header */}
        <div className="pb-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 mb-2 tabular-nums">
              {SUBJECT_3D_VIDEOS.length} interactive 3D walkthroughs · Grades 5–9
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              3D Video Studio
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Rotate, zoom, and listen to narrated 3D demonstrations covering organs, atoms,
              orbits, circuits, and geometry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleAskAI}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask AI mentor
            </button>
            <button
              type="button"
              onClick={() => onNavigate('heart-lab')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Open virtual labs
            </button>
          </div>
        </div>

        {/* Subject Segmented Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full w-fit">
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              selectedSubject === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({SUBJECT_3D_VIDEOS.length})
          </button>
          {(['biology', 'chemistry', 'physics', 'mathematics'] as Subject[]).map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setSelectedSubject(subj)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                selectedSubject === subj
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {SUBJECT_META[subj].label} (
              {SUBJECT_3D_VIDEOS.filter((v) => v.subject === subj).length})
            </button>
          ))}
        </div>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 3D Player & Controls (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="bg-slate-950 rounded-xl p-3 sm:p-4 border border-slate-800 space-y-3">
              {/* Top Info & Camera Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
                  <span className="font-semibold text-white">
                    {activeMeta.label} 3D Model
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVideo.grade}</span>
                </div>

                <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800 text-xs">
                  <Camera className="w-3.5 h-3.5 text-teal-400 mr-1" />
                  {(['cinematic', 'front', 'top', 'closeup'] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCameraPreset(preset)}
                      className={`px-2 py-0.5 rounded capitalize font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        cameraPreset === preset
                          ? 'bg-teal-500 text-slate-950 font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* WebGL Canvas */}
              <div className="w-full h-[420px] sm:h-[500px] rounded-lg overflow-hidden relative bg-slate-900">
                <ThreeVideoCanvas
                  modelType={activeVideo.modelType}
                  currentTime={currentTime}
                  isPlaying={isPlaying}
                  cameraPreset={cameraPreset}
                  playbackSpeed={playbackSpeed}
                />

                {/* Caption Overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/85 backdrop-blur-md rounded-lg px-4 py-2.5 text-center pointer-events-none">
                  <p className="text-xs sm:text-sm font-medium text-teal-100 leading-snug">
                    {currentCue?.text || activeVideo.description}
                  </p>
                </div>
              </div>

              {/* Scrubber & Playback Controls */}
              <div className="px-1 space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400 w-10 text-right tabular-nums">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min="0"
                    max={activeVideo.durationSeconds}
                    step="0.5"
                    value={currentTime}
                    onChange={(e) => {
                      setCurrentTime(Number(e.target.value));
                      lastSpokenCueRef.current = '';
                    }}
                    aria-label="Simulation timeline"
                    className="flex-1 accent-teal-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                  <span className="text-xs font-mono text-slate-400 w-10 tabular-nums">
                    {activeVideo.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentTime(0)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                      aria-label="Restart simulation"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const next = !isVoiceNarratorEnabled;
                        setIsVoiceNarratorEnabled(next);
                        if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                          window.speechSynthesis.cancel();
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        isVoiceNarratorEnabled
                          ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {isVoiceNarratorEnabled ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                      {isVoiceNarratorEnabled ? 'Voice on' : 'Voice off'}
                    </button>
                  </div>

                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-slate-400 mr-1">Speed</span>
                    {[0.5, 1, 1.5, 2].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2 py-1 rounded-md font-mono font-medium transition-colors cursor-pointer tabular-nums ${
                          playbackSpeed === spd
                            ? 'bg-teal-500 text-slate-950 font-semibold'
                            : 'bg-slate-800 text-slate-300 hover:text-white'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Concept Summary Card */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-5">
              <div>
                <p className={`text-xs font-semibold ${activeMeta.accentText} mb-1`}>
                  {activeMeta.label} · {activeVideo.grade}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {activeVideo.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#F7F8F7] space-y-1">
                  <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-700" />
                    Key scientific principle
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeVideo.keyTakeaway}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F7F8F7] space-y-1">
                  <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-700" />
                    Everyday analogy
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    “{activeVideo.realWorldAnalogy}”
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Topics: {activeVideo.topics.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenTopicNotes
                      ? onOpenTopicNotes(activeVideo.id)
                      : onNavigate('notes')
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Read study notes
                </button>
              </div>
            </div>
          </div>

          {/* Right: 3D Playlist (4 Cols) */}
          <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 overflow-hidden lg:sticky lg:top-20">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-700" />
                3D Library
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {filteredVideos.length} models
              </span>
            </div>

            <div className="p-3 space-y-2 max-h-[680px] overflow-y-auto">
              {filteredVideos.map((video) => {
                const isSelected = video.id === activeVideo.id;
                const meta = SUBJECT_META[video.subject];
                const Icon = meta.icon;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleSelectVideo(video)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-[#F7F8F7] border-slate-200 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-teal-500/20 text-teal-300' : meta.iconBg
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span
                            className={`font-medium ${
                              isSelected ? 'text-teal-300' : meta.accentText
                            }`}
                          >
                            {meta.label}
                          </span>
                          <span
                            className={`font-mono tabular-nums inline-flex items-center gap-1 ${
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            <Clock className="w-3 h-3" />
                            {video.duration}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold mt-0.5 leading-snug line-clamp-2">
                          {video.title}
                        </h4>
                        <div
                          className={`mt-1.5 flex items-center justify-between text-xs ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          <span>{video.grade}</span>
                          <span className="inline-flex items-center gap-0.5 font-medium">
                            {isSelected ? 'Playing' : 'Watch'}
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
