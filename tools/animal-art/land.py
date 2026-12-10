from common import INK, S, S3, blush, dot_eye, eye, happy_eye, shadow, svg, tube

ART = {}

# Cat: smug orange tabby, half-closed eyes, tail curled up.
ART["cat"] = svg(
    shadow()
    + tube("M140 170 Q178 160 170 120 Q166 100 178 92", "#f4a340", 12)
    + f'<ellipse cx="100" cy="148" rx="46" ry="38" fill="#f4a340" {S}/>'
    + f'<ellipse cx="100" cy="160" rx="24" ry="20" fill="#fde3c0"/>'
    + f'<path d="M58 72 L66 26 L96 52 Z" fill="#f4a340" {S}/><path d="M142 72 L134 26 L104 52 Z" fill="#f4a340" {S}/>'
    + '<path d="M68 62 L71 40 L86 54 Z" fill="#ff9fb0"/><path d="M132 62 L129 40 L114 54 Z" fill="#ff9fb0"/>'
    + f'<ellipse cx="100" cy="88" rx="50" ry="44" fill="#f4a340" {S}/>'
    + f'<path d="M100 46 L100 62 M86 48 L89 61 M114 48 L111 61" fill="none" stroke="#c46a1a" stroke-width="4" stroke-linecap="round"/>'
    + f'<ellipse cx="100" cy="106" rx="26" ry="18" fill="#fde3c0"/>'
    + eye(80, 86, 10, (1, 0)) + eye(120, 86, 10, (1, 0))
    # Smug lids over the top half of each eye.
    + f'<path d="M69 86 Q80 74 91 86 Z" fill="#f4a340" {S3}/><path d="M109 86 Q120 74 131 86 Z" fill="#f4a340" {S3}/>'
    + f'<path d="M95 100 L105 100 L100 106 Z" fill="#ff7a8a" {S3}/>'
    + f'<path d="M100 106 Q94 114 88 109 M100 106 Q108 116 116 108" fill="none" {S3}/>'
    + f'<path d="M64 102 L40 98 M64 108 L42 112 M136 102 L160 98 M136 108 L158 112" {S3} fill="none"/>'
    + blush(70, 104) + blush(130, 104)
    + f'<ellipse cx="82" cy="182" rx="12" ry="7" fill="#f4a340" {S3}/><ellipse cx="118" cy="182" rx="12" ry="7" fill="#f4a340" {S3}/>'
)

# Dog: happy brown pup, floppy ears, tongue out, red collar.
ART["dog"] = svg(
    shadow()
    + f'<ellipse cx="100" cy="160" rx="40" ry="26" fill="#c98a4b" {S}/>'
    + f'<path d="M84 150 L116 150" stroke="#e23b3b" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="158" r="6" fill="#ffd23f" {S3}/>'
    + f'<ellipse cx="100" cy="88" rx="50" ry="48" fill="#c98a4b" {S}/>'
    + f'<ellipse cx="124" cy="76" rx="18" ry="16" fill="#8a5528"/>'
    + f'<path d="M54 60 Q30 70 36 118 Q52 122 62 96 Z" fill="#6e3f1c" {S}/>'
    + f'<path d="M146 60 Q170 70 164 118 Q148 122 138 96 Z" fill="#6e3f1c" {S}/>'
    + f'<ellipse cx="100" cy="112" rx="30" ry="22" fill="#f3dcc0" {S3}/>'
    + eye(80, 80, 10) + eye(122, 80, 10)
    + f'<ellipse cx="100" cy="100" rx="10" ry="7" fill="{INK}"/>'
    + f'<path d="M86 114 Q100 126 114 114" fill="none" {S3}/>'
    + f'<path d="M94 118 Q94 140 104 140 Q112 140 110 118 Z" fill="#ff6f8a" {S3}/><path d="M102 122 L102 134" stroke="#d94a66" stroke-width="2"/>'
    + blush(70, 104) + blush(132, 104)
)

# Cow: black-and-white, pink snout, chewing a stem of grass.
ART["cow"] = svg(
    shadow()
    + f'<path d="M58 56 Q40 40 46 30 Q56 40 70 48 Z" fill="#f2e6c8" {S3}/><path d="M142 56 Q160 40 154 30 Q144 40 130 48 Z" fill="#f2e6c8" {S3}/>'
    + f'<ellipse cx="44" cy="78" rx="22" ry="11" fill="#fff" {S} transform="rotate(-20 44 78)"/>'
    + f'<ellipse cx="156" cy="78" rx="22" ry="11" fill="#fff" {S} transform="rotate(20 156 78)"/>'
    + f'<ellipse cx="100" cy="94" rx="52" ry="54" fill="#fff" {S}/>'
    + '<path d="M58 70 Q70 52 92 60 Q90 80 70 84 Q56 82 58 70 Z" fill="#2b2b2b"/>'
    + '<path d="M128 104 Q146 96 150 112 Q146 126 132 120 Z" fill="#2b2b2b"/>'
    + f'<path d="M86 44 Q96 30 104 42 Q112 30 116 46" fill="#2b2b2b" {S3}/>'
    + eye(80, 86, 10) + eye(120, 86, 10)
    + f'<ellipse cx="100" cy="128" rx="40" ry="24" fill="#ffb3c1" {S}/>'
    + f'<ellipse cx="86" cy="126" rx="5" ry="7" fill="#d9677e"/><ellipse cx="114" cy="126" rx="5" ry="7" fill="#d9677e"/>'
    + f'<path d="M90 142 Q100 148 112 141" fill="none" {S3}/>'
    + f'<path d="M110 142 L150 150 M126 145 L140 136 M134 147 L150 140" stroke="#4caf50" stroke-width="5" stroke-linecap="round"/>'
    + f'<circle cx="100" cy="170" r="9" fill="#ffd23f" {S3}/>'
)

# Horse: chestnut, white blaze, flowing mane, winking.
ART["horse"] = svg(
    shadow()
    + f'<path d="M70 40 Q50 70 60 120 Q40 90 46 60 Z" fill="#3d2414" {S3}/>'
    + f'<path d="M78 46 L70 16 L94 36 Z" fill="#9a5b2c" {S}/><path d="M122 46 L130 16 L106 36 Z" fill="#9a5b2c" {S}/>'
    + f'<path d="M100 32 Q140 34 140 90 Q140 132 128 158 Q100 176 72 158 Q60 132 60 90 Q60 34 100 32 Z" fill="#9a5b2c" {S}/>'
    + f'<path d="M100 52 L94 96 L100 128 L106 96 Z" fill="#fff"/>'
    + f'<path d="M78 30 Q96 10 120 28 Q104 26 100 40 Q92 28 78 30 Z" fill="#3d2414" {S3}/>'
    + f'<ellipse cx="100" cy="146" rx="32" ry="24" fill="#d9a26c" {S}/>'
    + f'<ellipse cx="88" cy="146" rx="5" ry="7" fill="{INK}"/><ellipse cx="112" cy="146" rx="5" ry="7" fill="{INK}"/>'
    + f'<path d="M86 160 Q100 172 114 160" fill="#fff" {S3}/>'
    + eye(80, 88, 10) + happy_eye(122, 90, 9)
    + f'<path d="M70 80 L64 74 M74 78 L70 70" {S3}/>'
    + blush(72, 112) + blush(128, 112)
)

# Mouse: grey, huge round ears, buck teeth, hugging a wedge of cheese.
ART["mouse"] = svg(
    shadow()
    + tube("M136 170 Q176 172 172 146 Q168 128 182 124", "#ffb3c1", 5)
    + f'<circle cx="58" cy="58" r="34" fill="#9aa3ad" {S}/><circle cx="58" cy="58" r="22" fill="#ffb3c1"/>'
    + f'<circle cx="142" cy="58" r="34" fill="#9aa3ad" {S}/><circle cx="142" cy="58" r="22" fill="#ffb3c1"/>'
    + f'<ellipse cx="100" cy="150" rx="40" ry="34" fill="#9aa3ad" {S}/>'
    + f'<ellipse cx="100" cy="96" rx="44" ry="40" fill="#9aa3ad" {S}/>'
    + eye(84, 90, 11) + eye(116, 90, 11)
    + f'<circle cx="100" cy="112" r="7" fill="#ff7a8a" {S3}/>'
    + f'<path d="M92 120 Q100 126 108 120" fill="none" {S3}/><rect x="95" y="121" width="10" height="9" rx="2" fill="#fff" {S3}/>'
    + f'<path d="M80 112 L54 106 M80 118 L56 122 M120 112 L146 106 M120 118 L144 122" {S3} fill="none"/>'
    + blush(74, 110) + blush(126, 110)
    + f'<path d="M78 146 L124 132 L124 168 L78 168 Z" fill="#ffd23f" {S}/>'
    + '<circle cx="96" cy="156" r="5" fill="#f0b400"/><circle cx="112" cy="146" r="4" fill="#f0b400"/><circle cx="114" cy="160" r="3" fill="#f0b400"/>'
    + f'<ellipse cx="76" cy="152" rx="9" ry="7" fill="#9aa3ad" {S3}/><ellipse cx="126" cy="150" rx="9" ry="7" fill="#9aa3ad" {S3}/>'
)

# Rabbit: white with one floppy ear, buck teeth, holding a carrot.
ART["rabbit"] = svg(
    shadow()
    + f'<path d="M78 70 Q60 10 78 8 Q96 10 92 68 Z" fill="#fff" {S}/><path d="M80 62 Q70 22 80 18 Q88 22 86 62 Z" fill="#ffb3c1"/>'
    + f'<path d="M112 66 Q126 14 150 22 Q164 36 124 74 Z" fill="#fff" {S}/><path d="M118 62 Q130 28 146 30 Q150 40 124 66 Z" fill="#ffb3c1"/>'
    + f'<ellipse cx="100" cy="154" rx="40" ry="32" fill="#fff" {S}/>'
    + f'<ellipse cx="100" cy="100" rx="44" ry="40" fill="#fff" {S}/>'
    + eye(84, 94, 10) + eye(118, 94, 10)
    + f'<path d="M96 110 L104 110 L100 115 Z" fill="#ff7a8a" {S3}/>'
    + f'<path d="M100 115 Q94 122 88 118 M100 115 Q106 122 112 118" fill="none" {S3}/>'
    + f'<rect x="94" y="120" width="12" height="11" rx="2" fill="#fff" {S3}/><path d="M100 120 L100 131" {S3}/>'
    + blush(74, 112) + blush(128, 112)
    + f'<path d="M124 132 L150 178 L140 182 Z" fill="#ff8c1a" {S}/>'
    + f'<path d="M126 132 Q120 116 112 112 M128 130 Q132 114 140 112 M127 131 Q128 116 126 108" stroke="#3fae49" stroke-width="5" stroke-linecap="round" fill="none"/>'
    + f'<ellipse cx="126" cy="146" rx="9" ry="7" fill="#fff" {S3}/>'
    + f'<ellipse cx="80" cy="182" rx="16" ry="8" fill="#fff" {S3}/><ellipse cx="112" cy="182" rx="14" ry="7" fill="#fff" {S3}/>'
)

# Wolf: silver-grey, pointed ears, fluffy cheek ruff, cool half-smile with a fang.
ART["wolf"] = svg(
    shadow()
    + f'<path d="M56 72 L58 18 L92 50 Z" fill="#7d8794" {S}/><path d="M144 72 L142 18 L108 50 Z" fill="#7d8794" {S}/>'
    + '<path d="M64 60 L65 34 L84 52 Z" fill="#3c4450"/><path d="M136 60 L135 34 L116 52 Z" fill="#3c4450"/>'
    + f'<path d="M100 40 Q150 42 152 92 L168 100 L150 112 L160 128 L134 132 Q120 156 100 160 Q80 156 66 132 L40 128 L50 112 L32 100 L48 92 Q50 42 100 40 Z" fill="#7d8794" {S}/>'
    + f'<path d="M100 84 Q126 92 128 124 Q116 152 100 152 Q84 152 72 124 Q74 92 100 84 Z" fill="#e8ecf0" {S3}/>'
    + eye(80, 86, 9, (1, 0), "#ffd23f") + eye(120, 86, 9, (1, 0), "#ffd23f")
    + f'<path d="M66 74 L92 80 M134 74 L108 80" {S}/>'
    + f'<ellipse cx="100" cy="114" rx="11" ry="8" fill="{INK}"/>'
    + f'<path d="M86 132 Q100 140 116 128" fill="none" {S3}/><path d="M108 133 L111 142 L114 131 Z" fill="#fff" {S3}/>'
)

# Raccoon: grey, black bandit mask, sly grin, ringed tail, clutching a cookie.
ART["raccoon"] = svg(
    shadow()
    + tube("M134 172 Q178 168 176 128", "#8c939b", 18)
    + f'<path d="M168 158 L184 150 M170 142 L186 136" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
    + f'<ellipse cx="100" cy="152" rx="40" ry="32" fill="#8c939b" {S}/>'
    + f'<path d="M56 66 L56 30 L86 50 Z" fill="#8c939b" {S}/><path d="M144 66 L144 30 L114 50 Z" fill="#8c939b" {S}/>'
    + f'<path d="M100 44 Q150 46 152 92 Q154 126 100 132 Q46 126 48 92 Q50 46 100 44 Z" fill="#8c939b" {S}/>'
    + f'<path d="M100 98 Q120 104 124 122 Q100 134 76 122 Q80 104 100 98 Z" fill="#eef0f2"/>'
    + f'<path d="M56 82 Q76 68 96 84 Q100 88 104 84 Q124 68 144 82 Q144 104 122 104 Q108 100 100 94 Q92 100 78 104 Q56 104 56 82 Z" fill="#26262b"/>'
    + f'<path d="M84 52 Q100 60 116 52" fill="none" stroke="#e8eaed" stroke-width="5" stroke-linecap="round"/>'
    + eye(80, 88, 9, (1, 0)) + eye(120, 88, 9, (1, 0))
    + f'<ellipse cx="100" cy="110" rx="8" ry="6" fill="{INK}"/>'
    + f'<path d="M88 118 Q104 126 116 114" fill="none" {S3}/>'
    + f'<circle cx="100" cy="160" r="18" fill="#c98a4b" {S}/><circle cx="94" cy="154" r="3" fill="{INK}"/><circle cx="106" cy="164" r="3" fill="{INK}"/><circle cx="104" cy="152" r="2.5" fill="{INK}"/>'
    + f'<ellipse cx="80" cy="158" rx="9" ry="8" fill="#3a3a40" {S3}/><ellipse cx="120" cy="158" rx="9" ry="8" fill="#3a3a40" {S3}/>'
)

# Squirrel: red-brown, giant curled bushy tail, holding an acorn.
ART["squirrel"] = svg(
    shadow()
    + f'<path d="M120 176 Q180 176 182 110 Q184 46 136 40 Q112 40 112 66 Q130 58 146 72 Q160 100 140 130 Q122 156 120 176 Z" fill="#c4602a" {S}/>'
    + f'<path d="M140 60 Q160 80 156 110" fill="none" stroke="#e08a52" stroke-width="5" stroke-linecap="round"/>'
    + f'<ellipse cx="88" cy="150" rx="34" ry="32" fill="#c4602a" {S}/>'
    + f'<ellipse cx="88" cy="156" rx="18" ry="20" fill="#f3dcc0"/>'
    + f'<path d="M58 62 L60 34 L78 54 Z" fill="#c4602a" {S}/><path d="M112 62 L112 34 L96 54 Z" fill="#c4602a" {S}/>'
    + f'<ellipse cx="86" cy="94" rx="40" ry="38" fill="#c4602a" {S}/>'
    + f'<ellipse cx="86" cy="110" rx="22" ry="16" fill="#f3dcc0"/>'
    + eye(72, 88, 10) + eye(102, 88, 10)
    + f'<ellipse cx="87" cy="104" rx="6" ry="4.5" fill="{INK}"/>'
    + f'<path d="M80 112 Q87 118 94 112" fill="none" {S3}/><rect x="83" y="113" width="8" height="8" rx="2" fill="#fff" {S3}/>'
    + blush(62, 106) + blush(112, 106)
    + f'<ellipse cx="88" cy="150" rx="13" ry="15" fill="#a8692e" {S}/><path d="M74 142 Q88 126 102 142 Z" fill="#6b3d17" {S3}/><path d="M88 128 L90 120" {S3}/>'
    + f'<ellipse cx="72" cy="150" rx="7" ry="6" fill="#c4602a" {S3}/><ellipse cx="104" cy="150" rx="7" ry="6" fill="#c4602a" {S3}/>'
)

# Chipmunk: small, striped, cheeks stuffed full, proud of it.
ART["chipmunk"] = svg(
    shadow()
    # A short, fluffy tail.
    + f'<path d="M132 168 Q160 168 162 146 Q164 128 150 124 Q142 140 128 150 Z" fill="#a8692e" {S}/>'
    + f'<ellipse cx="100" cy="146" rx="38" ry="36" fill="#c98a4b" {S}/>'
    # Stripes down the back, dark and light.
    + f'<path d="M126 122 Q140 146 134 172" fill="none" stroke="#4a2810" stroke-width="6" stroke-linecap="round"/>'
    + f'<path d="M118 126 Q130 148 126 174" fill="none" stroke="#f6e3c4" stroke-width="4" stroke-linecap="round"/>'
    + f'<ellipse cx="96" cy="154" rx="20" ry="22" fill="#f6e3c4"/>'
    + f'<circle cx="70" cy="56" r="11" fill="#c98a4b" {S}/><circle cx="130" cy="56" r="11" fill="#c98a4b" {S}/>'
    # Head with cheeks that bulge out, stuffed full.
    + f'<path d="M100 48 Q138 48 146 84 Q162 96 156 114 Q146 130 100 130 Q54 130 44 114 Q38 96 54 84 Q62 48 100 48 Z" fill="#c98a4b" {S}/>'
    + f'<path d="M58 106 Q70 124 100 126 Q130 124 142 106 Q130 116 100 116 Q70 116 58 106 Z" fill="#f6e3c4"/>'
    + f'<path d="M100 50 L100 76" stroke="#4a2810" stroke-width="7" stroke-linecap="round"/>'
    + f'<path d="M62 84 Q76 74 90 82" stroke="#4a2810" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M138 84 Q124 74 110 82" stroke="#4a2810" stroke-width="5" fill="none" stroke-linecap="round"/>'
    + f'<path d="M64 96 Q76 90 88 96" stroke="#f6e3c4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M136 96 Q124 90 112 96" stroke="#f6e3c4" stroke-width="4" fill="none" stroke-linecap="round"/>'
    + eye(84, 88, 8) + eye(116, 88, 8)
    + f'<ellipse cx="100" cy="102" rx="5" ry="4" fill="{INK}"/>'
    + f'<path d="M94 110 Q100 115 106 110" fill="none" {S3}/>'
    + blush(60, 108, 9, 6) + blush(140, 108, 9, 6)
    # A nut held in both paws.
    + f'<ellipse cx="98" cy="150" rx="12" ry="14" fill="#a8692e" {S}/><path d="M85 142 Q98 128 111 142 Z" fill="#6b3d17" {S3}/>'
    + f'<ellipse cx="84" cy="150" rx="7" ry="6" fill="#c98a4b" {S3}/><ellipse cx="112" cy="150" rx="7" ry="6" fill="#c98a4b" {S3}/>'
    + f'<ellipse cx="80" cy="180" rx="12" ry="6" fill="#c98a4b" {S3}/><ellipse cx="114" cy="180" rx="12" ry="6" fill="#c98a4b" {S3}/>'
)

# Mink: sleek, chocolate brown, long wavy body, white chin, playful.
ART["mink"] = svg(
    shadow(104, 184, 72, 7)
    + tube("M150 160 Q176 166 186 146", "#4a2a17", 16)
    + f'<path d="M48 120 Q60 98 86 112 Q104 124 116 144 Q128 160 152 154 Q170 152 168 168 Q160 180 128 178 Q96 176 82 154 Q72 138 62 140 Q50 138 48 120 Z" fill="#5a331c" {S}/>'
    + f'<ellipse cx="94" cy="178" rx="9" ry="5" fill="#5a331c" {S3}/><ellipse cx="136" cy="180" rx="9" ry="5" fill="#5a331c" {S3}/><ellipse cx="158" cy="176" rx="8" ry="5" fill="#5a331c" {S3}/>'
    + f'<path d="M96 132 Q112 150 130 158" fill="none" stroke="#7a4a2c" stroke-width="6" stroke-linecap="round"/>'
    + f'<circle cx="44" cy="62" r="11" fill="#5a331c" {S}/><circle cx="92" cy="60" r="11" fill="#5a331c" {S}/>'
    + '<circle cx="44" cy="62" r="5" fill="#3a1f0f"/><circle cx="92" cy="60" r="5" fill="#3a1f0f"/>'
    + f'<ellipse cx="68" cy="88" rx="34" ry="30" fill="#5a331c" {S}/>'
    + f'<path d="M52 104 Q68 122 86 104 Q82 116 68 118 Q54 116 52 104 Z" fill="#fff"/>'
    + eye(56, 82, 8) + eye(81, 82, 8)
    + f'<ellipse cx="68" cy="97" rx="5" ry="4" fill="{INK}"/>'
    + f'<path d="M61 103 Q68 108 75 103" fill="none" {S3}/>'
    + f'<path d="M50 96 L30 92 M86 96 L106 92" {S3} fill="none"/>'
    + blush(48, 94, 5, 3) + blush(89, 94, 5, 3)
)

# Pig: pink, big snout, curly tail, eyes squeezed shut with joy, a splash of mud.
ART["pork"] = svg(
    shadow()
    + tube("M146 144 Q170 140 166 124 Q162 112 174 112", "#ff9db5", 6)
    + f'<ellipse cx="100" cy="148" rx="50" ry="36" fill="#ff9db5" {S}/>'
    + f'<path d="M126 166 Q140 158 150 168 Q142 176 128 174 Z" fill="#8a5a33"/>'
    + f'<path d="M56 62 L52 30 L84 48 Z" fill="#ff9db5" {S}/><path d="M144 62 L148 30 L116 48 Z" fill="#ff9db5" {S}/>'
    + f'<ellipse cx="100" cy="90" rx="50" ry="44" fill="#ff9db5" {S}/>'
    + happy_eye(78, 80, 9) + happy_eye(122, 80, 9)
    + f'<ellipse cx="100" cy="104" rx="24" ry="18" fill="#ff7aa0" {S}/>'
    + f'<ellipse cx="92" cy="104" rx="4" ry="7" fill="#c2406a"/><ellipse cx="108" cy="104" rx="4" ry="7" fill="#c2406a"/>'
    + f'<path d="M86 126 Q100 138 114 126" fill="#c2406a" {S3}/>'
    + blush(66, 104, 9, 6) + blush(134, 104, 9, 6)
    + f'<ellipse cx="76" cy="182" rx="10" ry="6" fill="#ff9db5" {S3}/><ellipse cx="124" cy="182" rx="10" ry="6" fill="#ff9db5" {S3}/>'
)

# Grizzly bear: big, brown, shoulder hump, paws up in a friendly roar.
ART["grizzly-bear"] = svg(
    shadow()
    + f'<path d="M38 150 Q30 110 64 96 L136 96 Q170 110 162 150 Q150 184 100 184 Q50 184 38 150 Z" fill="#8a5228" {S}/>'
    + f'<path d="M66 100 Q100 70 134 100" fill="#a8693a"/>'
    + f'<path d="M46 132 Q20 112 30 84" fill="none" stroke="{INK}" stroke-width="26" stroke-linecap="round"/><path d="M46 132 Q20 112 30 84" fill="none" stroke="#8a5228" stroke-width="18" stroke-linecap="round"/>'
    + f'<path d="M154 132 Q180 112 170 84" fill="none" stroke="{INK}" stroke-width="26" stroke-linecap="round"/><path d="M154 132 Q180 112 170 84" fill="none" stroke="#8a5228" stroke-width="18" stroke-linecap="round"/>'
    + f'<path d="M22 80 L20 70 M30 76 L30 66 M38 80 L40 70 M162 80 L160 70 M170 76 L170 66 M178 80 L180 70" stroke="#f5efe0" stroke-width="4" stroke-linecap="round"/>'
    + f'<circle cx="64" cy="40" r="15" fill="#8a5228" {S}/><circle cx="136" cy="40" r="15" fill="#8a5228" {S}/>'
    + '<circle cx="64" cy="40" r="7" fill="#5a3214"/><circle cx="136" cy="40" r="7" fill="#5a3214"/>'
    + f'<ellipse cx="100" cy="74" rx="46" ry="40" fill="#8a5228" {S}/>'
    + f'<path d="M64 52 Q100 34 136 52" fill="none" stroke="#b37a48" stroke-width="5" stroke-linecap="round"/>'
    + f'<ellipse cx="100" cy="92" rx="26" ry="20" fill="#d9a26c" {S3}/>'
    + eye(80, 68, 8) + eye(120, 68, 8)
    + f'<path d="M70 58 L88 62 M130 58 L112 62" {S}/>'
    + f'<ellipse cx="100" cy="84" rx="9" ry="6" fill="{INK}"/>'
    + f'<path d="M86 96 Q100 116 114 96 Z" fill="#c2406a" {S3}/><path d="M90 97 L92 102 L95 97 M105 97 L108 102 L110 97" fill="#fff" stroke="none"/>'
)

# Black bear: round, black fur, tan muzzle, munching a bowl of berries.
ART["black-bear"] = svg(
    shadow()
    + f'<ellipse cx="100" cy="150" rx="50" ry="36" fill="#26262b" {S}/>'
    + f'<circle cx="62" cy="50" r="16" fill="#26262b" {S}/><circle cx="138" cy="50" r="16" fill="#26262b" {S}/>'
    + '<circle cx="62" cy="50" r="7" fill="#6b5a4a"/><circle cx="138" cy="50" r="7" fill="#6b5a4a"/>'
    + f'<ellipse cx="100" cy="88" rx="48" ry="42" fill="#26262b" {S}/>'
    + f'<ellipse cx="100" cy="106" rx="28" ry="22" fill="#d4a373" {S3}/>'
    + eye(80, 82, 9) + eye(120, 82, 9)
    + f'<ellipse cx="100" cy="98" rx="10" ry="7" fill="{INK}"/>'
    + f'<path d="M90 112 Q100 120 110 112" fill="none" {S3}/>'
    + f'<circle cx="94" cy="117" r="3.5" fill="#6a2c91"/>'
    + blush(70, 102, 7, 4) + blush(130, 102, 7, 4)
    + f'<path d="M62 150 L138 150 Q134 182 100 182 Q66 182 62 150 Z" fill="#f2e6c8" {S}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#5b3a9e" {S3}/>' for x, y in [(80, 146), (94, 140), (108, 144), (122, 146), (88, 152), (116, 152), (102, 150)])
    + f'<ellipse cx="62" cy="150" rx="11" ry="10" fill="#26262b" {S3}/><ellipse cx="138" cy="150" rx="11" ry="10" fill="#26262b" {S3}/>'
)

# Animal (in general): a little group of friends from the set, huddled together.
def _inner(name):
    body = ART[name]
    return body[body.index(">") + 1 : body.rindex("</svg>")]


ART["animal"] = svg(
    shadow(100, 186, 84, 9)
    + f'<g transform="translate(-6 6) scale(0.62)">{_inner("rabbit")}</g>'
    + f'<g transform="translate(82 2) scale(0.62)">{_inner("grizzly-bear")}</g>'
    + f'<g transform="translate(-14 70) scale(0.6)">{_inner("dog")}</g>'
    + f'<g transform="translate(44 80) scale(0.56)">{_inner("pork")}</g>'
    + f'<g transform="translate(88 72) scale(0.6)">{_inner("cat")}</g>'
)


# Deer: a young buck, small antlers, big ears, white chest, bashful smile.
ART["deer"] = svg(
    shadow()
    + f'<ellipse cx="100" cy="158" rx="40" ry="26" fill="#b5713a" {S}/>'
    + f'<ellipse cx="100" cy="164" rx="18" ry="14" fill="#fff3e0"/>'
    + tube("M74 54 Q64 34 70 18 M70 34 Q58 30 54 22", "#8a5228", 5)
    + tube("M126 54 Q136 34 130 18 M130 34 Q142 30 146 22", "#8a5228", 5)
    + f'<ellipse cx="50" cy="74" rx="24" ry="12" fill="#b5713a" {S} transform="rotate(-25 50 74)"/><ellipse cx="50" cy="74" rx="14" ry="6" fill="#ffc6cf" transform="rotate(-25 50 74)"/>'
    + f'<ellipse cx="150" cy="74" rx="24" ry="12" fill="#b5713a" {S} transform="rotate(25 150 74)"/><ellipse cx="150" cy="74" rx="14" ry="6" fill="#ffc6cf" transform="rotate(25 150 74)"/>'
    + f'<path d="M100 48 Q138 50 136 92 Q132 132 100 144 Q68 132 64 92 Q62 50 100 48 Z" fill="#b5713a" {S}/>'
    + f'<path d="M84 112 Q100 104 116 112 Q114 136 100 142 Q86 136 84 112 Z" fill="#fff3e0"/>'
    + eye(84, 88, 10) + eye(116, 88, 10)
    + f'<path d="M76 76 L72 70 M80 74 L78 68 M124 76 L128 70 M120 74 L122 68" {S3}/>'
    + f'<ellipse cx="100" cy="122" rx="9" ry="7" fill="{INK}"/>'
    + f'<path d="M94 132 Q100 136 106 132" fill="none" {S3}/>'
    + blush(76, 108) + blush(124, 108)
    + ''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff3e0"/>' for x, y in [(74, 148), (82, 140), (126, 148), (118, 140)])
)

# Sheep: a fluffy cloud of wool, dark face, happily munching a daisy.
ART["sheep"] = svg(
    shadow()
    + f'<path d="M84 168 L84 184 M118 168 L118 184" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" {S}/>' for x, y, r in [
        (52, 132, 24), (70, 108, 26), (100, 98, 28), (130, 108, 26), (148, 132, 24), (128, 154, 24), (100, 160, 26), (72, 154, 24)])
    + f'<ellipse cx="100" cy="132" rx="50" ry="32" fill="#ffffff"/>'
    + f'<ellipse cx="62" cy="90" rx="18" ry="9" fill="#3a3340" {S} transform="rotate(-30 62 90)"/><ellipse cx="138" cy="90" rx="18" ry="9" fill="#3a3340" {S} transform="rotate(30 138 90)"/>'
    + f'<ellipse cx="100" cy="100" rx="32" ry="36" fill="#3a3340" {S}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" {S3}/>' for x, y, r in [(84, 66, 12), (100, 60, 13), (116, 66, 12)])
    + eye(88, 94, 9) + eye(112, 94, 9)
    + f'<path d="M90 118 Q100 126 110 118" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    + blush(80, 110, 6, 4) + blush(120, 110, 6, 4)
    + f'<path d="M106 122 L134 134" stroke="#3fae49" stroke-width="4" stroke-linecap="round"/>'
    + ''.join(f'<ellipse cx="{136 + 8 * __import__("math").cos(a)}" cy="{136 + 8 * __import__("math").sin(a)}" rx="6" ry="3.5" fill="#fff" stroke="{INK}" stroke-width="1.5" transform="rotate({a * 57.3} {136 + 8 * __import__("math").cos(a)} {136 + 8 * __import__("math").sin(a)})"/>' for a in [0, 1.05, 2.1, 3.14, 4.19, 5.24])
    + f'<circle cx="136" cy="136" r="4.5" fill="#ffd23f" stroke="{INK}" stroke-width="1.5"/>'
)

# Rat: bigger than the mouse, brown, long snout, small ears, long bare tail, a sly grin.
ART["rat"] = svg(
    shadow(96, 186, 66, 8)
    + tube("M142 170 Q186 176 190 140 Q192 116 176 108", "#e8a0ae", 5)
    + f'<ellipse cx="108" cy="148" rx="48" ry="34" fill="#8a7564" {S}/>'
    + f'<ellipse cx="96" cy="158" rx="26" ry="18" fill="#d9c9b8"/>'
    + f'<circle cx="64" cy="62" r="16" fill="#8a7564" {S}/><circle cx="64" cy="62" r="9" fill="#ffb3c1"/>'
    + f'<circle cx="108" cy="60" r="16" fill="#8a7564" {S}/><circle cx="108" cy="60" r="9" fill="#ffb3c1"/>'
    + f'<path d="M50 96 Q52 64 90 64 Q124 66 124 98 Q122 124 92 126 Q58 128 30 116 Q20 110 26 104 Q38 104 50 96 Z" fill="#8a7564" {S}/>'
    + f'<circle cx="24" cy="108" r="7" fill="#ff7a8a" {S3}/>'
    + eye(66, 90, 9, (-1, 0)) + eye(94, 88, 9, (-1, 0))
    + f'<path d="M58 78 L74 82 M102 76 L86 80" {S3}/>'
    + f'<path d="M34 116 Q48 124 62 116" fill="none" {S3}/><rect x="40" y="117" width="7" height="8" rx="1.5" fill="#fff" {S3}/>'
    + f'<path d="M32 104 L10 96 M32 110 L10 112" {S3} fill="none"/>'
    + blush(78, 108, 7, 4)
    + f'<ellipse cx="80" cy="182" rx="12" ry="6" fill="#e8a0ae" {S3}/><ellipse cx="128" cy="182" rx="12" ry="6" fill="#e8a0ae" {S3}/>'
)
