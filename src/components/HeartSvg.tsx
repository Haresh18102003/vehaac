import React from 'react';

interface HeartSvgProps {
  selectedPartId: string | null;
  onSelectPart: (id: string) => void;
  showBloodFlow: boolean;
  showLabels: boolean;
  bpm: number;
  highlightedChamber?: string | null;
}

export const HeartSvg: React.FC<HeartSvgProps> = ({
  selectedPartId,
  onSelectPart,
  showBloodFlow,
  showLabels,
  bpm,
  highlightedChamber,
}) => {
  const activeId = highlightedChamber || selectedPartId;

  // Pulse animation duration calculated from BPM (e.g. 72 BPM = 0.833s)
  const pulseDuration = (60 / bpm).toFixed(2);

  const getHighlightClass = (id: string) => {
    const isSelected = activeId === id;
    if (isSelected) {
      return 'filter drop-shadow-[0_0_12px_rgba(251,191,36,0.9)] stroke-amber-400 stroke-[3.5] cursor-pointer';
    }
    return 'hover:brightness-110 cursor-pointer transition-all duration-200 stroke-slate-800/40 stroke-[1.5]';
  };

  return (
    <div className="relative w-full max-w-[620px] mx-auto select-none flex items-center justify-center p-2">
      <svg
        viewBox="0 0 600 600"
        className="w-full h-auto drop-shadow-xl"
        style={{
          animation: `pulse-heart ${pulseDuration}s infinite ease-in-out`,
          transformOrigin: '300px 320px',
        }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="deoxGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>

          <linearGradient id="oxGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>

          <linearGradient id="aortaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>

          <linearGradient id="pulmonaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="myoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>

          <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Markers for blood flow arrows */}
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
          </marker>

          <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#f87171" />
          </marker>
        </defs>

        {/* Outer Myocardial Silhouette (Cardiac Muscle Wall) */}
        <path
          d="M 270 180 C 180 180 120 230 130 330 C 140 430 240 500 300 540 C 360 500 470 430 470 320 C 470 230 400 180 320 180 Z"
          fill="url(#myoGradient)"
          stroke="#450a0a"
          strokeWidth="3"
        />

        {/* 1. SUPERIOR & INFERIOR VENA CAVA (DEOXYGENATED) */}
        <g
          id="svg-vena-cava"
          onClick={() => onSelectPart('vena-cava')}
          className={getHighlightClass('vena-cava')}
        >
          {/* Superior Vena Cava */}
          <path
            d="M 160 80 L 205 80 L 205 210 L 160 210 Z"
            fill="url(#deoxGradient)"
          />
          {/* Inferior Vena Cava */}
          <path
            d="M 175 420 L 215 420 L 215 480 L 175 480 Z"
            fill="url(#deoxGradient)"
          />
        </g>

        {/* 2. PULMONARY VEINS (OXYGENATED FROM LUNGS) */}
        <g
          id="svg-pulmonary-veins"
          onClick={() => onSelectPart('pulmonary-veins')}
          className={getHighlightClass('pulmonary-veins')}
        >
          {/* Right pulmonary veins (viewer left) */}
          <path d="M 115 250 L 170 250 L 170 280 L 115 280 Z" fill="#ef4444" />
          {/* Left pulmonary veins (viewer right) */}
          <path d="M 430 250 L 485 250 L 485 280 L 430 280 Z" fill="#ef4444" />
        </g>

        {/* 3. AORTA & AORTIC ARCH (OXYGENATED MAIN TRUNK) */}
        <g
          id="svg-aorta"
          onClick={() => onSelectPart('aorta')}
          className={getHighlightClass('aorta')}
        >
          {/* Main Arch */}
          <path
            d="M 285 210 C 285 110 395 100 410 180 L 375 190 C 365 145 315 150 315 210 Z"
            fill="url(#aortaGradient)"
          />
          {/* 3 Branching Arteries (Brachiocephalic, Carotid, Subclavian) */}
          <path d="M 315 130 L 315 85 L 330 85 L 330 130 Z" fill="url(#aortaGradient)" />
          <path d="M 345 125 L 355 85 L 370 85 L 360 130 Z" fill="url(#aortaGradient)" />
          <path d="M 380 135 L 395 90 L 410 90 L 395 145 Z" fill="url(#aortaGradient)" />
        </g>

        {/* 4. PULMONARY ARTERY (DEOXYGENATED TO LUNGS) */}
        <g
          id="svg-pulmonary-artery"
          onClick={() => onSelectPart('pulmonary-artery')}
          className={getHighlightClass('pulmonary-artery')}
        >
          <path
            d="M 260 250 C 260 170 240 150 140 170 L 140 140 C 270 120 290 150 290 250 Z"
            fill="url(#pulmonaryGradient)"
          />
          <path
            d="M 280 190 C 330 170 380 170 440 180 L 440 210 C 380 195 340 195 280 215 Z"
            fill="url(#pulmonaryGradient)"
          />
        </g>

        {/* 5. RIGHT ATRIUM (Anatomical Right = Viewer Left) */}
        <g
          id="svg-right-atrium"
          onClick={() => onSelectPart('right-atrium')}
          className={getHighlightClass('right-atrium')}
        >
          <path
            d="M 170 200 C 150 220 155 290 190 310 C 220 310 245 280 245 230 C 245 200 205 190 170 200 Z"
            fill="#1e40af"
          />
          {/* Inner cavity highlight */}
          <ellipse cx="200" cy="255" rx="30" ry="40" fill="#2563eb" opacity="0.6" />
        </g>

        {/* 6. LEFT ATRIUM (Anatomical Left = Viewer Right) */}
        <g
          id="svg-left-atrium"
          onClick={() => onSelectPart('left-atrium')}
          className={getHighlightClass('left-atrium')}
        >
          <path
            d="M 345 215 C 345 260 370 295 405 295 C 435 280 440 230 425 210 C 390 195 355 200 345 215 Z"
            fill="#b91c1c"
          />
          {/* Inner cavity highlight */}
          <ellipse cx="385" cy="255" rx="28" ry="35" fill="#dc2626" opacity="0.7" />
        </g>

        {/* 7. TRICUSPID VALVE */}
        <g
          id="svg-tricuspid-valve"
          onClick={() => onSelectPart('tricuspid-valve')}
          className={getHighlightClass('tricuspid-valve')}
        >
          <path
            d="M 185 305 Q 210 318 235 308"
            stroke="#fef08a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Valve cusps */}
          <line x1="200" y1="310" x2="202" y2="325" stroke="#fef08a" strokeWidth="2.5" />
          <line x1="220" y1="310" x2="218" y2="325" stroke="#fef08a" strokeWidth="2.5" />
        </g>

        {/* 8. MITRAL / BICUSPID VALVE */}
        <g
          id="svg-mitral-valve"
          onClick={() => onSelectPart('mitral-valve')}
          className={getHighlightClass('mitral-valve')}
        >
          <path
            d="M 355 295 Q 380 305 405 295"
            stroke="#fef08a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Valve cusps */}
          <line x1="370" y1="300" x2="372" y2="318" stroke="#fef08a" strokeWidth="2.5" />
          <line x1="390" y1="300" x2="388" y2="318" stroke="#fef08a" strokeWidth="2.5" />
        </g>

        {/* 9. INTERVENTRICULAR SEPTUM (Central Separating Wall) */}
        <g
          id="svg-septum"
          onClick={() => onSelectPart('septum')}
          className={getHighlightClass('septum')}
        >
          <path
            d="M 285 270 C 285 350 280 430 295 520 C 315 430 315 350 310 270 Z"
            fill="#7f1d1d"
            stroke="#991b1b"
            strokeWidth="2"
          />
        </g>

        {/* 10. RIGHT VENTRICLE (Medium Muscle Wall, Deoxygenated) */}
        <g
          id="svg-right-ventricle"
          onClick={() => onSelectPart('right-ventricle')}
          className={getHighlightClass('right-ventricle')}
        >
          <path
            d="M 180 325 C 170 380 185 450 285 500 C 280 430 280 360 270 320 C 235 320 205 320 180 325 Z"
            fill="#1e3a8a"
          />
          <path
            d="M 195 340 C 190 385 200 440 275 480 C 270 430 268 375 255 340 Z"
            fill="#3b82f6"
            opacity="0.55"
          />
        </g>

        {/* 11. LEFT VENTRICLE (VERY THICK MUSCLE WALL, High Pressure Oxygenated) */}
        <g
          id="svg-left-ventricle"
          onClick={() => onSelectPart('left-ventricle')}
          className={getHighlightClass('left-ventricle')}
        >
          {/* Thick muscular outline boundary showing anatomical difference */}
          <path
            d="M 320 315 C 320 380 318 440 305 515 C 375 480 435 425 435 325 C 400 320 355 315 320 315 Z"
            fill="#991b1b"
          />
          {/* Inner cavity of Left Ventricle */}
          <path
            d="M 330 325 C 330 385 330 430 315 490 C 365 460 405 410 405 330 C 380 325 350 325 330 325 Z"
            fill="#dc2626"
          />
        </g>

        {/* Semilunar Valves Indicators */}
        {/* Pulmonary Valve */}
        <g
          id="svg-pulmonary-valve"
          onClick={() => onSelectPart('pulmonary-artery')}
          className="cursor-pointer"
        >
          <ellipse cx="270" cy="250" rx="9" ry="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        </g>
        {/* Aortic Valve */}
        <g
          id="svg-aortic-valve"
          onClick={() => onSelectPart('aorta')}
          className="cursor-pointer"
        >
          <ellipse cx="320" cy="245" rx="9" ry="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        </g>

        {/* BLOOD FLOW PATHS (When Animated Blood Flow is Enabled) */}
        {showBloodFlow && (
          <g id="svg-flow-paths" className="pointer-events-none">
            {/* 1. Deoxygenated blood flow: Vena Cava -> RA -> RV -> Pulmonary Artery */}
            {/* Superior Vena Cava entering RA */}
            <path
              d="M 185 90 L 185 240"
              stroke="#60a5fa"
              strokeWidth="4"
              strokeDasharray="6,6"
              className="animate-flow-blue"
              markerEnd="url(#arrow-blue)"
              fill="none"
            />
            {/* Inferior Vena Cava entering RA */}
            <path
              d="M 195 470 L 195 290"
              stroke="#60a5fa"
              strokeWidth="4"
              strokeDasharray="6,6"
              className="animate-flow-blue"
              markerEnd="url(#arrow-blue)"
              fill="none"
            />
            {/* RA through Tricuspid to RV */}
            <path
              d="M 205 270 C 205 300 220 330 225 370"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeDasharray="8,6"
              className="animate-flow-blue"
              markerEnd="url(#arrow-blue)"
              fill="none"
            />
            {/* RV up to Pulmonary Artery */}
            <path
              d="M 235 410 C 265 410 270 330 268 220 C 265 180 200 160 150 155"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeDasharray="8,6"
              className="animate-flow-blue"
              markerEnd="url(#arrow-blue)"
              fill="none"
            />

            {/* 2. Oxygenated blood flow: Pulmonary Veins -> LA -> LV -> Aorta */}
            {/* Left Pulmonary veins entering LA */}
            <path
              d="M 470 265 L 405 265"
              stroke="#fca5a5"
              strokeWidth="4"
              strokeDasharray="6,6"
              className="animate-flow-red"
              markerEnd="url(#arrow-red)"
              fill="none"
            />
            {/* LA through Mitral to LV */}
            <path
              d="M 385 275 C 385 300 375 330 365 380"
              stroke="#f87171"
              strokeWidth="5"
              strokeDasharray="8,6"
              className="animate-flow-red"
              markerEnd="url(#arrow-red)"
              fill="none"
            />
            {/* LV up through Aortic Valve to Aortic Arch */}
            <path
              d="M 355 430 C 330 400 320 310 325 240 C 335 150 375 140 405 190"
              stroke="#f87171"
              strokeWidth="5"
              strokeDasharray="8,6"
              className="animate-flow-red"
              markerEnd="url(#arrow-red)"
              fill="none"
            />
          </g>
        )}

        {/* INTERACTIVE TEXT LABELS */}
        {showLabels && (
          <g id="svg-labels" className="text-xs font-semibold select-none">
            {/* Superior Vena Cava */}
            <g className="cursor-pointer" onClick={() => onSelectPart('vena-cava')}>
              <rect x="30" y="72" width="125" height="26" rx="6" fill="#0f172a" fillOpacity="0.88" />
              <text x="92" y="89" fill="#93c5fd" textAnchor="middle" fontSize="11" fontWeight="700">
                Superior Vena Cava
              </text>
              <line x1="155" y1="85" x2="175" y2="85" stroke="#93c5fd" strokeWidth="1.5" />
            </g>

            {/* Aorta */}
            <g className="cursor-pointer" onClick={() => onSelectPart('aorta')}>
              <rect x="420" y="60" width="85" height="26" rx="6" fill="#0f172a" fillOpacity="0.88" />
              <text x="462" y="77" fill="#fca5a5" textAnchor="middle" fontSize="11" fontWeight="700">
                Aorta
              </text>
              <line x1="420" y1="73" x2="380" y2="95" stroke="#fca5a5" strokeWidth="1.5" />
            </g>

            {/* Pulmonary Artery */}
            <g className="cursor-pointer" onClick={() => onSelectPart('pulmonary-artery')}>
              <rect x="15" y="145" width="120" height="26" rx="6" fill="#0f172a" fillOpacity="0.88" />
              <text x="75" y="162" fill="#93c5fd" textAnchor="middle" fontSize="11" fontWeight="700">
                Pulmonary Artery
              </text>
              <line x1="135" y1="158" x2="165" y2="158" stroke="#93c5fd" strokeWidth="1.5" />
            </g>

            {/* Right Atrium (Viewer Left) */}
            <g className="cursor-pointer" onClick={() => onSelectPart('right-atrium')}>
              <rect
                x="25"
                y="245"
                width="110"
                height="28"
                rx="6"
                fill={activeId === 'right-atrium' ? '#2563eb' : '#0f172a'}
                stroke={activeId === 'right-atrium' ? '#fbbf24' : '#38bdf8'}
                strokeWidth="1.5"
              />
              <text x="80" y="263" fill="#ffffff" textAnchor="middle" fontSize="12" fontWeight="700">
                Right Atrium
              </text>
              <line x1="135" y1="259" x2="175" y2="255" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* Left Atrium (Viewer Right) */}
            <g className="cursor-pointer" onClick={() => onSelectPart('left-atrium')}>
              <rect
                x="465"
                y="245"
                width="110"
                height="28"
                rx="6"
                fill={activeId === 'left-atrium' ? '#dc2626' : '#0f172a'}
                stroke={activeId === 'left-atrium' ? '#fbbf24' : '#f87171'}
                strokeWidth="1.5"
              />
              <text x="520" y="263" fill="#ffffff" textAnchor="middle" fontSize="12" fontWeight="700">
                Left Atrium
              </text>
              <line x1="465" y1="259" x2="415" y2="255" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* Right Ventricle */}
            <g className="cursor-pointer" onClick={() => onSelectPart('right-ventricle')}>
              <rect
                x="20"
                y="380"
                width="120"
                height="28"
                rx="6"
                fill={activeId === 'right-ventricle' ? '#2563eb' : '#0f172a'}
                stroke={activeId === 'right-ventricle' ? '#fbbf24' : '#38bdf8'}
                strokeWidth="1.5"
              />
              <text x="80" y="398" fill="#ffffff" textAnchor="middle" fontSize="12" fontWeight="700">
                Right Ventricle
              </text>
              <line x1="140" y1="394" x2="200" y2="390" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* Left Ventricle */}
            <g className="cursor-pointer" onClick={() => onSelectPart('left-ventricle')}>
              <rect
                x="460"
                y="380"
                width="120"
                height="28"
                rx="6"
                fill={activeId === 'left-ventricle' ? '#dc2626' : '#0f172a'}
                stroke={activeId === 'left-ventricle' ? '#fbbf24' : '#f87171'}
                strokeWidth="1.5"
              />
              <text x="520" y="398" fill="#ffffff" textAnchor="middle" fontSize="12" fontWeight="700">
                Left Ventricle
              </text>
              <line x1="460" y1="394" x2="385" y2="390" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* Tricuspid Valve */}
            <g className="cursor-pointer" onClick={() => onSelectPart('tricuspid-valve')}>
              <rect x="65" y="318" width="105" height="24" rx="5" fill="#0f172a" fillOpacity="0.88" />
              <text x="117" y="334" fill="#fef08a" textAnchor="middle" fontSize="10.5" fontWeight="600">
                Tricuspid Valve
              </text>
              <line x1="170" y1="330" x2="195" y2="315" stroke="#fef08a" strokeWidth="1.2" />
            </g>

            {/* Mitral / Bicuspid Valve */}
            <g className="cursor-pointer" onClick={() => onSelectPart('mitral-valve')}>
              <rect x="430" y="318" width="115" height="24" rx="5" fill="#0f172a" fillOpacity="0.88" />
              <text x="487" y="334" fill="#fef08a" textAnchor="middle" fontSize="10.5" fontWeight="600">
                Mitral / Bicuspid
              </text>
              <line x1="430" y1="330" x2="395" y2="305" stroke="#fef08a" strokeWidth="1.2" />
            </g>

            {/* Septum */}
            <g className="cursor-pointer" onClick={() => onSelectPart('septum')}>
              <rect x="250" y="545" width="100" height="24" rx="5" fill="#0f172a" fillOpacity="0.9" />
              <text x="300" y="561" fill="#fca5a5" textAnchor="middle" fontSize="11" fontWeight="700">
                Septum
              </text>
              <line x1="300" y1="545" x2="300" y2="480" stroke="#fca5a5" strokeWidth="1.5" />
            </g>
          </g>
        )}

        {/* Anatomical Note at Bottom */}
        <text x="300" y="590" textAnchor="middle" fill="#64748b" fontSize="10" fontStyle="italic">
          *Anterior Cross-Section View: Anatomical Right is on your Left, Anatomical Left is on your Right
        </text>
      </svg>
    </div>
  );
};
