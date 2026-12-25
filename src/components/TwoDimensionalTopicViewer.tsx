import React, { useState, useEffect } from 'react';
import { HeartSvg } from './HeartSvg';
import { 
  Sparkles, 
  Layers, 
  Info, 
  ZoomIn, 
  ZoomOut, 
  Play, 
  Pause, 
  RotateCcw,
  CheckCircle2,
  Activity,
  Flame,
  Sun,
  Zap,
  Gauge,
  Sliders,
  Maximize2
} from 'lucide-react';

interface TwoDimensionalTopicViewerProps {
  topicId: string;
  sliderValue: number;
  secondarySliderValue?: number;
  toggleActive: boolean;
  stepIndex?: number;
  selectedComponentId?: string;
  onSelectComponent?: (id: string) => void;
}

export const TwoDimensionalTopicViewer: React.FC<TwoDimensionalTopicViewerProps> = ({
  topicId,
  sliderValue,
  secondarySliderValue = 0,
  toggleActive,
  stepIndex = 0,
  selectedComponentId,
  onSelectComponent,
}) => {
  // Animation ticker for dynamic 2D canvas effects
  const [ticker, setTicker] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<'schematic' | 'microscope'>('schematic');

  useEffect(() => {
    let animId: number;
    const updateTicker = () => {
      setTicker((prev) => (prev + 1) % 3600);
      animId = requestAnimationFrame(updateTicker);
    };
    animId = requestAnimationFrame(updateTicker);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Dispatch renderer based on topicId
  const renderTopic2D = () => {
    switch (topicId) {
      // 1. Human Heart
      case 'heart-exploration':
        return (
          <div className="w-full flex flex-col items-center justify-center p-2">
            <HeartSvg
              selectedPartId={selectedComponentId || 'c-lv'}
              highlightedChamber={selectedComponentId || 'c-lv'}
              onSelectPart={(id) => onSelectComponent && onSelectComponent(id)}
              bpm={sliderValue || 72}
              showBloodFlow={toggleActive}
              showLabels={true}
            />
          </div>
        );

      // 2. Photosynthesis & Chloroplast
      case 'plant-photosynthesis': {
        const sunlightPercent = Math.max(10, Math.min(100, sliderValue || 75));
        const co2Active = toggleActive;
        const photonOffset = (ticker * (sunlightPercent / 15)) % 60;
        const bubbleOffset = (ticker * 1.5) % 80;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <defs>
                <linearGradient id="chloroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#14532d" />
                  <stop offset="100%" stopColor="#052e16" />
                </linearGradient>
                <linearGradient id="stromaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#166534" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#14532d" stopOpacity="0.7" />
                </linearGradient>
                <radialGradient id="sunGrad">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="70%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#ca8a04" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Sunlight Ray Beams */}
              <g opacity={sunlightPercent / 100}>
                <circle cx="70" cy="50" r="35" fill="url(#sunGrad)" />
                {[...Array(6)].map((_, i) => (
                  <line
                    key={i}
                    x1="70"
                    y1="50"
                    x2={140 + i * 25}
                    y2={150}
                    stroke="#fde047"
                    strokeWidth="2.5"
                    strokeDasharray="6,4"
                    strokeDashoffset={-photonOffset}
                  />
                ))}
                <text x="25" y="105" fill="#fef08a" fontSize="12" fontWeight="bold">Sunlight (hv)</text>
              </g>

              {/* Outer Chloroplast Double Membrane Envelope */}
              <ellipse cx="320" cy="220" rx="240" ry="145" fill="url(#chloroGrad)" stroke="#4ade80" strokeWidth="5" />
              <ellipse cx="320" cy="220" rx="228" ry="135" fill="url(#stromaGrad)" stroke="#22c55e" strokeWidth="2" strokeDasharray="5,3" />

              {/* Label: Stroma Fluid */}
              <text x="440" y="130" fill="#86efac" fontSize="13" fontWeight="bold">Stroma Fluid</text>
              <text x="440" y="145" fill="#a7f3d0" fontSize="10">(Calvin Cycle / Sugar Synthesis)</text>

              {/* Thylakoid Grana Stacks (Green Disc Coins) */}
              {[
                { cx: 180, cy: 220, count: 5, id: 'granum-1' },
                { cx: 280, cy: 240, count: 6, id: 'granum-2' },
                { cx: 370, cy: 210, count: 4, id: 'granum-3' },
              ].map((granum, gIdx) => (
                <g key={gIdx} className="cursor-pointer" onClick={() => onSelectComponent && onSelectComponent('c-thylakoid')}>
                  {/* Lamellae connectors between grana */}
                  {gIdx < 2 && (
                    <line x1={granum.cx + 25} y1="230" x2={granum.cx + 75} y2="235" stroke="#4ade80" strokeWidth="4" />
                  )}
                  {[...Array(granum.count)].map((_, discIdx) => (
                    <ellipse
                      key={discIdx}
                      cx={granum.cx}
                      cy={granum.cy - discIdx * 12}
                      rx="35"
                      ry="9"
                      fill="#15803d"
                      stroke="#86efac"
                      strokeWidth="1.8"
                    />
                  ))}
                  <text x={granum.cx - 28} y={granum.cy + 25} fill="#bbf7d0" fontSize="11" fontWeight="bold">
                    Granum
                  </text>
                </g>
              ))}

              {/* Photolysis Reaction: H2O -> 2H+ + 1/2 O2 */}
              <g transform="translate(110, 260)">
                <rect x="0" y="0" width="95" height="50" rx="8" fill="#0f172a" fillOpacity="0.8" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="12" y="22" fill="#38bdf8" fontSize="12" fontWeight="bold">H₂O Inflow</text>
                <text x="12" y="38" fill="#7dd3fc" fontSize="10">Photolysis</text>
                {/* O2 bubbles rising */}
                <circle cx="50" cy={-bubbleOffset} r="6" fill="#38bdf8" fillOpacity="0.7" />
                <text x="62" y={-bubbleOffset + 4} fill="#e0f2fe" fontSize="10" fontWeight="bold">O₂ ↑</text>
              </g>

              {/* Calvin Cycle Ring in Stroma */}
              <g transform="translate(420, 230)">
                <circle cx="35" cy="35" r="40" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8,4" />
                <polygon points="75,35 65,30 65,40" fill="#f59e0b" />
                <text x="12" y="35" fill="#fef3c7" fontSize="11" fontWeight="bold">Calvin</text>
                <text x="14" y="48" fill="#fef3c7" fontSize="11" fontWeight="bold">Cycle</text>

                {/* CO2 input */}
                {co2Active && (
                  <g>
                    <path d="M -25,20 Q 0,25 15,25" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3,3" />
                    <text x="-48" y="23" fill="#cbd5e1" fontSize="11" fontWeight="bold">CO₂</text>
                  </g>
                )}

                {/* Glucose Output */}
                <g transform="translate(65, 55)">
                  <polygon points="12,0 24,7 24,20 12,27 0,20 0,7" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
                  <text x="30" y="18" fill="#fde68a" fontSize="11" fontWeight="bold">Glucose (C₆H₁₂O₆)</text>
                </g>
              </g>

              {/* Overall Chemical Formula Footer */}
              <rect x="70" y="360" width="460" height="30" rx="8" fill="#022c22" stroke="#16a34a" strokeWidth="1" />
              <text x="85" y="380" fill="#86efac" fontSize="12" fontFamily="monospace" fontWeight="bold">
                6CO₂ + 6H₂O + Sunlight ➔ C₆H₁₂O₆ + 6O₂
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Schematic:</span> Sunlight photons strike thylakoid grana discs, splitting water into oxygen gas while stroma enzymes fix carbon dioxide into glucose sugar.
            </div>
          </div>
        );
      }

      // 3. Respiratory System & Alveoli
      case 'respiratory-gas-exchange': {
        const breathRate = sliderValue || 16;
        const breathCycle = Math.sin(ticker * (breathRate / 60));
        const diaphragmY = 270 + breathCycle * 14;
        const lungScale = 1 + breathCycle * 0.08;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="400" fill="#090d16" rx="12" />

              {/* Left Side: Thoracic Airway & Lungs */}
              <g transform="translate(40, 20)">
                <text x="60" y="25" fill="#38bdf8" fontSize="14" fontWeight="bold">Thoracic Airway & Lungs</text>
                
                {/* Trachea with cartilage rings */}
                <rect x="110" y="45" width="24" height="70" fill="#fda4af" stroke="#f43f5e" strokeWidth="2" rx="4" />
                {[...Array(6)].map((_, i) => (
                  <line key={i} x1="110" y1={55 + i * 10} x2="134" y2={55 + i * 10} stroke="#ffffff" strokeWidth="2" />
                ))}

                {/* Left & Right Bronchi */}
                <path d="M 116,115 L 80,150" stroke="#fda4af" strokeWidth="12" strokeLinecap="round" />
                <path d="M 128,115 L 165,150" stroke="#fda4af" strokeWidth="12" strokeLinecap="round" />

                {/* Lungs (expanding with breath cycle) */}
                <g transform={`translate(122, 190) scale(${lungScale}) translate(-122, -190)`}>
                  {/* Right Lung (3 lobes) */}
                  <path
                    d="M 60,140 C 30,150 25,230 65,250 C 90,260 100,210 95,160 Z"
                    fill="#fb7185"
                    fillOpacity="0.8"
                    stroke="#e11d48"
                    strokeWidth="2"
                  />
                  {/* Left Lung (2 lobes with cardiac notch) */}
                  <path
                    d="M 185,140 C 215,150 220,230 180,250 C 150,260 145,210 150,160 Z"
                    fill="#fb7185"
                    fillOpacity="0.8"
                    stroke="#e11d48"
                    strokeWidth="2"
                  />
                </g>

                {/* Moving Diaphragm Muscle */}
                <path
                  d={`M 25,${diaphragmY} Q 122,${diaphragmY - 30} 220,${diaphragmY}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text x="80" y={diaphragmY + 22} fill="#fde68a" fontSize="11" fontWeight="bold">
                  Diaphragm ({breathCycle > 0 ? 'Inhaling ↓' : 'Exhaling ↑'})
                </text>
              </g>

              {/* Divider */}
              <line x1="290" y1="20" x2="290" y2="380" stroke="#1e293b" strokeWidth="2" strokeDasharray="4,4" />

              {/* Right Side: Microscopic Alveolus Gas Exchange */}
              <g transform="translate(310, 20)">
                <text x="40" y="25" fill="#f43f5e" fontSize="14" fontWeight="bold">Alveolar Gas Exchange (Alveolus)</text>

                {/* Spherical Alveolus Sac */}
                <circle cx="130" cy="190" r="75" fill="#fecdd3" fillOpacity="0.25" stroke="#fb7185" strokeWidth="4" />
                <text x="95" y="180" fill="#fda4af" fontSize="13" fontWeight="bold">Air Sac</text>
                <text x="85" y="198" fill="#fda4af" fontSize="10">(PO₂ = 104 mmHg)</text>

                {/* Surrounding Capillary loop */}
                <path
                  d="M 30,110 C 60,150 60,250 30,290"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 230,110 C 200,150 200,250 230,290"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="16"
                  strokeLinecap="round"
                />

                {/* Capillary Bridge */}
                <path
                  d="M 30,290 C 70,330 190,330 230,290"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="16"
                />

                {/* Gas Diffusion Vectors */}
                {/* O2 entering capillary */}
                <g transform="translate(170, 150)">
                  <line x1="0" y1="0" x2="28" y2="15" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrow)" />
                  <text x="-15" y="-5" fill="#86efac" fontSize="11" fontWeight="bold">O₂ Enters</text>
                </g>

                {/* CO2 entering alveolus */}
                <g transform="translate(60, 230)">
                  <line x1="0" y1="0" x2="30" y2="-15" stroke="#38bdf8" strokeWidth="3" />
                  <text x="-25" y="15" fill="#7dd3fc" fontSize="11" fontWeight="bold">CO₂ Out</text>
                </g>

                {/* Red Blood Cells traveling through capillary */}
                {[...Array(4)].map((_, rIdx) => {
                  const t = ((ticker * 2 + rIdx * 60) % 240) / 240;
                  const x = t < 0.5 ? 40 + t * 90 : 130 + (t - 0.5) * 80;
                  const y = t < 0.5 ? 130 + t * 180 : 220 - (t - 0.5) * 80;
                  const isOxygenated = t > 0.45;
                  return (
                    <circle
                      key={rIdx}
                      cx={x}
                      cy={y}
                      r="9"
                      fill={isOxygenated ? '#ef4444' : '#0284c7'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  );
                })}

                <rect x="15" y="350" width="240" height="25" rx="6" fill="#1e293b" />
                <text x="25" y="367" fill="#cbd5e1" fontSize="11">
                  Red: Oxygen-Rich | Blue: CO₂-Rich
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Simulation:</span> Diaphragm contraction lowers chest pressure to fill lungs, while capillary red blood cells absorb oxygen and release carbon dioxide via diffusion across alveoli.
            </div>
          </div>
        );
      }

      // 4. Cell Organelles
      case 'cell-organelles': {
        const mag = sliderValue || 15000;
        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <defs>
                <radialGradient id="cytoGrad">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="70%" stopColor="#0284c7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.5" />
                </radialGradient>
              </defs>

              {/* Cell Membrane Outer Rim */}
              <ellipse cx="300" cy="200" rx="270" ry="175" fill="url(#cytoGrad)" stroke="#38bdf8" strokeWidth="6" />

              {/* Central Nucleus with double membrane and pores */}
              <g
                className="cursor-pointer"
                onClick={() => onSelectComponent && onSelectComponent('c-nucleus')}
              >
                <circle cx="270" cy="180" r="70" fill="#4338ca" stroke="#818cf8" strokeWidth="4" />
                <circle cx="280" cy="170" r="28" fill="#1e1b4b" stroke="#a5b4fc" strokeWidth="2" />
                <text x="255" y="175" fill="#e0e7ff" fontSize="11" fontWeight="bold">Nucleolus</text>
                <text x="250" y="215" fill="#c7d2fe" fontSize="12" fontWeight="bold">Nucleus (DNA)</text>
              </g>

              {/* Rough Endoplasmic Reticulum folds */}
              <g
                className="cursor-pointer"
                onClick={() => onSelectComponent && onSelectComponent('c-er')}
              >
                <path
                  d="M 180,140 Q 140,160 160,200 T 170,240"
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M 160,130 Q 120,150 140,190 T 150,230"
                  fill="none"
                  stroke="#f472b6"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Ribosome dots on Rough ER */}
                {[...Array(12)].map((_, i) => (
                  <circle key={i} cx={145 + (i % 4) * 8} cy={140 + i * 8} r="2" fill="#ffffff" />
                ))}
                <text x="80" y="190" fill="#f472b6" fontSize="11" fontWeight="bold">Rough ER</text>
              </g>

              {/* Mitochondria (Powerhouses) */}
              {[
                { cx: 420, cy: 130, angle: 25 },
                { cx: 430, cy: 260, angle: -30 },
              ].map((mito, mIdx) => (
                <g
                  key={mIdx}
                  transform={`translate(${mito.cx}, ${mito.cy}) rotate(${mito.angle})`}
                  className="cursor-pointer"
                  onClick={() => onSelectComponent && onSelectComponent('c-mito')}
                >
                  <ellipse cx="0" cy="0" rx="42" ry="20" fill="#b91c1c" stroke="#f87171" strokeWidth="2.5" />
                  {/* Folded cristae */}
                  <path
                    d="M -25,0 Q -15,-10 -5,0 T 15,-10 T 25,0"
                    fill="none"
                    stroke="#fca5a5"
                    strokeWidth="3"
                  />
                  <text x="-28" y="4" fill="#fee2e2" fontSize="9" fontWeight="bold">ATP Cristae</text>
                </g>
              ))}
              <text x="420" y="100" fill="#fca5a5" fontSize="11" fontWeight="bold">Mitochondrion</text>

              {/* Golgi Apparatus */}
              <g transform="translate(230, 280)">
                <path d="M 0,0 Q 30,-15 60,0" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
                <path d="M 5,12 Q 35,-3 65,12" fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
                <path d="M 10,24 Q 40,9 70,24" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
                {/* Secretory vesicles */}
                <circle cx="85" cy="10" r="5" fill="#fef08a" />
                <circle cx="95" cy="22" r="4" fill="#fef08a" />
                <text x="15" y="42" fill="#fde047" fontSize="11" fontWeight="bold">Golgi Body (Shipping)</text>
              </g>

              {/* Lysosomes & Cytoplasm labels */}
              <circle cx="370" cy="80" r="12" fill="#14b8a6" stroke="#5eead4" strokeWidth="2" />
              <text x="390" y="85" fill="#5eead4" fontSize="10">Lysosome</text>

              {/* Magnification Badge */}
              <rect x="20" y="20" width="160" height="28" rx="6" fill="#0f172a" stroke="#334155" />
              <text x="30" y="38" fill="#38bdf8" fontSize="11" fontWeight="bold">
                Magnification: {mag.toLocaleString()}×
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Cytology:</span> Click any organelle to inspect its role. The nucleus holds genetic code, mitochondria produce ATP energy, and the Golgi packages transport vesicles.
            </div>
          </div>
        );
      }

      // 5. DNA Double Helix
      case 'bio-dna-helix': {
        const unzipPercent = Math.max(0, Math.min(100, sliderValue || 50));
        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                DNA Double Helix: Complementary Base Pairing (A-T & G-C)
              </text>

              {/* Ladder rungs */}
              {[...Array(10)].map((_, i) => {
                const x = 60 + i * 50;
                const isUnzipped = i > 4 && unzipPercent > (i - 4) * 20;
                const upperY = isUnzipped ? 90 - (i - 4) * 12 : 140;
                const lowerY = isUnzipped ? 270 + (i - 4) * 12 : 220;

                const basePair = i % 2 === 0 
                  ? { top: 'Adenine (A)', bot: 'Thymine (T)', colorT: '#ef4444', colorB: '#3b82f6', bonds: 2 }
                  : { top: 'Cytosine (C)', bot: 'Guanine (G)', colorT: '#22c55e', colorB: '#eab308', bonds: 3 };

                return (
                  <g key={i}>
                    {/* Top Sugar-Phosphate Strand */}
                    <circle cx={x} cy={upperY} r="7" fill="#06b6d4" />
                    {/* Bottom Sugar-Phosphate Strand */}
                    <circle cx={x} cy={lowerY} r="7" fill="#06b6d4" />

                    {/* Connecting Backbone Lines */}
                    {i > 0 && (
                      <>
                        <line x1={x - 50} y1={upperY} x2={x} y2={upperY} stroke="#0891b2" strokeWidth="4" />
                        <line x1={x - 50} y1={lowerY} x2={x} y2={lowerY} stroke="#0891b2" strokeWidth="4" />
                      </>
                    )}

                    {/* Base blocks */}
                    {!isUnzipped ? (
                      <>
                        <rect x={x - 8} y={upperY + 7} width="16" height="30" fill={basePair.colorT} rx="3" />
                        <rect x={x - 8} y={lowerY - 37} width="16" height="30" fill={basePair.colorB} rx="3" />
                        {/* Hydrogen bonds */}
                        {[...Array(basePair.bonds)].map((_, bIdx) => (
                          <line
                            key={bIdx}
                            x1={x - 5 + bIdx * 5}
                            y1={upperY + 37}
                            x2={x - 5 + bIdx * 5}
                            y2={lowerY - 37}
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            strokeDasharray="2,2"
                          />
                        ))}
                      </>
                    ) : (
                      <>
                        <rect x={x - 8} y={upperY + 7} width="16" height="24" fill={basePair.colorT} rx="3" />
                        <rect x={x - 8} y={lowerY - 31} width="16" height="24" fill={basePair.colorB} rx="3" />
                        <text x={x - 12} y="190" fill="#f43f5e" fontSize="9" fontWeight="bold">Unzipped</text>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Helicase Enzyme Marker */}
              <g transform="translate(300, 150)">
                <polygon points="0,30 30,0 30,60" fill="#8b5cf6" stroke="#c4b5fd" strokeWidth="2" />
                <text x="35" y="34" fill="#ddd6fe" fontSize="11" fontWeight="bold">Helicase Enzyme</text>
              </g>

              {/* Legend */}
              <g transform="translate(30, 325)">
                <rect x="0" y="0" width="540" height="38" rx="8" fill="#1e293b" />
                <circle cx="25" cy="19" r="6" fill="#ef4444" />
                <text x="37" y="23" fill="#fca5a5" fontSize="11">Adenine (A)</text>

                <circle cx="150" cy="19" r="6" fill="#3b82f6" />
                <text x="162" y="23" fill="#93c5fd" fontSize="11">Thymine (T)</text>

                <circle cx="270" cy="19" r="6" fill="#22c55e" />
                <text x="282" y="23" fill="#86efac" fontSize="11">Cytosine (C)</text>

                <circle cx="390" cy="19" r="6" fill="#eab308" />
                <text x="402" y="23" fill="#fde047" fontSize="11">Guanine (G)</text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Genetics:</span> A pairs with T via 2 hydrogen bonds; C pairs with G via 3 hydrogen bonds. Helicase unzips the strands for DNA replication.
            </div>
          </div>
        );
      }

      // 6. Acids, Bases & pH Scale
      case 'acid-base-ph': {
        const ph = Number(sliderValue || 7.0);
        // Map pH 1 to 14 to colors
        const getPhColor = (val: number) => {
          if (val <= 2) return '#ef4444'; // Red
          if (val <= 4) return '#f97316'; // Orange
          if (val <= 6) return '#eab308'; // Yellow
          if (val === 7) return '#22c55e'; // Green
          if (val <= 9) return '#06b6d4'; // Cyan
          if (val <= 11) return '#3b82f6'; // Blue
          return '#8b5cf6'; // Violet
        };

        const fluidColor = getPhColor(ph);
        const stirrerAngle = (ticker * 15) % 360;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="400" fill="#090d16" rx="12" />

              {/* Titration Burette Above */}
              <g transform="translate(180, 20)">
                <rect x="0" y="0" width="20" height="130" fill="#334155" fillOpacity="0.4" stroke="#94a3b8" strokeWidth="2" />
                {[...Array(6)].map((_, i) => (
                  <line key={i} x1="0" y1={20 + i * 20} x2="10" y2={20 + i * 20} stroke="#cbd5e1" strokeWidth="1.5" />
                ))}
                {/* Stopcock valve */}
                <rect x="-8" y="125" width="36" height="8" rx="2" fill="#ef4444" />
                {/* Titrant Drop */}
                <circle cx="10" cy="145" r="4" fill="#38bdf8" />
                <text x="30" y="50" fill="#94a3b8" fontSize="11">Standard Burette</text>
              </g>

              {/* Erlenmeyer Flask & Fluid */}
              <g transform="translate(110, 160)">
                {/* Magnetic Stirrer Base */}
                <rect x="0" y="180" width="160" height="35" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <circle cx="30" cy="197" r="6" fill="#22c55e" className="animate-pulse" />
                <text x="45" y="202" fill="#94a3b8" fontSize="11" fontWeight="bold">Magnetic Stirrer</text>

                {/* Glassware Body */}
                <polygon
                  points="65,0 95,0 150,180 10,180"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="3.5"
                />

                {/* Dynamic Colored Liquid in Flask */}
                <polygon
                  points="45,90 115,90 146,178 14,178"
                  fill={fluidColor}
                  fillOpacity="0.85"
                />

                {/* Rotating Stir Bar in Liquid */}
                {toggleActive && (
                  <g transform={`translate(80, 170) rotate(${stirrerAngle})`}>
                    <rect x="-16" y="-4" width="32" height="8" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                  </g>
                )}
              </g>

              {/* Right Side: Universal pH Spectrum Bar & Ion Balance */}
              <g transform="translate(330, 40)">
                <text x="0" y="20" fill="#f8fafc" fontSize="16" fontWeight="bold">Universal pH Scale</text>

                {/* Rainbow Bar */}
                <g transform="translate(0, 40)">
                  {[
                    { val: 1, c: '#ef4444' },
                    { val: 2, c: '#f87171' },
                    { val: 3, c: '#f97316' },
                    { val: 4, c: '#fb923c' },
                    { val: 5, c: '#facc15' },
                    { val: 6, c: '#fef08a' },
                    { val: 7, c: '#22c55e' },
                    { val: 8, c: '#4ade80' },
                    { val: 9, c: '#22d3ee' },
                    { val: 10, c: '#38bdf8' },
                    { val: 11, c: '#3b82f6' },
                    { val: 12, c: '#6366f1' },
                    { val: 13, c: '#8b5cf6' },
                    { val: 14, c: '#a855f7' },
                  ].map((item, idx) => (
                    <g key={item.val}>
                      <rect x={idx * 16} y="0" width="16" height="24" fill={item.c} />
                      <text x={idx * 16 + 3} y="38" fill="#94a3b8" fontSize="9">{item.val}</text>
                    </g>
                  ))}

                  {/* Marker Pointer */}
                  <polygon
                    points={`${(ph - 1) * 16 + 8}, -6 ${(ph - 1) * 16}, -16 ${(ph - 1) * 16 + 16}, -16`}
                    fill="#ffffff"
                  />
                </g>

                {/* Active Reading Callout */}
                <rect x="0" y="110" width="230" height="90" rx="8" fill="#1e293b" stroke="#334155" />
                <text x="15" y="135" fill="#f8fafc" fontSize="14" fontWeight="bold">
                  Current pH: <span style={{ color: fluidColor }}>{ph.toFixed(1)}</span>
                </text>
                <text x="15" y="160" fill="#cbd5e1" fontSize="12">
                  Classification: {ph < 7 ? 'Acidic (Sour, H₃O⁺)' : ph === 7 ? 'Neutral Equilibrium' : 'Basic (Alkaline, OH⁻)'}
                </text>
                <text x="15" y="180" fill="#94a3b8" fontSize="11">
                  Ion Ratio: {ph < 7 ? '[H₃O⁺] > [OH⁻]' : ph === 7 ? '[H₃O⁺] = [OH⁻]' : '[OH⁻] > [H₃O⁺]'}
                </text>

                {/* Litmus Strip Demonstration */}
                <g transform="translate(0, 220)">
                  <text x="0" y="20" fill="#94a3b8" fontSize="12" fontWeight="bold">Simulated Litmus Dip:</text>
                  <rect x="0" y="30" width="100" height="20" rx="3" fill="#cbd5e1" />
                  <rect x="0" y="30" width="40" height="20" rx="3" fill={fluidColor} />
                  <text x="110" y="45" fill="#cbd5e1" fontSize="11">
                    {ph < 7 ? 'Turns Red' : ph > 7 ? 'Turns Blue' : 'Stays Neutral'}
                  </text>
                </g>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Chemistry:</span> Universal indicator shifts from red (acidic, high hydronium ions) to emerald green (pH 7 neutral) to purple (basic, high hydroxide ions).
            </div>
          </div>
        );
      }

      // 7. States of Matter
      case 'states-of-matter': {
        const temp = sliderValue !== undefined ? sliderValue : 20;
        const isSolid = temp < 0;
        const isGas = temp > 100;
        const isLiquid = !isSolid && !isGas;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="400" fill="#090d16" rx="12" />

              {/* Closed Particle Chamber */}
              <g transform="translate(60, 40)">
                <rect x="0" y="0" width="300" height="240" fill="#0f172a" stroke="#475569" strokeWidth="4" rx="8" />

                {/* Movable Pressure Piston at Top */}
                <rect x="4" y={isGas ? 20 : isLiquid ? 50 : 80} width="292" height="14" fill="#64748b" />
                <line x1="150" y1={isGas ? 20 : isLiquid ? 50 : 80} x2="150" y2="0" stroke="#94a3b8" strokeWidth="8" />

                {/* Particles Rendering based on phase */}
                {isSolid && (
                  /* Solid: Hexagonal rigid lattice with slight thermal jitter */
                  <g transform="translate(60, 110)">
                    {[...Array(5)].map((_, row) =>
                      [...Array(6)].map((_, col) => {
                        const jitterX = Math.sin(ticker * 0.3 + row * col) * 1.5;
                        const jitterY = Math.cos(ticker * 0.3 + row + col) * 1.5;
                        return (
                          <g key={`${row}-${col}`}>
                            <circle
                              cx={col * 30 + (row % 2) * 15 + jitterX}
                              cy={row * 24 + jitterY}
                              r="9"
                              fill="#38bdf8"
                              stroke="#0284c7"
                              strokeWidth="1.5"
                            />
                          </g>
                        );
                      })
                    )}
                  </g>
                )}

                {isLiquid && (
                  /* Liquid: Particles sliding around bottom */
                  <g transform="translate(20, 130)">
                    {[...Array(30)].map((_, idx) => {
                      const col = idx % 8;
                      const row = Math.floor(idx / 8);
                      const slideX = Math.sin(ticker * 0.05 + idx) * 8;
                      const slideY = Math.cos(ticker * 0.05 + idx * 2) * 5;
                      return (
                        <circle
                          key={idx}
                          cx={col * 32 + slideX + 20}
                          cy={row * 22 + slideY + 15}
                          r="9"
                          fill="#06b6d4"
                          stroke="#0891b2"
                          strokeWidth="1.5"
                        />
                      );
                    })}
                  </g>
                )}

                {isGas && (
                  /* Gas: High-speed bouncing particles everywhere */
                  <g>
                    {[...Array(24)].map((_, idx) => {
                      const speed = 2 + (idx % 3);
                      const posX = (20 + (idx * 45 + ticker * speed * 3)) % 260;
                      const posY = (40 + (idx * 35 + ticker * speed * 2)) % 180;
                      return (
                        <g key={idx}>
                          <circle cx={posX} cy={posY} r="8" fill="#f43f5e" stroke="#fb7185" strokeWidth="1.5" />
                          {/* Motion streak line */}
                          <line x1={posX - 6} y1={posY - 4} x2={posX} y2={posY} stroke="#fda4af" strokeWidth="1.5" />
                        </g>
                      );
                    })}
                  </g>
                )}
              </g>

              {/* Bunsen Burner underneath */}
              <g transform="translate(180, 290)">
                <rect x="25" y="45" width="30" height="40" fill="#475569" rx="3" />
                {toggleActive && temp > -20 && (
                  <path
                    d={`M 35,45 Q 40,${20 - Math.min(30, temp / 5)} 40,${10 - Math.min(20, temp / 6)} Q 40,${20 - Math.min(30, temp / 5)} 45,45 Z`}
                    fill="#f59e0b"
                    stroke="#ef4444"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                )}
                <text x="0" y="80" fill="#94a3b8" fontSize="11">Thermal Source</text>
              </g>

              {/* Right Side: Phase Data Dashboard */}
              <g transform="translate(400, 50)">
                <rect x="0" y="0" width="170" height="230" rx="8" fill="#1e293b" stroke="#334155" />
                <text x="15" y="30" fill="#f8fafc" fontSize="14" fontWeight="bold">Thermodynamics</text>

                <text x="15" y="65" fill="#94a3b8" fontSize="11">Temperature:</text>
                <text x="15" y="85" fill="#38bdf8" fontSize="18" fontWeight="bold">{temp}°C</text>

                <text x="15" y="120" fill="#94a3b8" fontSize="11">Active State:</text>
                <text x="15" y="140" fill={isSolid ? '#38bdf8' : isLiquid ? '#22c55e' : '#f43f5e'} fontSize="16" fontWeight="bold">
                  {isSolid ? '🧊 Solid (Ice)' : isLiquid ? '💧 Liquid (Water)' : '💨 Gas (Steam)'}
                </text>

                <text x="15" y="175" fill="#94a3b8" fontSize="11">Kinetic Energy:</text>
                <text x="15" y="195" fill="#cbd5e1" fontSize="12">
                  {isSolid ? 'Vibrational Lattice' : isLiquid ? 'Translational Flow' : 'High Velocity Bounce'}
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Kinetic Theory:</span> Solids have locked crystalline bonds; liquids flow with definite volume; gases have high thermal energy and freely expand.
            </div>
          </div>
        );
      }

      // 8. Bohr Atom & Periodic Table
      case 'periodic-table-intro': {
        const atomicZ = Math.max(1, Math.min(11, sliderValue || 6));
        const elements = [
          { z: 1, sym: 'H', name: 'Hydrogen', k: 1, l: 0, m: 0 },
          { z: 2, sym: 'He', name: 'Helium', k: 2, l: 0, m: 0 },
          { z: 3, sym: 'Li', name: 'Lithium', k: 2, l: 1, m: 0 },
          { z: 6, sym: 'C', name: 'Carbon', k: 2, l: 4, m: 0 },
          { z: 7, sym: 'N', name: 'Nitrogen', k: 2, l: 5, m: 0 },
          { z: 8, sym: 'O', name: 'Oxygen', k: 2, l: 6, m: 0 },
          { z: 11, sym: 'Na', name: 'Sodium', k: 2, l: 8, m: 1 },
        ];
        const activeElem = elements.find((e) => e.z === atomicZ) || elements[3];

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="400" fill="#090d16" rx="12" />

              {/* Left: Bohr Orbital Diagram */}
              <g transform="translate(220, 200)">
                {/* Concentric Quantum Shells */}
                {/* K-Shell (n=1) */}
                <circle cx="0" cy="0" r="55" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4,3" />
                <text x="40" y="-45" fill="#38bdf8" fontSize="10">n=1 (K)</text>

                {/* L-Shell (n=2) */}
                {activeElem.l > 0 && (
                  <>
                    <circle cx="0" cy="0" r="105" fill="none" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="80" y="-85" fill="#818cf8" fontSize="10">n=2 (L)</text>
                  </>
                )}

                {/* M-Shell (n=3) */}
                {activeElem.m > 0 && (
                  <>
                    <circle cx="0" cy="0" r="150" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="110" y="-125" fill="#fbbf24" fontSize="10">n=3 (M)</text>
                  </>
                )}

                {/* Central Dense Nucleus */}
                <circle cx="0" cy="0" r="26" fill="#dc2626" stroke="#fca5a5" strokeWidth="3" />
                <text x="-12" y="-4" fill="#ffffff" fontSize="11" fontWeight="bold">+{activeElem.z}p</text>
                <text x="-12" y="10" fill="#fee2e2" fontSize="9">Nucleus</text>

                {/* K-Shell Electrons (Revolving) */}
                {[...Array(activeElem.k)].map((_, kIdx) => {
                  const angle = (ticker * 2 + kIdx * 180) * (Math.PI / 180);
                  return (
                    <circle
                      key={`k-${kIdx}`}
                      cx={Math.cos(angle) * 55}
                      cy={Math.sin(angle) * 55}
                      r="6"
                      fill="#38bdf8"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* L-Shell Electrons */}
                {[...Array(activeElem.l)].map((_, lIdx) => {
                  const angle = (ticker * 1.2 + (lIdx * 360) / activeElem.l) * (Math.PI / 180);
                  return (
                    <circle
                      key={`l-${lIdx}`}
                      cx={Math.cos(angle) * 105}
                      cy={Math.sin(angle) * 105}
                      r="6"
                      fill="#818cf8"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* M-Shell Electrons */}
                {[...Array(activeElem.m)].map((_, mIdx) => {
                  const angle = (ticker * 0.8 + (mIdx * 360) / activeElem.m) * (Math.PI / 180);
                  return (
                    <circle
                      key={`m-${mIdx}`}
                      cx={Math.cos(angle) * 150}
                      cy={Math.sin(angle) * 150}
                      r="6"
                      fill="#fbbf24"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </g>

              {/* Right: Element Profile Card */}
              <g transform="translate(420, 50)">
                <rect x="0" y="0" width="160" height="290" rx="10" fill="#1e293b" stroke="#334155" />
                <text x="20" y="30" fill="#38bdf8" fontSize="12" fontWeight="bold">Periodic Element</text>

                {/* Element Symbol Box */}
                <rect x="25" y="45" width="110" height="100" rx="8" fill="#0f172a" stroke="#475569" />
                <text x="35" y="70" fill="#94a3b8" fontSize="12">{activeElem.z}</text>
                <text x="55" y="115" fill="#f8fafc" fontSize="36" fontWeight="bold">{activeElem.sym}</text>
                <text x="40" y="135" fill="#cbd5e1" fontSize="11">{activeElem.name}</text>

                <text x="20" y="175" fill="#94a3b8" fontSize="11">Electron Config:</text>
                <text x="20" y="195" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  K:{activeElem.k} {activeElem.l > 0 ? `| L:${activeElem.l}` : ''} {activeElem.m > 0 ? `| M:${activeElem.m}` : ''}
                </text>

                <text x="20" y="225" fill="#94a3b8" fontSize="11">Valence Electrons:</text>
                <text x="20" y="245" fill="#fbbf24" fontSize="16" fontWeight="bold">
                  {activeElem.m > 0 ? activeElem.m : activeElem.l > 0 ? activeElem.l : activeElem.k} e⁻
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Atomic Model:</span> Protons and neutrons sit tightly inside the dense nucleus, surrounded by electrons orbiting in quantized K (max 2) and L (max 8) shells.
            </div>
          </div>
        );
      }

      // 9. Water Molecule & Polarity
      case 'chem-water-molecule': {
        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                Water Molecule (H₂O) Polarity & Hydrogen Bonding
              </text>

              {/* Central Water Molecule */}
              <g transform="translate(240, 160)">
                {/* 104.5 Degree Angle Arc */}
                <path d="M -50,60 Q 0,0 50,60" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />
                <text x="-20" y="45" fill="#fbbf24" fontSize="12" fontWeight="bold">104.5°</text>

                {/* Covalent Bonds */}
                <line x1="0" y1="0" x2="-80" y2="70" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
                <line x1="0" y1="0" x2="80" y2="70" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />

                {/* Oxygen Atom (Negative pole) */}
                <circle cx="0" cy="0" r="38" fill="#dc2626" stroke="#f87171" strokeWidth="3" />
                <text x="-8" y="7" fill="#ffffff" fontSize="20" fontWeight="bold">O</text>
                <text x="-12" y="-45" fill="#fca5a5" fontSize="14" fontWeight="bold">δ⁻ (Partial -)</text>

                {/* Hydrogen Atoms (Positive poles) */}
                <circle cx="-80" cy="70" r="22" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2.5" />
                <text x="-86" y="77" fill="#0f172a" fontSize="15" fontWeight="bold">H</text>
                <text x="-125" y="85" fill="#7dd3fc" fontSize="13" fontWeight="bold">δ⁺</text>

                <circle cx="80" cy="70" r="22" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2.5" />
                <text x="74" y="77" fill="#0f172a" fontSize="15" fontWeight="bold">H</text>
                <text x="110" y="85" fill="#7dd3fc" fontSize="13" fontWeight="bold">δ⁺</text>

                {/* Dipole Moment Arrow */}
                <line x1="0" y1="65" x2="0" y2="-20" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrow)" />
                <line x1="-8" y1="65" x2="8" y2="65" stroke="#fbbf24" strokeWidth="3" />
                <text x="10" y="25" fill="#fde047" fontSize="11" fontWeight="bold">Dipole Vector (μ)</text>
              </g>

              {/* Neighboring Molecule with Hydrogen Bond */}
              {toggleActive && (
                <g transform="translate(450, 80)">
                  <circle cx="0" cy="0" r="26" fill="#dc2626" stroke="#f87171" strokeWidth="2" />
                  <text x="-6" y="5" fill="#ffffff" fontSize="14" fontWeight="bold">O</text>
                  {/* Dashed Hydrogen Bond */}
                  <line x1="-130" y1="150" x2="-26" y2="0" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4,4" />
                  <text x="-105" y="65" fill="#38bdf8" fontSize="11" fontWeight="bold">Hydrogen Bond</text>
                </g>
              )}

              {/* Footer explanation */}
              <rect x="30" y="325" width="540" height="35" rx="8" fill="#1e293b" />
              <text x="45" y="347" fill="#cbd5e1" fontSize="11">
                Oxygen's high electronegativity attracts electrons, making water a polar solvent with high cohesion and surface tension.
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Electrostatics:</span> Oxygen pulls electrons with greater force, creating partial charges that form sticky hydrogen bonds with neighboring water molecules.
            </div>
          </div>
        );
      }

      // 10. Electric Circuits
      case 'electric-circuits': {
        const voltage = sliderValue || 6.0;
        const resistance = secondarySliderValue || 15;
        const current = (voltage / resistance).toFixed(2);
        const isClosed = toggleActive;
        const electronSpeed = isClosed ? Number(current) * 2 : 0;
        const electronOffset = (ticker * electronSpeed) % 80;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                DC Circuit Breadboard: Ohm’s Law (I = V / R)
              </text>

              {/* Copper Conductor Loop */}
              <rect x="80" y="70" width="360" height="230" rx="12" fill="none" stroke="#f59e0b" strokeWidth="6" />

              {/* Animated Electrons in Wire */}
              {isClosed && (
                <g>
                  {[...Array(14)].map((_, eIdx) => {
                    const pos = (eIdx * 65 + electronOffset) % 900;
                    let ex = 80;
                    let ey = 70;
                    if (pos < 360) {
                      ex = 80 + pos;
                      ey = 70;
                    } else if (pos < 590) {
                      ex = 440;
                      ey = 70 + (pos - 360);
                    } else if (pos < 950) {
                      ex = 440 - (pos - 590);
                      ey = 300;
                    } else {
                      ex = 80;
                      ey = 300 - (pos - 950);
                    }
                    return (
                      <circle key={eIdx} cx={ex} cy={ey} r="4" fill="#38bdf8" />
                    );
                  })}
                </g>
              )}

              {/* DC Battery Cell (Left) */}
              <g transform="translate(60, 160)">
                <rect x="0" y="0" width="40" height="60" fill="#1e293b" stroke="#64748b" strokeWidth="2" rx="4" />
                <line x1="20" y1="-20" x2="20" y2="0" stroke="#f59e0b" strokeWidth="6" />
                <line x1="20" y1="60" x2="20" y2="80" stroke="#f59e0b" strokeWidth="6" />
                <text x="14" y="22" fill="#ef4444" fontSize="14" fontWeight="bold">+</text>
                <text x="15" y="50" fill="#38bdf8" fontSize="16" fontWeight="bold">-</text>
                <text x="-40" y="35" fill="#f8fafc" fontSize="12" fontWeight="bold">{voltage}V</text>
              </g>

              {/* Knife Switch (Top) */}
              <g transform="translate(240, 70)">
                <circle cx="0" cy="0" r="6" fill="#cbd5e1" />
                <circle cx="40" cy="0" r="6" fill="#cbd5e1" />
                {isClosed ? (
                  <line x1="0" y1="0" x2="40" y2="0" stroke="#22c55e" strokeWidth="5" />
                ) : (
                  <line x1="0" y1="0" x2="30" y2="-25" stroke="#ef4444" strokeWidth="5" />
                )}
                <text x="-5" y="-15" fill={isClosed ? '#4ade80' : '#f87171'} fontSize="11" fontWeight="bold">
                  {isClosed ? 'Switch Closed (ON)' : 'Switch Open (OFF)'}
                </text>
              </g>

              {/* Incandescent Lightbulb (Right) */}
              <g transform="translate(440, 160)">
                {/* Bulb Glow Aura */}
                {isClosed && (
                  <circle cx="0" cy="25" r={20 + Number(current) * 20} fill="#fef08a" fillOpacity={Math.min(0.8, Number(current) * 0.4)} />
                )}
                <circle cx="0" cy="25" r="22" fill="#fef9c3" stroke="#eab308" strokeWidth="2" />
                {/* Filament */}
                <path d="M -8,32 L -4,15 L 4,15 L 8,32" fill="none" stroke={isClosed ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                <text x="30" y="30" fill="#fef08a" fontSize="11" fontWeight="bold">{resistance}Ω Bulb</text>
              </g>

              {/* Real-Time Ohm’s Law HUD Panel */}
              <g transform="translate(180, 130)">
                <rect x="0" y="0" width="160" height="120" rx="8" fill="#0f172a" stroke="#334155" />
                <text x="15" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Ohm’s Law Metrics</text>
                <text x="15" y="50" fill="#94a3b8" fontSize="11">Voltage (V): <span className="text-white font-bold">{voltage} V</span></text>
                <text x="15" y="70" fill="#94a3b8" fontSize="11">Resistance (R): <span className="text-white font-bold">{resistance} Ω</span></text>
                <text x="15" y="95" fill="#22c55e" fontSize="13" fontWeight="bold">
                  Current (I): {isClosed ? `${current} A` : '0.00 A'}
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Electronics:</span> Closing the switch completes the circuit, allowing electrons to circulate. Higher voltage increases current (I = V / R), intensifying the bulb filament glow.
            </div>
          </div>
        );
      }

      // 11. Optics & Refraction
      case 'light-optics-refraction': {
        const incidentAngle = sliderValue || 30;
        const nGlass = secondarySliderValue || 1.52;
        // Snell's Law: n1 * sin(theta1) = n2 * sin(theta2)
        const rad1 = (incidentAngle * Math.PI) / 180;
        const sin2 = (1.0 * Math.sin(rad1)) / nGlass;
        const rad2 = Math.asin(Math.min(0.99, sin2));
        const theta2 = (rad2 * 180) / Math.PI;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                Snell’s Law of Refraction: n₁ sin(θ₁) = n₂ sin(θ₂)
              </text>

              {/* Glass Prism Block */}
              <g transform="translate(250, 80)">
                <polygon points="50,20 180,200 0,200" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="3" />
                <text x="50" y="150" fill="#7dd3fc" fontSize="13" fontWeight="bold">Crown Glass</text>
                <text x="60" y="170" fill="#bae6fd" fontSize="10">n₂ = {nGlass.toFixed(2)}</text>
              </g>

              {/* Normal dashed line */}
              <line x1="220" y1="120" x2="310" y2="180" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4,4" />

              {/* Incident Laser Ray */}
              <line x1="80" y1="80" x2="265" y2="150" stroke="#ef4444" strokeWidth="3" />
              <text x="90" y="70" fill="#fca5a5" fontSize="11" fontWeight="bold">Incident Ray (θ₁ = {incidentAngle}°)</text>

              {/* Refracted Ray inside prism */}
              <line x1="265" y1="150" x2="360" y2="185" stroke="#fbbf24" strokeWidth="3" />

              {/* Rainbow Chromatic Dispersion exiting prism */}
              {toggleActive && (
                <g>
                  <line x1="360" y1="185" x2="520" y2="175" stroke="#ef4444" strokeWidth="2.5" />
                  <line x1="360" y1="185" x2="520" y2="190" stroke="#22c55e" strokeWidth="2.5" />
                  <line x1="360" y1="185" x2="520" y2="205" stroke="#8b5cf6" strokeWidth="2.5" />
                  <text x="490" y="160" fill="#fca5a5" fontSize="9">Red (bends least)</text>
                  <text x="490" y="225" fill="#c4b5fd" fontSize="9">Violet (bends most)</text>
                </g>
              )}

              {/* Calculation Box */}
              <g transform="translate(30, 260)">
                <rect x="0" y="0" width="540" height="85" rx="8" fill="#1e293b" />
                <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Ray Optics Metrics:</text>
                <text x="20" y="48" fill="#cbd5e1" fontSize="12">
                  Air (n₁ = 1.00) ➔ Glass (n₂ = {nGlass.toFixed(2)})
                </text>
                <text x="20" y="70" fill="#22c55e" fontSize="13" fontWeight="bold">
                  Angle of Incidence θ₁ = {incidentAngle}° | Angle of Refraction θ₂ = {theta2.toFixed(1)}°
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Wave Optics:</span> Light slows down as it crosses into denser glass, bending toward the normal. Different wavelengths bend at slightly different angles, dispersing white light into a rainbow.
            </div>
          </div>
        );
      }

      // 12. Forces & Newton's Laws
      case 'forces-newtons-laws': {
        const ballsPulled = sliderValue || 1;
        const swingCycle = Math.sin(ticker * 0.1);
        const leftSwing = swingCycle < 0 ? swingCycle * 35 : 0;
        const rightSwing = swingCycle > 0 ? swingCycle * 35 : 0;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                Newton’s Cradle: Conservation of Linear Momentum (p = mv)
              </text>

              {/* Suspension Frame */}
              <rect x="120" y="60" width="360" height="14" rx="4" fill="#475569" stroke="#64748b" />

              {/* 5 Steel Balls */}
              {[...Array(5)].map((_, bIdx) => {
                const pivotX = 220 + bIdx * 40;
                let angle = 0;
                if (bIdx < ballsPulled) {
                  angle = leftSwing;
                } else if (bIdx >= 5 - ballsPulled) {
                  angle = rightSwing;
                }

                const rad = (angle * Math.PI) / 180;
                const ballX = pivotX + Math.sin(rad) * 160;
                const ballY = 74 + Math.cos(rad) * 160;

                return (
                  <g key={bIdx}>
                    {/* Bifilar suspension wires */}
                    <line x1={pivotX - 6} y1="74" x2={ballX} y2={ballY} stroke="#cbd5e1" strokeWidth="1.5" />
                    <line x1={pivotX + 6} y1="74" x2={ballX} y2={ballY} stroke="#cbd5e1" strokeWidth="1.5" />
                    {/* Ball Sphere */}
                    <circle cx={ballX} cy={ballY} r="18" fill="#94a3b8" stroke="#f8fafc" strokeWidth="2" />
                    <circle cx={ballX - 5} cy={ballY - 5} r="4" fill="#ffffff" />
                  </g>
                );
              })}

              {/* Action - Reaction Vectors */}
              <g transform="translate(140, 290)">
                <rect x="0" y="0" width="320" height="60" rx="8" fill="#1e293b" />
                <text x="15" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">
                  Balls Pulled: {ballsPulled} | Outcoming Balls: {ballsPulled}
                </text>
                <text x="15" y="45" fill="#22c55e" fontSize="12">
                  Newton’s 3rd Law: Action Force = -Reaction Force
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Mechanics:</span> When the swinging ball strikes, momentum travels through the stationary center balls, launching the opposite ball with identical velocity.
            </div>
          </div>
        );
      }

      // 13. Solar System & Orbits
      case 'phys-solar-system': {
        const orbitSpeed = sliderValue || 1;
        const earthAngle = ((ticker * orbitSpeed * 0.8) % 360) * (Math.PI / 180);
        const marsAngle = ((ticker * orbitSpeed * 0.5) % 360) * (Math.PI / 180);

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                Heliocentric Orbital Gravity & Kepler’s Laws
              </text>

              {/* Central Glowing Sun */}
              <g transform="translate(300, 190)">
                <circle cx="0" cy="0" r="32" fill="#f59e0b" stroke="#fbbf24" strokeWidth="3" />
                <circle cx="0" cy="0" r="45" fill="#fef08a" fillOpacity="0.2" className="animate-pulse" />
                <text x="-12" y="5" fill="#ffffff" fontSize="13" fontWeight="bold">Sun</text>

                {/* Elliptical Orbits */}
                <ellipse cx="0" cy="0" rx="110" ry="85" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="3,3" />
                <ellipse cx="0" cy="0" rx="190" ry="145" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="3,3" />

                {/* Earth */}
                <g transform={`translate(${Math.cos(earthAngle) * 110}, ${Math.sin(earthAngle) * 85})`}>
                  <circle cx="0" cy="0" r="9" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  {/* Gravitational vector pointing to Sun */}
                  <line x1="0" y1="0" x2={-Math.cos(earthAngle) * 25} y2={-Math.sin(earthAngle) * 20} stroke="#ef4444" strokeWidth="2" />
                  <text x="12" y="4" fill="#7dd3fc" fontSize="10">Earth</text>
                </g>

                {/* Mars */}
                <g transform={`translate(${Math.cos(marsAngle) * 190}, ${Math.sin(marsAngle) * 145})`}>
                  <circle cx="0" cy="0" r="7" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
                  <text x="10" y="4" fill="#fca5a5" fontSize="10">Mars</text>
                </g>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Gravity:</span> Continuous freefall in an ellipse—gravity provides the inward centripetal acceleration balancing tangential velocity.
            </div>
          </div>
        );
      }

      // 14. EM Wave
      case 'phys-em-wave': {
        const waveLen = sliderValue || 60;
        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#38bdf8" fontSize="15" fontWeight="bold">
                Electromagnetic Wave: Oscillating E-Field & B-Field
              </text>

              {/* Propagation Axis */}
              <line x1="40" y1="190" x2="560" y2="190" stroke="#64748b" strokeWidth="2" />
              <polygon points="560,190 545,185 545,195" fill="#64748b" />
              <text x="500" y="180" fill="#94a3b8" fontSize="11">Travel c</text>

              {/* Transverse E-Field Wave (Cyan) */}
              <path
                d={[...Array(500)].map((_, i) => {
                  const x = 50 + i;
                  const y = 190 + Math.sin((x + ticker * 2) / (waveLen / 5)) * 60;
                  return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                }).join(' ')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
              />

              {/* Labeled E-Field Vectors */}
              <text x="70" y="110" fill="#38bdf8" fontSize="12" fontWeight="bold">Electric Field (E)</text>
              <text x="70" y="270" fill="#818cf8" fontSize="12" fontWeight="bold">Magnetic Field (B)</text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              💡 <span className="text-teal-400 font-semibold">2D Wave Mechanics:</span> Electromagnetic waves carry energy through the vacuum of space via perpendicular electric and magnetic field oscillations.
            </div>
          </div>
        );
      }

      // 15. Chemistry: Stoichiometry Balance
      case 'math-ratios-chemistry': {
        const hMoles = sliderValue ?? 4;
        const oMoles = secondarySliderValue ?? 2;
        const isBalanced = hMoles === oMoles * 2;
        const tilt = isBalanced ? 0 : hMoles > oMoles * 2 ? -8 : 8;
        const h2oYield = Math.min(hMoles, oMoles * 2);
        const limitingText = isBalanced
          ? 'Balanced · Zero Leftover Reactant'
          : hMoles < oMoles * 2
          ? `Limiting: H₂ (yields ${h2oYield} mol H₂O)`
          : `Limiting: O₂ (yields ${h2oYield} mol H₂O)`;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="30" y="35" fill="#2dd4bf" fontSize="15" fontWeight="bold">
                Chemistry Stoichiometry: 2H₂ + O₂ → 2H₂O
              </text>

              {/* Balance Scale Fulcrum */}
              <g transform="translate(300, 210)">
                <polygon points="0,0 -25,60 25,60" fill="#475569" stroke="#64748b" strokeWidth="2" />

                {/* Tilting Beam */}
                <g transform={`rotate(${tilt})`}>
                  <rect x="-180" y="-6" width="360" height="12" rx="4" fill="#94a3b8" />

                  {/* Left Pan (H2) */}
                  <line x1="-150" y1="6" x2="-150" y2="58" stroke="#cbd5e1" strokeWidth="2" />
                  <ellipse cx="-150" cy="58" rx="54" ry="12" fill="#0284c7" />
                  <text x="-150" y="52" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">{hMoles} mol H₂</text>

                  {/* Right Pan (O2) */}
                  <line x1="150" y1="6" x2="150" y2="58" stroke="#cbd5e1" strokeWidth="2" />
                  <ellipse cx="150" cy="58" rx="54" ry="12" fill="#dc2626" />
                  <text x="150" y="52" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">{oMoles} mol O₂</text>
                </g>
              </g>

              {/* Status Badge */}
              <g transform="translate(135, 304)">
                <rect x="0" y="0" width="330" height="44" rx="10" fill="#1e293b" stroke={isBalanced ? '#22c55e' : '#f87171'} strokeWidth="1.5" />
                <text x="165" y="27" textAnchor="middle" fill={isBalanced ? '#4ade80' : '#fca5a5'} fontSize="13" fontWeight="bold">
                  {limitingText}
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-teal-400 font-semibold">Stoichiometry Rule:</span> Hydrogen and Oxygen react in an exact 2:1 mole ratio to form water.
            </div>
          </div>
        );
      }

      // 16. Physics: Kinematics Motion Graphs
      case 'math-motion-graphs': {
        const accel = sliderValue ?? 1.5;
        const v0 = secondarySliderValue ?? 0;
        const cartT = (ticker % 300) / 60; // 0 to 5 seconds
        const maxS = Math.max(10, v0 * 5 + 0.5 * accel * 25);
        const curS = v0 * cartT + 0.5 * accel * cartT * cartT;
        const cartX = 80 + (curS / maxS) * 410;
        const curV = (v0 + accel * cartT).toFixed(1);

        const curvePath = Array.from({ length: 71 }, (_, i) => {
          const t = i / 14; // 0 to 5 s
          const x = t * 76;
          const s = v0 * t + 0.5 * accel * t * t;
          const y = -(s / maxS) * 155;
          return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
        }).join(' ');

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="28" y="34" fill="#60a5fa" fontSize="15" fontWeight="bold">
                Physics Kinematics: s(t) = v₀t + ½at² · a={accel} m/s² · v₀={v0} m/s
              </text>

              {/* Cart moving along top track */}
              <line x1="80" y1="90" x2="520" y2="90" stroke="#475569" strokeWidth="4" />
              <g transform={`translate(${Math.min(490, cartX)}, 70)`}>
                <rect x="0" y="0" width="32" height="18" rx="4" fill="#3b82f6" />
                <circle cx="7" cy="18" r="4" fill="#e2e8f0" />
                <circle cx="25" cy="18" r="4" fill="#e2e8f0" />
                {toggleActive && (
                  <line x1="34" y1="9" x2={34 + Math.min(48, (v0 + accel * cartT) * 3)} y2="9" stroke="#fbbf24" strokeWidth="3" />
                )}
              </g>
              <text x="520" y="64" textAnchor="end" fill="#94a3b8" fontSize="11">
                t = {cartT.toFixed(1)}s · s = {curS.toFixed(1)}m · v = {curV} m/s
              </text>

              {/* Distance-Time Graph Axes */}
              <g transform="translate(88, 315)">
                <line x1="0" y1="0" x2="395" y2="0" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="0" y1="0" x2="0" y2="-170" stroke="#cbd5e1" strokeWidth="2" />
                {[0, 1, 2, 3, 4, 5].map((sec) => (
                  <g key={sec} transform={`translate(${sec * 76}, 0)`}>
                    <line y1="0" y2="5" stroke="#64748b" strokeWidth="1.5" />
                    <text y="18" textAnchor="middle" fill="#64748b" fontSize="10">{sec}s</text>
                  </g>
                ))}
                <text x="405" y="4" fill="#94a3b8" fontSize="11">Time (s)</text>
                <text x="-8" y="-176" textAnchor="start" fill="#94a3b8" fontSize="11">Dist ({Math.round(maxS)}m max)</text>

                {/* Live Curve */}
                <path d={curvePath} fill="none" stroke={accel === 0 ? '#38bdf8' : '#22c55e'} strokeWidth="3.5" strokeLinecap="round" />

                {/* Live Moving Marker */}
                <circle cx={cartT * 76} cy={-(curS / maxS) * 155} r="5.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
              </g>
              <text x="300" y="362" textAnchor="middle" fill={accel === 0 ? '#38bdf8' : '#4ade80'} fontSize="12" fontWeight="bold">
                {accel === 0
                  ? v0 === 0
                    ? 'At Rest (Horizontal Flat Line, v = 0)'
                    : 'Constant Velocity (Straight Diagonal Line)'
                  : 'Constant Acceleration (Upward Quadratic Parabola)'}
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-blue-400 font-semibold">Kinematics Rule:</span> Set a = 0 m/s² for a straight constant-speed line; increase a to bend the curve upward.
            </div>
          </div>
        );
      }

      // 17. Mathematics: Platonic Solids Dynamic 2D Nets & Euler Proof
      case 'math-platonic-solids': {
        const idx = Math.max(1, Math.min(5, Math.round(sliderValue ?? 2)));
        const foldPct = Math.max(0, Math.min(100, secondarySliderValue ?? 0));
        const foldScale = 1 - foldPct * 0.0028;

        const solids = [
          { name: 'Tetrahedron', faceShape: 'Equilateral Triangles', V: 4, E: 6, F: 4, color: '#f43f5e' },
          { name: 'Cube (Hexahedron)', faceShape: 'Squares', V: 8, E: 12, F: 6, color: '#06b6d4' },
          { name: 'Octahedron', faceShape: 'Equilateral Triangles', V: 6, E: 12, F: 8, color: '#10b981' },
          { name: 'Dodecahedron', faceShape: 'Regular Pentagons', V: 20, E: 30, F: 12, color: '#f59e0b' },
          { name: 'Icosahedron', faceShape: 'Equilateral Triangles', V: 12, E: 30, F: 20, color: '#8b5cf6' },
        ];
        const s = solids[idx - 1];
        const euler = s.V - s.E + s.F;

        const drawPentagon = (cx: number, cy: number, r: number) =>
          Array.from({ length: 5 }, (_, k) => {
            const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
            return `${cx + r * Math.cos(ang)},${cy + r * Math.sin(ang)}`;
          }).join(' ');

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="28" y="34" fill="#fbbf24" fontSize="15" fontWeight="bold">
                Platonic Solid #{idx}: {s.name} · 2D Net ({foldPct}% Fold Preview)
              </text>

              {/* Dynamic 2D Planar Net */}
              <g transform={`translate(215, 165) scale(${foldScale})`}>
                {idx === 1 && (
                  <g fill={s.color} fillOpacity="0.82" stroke="#f8fafc" strokeWidth={toggleActive ? 2 : 0.6}>
                    <polygon points="0,-68 -40,0 40,0" />
                    <polygon points="-40,0 40,0 0,68" />
                    <polygon points="-40,0 -80,-68 0,-68" />
                    <polygon points="40,0 80,-68 0,-68" />
                  </g>
                )}
                {idx === 2 && (
                  <g transform="translate(-85, -75)" fill={s.color} fillOpacity="0.82" stroke="#f8fafc" strokeWidth={toggleActive ? 2 : 0.6}>
                    <rect x="48" y="0" width="48" height="48" />
                    <rect x="0" y="48" width="48" height="48" />
                    <rect x="48" y="48" width="48" height="48" fillOpacity="0.98" />
                    <rect x="96" y="48" width="48" height="48" />
                    <rect x="144" y="48" width="48" height="48" />
                    <rect x="48" y="96" width="48" height="48" />
                  </g>
                )}
                {idx === 3 && (
                  <g fill={s.color} fillOpacity="0.82" stroke="#f8fafc" strokeWidth={toggleActive ? 1.8 : 0.5}>
                    {[-96, -48, 0, 48].map((ox, i) => (
                      <g key={i}>
                        <polygon points={`${ox},0 ${ox + 24},-42 ${ox + 48},0`} />
                        <polygon points={`${ox},0 ${ox + 24},42 ${ox + 48},0`} fillOpacity="0.65" />
                      </g>
                    ))}
                  </g>
                )}
                {idx === 4 && (
                  <g fill={s.color} fillOpacity="0.82" stroke="#f8fafc" strokeWidth={toggleActive ? 1.8 : 0.5}>
                    {/* 1 central + 5 ring pentagons (top hemisphere) + offset bottom cluster */}
                    <polygon points={drawPentagon(-48, 0, 26)} fillOpacity="0.98" />
                    {[0, 1, 2, 3, 4].map((k) => {
                      const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
                      return (
                        <polygon
                          key={`t-${k}`}
                          points={drawPentagon(-48 + 46 * Math.cos(ang), 46 * Math.sin(ang), 24)}
                        />
                      );
                    })}
                    <polygon points={drawPentagon(78, 0, 26)} fillOpacity="0.98" />
                    {[0, 1, 2, 3, 4].map((k) => {
                      const ang = Math.PI / 2 + (k * 2 * Math.PI) / 5;
                      return (
                        <polygon
                          key={`b-${k}`}
                          points={drawPentagon(78 + 46 * Math.cos(ang), 46 * Math.sin(ang), 24)}
                        />
                      );
                    })}
                  </g>
                )}
                {idx === 5 && (
                  <g transform="translate(-145, -10)" fill={s.color} fillOpacity="0.82" stroke="#f8fafc" strokeWidth={toggleActive ? 1.5 : 0.5}>
                    {[0, 1, 2, 3, 4].map((k) => {
                      const x = k * 54;
                      return (
                        <g key={k}>
                          <polygon points={`${x + 27},-68 ${x},-22 ${x + 54},-22`} />
                          <polygon points={`${x},-22 ${x + 54},-22 ${x + 27},24`} fillOpacity="0.65" />
                          <polygon points={`${x + 27},24 ${x + 54},-22 ${x + 81},24`} />
                          <polygon points={`${x + 27},24 ${x + 81},24 ${x + 54},70`} fillOpacity="0.65" />
                        </g>
                      );
                    })}
                  </g>
                )}
              </g>

              {/* Euler Formula Verification Card */}
              <g transform="translate(415, 76)">
                <rect width="160" height="218" rx="12" fill="#1e293b" stroke={s.color} strokeWidth="2" />
                <text x="16" y="28" fill={s.color} fontSize="13" fontWeight="bold">{s.name}</text>
                <text x="16" y="48" fill="#94a3b8" fontSize="10">{s.faceShape}</text>
                <line x1="16" y1="62" x2="144" y2="62" stroke="#334155" />
                <text x="16" y="88" fill="#e2e8f0" fontSize="13">Vertices (V): <tspan fontWeight="bold" fill="#38bdf8">{s.V}</tspan></text>
                <text x="16" y="116" fill="#e2e8f0" fontSize="13">Edges (E): <tspan fontWeight="bold" fill="#fbbf24">{s.E}</tspan></text>
                <text x="16" y="144" fill="#e2e8f0" fontSize="13">Faces (F): <tspan fontWeight="bold" fill={s.color}>{s.F}</tspan></text>
                <line x1="16" y1="160" x2="144" y2="160" stroke="#334155" />
                <text x="16" y="182" fill="#94a3b8" fontSize="10">Euler: V − E + F</text>
                <text x="16" y="204" fill="#4ade80" fontSize="15" fontWeight="bold">
                  {s.V} − {s.E} + {s.F} = {euler} ✓
                </text>
              </g>
              <text x="215" y="346" textAnchor="middle" fill="#94a3b8" fontSize="11">
                Slide Solid Selector (1–5) to compare all five regular convex polyhedra
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-amber-400 font-semibold">Geometry Rule:</span> All five Platonic solids satisfy Euler’s formula V − E + F = 2.
            </div>
          </div>
        );
      }

      // 18. Mathematics: Vectors & Coordinate Plane
      case 'math-vector-plane': {
        const ax = sliderValue ?? 4;
        const ay = secondarySliderValue ?? 3;
        const unit = 17;
        const mag = Math.sqrt(ax * ax + ay * ay);
        const theta = mag === 0 ? 0 : (Math.atan2(ay, ax) * 180) / Math.PI;
        const px = ax * unit;
        const py = -ay * unit;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <defs>
                <marker id="vec-arrow-green" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#22c55e" />
                </marker>
                <marker id="vec-arrow-blue" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8" />
                </marker>
                <marker id="vec-arrow-amber" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b" />
                </marker>
              </defs>
              <rect width="600" height="380" fill="#090d16" rx="12" />
              <text x="28" y="34" fill="#fbbf24" fontSize="15" fontWeight="bold">
                Cartesian Plane: Vector Components & Resultant (Ax = {ax}, Ay = {ay})
              </text>

              {/* Centered Cartesian Grid (-8 to +8 fits completely inside!) */}
              <g transform="translate(215, 200)">
                {Array.from({ length: 17 }, (_, i) => i - 8).map((g) => (
                  <g key={g}>
                    <line x1={g * unit} y1={-8 * unit} x2={g * unit} y2={8 * unit} stroke="#1e293b" strokeWidth="1" />
                    <line x1={-8 * unit} y1={g * unit} x2={8 * unit} y2={g * unit} stroke="#1e293b" strokeWidth="1" />
                  </g>
                ))}
                {/* Axes */}
                <line x1={-8 * unit} y1="0" x2={8 * unit} y2="0" stroke="#64748b" strokeWidth="2" />
                <line x1="0" y1={-8 * unit} x2="0" y2={8 * unit} stroke="#64748b" strokeWidth="2" />
                <text x={8 * unit + 8} y="4" fill="#94a3b8" fontSize="11" fontWeight="bold">x</text>
                <text x="6" y={-8 * unit - 6} fill="#94a3b8" fontSize="11" fontWeight="bold">y</text>

                {[-8, -4, 4, 8].map((tick) => (
                  <g key={`t-${tick}`}>
                    <text x={tick * unit} y="14" textAnchor="middle" fill="#64748b" fontSize="9">{tick}</text>
                    <text x="-10" y={-tick * unit + 3} textAnchor="end" fill="#64748b" fontSize="9">{tick}</text>
                  </g>
                ))}

                {/* Ax (Horizontal) */}
                {ax !== 0 && (
                  <line x1="0" y1="0" x2={px} y2="0" stroke="#38bdf8" strokeWidth="3.5" markerEnd="url(#vec-arrow-blue)" />
                )}

                {/* Ay (Vertical, head-to-tail) */}
                {ay !== 0 && (
                  <line x1={px} y1="0" x2={px} y2={py} stroke="#f59e0b" strokeWidth="3.5" markerEnd="url(#vec-arrow-amber)" />
                )}

                {/* Resultant Vector Arrow */}
                {toggleActive && mag > 0 && (
                  <line x1="0" y1="0" x2={px} y2={py} stroke="#22c55e" strokeWidth="4" markerEnd="url(#vec-arrow-green)" />
                )}
                <circle cx={px} cy={py} r="4.5" fill={mag === 0 ? '#94a3b8' : '#22c55e'} />
              </g>

              {/* Math Metrics Box */}
              <g transform="translate(402, 86)">
                <rect x="0" y="0" width="174" height="202" rx="12" fill="#1e293b" stroke="#334155" />
                <text x="16" y="28" fill="#fbbf24" fontSize="13" fontWeight="bold">Vector Metrics</text>
                <text x="16" y="54" fill="#38bdf8" fontSize="12">Ax = {ax} units</text>
                <text x="16" y="74" fill="#f59e0b" fontSize="12">Ay = {ay} units</text>
                <line x1="16" y1="88" x2="158" y2="88" stroke="#334155" />
                <text x="16" y="110" fill="#94a3b8" fontSize="11">Magnitude |R| = √(Ax²+Ay²)</text>
                <text x="16" y="135" fill="#4ade80" fontSize="22" fontWeight="bold">{mag.toFixed(2)}</text>
                <text x="16" y="164" fill="#94a3b8" fontSize="11">Direction θ = atan2(Ay, Ax)</text>
                <text x="16" y="188" fill="#fbbf24" fontSize="20" fontWeight="bold">
                  {mag === 0 ? 'Zero vector' : `${theta.toFixed(1)}°`}
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-amber-400 font-semibold">Pythagorean Resultant:</span> |R| = √({ax}² + {ay}²) = {mag.toFixed(2)} units.
            </div>
          </div>
        );
      }

      // 19. Bio Science: Ecosystem Food Web & 10% Energy Pyramid
      case 'bio-ecosystems-energy': {
        const baseKcal = sliderValue || 10000;
        const eff = Math.max(5, Math.min(25, secondarySliderValue || 10)) / 100;
        const lvl1 = Math.round(baseKcal);
        const lvl2 = Math.round(lvl1 * eff);
        const lvl3 = Math.round(lvl2 * eff);
        const lvl4 = Math.round(lvl3 * eff);
        const lossPct = Math.round((1 - eff) * 100);

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#0b1512" rx="12" />
              <text x="28" y="34" fill="#34d399" fontSize="15" fontWeight="bold">
                Ecosystem Energy Pyramid · {Math.round(eff * 100)}% Transfer Rule
              </text>

              {/* Pyramid Tiers */}
              <polygon points="240,68 360,68 395,132 205,132" fill="#f59e0b" fillOpacity="0.88" />
              <text x="300" y="97" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">Apex Predators</text>
              <text x="300" y="116" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">{lvl4.toLocaleString()} kcal</text>

              <polygon points="198,138 402,138 442,202 158,202" fill="#0ea5e9" fillOpacity="0.86" />
              <text x="300" y="167" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">Secondary Consumers</text>
              <text x="300" y="186" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">{lvl3.toLocaleString()} kcal</text>

              <polygon points="150,208 450,208 492,272 108,272" fill="#14b8a6" fillOpacity="0.88" />
              <text x="300" y="237" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">Primary Consumers (Herbivores)</text>
              <text x="300" y="256" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">{lvl2.toLocaleString()} kcal</text>

              <polygon points="100,278 500,278 542,344 58,344" fill="#10b981" fillOpacity="0.92" />
              <text x="300" y="307" textAnchor="middle" fill="#062c22" fontSize="13" fontWeight="bold">Primary Producers (Plants & Algae)</text>
              <text x="300" y="328" textAnchor="middle" fill="#062c22" fontSize="15" fontWeight="bold">{lvl1.toLocaleString()} kcal (100%)</text>

              {toggleActive && (
                <g>
                  <text x="515" y="176" fill="#fb7185" fontSize="11" fontWeight="bold" textAnchor="middle">−{lossPct}% Heat</text>
                  <text x="515" y="246" fill="#fb7185" fontSize="11" fontWeight="bold" textAnchor="middle">−{lossPct}% Heat</text>
                  <text x="515" y="106" fill="#fb7185" fontSize="11" fontWeight="bold" textAnchor="middle">−{lossPct}% Heat</text>
                  <path d="M445 170 L476 170" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 3" />
                  <path d="M490 240 L504 240" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 3" />
                  <path d="M398 100 L476 100" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 3" />
                </g>
              )}
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-emerald-400 font-semibold">Ecology Law:</span> About {lossPct}% of energy exits each trophic level as metabolic heat and movement.
            </div>
          </div>
        );
      }

      // 20. Bio Science: Enzyme Kinetics
      case 'bio-enzyme-activity': {
        const temp = sliderValue ?? 37;
        const ph = secondarySliderValue ?? 7;
        const computeRate = (t: number, p: number) => {
          const tempFactor = t <= 37 ? Math.max(0.05, t / 37) : Math.max(0, 1 - (t - 37) / 26);
          const phFactor = Math.max(0.1, 1 - Math.abs(p - 7) / 6.5);
          return Math.round(tempFactor * phFactor * 100);
        };
        const currentRate = toggleActive ? computeRate(temp, ph) : 0;
        const denatured = temp >= 58;

        const curvePoints = Array.from({ length: 41 }, (_, i) => {
          const t = i * 2;
          const r = computeRate(t, ph);
          const x = 60 + (t / 80) * 350;
          const y = 300 - (r / 100) * 200;
          return `${x},${y}`;
        }).join(' ');

        const curX = 60 + (Math.min(80, Math.max(0, temp)) / 80) * 350;
        const curY = 300 - (currentRate / 100) * 200;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#0d1514" rx="12" />
              <text x="28" y="34" fill="#34d399" fontSize="15" fontWeight="bold">
                Enzyme Activity vs Temperature (Optimal ~37°C, pH 7)
              </text>

              {/* Axes */}
              <line x1="60" y1="300" x2="420" y2="300" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="300" x2="60" y2="85" stroke="#475569" strokeWidth="2" />
              <text x="240" y="332" textAnchor="middle" fill="#94a3b8" fontSize="12">Temperature (°C)</text>
              <text x="24" y="195" textAnchor="middle" fill="#94a3b8" fontSize="11" transform="rotate(-90 24 195)">Reaction Rate (%)</text>

              {[0, 20, 40, 60, 80].map((t) => (
                <text key={t} x={60 + (t / 80) * 350} y="316" textAnchor="middle" fill="#64748b" fontSize="10">{t}°</text>
              ))}

              {/* Denaturation Zone */}
              <rect x="313" y="88" width="98" height="212" fill="#f43f5e" fillOpacity="0.08" />
              <text x="362" y="106" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="bold">Denatures</text>

              {/* Curve */}
              <polyline points={curvePoints} fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinejoin="round" />
              <circle cx={curX} cy={curY} r="7" fill={denatured ? '#f43f5e' : '#fbbf24'} stroke="#0f172a" strokeWidth="2" />

              {/* Status Panel */}
              <g transform="translate(438, 86)">
                <rect width="138" height="190" rx="10" fill="#1e293b" />
                <text x="14" y="26" fill="#94a3b8" fontSize="11">Reaction Rate</text>
                <text x="14" y="54" fill={denatured ? '#fb7185' : '#34d399'} fontSize="26" fontWeight="bold">{currentRate}%</text>
                <text x="14" y="84" fill="#94a3b8" fontSize="11">Temp / pH</text>
                <text x="14" y="104" fill="#e2e8f0" fontSize="13" fontWeight="bold">{temp}°C · pH {ph}</text>
                <text x="14" y="138" fill="#94a3b8" fontSize="11">Active Site</text>
                <text x="14" y="158" fill={denatured ? '#fb7185' : '#38bdf8'} fontSize="12" fontWeight="bold">
                  {denatured ? 'Unfolded!' : !toggleActive ? 'No Substrate' : 'Lock-and-Key Fit'}
                </text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-emerald-400 font-semibold">Biochemistry:</span> Raising heat above 58°C unfolds the enzyme active site and permanently stops catalysis.
            </div>
          </div>
        );
      }

      // 21. Chemistry: Ionic vs Covalent Bonding
      case 'chem-ionic-covalent-bonds': {
        const diff = sliderValue ?? 2.1;
        const isIonic = diff >= 1.7;
        const isPolar = diff >= 0.5 && diff < 1.7;
        const bondLabel = isIonic ? 'Ionic Transfer (e.g., NaCl)' : isPolar ? 'Polar Covalent (e.g., H₂O)' : 'Nonpolar Covalent (e.g., O₂)';
        const shift = isIonic ? 76 : isPolar ? 30 : 0;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#09131a" rx="12" />
              <text x="28" y="34" fill="#2dd4bf" fontSize="15" fontWeight="bold">
                Bonding Spectrum · ΔEN = {diff.toFixed(1)} — {bondLabel}
              </text>

              {/* Left Atom */}
              <g transform="translate(185, 185)">
                <circle r="70" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray={toggleActive ? '6 4' : 'none'} opacity="0.6" />
                <circle r="30" fill="#0284c7" />
                <text y="5" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{isIonic ? 'Na⁺' : 'Atom A'}</text>
                {isIonic && <text y="52" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">Cation (+1)</text>}
                {isPolar && <text y="52" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">δ⁺ Partial +</text>}
              </g>

              {/* Right Atom */}
              <g transform="translate(415, 185)">
                <circle r="78" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray={toggleActive ? '6 4' : 'none'} opacity="0.6" />
                <circle r="32" fill="#d97706" />
                <text y="5" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{isIonic ? 'Cl⁻' : 'Atom B'}</text>
                {isIonic && <text y="54" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="bold">Anion (−1)</text>}
                {isPolar && <text y="54" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="bold">δ⁻ Partial −</text>}
              </g>

              {/* Bonding Electron Cloud */}
              <ellipse cx={300 + shift} cy="185" rx={isIonic ? 24 : 52} ry={isIonic ? 24 : 20} fill={isIonic ? '#fbbf24' : '#2dd4bf'} opacity="0.35" />
              <circle cx={300 + shift} cy="175" r="7" fill="#fef08a" />
              <circle cx={300 + shift} cy="195" r="7" fill="#fef08a" />

              {/* Spectrum Meter */}
              <g transform="translate(60, 315)">
                <rect width="160" height="14" rx="4" fill="#10b981" />
                <rect x="160" width="160" height="14" rx="4" fill="#0ea5e9" />
                <rect x="320" width="160" height="14" rx="4" fill="#f59e0b" />
                <text x="80" y="34" textAnchor="middle" fill="#94a3b8" fontSize="11">Nonpolar (&lt;0.5)</text>
                <text x="240" y="34" textAnchor="middle" fill="#94a3b8" fontSize="11">Polar (0.5–1.6)</text>
                <text x="400" y="34" textAnchor="middle" fill="#94a3b8" fontSize="11">Ionic (≥1.7)</text>
                <polygon points={`${Math.min(480, (diff / 3.0) * 480)},-4 ${Math.min(480, (diff / 3.0) * 480) - 7},-15 ${Math.min(480, (diff / 3.0) * 480) + 7},-15`} fill="white" />
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-teal-400 font-semibold">Bond Rule:</span> Higher electronegativity difference pulls electrons farther until ionic transfer occurs at ΔEN ≥ 1.7.
            </div>
          </div>
        );
      }

      // 22. Chemistry: Balancing Chemical Equations
      case 'chem-balancing-equations': {
        const o2Coef = Math.round(sliderValue || 1);
        const h2oCoef = Math.round(secondarySliderValue || 1);
        const leftC = 1;
        const leftH = 4;
        const leftO = o2Coef * 2;
        const rightC = 1;
        const rightH = h2oCoef * 2;
        const rightO = 2 + h2oCoef;
        const balanced = leftC === rightC && leftH === rightH && leftO === rightO;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#0d111d" rx="12" />
              <text x="28" y="34" fill={balanced ? '#34d399' : '#fbbf24'} fontSize="15" fontWeight="bold">
                {balanced ? 'Balanced! Mass Strictly Conserved' : 'Adjust Coefficients Until Atom Counts Match'}
              </text>

              {/* Equation Banner */}
              <rect x="40" y="64" width="520" height="68" rx="12" fill="#1e293b" stroke={balanced ? '#10b981' : '#334155'} strokeWidth="2" />
              <text x="300" y="106" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="bold" fontFamily="monospace">
                CH₄ + {o2Coef}O₂ → CO₂ + {h2oCoef}H₂O
              </text>

              {/* Atom Ledger Bars */}
              {toggleActive && (
                <g transform="translate(60, 165)">
                  {[
                    { name: 'Carbon (C)', l: leftC, r: rightC, col: '#94a3b8' },
                    { name: 'Hydrogen (H)', l: leftH, r: rightH, col: '#38bdf8' },
                    { name: 'Oxygen (O)', l: leftO, r: rightO, col: '#f87171' },
                  ].map((el, idx) => {
                    const ok = el.l === el.r;
                    const y = idx * 62;
                    return (
                      <g key={el.name} transform={`translate(0, ${y})`}>
                        <text x="0" y="20" fill="#cbd5e1" fontSize="13" fontWeight="bold">{el.name}</text>
                        <rect x="130" y="4" width={Math.min(140, el.l * 24)} height="22" rx="5" fill={el.col} />
                        <text x="140" y="19" fill="#0f172a" fontSize="12" fontWeight="bold">L: {el.l}</text>
                        <rect x="295" y="4" width={Math.min(140, el.r * 24)} height="22" rx="5" fill={el.col} opacity="0.82" />
                        <text x="305" y="19" fill="#0f172a" fontSize="12" fontWeight="bold">R: {el.r}</text>
                        <text x="462" y="20" textAnchor="middle" fill={ok ? '#34d399' : '#fb7185'} fontSize="14" fontWeight="bold">
                          {ok ? '✓' : '≠'}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-amber-400 font-semibold">Lavoisier’s Law:</span> Set both O₂ and H₂O coefficients to 2 to balance 1 C, 4 H, and 4 O on each side.
            </div>
          </div>
        );
      }

      // 23. Physics: Simple Machines & Inclined Plane
      case 'phys-simple-machines': {
        const rampLen = Math.max(2, sliderValue ?? 6);
        const height = 2;
        const load = secondarySliderValue ?? 300;
        const ima = rampLen / height;
        const frictionFactor = toggleActive ? 1.2 : 1.0;
        const effort = Math.round((load / ima) * frictionFactor);
        const work = Math.round(load * height);
        const drawLen = 140 + rampLen * 22;
        const slopeDeg = (Math.atan2(110, drawLen) * 180) / Math.PI;
        const bx = 70 + drawLen * 0.42;
        const by = 295 - 110 * 0.42;

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#0a1020" rx="12" />
              <text x="28" y="34" fill="#60a5fa" fontSize="15" fontWeight="bold">
                Inclined Plane · IMA = {ima.toFixed(1)}× · Effort Force = {effort} N
              </text>

              {/* Ramp Triangle */}
              <polygon points={`70,295 ${70 + drawLen},295 ${70 + drawLen},185`} fill="#1e3a5f" stroke="#60a5fa" strokeWidth="2.5" />
              <text x={70 + drawLen + 12} y="245" fill="#94a3b8" fontSize="12" fontWeight="bold">h = 2 m</text>
              <text
                x={70 + drawLen * 0.5}
                y={295 - 110 * 0.5 + 22}
                textAnchor="middle"
                fill="#93c5fd"
                fontSize="12"
                fontWeight="bold"
                transform={`rotate(${-slopeDeg.toFixed(1)} ${70 + drawLen * 0.5} ${295 - 110 * 0.5 + 22})`}
              >
                L = {rampLen} m
              </text>

              {/* Cargo Block resting flush at exact ramp angle */}
              <g transform={`translate(${bx}, ${by}) rotate(${-slopeDeg.toFixed(1)})`}>
                <rect x="-23" y="-36" width="46" height="36" rx="6" fill="#f59e0b" />
                <text x="0" y="-14" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">{load} N</text>
              </g>

              {/* Metrics Bar */}
              <g transform="translate(55, 322)">
                <rect width="150" height="40" rx="8" fill="#1e293b" />
                <text x="75" y="16" textAnchor="middle" fill="#94a3b8" fontSize="10">Ideal Work (W = mgh)</text>
                <text x="75" y="32" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">{work} J</text>

                <rect x="170" width="150" height="40" rx="8" fill="#1e293b" />
                <text x="245" y="16" textAnchor="middle" fill="#94a3b8" fontSize="10">Effort Needed</text>
                <text x="245" y="32" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="bold">{effort} N</text>

                <rect x="340" width="150" height="40" rx="8" fill="#1e293b" />
                <text x="415" y="16" textAnchor="middle" fill="#94a3b8" fontSize="10">Mech. Advantage</text>
                <text x="415" y="32" textAnchor="middle" fill="#60a5fa" fontSize="13" fontWeight="bold">{ima.toFixed(1)}×</text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-sky-400 font-semibold">Trade-off:</span> Doubling ramp length halves lifting force while keeping total ideal work constant.
            </div>
          </div>
        );
      }

      // 24. Physics: Sound Waves & Resonance
      case 'phys-sound-waves': {
        const freq = sliderValue || 440;
        const amp = secondarySliderValue || 60;
        const cycles = 1.5 + (freq / 880) * 5.5;
        const wavePts = Array.from({ length: 120 }, (_, i) => {
          const x = 45 + (i / 119) * 510;
          const y = 245 - Math.sin((i / 119) * Math.PI * 2 * cycles) * (amp * 0.65);
          return `${x},${y}`;
        }).join(' ');
        const wavelengthCm = (34300 / freq).toFixed(1);

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#090f1d" rx="12" />
              <text x="28" y="34" fill="#818cf8" fontSize="15" fontWeight="bold">
                Acoustic Wave · f = {freq} Hz · λ = {wavelengthCm} cm · Amplitude {amp}%
              </text>

              {/* Longitudinal Air Particle Compression Band */}
              {toggleActive && (
                <g transform="translate(45, 72)">
                  <rect width="510" height="68" rx="8" fill="#1e293b" opacity="0.6" />
                  {Array.from({ length: 58 }, (_, i) => {
                    const base = (i / 57) * 490 + 10;
                    const disp = Math.sin((i / 57) * Math.PI * 2 * cycles) * (amp * 0.085);
                    return (
                      <circle key={i} cx={base + disp} cy={34 + ((i % 3) - 1) * 14} r="3.2" fill="#38bdf8" opacity="0.85" />
                    );
                  })}
                  <text x="255" y="84" textAnchor="middle" fill="#64748b" fontSize="10">Longitudinal air molecule compressions & rarefactions</text>
                </g>
              )}

              {/* Pressure Graph */}
              <line x1="45" y1="245" x2="555" y2="245" stroke="#334155" strokeWidth="1.5" strokeDasharray="5 5" />
              <polyline points={wavePts} fill="none" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />

              <text x="300" y="352" textAnchor="middle" fill="#94a3b8" fontSize="12">
                {freq >= 600 ? 'High Pitch (Treble)' : freq >= 320 ? 'Mid Pitch (Voice / Concert A = 440 Hz)' : 'Low Pitch (Bass)'}
              </text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-indigo-400 font-semibold">Wave Rule:</span> Frequency controls musical pitch; amplitude controls loudness without changing wave speed.
            </div>
          </div>
        );
      }

      // 25. Mathematics: Linear Functions (y = mx + b)
      case 'math-linear-functions': {
        const m = sliderValue ?? 1.5;
        const b = secondarySliderValue ?? 1;
        const toSvgX = (x: number) => 270 + x * 28;
        const toSvgY = (y: number) => 195 - y * 24;
        const x1 = -6;
        const x2 = 6;
        const y1 = m * x1 + b;
        const y2 = m * x2 + b;
        const bStr = b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
        const xInt = m !== 0 ? (-b / m).toFixed(2) : 'None';

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <defs>
                <clipPath id="linear-grid-clip">
                  <rect x="102" y="55" width="336" height="280" />
                </clipPath>
              </defs>
              <rect width="600" height="380" fill="#12110b" rx="12" />
              <text x="28" y="34" fill="#fbbf24" fontSize="15" fontWeight="bold">
                Linear Function Explorer · y = {m}x{bStr}
              </text>

              {/* Coordinate Grid */}
              <g>
                {Array.from({ length: 13 }, (_, i) => i - 6).map((gx) => (
                  <g key={`vx-${gx}`}>
                    <line x1={toSvgX(gx)} y1="55" x2={toSvgX(gx)} y2="335" stroke="#292524" strokeWidth="1" />
                    {gx % 2 === 0 && gx !== 0 && (
                      <text x={toSvgX(gx)} y={toSvgY(0) + 14} textAnchor="middle" fill="#78716c" fontSize="9">{gx}</text>
                    )}
                  </g>
                ))}
                {Array.from({ length: 11 }, (_, i) => i - 5).map((gy) => (
                  <g key={`hy-${gy}`}>
                    <line x1="102" y1={toSvgY(gy)} x2="438" y2={toSvgY(gy)} stroke="#292524" strokeWidth="1" />
                    {gy % 2 === 0 && gy !== 0 && (
                      <text x={toSvgX(0) - 8} y={toSvgY(gy) + 3} textAnchor="end" fill="#78716c" fontSize="9">{gy}</text>
                    )}
                  </g>
                ))}
                <line x1="102" y1={toSvgY(0)} x2="438" y2={toSvgY(0)} stroke="#78716c" strokeWidth="2" />
                <line x1={toSvgX(0)} y1="55" x2={toSvgX(0)} y2="335" stroke="#78716c" strokeWidth="2" />
              </g>

              {/* Clipped True Line & Rise/Run Triangle (exact slope always preserved!) */}
              <g clipPath="url(#linear-grid-clip)">
                <line x1={toSvgX(x1)} y1={toSvgY(y1)} x2={toSvgX(x2)} y2={toSvgY(y2)} stroke="#f59e0b" strokeWidth="3.5" />
                {toggleActive && m !== 0 && (
                  <g>
                    <line x1={toSvgX(0)} y1={toSvgY(b)} x2={toSvgX(1)} y2={toSvgY(b)} stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 3" />
                    <line x1={toSvgX(1)} y1={toSvgY(b)} x2={toSvgX(1)} y2={toSvgY(b + m)} stroke="#34d399" strokeWidth="2.5" strokeDasharray="4 3" />
                  </g>
                )}
              </g>

              {/* y-intercept dot */}
              <circle cx={toSvgX(0)} cy={toSvgY(b)} r="6" fill="#fb7185" />

              {/* Metrics Box */}
              <g transform="translate(454, 80)">
                <rect width="124" height="175" rx="10" fill="#1c1917" stroke="#44403c" />
                <text x="12" y="26" fill="#a8a29e" fontSize="11">Slope (m)</text>
                <text x="12" y="48" fill="#34d399" fontSize="18" fontWeight="bold">{m}</text>
                <text x="12" y="80" fill="#a8a29e" fontSize="11">y-Intercept (b)</text>
                <text x="12" y="102" fill="#fb7185" fontSize="18" fontWeight="bold">(0, {b})</text>
                <text x="12" y="134" fill="#a8a29e" fontSize="11">x-Intercept</text>
                <text x="12" y="156" fill="#38bdf8" fontSize="16" fontWeight="bold">{xInt}</text>
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-amber-400 font-semibold">Algebra Visual:</span> Every +1 step right in x changes y by exactly the slope m.
            </div>
          </div>
        );
      }

      // 26. Mathematics: Probability Trees
      case 'math-probability-trees': {
        const p1 = (sliderValue ?? 60) / 100;
        const q1 = 1 - p1;
        const depShift = toggleActive ? 0.1 : 0;
        const p2GivenW = Math.max(0.05, Math.min(0.95, p1 - depShift));
        const q2GivenW = 1 - p2GivenW;
        const p2GivenL = Math.max(0.05, Math.min(0.95, p1 + depShift));
        const q2GivenL = 1 - p2GivenL;

        const pWW = (p1 * p2GivenW * 100).toFixed(1);
        const pWL = (p1 * q2GivenW * 100).toFixed(1);
        const pLW = (q1 * p2GivenL * 100).toFixed(1);
        const pLL = (q1 * q2GivenL * 100).toFixed(1);

        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-2">
            <svg viewBox="0 0 600 380" className="w-full h-auto drop-shadow-xl select-none">
              <rect width="600" height="380" fill="#101219" rx="12" />
              <text x="28" y="34" fill="#fbbf24" fontSize="15" fontWeight="bold">
                Two-Stage Probability Tree · {toggleActive ? 'Dependent (No Replacement)' : 'Independent Events'}
              </text>

              {/* Root */}
              <circle cx="70" cy="195" r="10" fill="#fbbf24" />
              <text x="70" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="11">Start</text>

              {/* Stage 1 branches */}
              <line x1="78" y1="191" x2="215" y2="115" stroke="#10b981" strokeWidth="3.5" />
              <text x="132" y="140" fill="#34d399" fontSize="12" fontWeight="bold">Win ({Math.round(p1 * 100)}%)</text>
              <circle cx="220" cy="112" r="8" fill="#10b981" />

              <line x1="78" y1="199" x2="215" y2="275" stroke="#f43f5e" strokeWidth="3.5" />
              <text x="132" y="262" fill="#fb7185" fontSize="12" fontWeight="bold">Miss ({Math.round(q1 * 100)}%)</text>
              <circle cx="220" cy="278" r="8" fill="#f43f5e" />

              {/* Stage 2 from Win */}
              <line x1="228" y1="110" x2="395" y2="75" stroke="#10b981" strokeWidth="2.5" />
              <text x="310" y="83" fill="#6ee7b7" fontSize="11">{Math.round(p2GivenW * 100)}%</text>
              <rect x="405" y="56" width="165" height="36" rx="8" fill="#064e3b" />
              <text x="488" y="79" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="bold">Win–Win: {pWW}%</text>

              <line x1="228" y1="114" x2="395" y2="152" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="310" y="146" fill="#fcd34d" fontSize="11">{Math.round(q2GivenW * 100)}%</text>
              <rect x="405" y="135" width="165" height="36" rx="8" fill="#451a03" />
              <text x="488" y="158" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="bold">Win–Miss: {pWL}%</text>

              {/* Stage 2 from Miss */}
              <line x1="228" y1="274" x2="395" y2="236" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="310" y="248" fill="#fcd34d" fontSize="11">{Math.round(p2GivenL * 100)}%</text>
              <rect x="405" y="218" width="165" height="36" rx="8" fill="#451a03" />
              <text x="488" y="241" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="bold">Miss–Win: {pLW}%</text>

              <line x1="228" y1="280" x2="395" y2="316" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="310" y="314" fill="#fda4af" fontSize="11">{Math.round(q2GivenL * 100)}%</text>
              <rect x="405" y="298" width="165" height="36" rx="8" fill="#4c0519" />
              <text x="488" y="321" textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="bold">Miss–Miss: {pLL}%</text>

              <text x="488" y="360" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">Total Sum = 100.0%</text>
            </svg>
            <div className="mt-2 text-xs text-slate-400 text-center">
              <span className="text-amber-400 font-semibold">Probability Rule:</span> Multiply along branches for AND events; add endings for OR events.
            </div>
          </div>
        );
      }

      default:
        return (
          <div className="w-full flex items-center justify-center p-8 text-slate-400 text-sm">
            2D simulation available for all STEM topics.
          </div>
        );
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center bg-slate-900/90 rounded-2xl border border-slate-800 p-2 sm:p-4">
      {renderTopic2D()}
    </div>
  );
};
