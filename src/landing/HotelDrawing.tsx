/**
 * The hotel, cut open. Every system is a group that is dark until `active` reaches it:
 * `sys` + `on` (switched on) + `now` (where the guest is standing). All movement is CSS.
 */
const GUEST = [
  "translate(-20px, 560px)", // the street
  "translate(365px, 560px)", // through the gate, and in view of the camera
  "translate(365px, 560px)",
  "translate(365px, 560px)",
  "translate(655px, 560px)", // lobby
  "translate(905px, 400px)", // corridor
  "translate(985px, 400px)", // outside 104
  "translate(765px, 246px)", // in the room, card in the switch
  "translate(882px, 208px) rotate(-90deg)", // in bed
];

export const HotelDrawing = ({ active }: { active: number }) => {
  const sys = (n: number) => `sys sys-${n}${active >= n ? " on" : ""}${active === n ? " now" : ""}`;
  const wire = (n: number, d: string) => (
    <g className={`wire${active >= n ? " on" : ""}`} key={n}>
      <path d={d} pathLength={1} className="wire-run" />
      <path d={d} pathLength={100} className="wire-pulse" />
    </g>
  );
  const ping = (n: number, x: number, y: number) => (
    <g className={`ping${active === n ? " now" : ""}`} transform={`translate(${x} ${y})`}>
      <circle r="16" />
      <circle r="16" />
    </g>
  );
  const posts = [50, 104, 158, 212, 254];
  const doors = [590, 730, 870];

  return (
    <g className={active >= 9 ? "hotel all" : "hotel"}>
      {/* Sky */}
      <g className="stars">
        {[[70, 90], [160, 200], [250, 60], [330, 160], [420, 90], [470, 230], [90, 300], [260, 290], [380, 330], [1200, 70], [1240, 220], [-40, 180], [-60, 60]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 ? 1.2 : 2} style={{ animationDelay: `${i * 0.37}s` }} />
        ))}
      </g>

      {/* Ground, and the cables under it */}
      <rect x="-1400" y="560" width="4000" height="4000" className="earth" />
      <path d="M-1400,560H2600" className="ground" />

      {/* Palms */}
      {[[496, 560, 1], [1206, 560, 1.15], [-30, 560, 0.95]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} className="palm">
          <path d="M0,0C4,-50 -4,-90 2,-132" />
          <g className="fronds" style={{ animationDelay: `${i * -1.4}s` }}>
            <path d="M2,-132C-14,-152 -34,-148 -44,-128M2,-132C-22,-138 -36,-122 -38,-104M2,-132C18,-152 38,-148 48,-128M2,-132C26,-138 40,-122 42,-104M2,-132C0,-152 10,-166 24,-168" />
          </g>
        </g>
      ))}

      {/* 1. The gate slides behind the wall, so it is drawn first */}
      <g className={sys(1)}>
        <g className="gate">
          <rect x="288" y="452" width="150" height="102" className="line fill" />
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M${299 + i * 10.6},452V554`} className="line thin" />
          ))}
          <path d="M288,503H438" className="line" />
        </g>
      </g>

      {/* The boundary wall */}
      <rect x="20" y="455" width="244" height="105" className="wall" />
      <path d="M20,455H264M20,490H264M20,525H264M80,455V490M160,455V490M220,455V490M50,490V525M120,490V525M190,490V525M80,525V560M160,525V560M220,525V560" className="line faint" />
      <rect x="262" y="428" width="26" height="132" className="wall edge" />
      <rect x="438" y="428" width="26" height="132" className="wall edge" />
      <path d="M257,428H293M433,428H469" className="line" />
      <g className={sys(1)}>
        <rect x="292" y="532" width="30" height="28" rx="3" className="device" />
        <circle cx="307" cy="543" r="3" className="led" />
        <circle cx="451" cy="420" r="6" className="beacon" />
        <circle cx="275" cy="420" r="6" className="beacon" />
      </g>

      {/* 2. The fence */}
      <g className={sys(2)}>
        {posts.map((x) => (
          <g key={x}>
            <path d={`M${x},455V392`} className="line" />
            {[398, 411, 424, 437].map((y) => (
              <circle key={y} cx={x} cy={y} r="2.6" className="insulator" />
            ))}
          </g>
        ))}
        {[398, 411, 424, 437].map((y, i) => (
          <g key={y}>
            <path d={`M28,${y}H262`} className="fence-wire" />
            <path d={`M28,${y}L52,${y - 3}L74,${y + 4}L98,${y - 4}L124,${y + 3}L150,${y - 4}L176,${y + 4}L204,${y - 3}L232,${y + 3}L262,${y}`} pathLength={100} className="zap" style={{ animationDelay: `${i * 0.34}s` }} />
          </g>
        ))}
        <g className="sign">
          <path d="M122,410h24v18h-24z" />
          <path d="M136,412l-6,8h5l-2,6l7,-9h-5z" className="bolt" />
        </g>
      </g>

      {/* The building */}
      <rect x="540" y="100" width="620" height="460" className="shell" />

      {/* Top floor: an ordinary room, then the guest's */}
      <rect x="548" y="108" width="146" height="138" className="room dim" />
      <rect x="575" y="140" width="92" height="66" className="line faint" />
      <path d="M621,140V206" className="line faint" />
      <g className={sys(7)}>
        <rect x="700" y="108" width="452" height="138" className="room guest" />
        <path d="M868,122h66v16h-66zM874,133h54" className="line fill" />
        <g className="breeze">
          <path d="M878,146c-4,8 4,12 0,20M900,146c-4,8 4,12 0,20M922,146c-4,8 4,12 0,20" />
        </g>
        <path d="M800,246V188M800,216H960V246M800,206h34q8,0 8,10" className="line" />
        <path d="M806,206h28q6,0 6,10h-34z" className="pillow" />
        <path d="M984,246V206M972,206l6,-18h12l6,18z" className="line lampstand" />
        <path d="M972,206L946,246H1022L996,206Z" className="lampglow" />
        <rect x="716" y="170" width="16" height="24" rx="2" className="device" />
        <rect x="719" y="162" width="10" height="16" rx="1" className="card" />
      </g>
      <g className={sys(8)}>
        <rect x="1036" y="146" width="96" height="58" rx="3" className="screen" />
        <g className="picture">
          <path d="M1040,200V182l18,-14l14,12l22,-20l34,26V200z" />
          <circle cx="1060" cy="161" r="5" />
        </g>
        <path d="M1036,212h96" className="line faint" />
        <path d="M1096,100V74M1074,58a24,24 0 0 0 40,20z" className="line dish" />
        <g className="signal">
          <path d="M1070,52a34,34 0 0 1 14,-14" />
          <path d="M1060,46a46,46 0 0 1 20,-20" />
        </g>
      </g>
      <path d="M696,108V246" className="slab" />

      {/* First floor: the corridor */}
      <g className={sys(5)}>
        <rect x="548" y="256" width="604" height="144" className="room hall" />
        <path d="M812,256h46q-4,10 -23,10t-23,-10z" className="device" />
        <circle cx="835" cy="262" r="2" className="led" />
        <g className="waves">
          {[44, 84, 128, 176].map((r, i) => (
            <path key={r} d={`M${835 - r * 0.86},${262 + r * 0.5}A${r},${r} 0 0 0 ${835 + r * 0.86},${262 + r * 0.5}`} style={{ animationDelay: `${i * 0.22}s` }} />
          ))}
        </g>
      </g>
      {doors.map((x, i) => (
        <g key={x}>
          <rect x={x} y="300" width="56" height="100" className="door" />
          <text x={x + 28} y="322" className="num">{101 + i}</text>
          <circle cx={x + 48} cy="352" r="2.4" className="knob" />
        </g>
      ))}
      <g className={sys(6)}>
        <rect x="1010" y="300" width="56" height="100" className="beyond" />
        <g className="swing">
          <rect x="1010" y="300" width="56" height="100" className="door" />
          <text x="1038" y="322" className="num">104</text>
          <rect x="1052" y="340" width="9" height="24" rx="2" className="device" />
          <circle cx="1056.5" cy="345" r="2" className="led" />
        </g>
        <rect x="1074" y="336" width="20" height="13" rx="2" className="card tap" />
      </g>

      {/* Ground floor: lobby, then the staff side */}
      <rect x="548" y="410" width="298" height="150" className="room lobby" />
      <path d="M560,560V452H630V560M595,452V560" className="line faint" />
      <path d="M700,410v22M740,410v30M780,410v22" className="line faint" />
      {[[700, 436], [740, 444], [780, 436]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" className="pendant" />
      ))}
      <circle cx="740" cy="484" r="8" className="person" />
      <path d="M724,512q0,-17 16,-17t16,17z" className="person" />
      <path d="M682,512H800V560H682zM676,512H806" className="line fill desk" />
      <rect x="854" y="410" width="298" height="150" className="room back" />
      <path d="M850,410V560" className="slab" />
      <g className={sys(4)}>
        <rect x="892" y="452" width="58" height="108" className="beyond cool" />
        <g className="swing staff">
          <rect x="892" y="452" width="58" height="108" className="door" />
          <text x="921" y="478" className="num small">STAFF</text>
        </g>
        <rect x="864" y="482" width="16" height="28" rx="2" className="device" />
        <circle cx="872" cy="491" r="3.6" className="faceicon" />
        <path d="M866,498H878" className="scan" />
      </g>
      {[1000, 1070].map((x, r) => (
        <g key={x} className="rack">
          <rect x={x} y="436" width="52" height="124" className="line fill" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i}>
              <path d={`M${x + 5},${450 + i * 13.5}h42`} className="line faint" />
              <circle cx={x + 10} cy={444 + i * 13.5} r="1.7" className={active > i ? "led lit" : "led"} style={{ animationDelay: `${(i * 3 + r * 2) % 7 * 0.21}s` }} />
              <circle cx={x + 17} cy={444 + i * 13.5} r="1.7" className={active > i ? "led lit" : "led"} style={{ animationDelay: `${(i * 5 + r) % 6 * 0.27}s` }} />
            </g>
          ))}
        </g>
      ))}

      {/* Slabs over the rooms */}
      <path d="M540,104H1160M540,251H1160M540,405H1160" className="slab" />
      <path d="M544,100V560M1156,100V560" className="slab" />
      <text x="572" y="86" className="hotelsign">HOTEL</text>

      {/* The guest */}
      <g className={active >= 8 ? "traveller asleep" : "traveller"} style={{ transform: GUEST[Math.min(active, 8)] }}>
        <g className="bag">
          <path d="M20,-26V-38H28V-26" />
          <rect x="16" y="-27" width="17" height="24" rx="2" />
        </g>
        <g className="body">
          <circle cx="0" cy="-57" r="7.5" />
          <path d="M-8,-46h16l2,24h-5V0h-4.5V-20h-1V0H-5V-22h-5z" />
        </g>
      </g>

      <path d="M842,216V205q0,-7 9,-7h94q11,0 11,9v9z" className={active >= 8 ? "blanket on" : "blanket"} />

      {/* 3. The camera, over everything it watches */}
      <g className={sys(3)}>
        <g className="sweep">
          <path d="M506,170L262,560H470Z" className="cone" />
          <path d="M540,150H524L516,162" className="line" />
          <path d="M524,158l-22,9l5,12l24,-10z" className="device" />
          <circle cx="506" cy="172" r="2.2" className="led" />
        </g>
        <g className="boxes">
          <path d="M330,500v-8h8M392,492h8v8M400,552v8h-8M338,560h-8v-8" />
        </g>
      </g>

      {/* Every system runs back to the rack */}
      <g className="wires">
        {wire(1, "M307,560V584H1026V560")}
        {wire(2, "M158,560V594H1032V560")}
        {wire(3, "M540,150H532V574H1020V560")}
        {wire(4, "M872,510V604H1038V560")}
        {wire(5, "M835,256V255H1156V470H1122")}
        {wire(6, "M1066,360H1156V482H1122")}
        {wire(7, "M724,194V247H1156V494H1122")}
        {wire(8, "M1132,176H1156V506H1122")}
      </g>

      {ping(1, 307, 545)}
      {ping(2, 134, 418)}
      {ping(3, 512, 168)}
      {ping(4, 872, 495)}
      {ping(5, 835, 262)}
      {ping(6, 1021, 352)}
      {ping(7, 724, 178)}
      {ping(8, 1084, 175)}
    </g>
  );
};
