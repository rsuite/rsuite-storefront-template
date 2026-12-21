import { useId } from 'react';
import { Color, colors } from './model';

export function ObjectArt({ id, color }: { id: string; color: Color }) {
  const key = useId();
  const tint = colors[color];
  const fill = (k: string) => 'url(#' + key + k + ')';
  const gradient = fill('glaze');
  const lit = fill('light');
  return (
    <svg viewBox="0 0 320 300" className="art" role="img" aria-label={color + ' ' + id}>
      <defs>
        <linearGradient id={key + 'glaze'}>
          <stop stopColor="#100b09" stopOpacity=".28" />
          <stop offset=".17" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".02" />
          <stop offset=".76" stopColor="#241008" stopOpacity=".16" />
          <stop offset=".95" stopColor="#281004" stopOpacity=".4" />
          <stop offset="1" stopColor="#fff" stopOpacity=".02" />
        </linearGradient>
        <radialGradient id={key + 'light'} cx=".29" cy=".12" r=".91">
          <stop stopColor="#fff" stopOpacity=".48" />
          <stop offset=".52" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#170d08" stopOpacity=".34" />
        </radialGradient>
        <radialGradient id={key + 'shade'}>
          <stop stopColor="#352413" stopOpacity=".37" />
          <stop offset="1" stopColor="#21180c" stopOpacity="0" />
        </radialGradient>
        <pattern id={key + 'knit'} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 1L2 2L3 1" stroke="#000" opacity=".12" strokeWidth=".7" fill="none" />
        </pattern>
      </defs>
      <ellipse
        cx="181"
        cy={id === 'clock' ? 250 : 241}
        rx={id === 'chair' ? 137 : 107}
        ry="16"
        fill={fill('shade')}
      />
      <g fill={tint}>
        {id === 'lamp' && (
          <>
            <path d="M145 126H175L181 222Q220 226 220 235C220 249 100 249 100 235Q100 226 139 222Z" />
            <path
              d="M145 126H175L181 222Q220 226 220 235C220 249 100 249 100 235Q100 226 139 222Z"
              fill={gradient}
            />
            <ellipse cx="160" cy="151" rx="96" ry="11" fill="#ffdd9a" />
            <path d="M64 151C71 27 249 27 256 151Q160 142 64 151" />
            <path d="M64 151C71 27 249 27 256 151Q160 142 64 151" fill={lit} />
            <path
              d="M86 116Q97 89 122 81"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity=".24"
            />
            <path d="M102 235Q150 241 217 235" fill="none" stroke="white" opacity=".3" />
          </>
        )}
        {id === 'chair' && (
          <>
            <path d="M79 193h15l-6 48H76zm145 0h15l4 48h-12z" fill="#6f472e" />
            <rect x="67" y="61" width="186" height="144" rx="53" />
            <rect x="67" y="61" width="186" height="144" rx="53" fill={lit} />
            <rect x="46" y="140" width="228" height="75" rx="26" />
            <rect x="46" y="140" width="228" height="75" rx="26" fill={lit} />
            <rect x="84" y="151" width="152" height="38" rx="18" />
            <rect x="84" y="151" width="152" height="38" rx="18" fill={lit} />
            {[43, 228].map(x => (
              <g key={x}>
                <rect x={x} y="109" width="49" height="106" rx="24" />
                <rect x={x} y="109" width="49" height="106" rx="24" fill={gradient} />
              </g>
            ))}
            <path
              fill={fill('knit')}
              d="M67 109Q67 61 120 61H200Q253 61 253 109Q277 109 277 133V191Q277 215 253 215H67Q43 215 43 190V133Q43 109 67 109Z"
            />
          </>
        )}
        {id === 'jug' && (
          <>
            <circle cx="208" cy="139" r="46" fill="none" stroke={tint} strokeWidth="19" />
            <circle cx="208" cy="139" r="46" fill="none" stroke={lit} strokeWidth="19" />
            <path d="M75 72L192 72V121C192 142 222 157 215 203Q211 242 149 242Q84 242 83 197C81 158 112 133 112 118V101Z" />
            <path
              d="M75 72L192 72V121C192 142 222 157 215 203Q211 242 149 242Q84 242 83 197C81 158 112 133 112 118V101Z"
              fill={gradient}
            />
            <ellipse cx="133" cy="72" rx="59" ry="6" fill={tint} />
            <ellipse cx="133" cy="72" rx="54" ry="4" fill="#161516" opacity=".42" />
            <path
              d="M109 166Q101 180 103 198"
              stroke="#fff"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".26"
              fill="none"
            />
          </>
        )}
        {id === 'clock' && (
          <>
            <circle cx="162" cy="155" r="99" />
            <circle cx="162" cy="155" r="99" fill={lit} />
            <circle cx="158" cy="150" r="97" />
            <circle cx="158" cy="150" r="86" fill="#fff9ec" />
            {Array.from({ length: 60 }, (_, i) => (
              <path
                key={i}
                d={i % 5 ? 'M158 72v4' : 'M158 72v12'}
                transform={'rotate(' + i * 6 + ' 158 150)'}
                stroke="#28251e"
                strokeWidth={i % 5 ? 1 : 4}
              />
            ))}
            <path
              d="M120 129L158 150L210 111"
              stroke="#252320"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M158 139L158 221" stroke="#f55521" strokeWidth="2" />
            <circle cx="158" cy="150" r="5" fill="#f55521" />
          </>
        )}
        {id === 'stool' && (
          <>
            {[99, 147, 195].map(x => (
              <g key={x}>
                <rect x={x} y="99" width="24" height={x === 147 ? 122 : 144} rx="9" />
                <rect
                  x={x}
                  y="99"
                  width="24"
                  height={x === 147 ? 122 : 144}
                  rx="9"
                  fill={gradient}
                />
              </g>
            ))}
            <rect x="75" y="77" width="169" height="48" rx="24" />
            <rect x="75" y="77" width="169" height="48" rx="24" fill={gradient} />
            <ellipse cx="159" cy="89" rx="80" ry="18" />
            <ellipse cx="159" cy="89" rx="80" ry="18" fill="#fff" opacity=".17" />
          </>
        )}
        {id === 'vase' && (
          <>
            <path
              d="M117 69V97C23 174 87 242 159 242C233 242 295 174 203 97V69"
              stroke={tint}
              fill="none"
              strokeWidth="45"
              transform="translate(0 -20)"
            />
            <path
              d="M117 69V97C23 174 87 242 159 242C233 242 295 174 203 97V69"
              stroke={lit}
              fill="none"
              strokeWidth="45"
              transform="translate(0 -20)"
            />
          </>
        )}
        {id === 'light' && (
          <>
            <path d="M160 0V97" stroke="#252525" strokeWidth="3" />
            <circle cx="160" cy="163" r="69" fill="#fff9dc" />
            <circle cx="160" cy="163" r="69" fill={lit} />
            <rect x="136" y="64" width="48" height="46" rx="5" />
            <path d="M67 141Q160 18 253 141Z" />
            <path d="M67 141Q160 18 253 141Z" fill={gradient} />
          </>
        )}
        {id === 'cup' &&
          [0, 1].map(i => (
            <g
              key={i}
              transform={
                'translate(' +
                (i ? 320 : 0) +
                ' ' +
                (i ? 67 : -17) +
                ') scale(' +
                (i ? -1 : 1) +
                ' 1)'
              }
            >
              <circle cx="224" cy="129" r="29" fill="none" stroke={tint} strokeWidth="14" />
              <rect x="98" y="82" width="124" height="92" rx="19" />
              <rect x="98" y="82" width="124" height="92" rx="19" fill={gradient} />
              <ellipse cx="160" cy="87" rx="58" ry="7" />
              <ellipse cx="160" cy="87" rx="53" ry="5" fill="#000" opacity=".27" />
            </g>
          ))}
      </g>
    </svg>
  );
}
