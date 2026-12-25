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
  Layers, 
  Compass, 
  Camera, 
  Clock, 
  Award, 
  BookOpen, 
  Heart, 
  FlaskConical, 
  Atom, 
  Calculator, 
  CheckCircle2, 
  ChevronRight,
  Maximize2,
  HelpCircle,
  Eye,
  FileText
} from 'lucide-react';

interface ThreeVideoStudioProps {
  onNavigate: (tab: NavTab) => void;
  onAskAIAboutTopic?: (prompt: string) => void;
  onOpenTopicNotes?: (topicId: string) => void;
  initialVideoId?: string;
}

export const ThreeVideoStudio: React.FC<ThreeVideoStudioProps> = ({
  onNavigate,
  onAskAIAboutTopic,
  onOpenTopicNotes,
  initialVideoId,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'all' | Subject>('all');
  const [activeVideoId, setActiveVideoId] = useState<string>(initialVideoId || SUBJECT_3D_VIDEOS[0].id);

  // Sync when initialVideoId changes
  useEffect(() => {
    if (initialVideoId) {
      setActiveVideoId(initialVideoId);
      setCurrentTime(0);
      setIsPlaying(true);
      // Auto-set matching subject tab
      const target = SUBJECT_3D_VIDEOS.find((v) => v.id === initialVideoId);
      if (target) {
        setSelectedSubject(target.subject);
      }
    }
  }, [initialVideoId]);

  // Video Player Controls
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isVoiceNarratorEnabled, setIsVoiceNarratorEnabled] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<'cinematic' | 'front' | 'top' | 'closeup'>('cinematic');

  const activeVideo: Subject3DVideo =
    SUBJECT_3D_VIDEOS.find((v) => v.id === activeVideoId) || SUBJECT_3D_VIDEOS[0];

  const filteredVideos = SUBJECT_3D_VIDEOS.filter((v) =>
    selectedSubject === 'all' ? true : v.subject === selectedSubject
  );

  // Playback timer ticker
  useEffect(() => {
    let interval: number | null = null;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= activeVideo.durationSeconds) {
            return 0; // loop
          }
          return prev + 0.25 * playbackSpeed;
        });
      }, 250);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, playbackSpeed, activeVideo.durationSeconds]);

  // Find active subtitle / narration cue
  const currentCue = [...activeVideo.narrationScript]
    .reverse()
    .find((cue) => currentTime >= cue.timeSeconds) || activeVideo.narrationScript[0];

  const lastSpokenCueRef = useRef<string>('');

  // Web Speech API Voiceover Narrator
  useEffect(() => {
    if (!isVoiceNarratorEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (currentCue && currentCue.text !== lastSpokenCueRef.current) {
      lastSpokenCueRef.current = currentCue.text;
      window.speechSynthesis.cancel(); // Stop prior sentence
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

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    lastSpokenCueRef.current = '';
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const renderSubjectIcon = (subject: Subject) => {
    switch (subject) {
      case 'biology':
        return <Heart className="w-4 h-4 text-emerald-500" />;
      case 'chemistry':
        return <FlaskConical className="w-4 h-4 text-purple-500" />;
      case 'physics':
        return <Atom className="w-4 h-4 text-amber-500" />;
      case 'mathematics':
        return <Calculator className="w-4 h-4 text-sky-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Studio Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-teal-950 rounded-2xl p-6 sm:p-8 text-white shadow-md border border-teal-500/20 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-400/30">
                Grades 5–9 • 3D Laboratory Theater
              </span>
              <span className="text-xs text-slate-300 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-teal-400" />
                18 Interactive 3D Simulations
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Eye className="w-7 h-7 text-teal-400" />
              Subject 3D Video & Simulation Studio
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">
              Watch and interact with real-time 3D scientific phenomena. Rotate, zoom, and inspect anatomical organs, atomic shells, planetary gravitational orbits, and spatial geometry in motion!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                if (onAskAIAboutTopic) {
                  onAskAIAboutTopic(activeVideo.suggestedAIQuestion);
                }
                onNavigate('ai-mentor');
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI Mentor About This Model
            </button>
            {activeVideo.id === 'bio-heart-3d' && (
              <button
                onClick={() => onNavigate('heart-lab')}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                Open 2D Cross-Section Lab
              </button>
            )}
          </div>
        </div>

        {/* Subject Filter Bar */}
        <div className="mt-6 pt-5 border-t border-slate-700/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: `All 3D Subjects (${SUBJECT_3D_VIDEOS.length})`, icon: Layers },
            { id: 'biology', label: `Biology (${SUBJECT_3D_VIDEOS.filter(v => v.subject === 'biology').length})`, icon: Heart },
            { id: 'chemistry', label: `Chemistry (${SUBJECT_3D_VIDEOS.filter(v => v.subject === 'chemistry').length})`, icon: FlaskConical },
            { id: 'physics', label: `Physics (${SUBJECT_3D_VIDEOS.filter(v => v.subject === 'physics').length})`, icon: Atom },
            { id: 'mathematics', label: `Mathematics (${SUBJECT_3D_VIDEOS.filter(v => v.subject === 'mathematics').length})`, icon: Calculator },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedSubject === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedSubject(tab.id as 'all' | Subject)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-teal-500 text-slate-950 font-extrabold shadow-sm'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3D Video Theater & Controls (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-slate-950 rounded-3xl p-3 sm:p-4 shadow-xl border border-slate-800 flex flex-col relative overflow-hidden">
            {/* Top Video Info Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  {activeVideo.subject.toUpperCase()} 3D SIMULATION
                </span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                  {activeVideo.grade}
                </span>
              </div>

              {/* Camera Angle Selector */}
              <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-xl border border-slate-800 text-xs">
                <Camera className="w-3.5 h-3.5 text-teal-400 mr-1" />
                <span className="text-slate-400 hidden sm:inline mr-1">Angle:</span>
                {(['cinematic', 'front', 'top', 'closeup'] as const).map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setCameraPreset(preset)}
                    className={`px-2 py-0.5 rounded capitalize font-medium transition-all ${
                      cameraPreset === preset
                        ? 'bg-teal-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Three.js 3D WebGL Canvas */}
            <div className="w-full h-[460px] sm:h-[520px] rounded-2xl overflow-hidden relative border border-slate-800/80 bg-slate-900 shadow-inner">
              <ThreeVideoCanvas
                modelType={activeVideo.modelType}
                currentTime={currentTime}
                isPlaying={isPlaying}
                cameraPreset={cameraPreset}
                playbackSpeed={playbackSpeed}
              />

              {/* Subtitle / Closed-Caption Narration Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md rounded-xl p-3 border border-slate-800 shadow-lg text-center pointer-events-none">
                <p className="text-xs sm:text-sm font-semibold text-teal-200 leading-snug">
                  "{currentCue?.text || activeVideo.description}"
                </p>
              </div>
            </div>

            {/* Player Video Control Bar */}
            <div className="mt-3 px-2 py-2 flex flex-col gap-2">
              {/* Timeline Scrubber */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-slate-400 w-10 text-right">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min="0"
                  max={activeVideo.durationSeconds}
                  step="0.5"
                  value={currentTime}
                  onChange={handleSeek}
                  className="flex-1 accent-teal-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <span className="text-xs font-mono font-bold text-slate-500 w-10">
                  {activeVideo.duration}
                </span>
              </div>

              {/* Playback Buttons & Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold transition-all shadow-md cursor-pointer"
                    title={isPlaying ? 'Pause Simulation' : 'Play Simulation'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950" />}
                  </button>

                  <button
                    onClick={() => setCurrentTime(0)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700 cursor-pointer"
                    title="Restart Simulation"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  {/* Narration Audio Toggle */}
                  <button
                    onClick={() => setIsVoiceNarratorEnabled(!isVoiceNarratorEnabled)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isVoiceNarratorEnabled
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        : 'bg-slate-800/80 text-slate-400 border-slate-700'
                    }`}
                    title="Toggle Text-to-Speech Voice Narration"
                  >
                    {isVoiceNarratorEnabled ? (
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                    <span>{isVoiceNarratorEnabled ? 'Voice On' : 'Voice Off'}</span>
                  </button>
                </div>

                {/* Speed Controls */}
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-slate-500 font-medium mr-1">Speed:</span>
                  {[0.5, 1, 1.5, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                        playbackSpeed === spd
                          ? 'bg-teal-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Educational Concept Breakdown Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  Concept In-Depth Exploration
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {activeVideo.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </div>

            {/* Key Takeaway & Real-world Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 flex flex-col justify-between">
                <div>
                  <span className="font-bold flex items-center gap-1.5 text-teal-900 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                    Key Scientific Principle:
                  </span>
                  <p className="leading-relaxed">{activeVideo.keyTakeaway}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex flex-col justify-between">
                <div>
                  <span className="font-bold flex items-center gap-1.5 text-amber-900 mb-1">
                    💡 Everyday Analogy:
                  </span>
                  <p className="leading-relaxed">"{activeVideo.realWorldAnalogy}"</p>
                </div>
              </div>
            </div>

            {/* Topics Covered & Study Notes Link */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 mr-1">Curriculum Topics:</span>
                {activeVideo.topics.map((topic, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700"
                  >
                    #{topic}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  if (onOpenTopicNotes) {
                    onOpenTopicNotes(activeVideo.id);
                  } else {
                    onNavigate('notes');
                  }
                }}
                className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-300 transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                Read Full Study Notes →
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Video Subject Playlist (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-600" />
                Subject 3D Library ({filteredVideos.length})
              </h3>
              <span className="text-xs font-semibold text-slate-400">
                Click to Load
              </span>
            </div>

            {/* Video List */}
            <div className="mt-3 space-y-3 max-h-[640px] overflow-y-auto pr-1">
              {filteredVideos.map((video) => {
                const isSelected = video.id === activeVideo.id;
                return (
                  <div
                    key={video.id}
                    onClick={() => handleSelectVideo(video)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-teal-50 border-teal-500 ring-2 ring-teal-200 shadow-xs'
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                          isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {renderSubjectIcon(video.subject)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                            {video.subject}
                          </span>
                          <span className="text-xs text-slate-400 font-mono font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {video.duration}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                          {video.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {video.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-500 font-medium">
                        {video.grade}
                      </span>
                      <span
                        className={`font-bold flex items-center gap-1 ${
                          isSelected ? 'text-teal-700' : 'text-slate-400'
                        }`}
                      >
                        {isSelected ? 'Currently Playing' : 'Watch in 3D'}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
