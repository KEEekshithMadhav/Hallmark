"use client";

import type { FloorPlanItem } from "@/data/project";

interface FloorPlanSchematicProps {
  variant: FloorPlanItem["schematicVariant"];
  highlightedZoneIndex: number | null;
  isUnlocked: boolean;
}

/**
 * Renders a crisp conceptual architectural spatial diagram without fabricating
 * unverified engineering CAD dimensions.
 */
export function FloorPlanSchematic({
  variant,
  highlightedZoneIndex,
  isUnlocked,
}: FloorPlanSchematicProps) {
  const isActive = (idx: number) => isUnlocked && highlightedZoneIndex === idx;

  const zoneFill = (idx: number) =>
    isActive(idx) ? "rgba(184, 125, 86, 0.25)" : "rgba(255, 255, 255, 0.03)";

  const zoneStroke = (idx: number) =>
    isActive(idx) ? "#E63946" : "rgba(184, 125, 86, 0.55)";

  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full"
      role="img"
      aria-label="Conceptual architectural residence layout schematic"
    >
      <defs>
        <pattern
          id="blueprint-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>

      <rect width="640" height="420" fill="#0B0B0C" />
      <rect width="640" height="420" fill="url(#blueprint-grid)" />

      {/* Architectural border frame */}
      <rect
        x="24"
        y="24"
        width="592"
        height="372"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1"
      />

      {variant === "3bhk" && (
        <g>
          {/* Foyer & Living-Dining Salon (zone 0) */}
          <rect
            x="220"
            y="60"
            width="230"
            height="190"
            fill={zoneFill(0)}
            stroke={zoneStroke(0)}
            strokeWidth="1.6"
          />
          <text x="335" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="12">
            LIVING &amp; DINING SALON
          </text>
          <text x="335" y="168" textAnchor="middle" fill="#B87D56" fontSize="9">
            FOYER + SKY BALCONY EDGE
          </text>

          {/* Primary Bedroom Suite (zone 1) */}
          <rect
            x="60"
            y="60"
            width="160"
            height="160"
            fill={zoneFill(1)}
            stroke={zoneStroke(1)}
            strokeWidth="1.6"
          />
          <text x="140" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="11">
            PRIMARY SUITE
          </text>
          <text x="140" y="152" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            WALK-IN &amp; BATH
          </text>

          {/* Secondary Bedrooms (zone 2) */}
          <rect
            x="60"
            y="220"
            width="160"
            height="140"
            fill={zoneFill(2)}
            stroke={zoneStroke(2)}
            strokeWidth="1.6"
          />
          <rect
            x="450"
            y="60"
            width="130"
            height="160"
            fill={zoneFill(2)}
            stroke={zoneStroke(2)}
            strokeWidth="1.6"
          />
          <text x="140" y="292" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            BEDROOM 02
          </text>
          <text x="515" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            BEDROOM 03
          </text>

          {/* Kitchen & Utility (zone 3) */}
          <rect
            x="450"
            y="220"
            width="130"
            height="140"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <text x="515" y="286" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            KITCHEN &amp;
          </text>
          <text x="515" y="302" textAnchor="middle" fill="#A1A1AA" fontSize="9.5">
            UTILITY BALCONY
          </text>

          {/* Sit-out Deck */}
          <rect
            x="220"
            y="250"
            width="230"
            height="42"
            fill="rgba(184,125,86,0.08)"
            stroke="rgba(184,125,86,0.5)"
            strokeDasharray="4 3"
          />
          <text x="335" y="275" textAnchor="middle" fill="#D19B77" fontSize="9.5">
            COVERED BALCONY DECK
          </text>
        </g>
      )}

      {variant === "3_5bhk" && (
        <g>
          {/* Arrival Gallery (zone 0) */}
          <rect
            x="210"
            y="60"
            width="220"
            height="165"
            fill={zoneFill(0)}
            stroke={zoneStroke(0)}
            strokeWidth="1.6"
          />
          <text x="320" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="12">
            ARRIVAL &amp; GRAND LIVING
          </text>
          <text x="320" y="156" textAnchor="middle" fill="#B87D56" fontSize="9">
            POWDER ROOM + DINING AXIS
          </text>

          {/* Private Study (zone 1) */}
          <rect
            x="430"
            y="60"
            width="150"
            height="115"
            fill={zoneFill(1)}
            stroke={zoneStroke(1)}
            strokeWidth="1.6"
          />
          <text x="505" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="11">
            PRIVATE STUDY /
          </text>
          <text x="505" y="130" textAnchor="middle" fill="#B87D56" fontSize="9.5">
            HOME OFFICE
          </text>

          {/* Expanded Sky Balcony (zone 2) */}
          <rect
            x="210"
            y="225"
            width="220"
            height="58"
            fill={zoneFill(2)}
            stroke={zoneStroke(2)}
            strokeWidth="1.6"
            strokeDasharray="5 3"
          />
          <text x="320" y="258" textAnchor="middle" fill="#D19B77" fontSize="10.5">
            EXPANSIVE SKY DECK
          </text>

          {/* Three Bedrooms & Utility (zone 3) */}
          <rect
            x="60"
            y="60"
            width="150"
            height="150"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <rect
            x="60"
            y="210"
            width="150"
            height="150"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <rect
            x="430"
            y="175"
            width="150"
            height="185"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <text x="135" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            PRIMARY SUITE
          </text>
          <text x="135" y="285" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            SUITE 02
          </text>
          <text x="505" y="262" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            SUITE 03 +
          </text>
          <text x="505" y="278" textAnchor="middle" fill="#A1A1AA" fontSize="9.5">
            KITCHEN &amp; UTILITY
          </text>
        </g>
      )}

      {variant === "4bhk" && (
        <g>
          {/* Private Foyer (zone 0) */}
          <rect
            x="265"
            y="55"
            width="110"
            height="55"
            fill={zoneFill(0)}
            stroke={zoneStroke(0)}
            strokeWidth="1.6"
          />
          <text x="320" y="86" textAnchor="middle" fill="#B87D56" fontSize="9.5">
            PRIVATE FOYER
          </text>

          {/* Dual Living & Deck (zone 1) */}
          <rect
            x="195"
            y="110"
            width="250"
            height="155"
            fill={zoneFill(1)}
            stroke={zoneStroke(1)}
            strokeWidth="1.6"
          />
          <rect
            x="195"
            y="265"
            width="250"
            height="50"
            fill="rgba(184,125,86,0.1)"
            stroke={zoneStroke(1)}
            strokeDasharray="5 3"
          />
          <text x="320" y="182" textAnchor="middle" fill="#FFFFFF" fontSize="12">
            DUAL LIVING &amp; FORMAL DINING
          </text>
          <text x="320" y="200" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            APPROX. 12 FT CLEAR HEIGHT (BLOCK A)
          </text>
          <text x="320" y="294" textAnchor="middle" fill="#D19B77" fontSize="10">
            PANORAMIC CORNER SKY DECK
          </text>

          {/* Private Home Theatre (zone 2) */}
          <rect
            x="445"
            y="55"
            width="140"
            height="115"
            fill={zoneFill(2)}
            stroke={zoneStroke(2)}
            strokeWidth="1.6"
          />
          <text x="515" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            HOME THEATRE
          </text>
          <text x="515" y="124" textAnchor="middle" fill="#E63946" fontSize="8.5">
            SELECT 4 BHK VARIANTS
          </text>

          {/* 4 En-suite Bedrooms + Staff (zone 3) */}
          <rect
            x="55"
            y="55"
            width="140"
            height="150"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <rect
            x="55"
            y="205"
            width="140"
            height="155"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <rect
            x="445"
            y="170"
            width="140"
            height="190"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeWidth="1.6"
          />
          <text x="125" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            PRIMARY SUITE
          </text>
          <text x="125" y="282" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            SUITES 02 &amp; 03
          </text>
          <text x="515" y="256" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            SUITE 04 +
          </text>
          <text x="515" y="272" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            KITCHEN &amp; STAFF WING
          </text>
        </g>
      )}

      {variant === "typology" && (
        <g>
          {/* Tower A (zone 0) */}
          <rect
            x="105"
            y="55"
            width="155"
            height="210"
            fill={zoneFill(0)}
            stroke={zoneStroke(0)}
            strokeWidth="1.8"
          />
          <text x="182" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="13">
            TOWER A
          </text>
          <text x="182" y="168" textAnchor="middle" fill="#B87D56" fontSize="10">
            STILT + 50 FLOORS
          </text>

          {/* Skybridge link */}
          <rect
            x="260"
            y="108"
            width="120"
            height="22"
            fill="rgba(184,125,86,0.16)"
            stroke="#B87D56"
          />
          <text x="320" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="8.5">
            SKYBRIDGE CONNECTION
          </text>

          {/* Tower B (zone 1) */}
          <rect
            x="380"
            y="85"
            width="155"
            height="180"
            fill={zoneFill(1)}
            stroke={zoneStroke(1)}
            strokeWidth="1.8"
          />
          <text x="457" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13">
            TOWER B
          </text>
          <text x="457" y="185" textAnchor="middle" fill="#B87D56" fontSize="10">
            2 CELLARS + 44 FLOORS
          </text>

          {/* Clubhouse Core (zone 2) */}
          <rect
            x="175"
            y="280"
            width="290"
            height="48"
            fill={zoneFill(2)}
            stroke={zoneStroke(2)}
            strokeWidth="1.6"
          />
          <text x="320" y="308" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            50,800 SQ. FT. MULTI-LEVEL CLUBHOUSE
          </text>

          {/* Podium Open Space (zone 3) */}
          <rect
            x="70"
            y="340"
            width="500"
            height="34"
            fill={zoneFill(3)}
            stroke={zoneStroke(3)}
            strokeDasharray="4 3"
          />
          <text x="320" y="361" textAnchor="middle" fill="#A1A1AA" fontSize="9.5">
            ~70% OPEN LANDSCAPED PODIUM · 3.5 ACRES ENCLAVE
          </text>
        </g>
      )}

      {/* Compass & Conceptual Note */}
      <g transform="translate(565, 58)">
        <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(255,255,255,0.2)" />
        <path d="M 0 -12 L 4 2 L 0 -1 L -4 2 Z" fill="#B87D56" />
        <text x="0" y="12" textAnchor="middle" fill="#A1A1AA" fontSize="7">
          N
        </text>
      </g>
      <text x="40" y="384" fill="#71717A" fontSize="9" letterSpacing="1.2">
        CONCEPTUAL SPATIAL SCHEMATIC · OFFICIAL DIMENSIONED PLANS SHARED BY ADVISORY DESK
      </text>
    </svg>
  );
}
