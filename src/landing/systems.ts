import cctv from "./img/cctv.webp";
import gate from "./img/gate.webp";
import fence from "./img/fence.webp";
import lock from "./img/lock.webp";
import wifi from "./img/wifi.webp";
import energy from "./img/switch.webp";
import tv from "./img/tv.webp";
import face from "./img/face.webp";

export type System = {
  id: string;
  name: string;
  spec: string;
  body: string;
  img: string;
  alt: string;
  /** Where the walk looks on the drawing: centre, and how many drawing units wide the view is. */
  focus: [number, number, number];
};

/** In the order a guest meets them, from the street to the bed. */
export const SYSTEMS: System[] = [
  {
    id: "gate",
    name: "Gate automation",
    spec: "Heavy-duty slide and swing motors",
    body: "The gate opens as your guest pulls up and closes behind them. Battery backup keeps it moving when the lights go off.",
    img: gate,
    alt: "Red sliding-gate motor with its battery box beside a metal gate",
    focus: [360, 480, 420],
  },
  {
    id: "fence",
    name: "Electric fencing",
    spec: "High-voltage perimeter protection",
    body: "Live wires run along the top of the wall. Anyone who tries to climb over gets a shock, and you get an alarm.",
    img: fence,
    alt: "Electric fence wires on insulators above a boundary wall",
    focus: [150, 455, 360],
  },
  {
    id: "cctv",
    name: "IP CCTV cameras",
    spec: "Dahua and Hikvision, full-colour HD, 24/7",
    body: "See the car park, the pool and every corridor in colour, day and night, from reception or from your phone.",
    img: cctv,
    alt: "Two bullet security cameras covering both sides of a building corner",
    focus: [440, 330, 620],
  },
  {
    id: "face",
    name: "Biometric access control",
    spec: "Staff and restricted zones",
    body: "Stores, offices and the server room open only for the faces and fingerprints you have registered.",
    img: face,
    alt: "Hikvision face recognition terminal",
    focus: [930, 490, 400],
  },
  {
    id: "wifi",
    name: "Ceiling Wi-Fi",
    spec: "Ruijie and UniFi, high-speed coverage",
    body: "Access points in the ceiling carry the signal down every corridor and into every room.",
    img: wifi,
    alt: "White UniFi Wi-Fi access point glowing blue on a ceiling",
    focus: [835, 330, 520],
  },
  {
    id: "lock",
    name: "Hotel door locks",
    spec: "RFID keycard and smart access",
    body: "One tap of the card and the door opens. Reception sets each card for the right room and the right stay.",
    img: lock,
    alt: "Silver keycard lock on a wooden hotel room door",
    focus: [1030, 335, 300],
  },
  {
    id: "energy",
    name: "Energy saver switch",
    spec: "In-room AC and power control",
    body: "The card goes in the slot and the room comes on. The guest leaves with it and the AC goes off by itself.",
    img: energy,
    alt: "Hotel key card in a wall switch beside an air-conditioning control",
    focus: [830, 178, 400],
  },
  {
    id: "tv",
    name: "Multi-room TV",
    spec: "MATV and IPTV satellite distribution",
    body: "One satellite feed, shared cleanly to the screen in every room.",
    img: tv,
    alt: "Hotel room with a large television on the wall",
    focus: [972, 178, 430],
  },
];
