export function HeroPortraitSVG() {
  return (
    <svg
      viewBox="0 0 360 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial vector illustration of Rizki Agung Pamungkas in a tan blazer"
      className="w-full h-auto max-w-[330px] sm:max-w-[360px] mx-auto select-none drop-shadow-[0_14px_24px_rgba(18,18,18,0.06)]"
    >
      <defs>
        <linearGradient id="blazerGrad" x1="180" y1="190" x2="180" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D3C4AE" />
          <stop offset="100%" stopColor="#BBAE98" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="180" y1="76" x2="180" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2CBB0" />
          <stop offset="100%" stopColor="#E4B391" />
        </linearGradient>
        <linearGradient id="hairGrad" x1="180" y1="30" x2="180" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2729" />
          <stop offset="100%" stopColor="#1B191B" />
        </linearGradient>
      </defs>

      {/* Back Hair Volume */}
      <path
        d="M114 118C98 148 94 196 90 245C88 272 95 294 114 300C134 306 168 292 184 270C208 242 232 210 232 165C232 118 208 66 165 62C132 59 124 98 114 118Z"
        fill="url(#hairGrad)"
        stroke="#151415"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Blazer Back & Torso Silhouette */}
      <path
        d="M78 390L89 278C93 242 110 218 140 207L179 198L222 208C252 218 269 242 273 278L283 390H78Z"
        fill="url(#blazerGrad)"
        stroke="#181716"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Inner White Crew Top */}
      <path
        d="M141 207C148 232 162 246 181 246C201 246 213 230 220 208L216 355H142L141 207Z"
        fill="#F8F6F2"
        stroke="#181716"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* High-Waisted Dark Trousers & Belt */}
      <path
        d="M137 355H221L224 390H134L137 355Z"
        fill="#242325"
        stroke="#181716"
        strokeWidth="2.8"
      />
      <rect
        x="138"
        y="355"
        width="82"
        height="14"
        fill="#1D1C1E"
        stroke="#181716"
        strokeWidth="2.2"
      />
      {/* Belt Buckle */}
      <rect
        x="166"
        y="354"
        width="20"
        height="16"
        rx="2"
        fill="#C8AE8A"
        stroke="#181716"
        strokeWidth="2.2"
      />
      <rect x="171" y="358" width="10" height="8" rx="1" fill="#1D1C1E" />

      {/* Blazer Left & Right Lapels */}
      <path
        d="M140 207L125 224L135 262L122 274L142 356L137 390H85L94 278C97 246 112 220 140 207Z"
        fill="#CBB9A0"
        stroke="#181716"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M222 208L238 225L226 262L239 275L218 356L224 390H276L267 278C264 246 248 220 222 208Z"
        fill="#CBB9A0"
        stroke="#181716"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Subtle Blazer Fold Lines & Sleeves */}
      <path
        d="M108 286L103 390M253 286L258 390"
        stroke="#181716"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M138 225L151 285M222 225L209 285"
        stroke="#9B8972"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Neck & Collarbone Shadow */}
      <path
        d="M158 168V212C158 226 168 236 180 236C192 236 202 226 202 212V168H158Z"
        fill="url(#skinGrad)"
        stroke="#181716"
        strokeWidth="2.8"
      />
      <path
        d="M159 178C171 190 189 190 201 178"
        fill="#D5A17E"
        opacity="0.6"
      />

      {/* Face Shape */}
      <path
        d="M137 104C137 78 156 64 180 64C204 64 223 78 223 104V133C223 162 202 183 180 183C158 183 137 162 137 133V104Z"
        fill="url(#skinGrad)"
        stroke="#181716"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Ears */}
      <path
        d="M137 125C130 124 128 134 132 141C135 145 138 145 140 142"
        fill="#EAB896"
        stroke="#181716"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M223 125C230 124 232 134 228 141C225 145 222 145 220 142"
        fill="#EAB896"
        stroke="#181716"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Soft Cheek Blush */}
      <ellipse cx="151" cy="140" rx="8" ry="4.5" fill="#DF8F78" opacity="0.32" />
      <ellipse cx="209" cy="140" rx="8" ry="4.5" fill="#DF8F78" opacity="0.32" />

      {/* Eyebrows */}
      <path
        d="M148 112C154 107 163 107 169 111"
        stroke="#1B191B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M191 111C197 107 206 107 212 112"
        stroke="#1B191B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <ellipse cx="159" cy="123" rx="6.2" ry="4.8" fill="#FFFFFF" stroke="#181716" strokeWidth="2" />
      <circle cx="159.5" cy="123" r="3.4" fill="#1D1A1C" />
      <circle cx="160.8" cy="121.6" r="1.2" fill="#FFFFFF" />

      <ellipse cx="201" cy="123" rx="6.2" ry="4.8" fill="#FFFFFF" stroke="#181716" strokeWidth="2" />
      <circle cx="200.5" cy="123" r="3.4" fill="#1D1A1C" />
      <circle cx="201.8" cy="121.6" r="1.2" fill="#FFFFFF" />

      {/* Eyelid / Lash Definition */}
      <path d="M151 121C156 117 163 117 167 121" stroke="#181716" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M193 121C197 117 204 117 209 121" stroke="#181716" strokeWidth="2.4" strokeLinecap="round" />

      {/* Nose */}
      <path
        d="M180 124C178 133 176 138 180 141C182 142 184 141 185 139"
        stroke="#9A664C"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Warm Smile */}
      <path
        d="M167 154C174 161 187 161 194 154"
        stroke="#5E2E24"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M172 157C176 161 184 161 189 157"
        fill="#FFFFFF"
      />

      {/* Front Parted Hair & Cascading Waves */}
      <path
        d="M177 56C150 56 122 72 117 104C112 135 117 168 109 208C103 238 89 264 96 290C104 294 115 288 122 276C133 257 131 226 134 196C137 164 137 126 144 106C150 90 167 84 179 84C191 84 206 91 213 106C219 120 222 145 220 170C226 154 231 132 230 107C229 76 205 56 177 56Z"
        fill="url(#hairGrad)"
        stroke="#151415"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Hair Highlight Curves */}
      <path
        d="M134 90C123 114 123 152 118 190C114 222 106 250 106 274"
        stroke="#4D484C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M189 72C206 77 219 94 222 118"
        stroke="#4D484C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
