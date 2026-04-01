import { useScrollAnimation } from '../hooks/useScrollAnimation'

const stakeholders = [
  { icon: '🌾', label: 'Smallholder Farmers',   desc: 'Access credit without land titles' },
  { icon: '🏬', label: 'Aggregators & Warehouses', desc: 'Digitise your receipts instantly' },
  { icon: '🏦', label: 'Banks & Lenders',         desc: 'Verified, fraud-proof collateral' },
  { icon: '📋', label: 'Regulators (SEC / CBN)',   desc: 'Real-time oversight & compliance' },
]

export default function About() {
  const ref = useScrollAnimation()

  return (
    <section id="about" className="py-20 lg:py-28 bg-brand-cream">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div>
            <span className="inline-block bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
              Our Mission
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-dark leading-snug mb-6">
              Bridging the Gap Between the{' '}
              <span className="text-brand-primary italic">Farm and Finance</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5 text-lg">
              Nigeria's agricultural sector feeds millions, yet farmers remain locked out of formal
              credit — not because of risk, but because of <strong>invisible assets</strong>. A
              warehouse full of maize is worth nothing to a bank without a verifiable receipt.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              GrainChain converts physical commodities into tamper-proof digital collateral using
              Hyperledger Fabric blockchain and IoT-powered grading. We make the invisible, visible —
              and the untouchable, bankable.
            </p>

            {/* Stakeholder grid */}
            <div className="grid grid-cols-2 gap-4">
              {stakeholders.map((s) => (
                <div
                  key={s.label}
                  className="bg-white border border-brand-light/60 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-2xl mb-2 block">{s.icon}</span>
                  <p className="font-semibold text-brand-dark text-sm">{s.label}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative SVG */}
          <div className="flex justify-center lg:justify-end">
            <svg
              viewBox="0 0 420 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-sm lg:max-w-md"
            >
              {/* Farmland layers */}
              <rect x="0" y="320" width="420" height="160" rx="8" fill="#78350f" opacity="0.08" />
              <rect x="0" y="340" width="420" height="140" rx="8" fill="#78350f" opacity="0.1" />

              {/* Warehouse */}
              <rect x="100" y="200" width="220" height="140" rx="8" fill="#15803d" opacity="0.12" />
              <rect x="100" y="200" width="220" height="140" rx="8" stroke="#15803d" strokeWidth="2" />
              <polygon points="80,200 210,130 340,200" fill="#15803d" opacity="0.15" />
              <polygon points="80,200 210,130 340,200" stroke="#15803d" strokeWidth="2" />
              {/* Door */}
              <rect x="180" y="270" width="60" height="70" rx="4" fill="white" stroke="#15803d" strokeWidth="1.5" />

              {/* Grain sacks */}
              <ellipse cx="155" cy="295" rx="22" ry="16" fill="#fef3c7" stroke="#78350f" strokeWidth="1.5" />
              <ellipse cx="155" cy="275" rx="22" ry="16" fill="#fef3c7" stroke="#78350f" strokeWidth="1.5" />
              <ellipse cx="265" cy="295" rx="22" ry="16" fill="#fef3c7" stroke="#78350f" strokeWidth="1.5" />
              <ellipse cx="265" cy="275" rx="22" ry="16" fill="#fef3c7" stroke="#78350f" strokeWidth="1.5" />

              {/* Blockchain chain link */}
              <g transform="translate(185, 60)">
                <rect x="0"  y="0"  width="50" height="28" rx="14" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
                <rect x="35" y="0"  width="50" height="28" rx="14" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
                <text x="8"  y="19" fontFamily="monospace" fontSize="10" fill="#052e16">0xA3</text>
                <text x="43" y="19" fontFamily="monospace" fontSize="10" fill="#052e16">0xF7</text>
              </g>

              {/* Arrow from warehouse to blockchain */}
              <path
                d="M210 200 C210 160 210 130 210 105"
                stroke="#15803d"
                strokeWidth="2"
                strokeDasharray="6 4"
                markerEnd="url(#arrow)"
              />
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#15803d" />
                </marker>
              </defs>

              {/* Mobile phone */}
              <rect x="170" y="360" width="80" height="100" rx="12" fill="white" stroke="#15803d" strokeWidth="2" />
              <rect x="177" y="370" width="66" height="72" rx="4" fill="#bbf7d0" />
              <circle cx="210" cy="450" r="5" fill="#15803d" opacity="0.4" />
              <text x="186" y="400" fontSize="9" fill="#052e16" fontFamily="sans-serif" fontWeight="600">eWRS</text>
              <text x="186" y="413" fontSize="8" fill="#15803d" fontFamily="monospace">✓ VERIFIED</text>
              <text x="186" y="426" fontSize="7" fill="#78350f" fontFamily="sans-serif">₦450,000 loan</text>

              {/* Arrow warehouse → phone */}
              <path
                d="M210 340 L210 360"
                stroke="#15803d"
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* IoT sensor dots */}
              <circle cx="130" cy="230" r="5" fill="#15803d" opacity="0.5" />
              <circle cx="290" cy="230" r="5" fill="#15803d" opacity="0.5" />
              <circle cx="130" cy="230" r="10" stroke="#15803d" strokeWidth="1" opacity="0.2" />
              <circle cx="290" cy="230" r="10" stroke="#15803d" strokeWidth="1" opacity="0.2" />

              {/* Label */}
              <text x="120" y="490" fontSize="11" fill="#78350f" fontFamily="sans-serif" fontWeight="600" opacity="0.7">
                From Grain to Credit in 45 mins
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}