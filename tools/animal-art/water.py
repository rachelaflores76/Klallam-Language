from common import INK, S, S3, blush, dot_eye, eye, happy_eye, shadow, svg, tube

ART = {}

# Bird (in general): a round little yellow songbird, singing.
ART["bird"] = svg(
    shadow()
    + f'<path d="M150 116 L186 100 L178 128 Z" fill="#f0b400" {S}/>'
    + f'<ellipse cx="100" cy="118" rx="58" ry="52" fill="#ffd23f" {S}/>'
    + f'<path d="M84 118 Q110 104 134 126 Q112 150 84 138 Z" fill="#f0b400" {S3}/>'
    + eye(72, 100, 11)
    + f'<path d="M36 104 L16 98 L36 116 Z" fill="#ff8c1a" {S3}/><path d="M36 110 L18 122" fill="none" {S3}/>'
    + blush(64, 122)
    + f'<path d="M86 172 L84 184 M110 172 L112 184" {S}/>'
    + f'<path d="M30 52 L30 30 L44 26 L44 48" fill="none" {S3}/><ellipse cx="26" cy="54" rx="6" ry="4.5" fill="{INK}"/><ellipse cx="40" cy="50" rx="6" ry="4.5" fill="{INK}"/>'
    + f'<path d="M60 40 L60 22" fill="none" {S3}/><ellipse cx="56" cy="42" rx="6" ry="4.5" fill="{INK}"/>'
)

# Crow: sleek black, blue sheen, clutching a shiny coin with a cheeky look.
ART["crow"] = svg(
    # Perched on a branch, calling out.
    f'<path d="M10 150 Q100 142 190 156" fill="none" stroke="{INK}" stroke-width="16" stroke-linecap="round"/>'
    + f'<path d="M10 150 Q100 142 190 156" fill="none" stroke="#8a5a36" stroke-width="9" stroke-linecap="round"/>'
    + f'<path d="M160 152 Q172 136 168 124 M168 124 Q176 118 182 124 Q176 130 168 124 Z" fill="#6cc04a" stroke="#3f8a2a" stroke-width="2"/>'
    + f'<path d="M120 120 L150 148 L132 150 Z" fill="#23252f" {S}/>'
    + f'<ellipse cx="102" cy="118" rx="36" ry="32" fill="#23252f" {S}/>'
    + f'<path d="M92 112 Q114 104 130 120 Q116 136 94 130 Z" fill="#323a52" {S3}/>'
    + f'<path d="M90 140 L86 152 M110 142 L112 152" {S}/>'
    + f'<circle cx="78" cy="84" r="26" fill="#23252f" {S}/>'
    + f'<path d="M66 70 Q76 62 88 68" fill="none" stroke="#5a7bd6" stroke-width="3" stroke-linecap="round"/>'
    + eye(82, 80, 8, (-1, -1))
    # Beak wide open: CAW!
    + f'<path d="M56 78 L30 66 L56 86 Z" fill="#3a3a44" {S3}/><path d="M56 88 L32 98 L58 94 Z" fill="#3a3a44" {S3}/>'
    + f'<path d="M22 52 L12 42 M18 70 L4 68 M22 90 L10 98" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
    + f'<text x="112" y="56" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="26" fill="#ff6f3c" stroke="{INK}" stroke-width="1.5" transform="rotate(-8 112 56)">CAW!</text>'
)

# Raven: bigger, shaggy throat feathers, heavy beak, a clever raised brow.
ART["raven"] = svg(
    shadow(104, 188, 60, 7)
    # A grey rock to stand on.
    + f'<path d="M40 186 Q44 160 74 156 L134 156 Q162 160 166 186 Z" fill="#9aa3ad" {S}/>'
    + f'<path d="M60 170 Q80 164 96 170" fill="none" stroke="#c9d0d6" stroke-width="4" stroke-linecap="round"/>'
    # Long wedge-shaped tail.
    + f'<path d="M124 124 L178 150 L170 132 L184 124 L168 116 L172 102 Z" fill="#11111c" {S}/>'
    # Tall, lean body.
    + f'<path d="M78 62 Q120 70 134 112 Q138 140 116 152 Q96 160 82 146 Q66 124 70 90 Z" fill="#11111c" {S}/>'
    + f'<path d="M88 92 Q118 96 128 124 Q116 142 98 136 Q86 116 88 92 Z" fill="#2a2240" {S3}/>'
    + f'<path d="M96 104 Q114 108 122 126" fill="none" stroke="#9c6ad6" stroke-width="3" stroke-linecap="round"/>'
    + f'<path d="M92 152 L88 162 M110 152 L114 162" {S}/>'
    # Head, with a big shaggy ruff of throat feathers.
    + f'<path d="M58 78 L60 112 L68 94 L72 120 L80 98 L88 118 L92 92 Q74 86 58 78 Z" fill="#11111c" {S3}/>'
    + f'<circle cx="80" cy="54" r="28" fill="#11111c" {S}/>'
    + f'<path d="M68 34 Q80 26 94 32" fill="none" stroke="#9c6ad6" stroke-width="3" stroke-linecap="round"/>'
    + eye(86, 50, 8, (-1, 0))
    # A wise, knowing brow and a big curved beak.
    + f'<path d="M76 38 Q88 34 98 42" fill="none" {S}/>'
    + f'<path d="M54 46 Q30 44 14 60 Q30 66 54 66 Z" fill="#3a3a44" {S3}/>'
    + f'<path d="M14 60 Q24 58 34 62" fill="none" stroke="#6b6b78" stroke-width="2"/>'
)

# Eagle: white head, golden beak, brown wings spread wide, determined.
ART["eagle"] = svg(
    shadow()
    + f'<path d="M66 110 Q30 70 8 82 Q20 96 14 104 Q30 104 28 116 Q44 112 48 124 Q60 116 70 126 Z" fill="#5a3214" {S}/>'
    + f'<path d="M134 110 Q170 70 192 82 Q180 96 186 104 Q170 104 172 116 Q156 112 152 124 Q140 116 130 126 Z" fill="#5a3214" {S}/>'
    + f'<ellipse cx="100" cy="130" rx="40" ry="46" fill="#6b3d17" {S}/>'
    + f'<path d="M84 172 L80 186 L90 180 L94 188 L98 176 M116 172 L120 186 L110 180 L106 188 L102 176" fill="#ffd23f" {S3}/>'
    + f'<path d="M100 32 Q138 34 140 74 Q140 102 100 104 Q60 102 60 74 Q62 34 100 32 Z" fill="#fff" {S}/>'
    + eye(84, 68, 9, (0, 1), "#fff") + eye(116, 68, 9, (0, 1), "#fff")
    + f'<path d="M70 56 L94 64 M130 56 L106 64" {S}/>'
    + f'<path d="M88 80 Q100 74 112 80 Q114 96 100 106 Q96 96 88 92 Z" fill="#ffc21a" {S}/>'
    + f'<path d="M86 104 Q74 96 64 104 M114 104 Q126 96 136 104" fill="none" stroke="#e5e5e5" stroke-width="3"/>'
)

# Hummingbird: emerald, ruby throat, needle beak, wings a blur, sipping a flower.
ART["hummingbird"] = svg(
    f'<path d="M30 160 Q40 130 30 104" fill="none" stroke="#3fae49" stroke-width="5" stroke-linecap="round"/>'
    + ''.join(
        f'<ellipse cx="{30 + 14 * __import__("math").cos(a)}" cy="{96 + 14 * __import__("math").sin(a)}" rx="10" ry="6" fill="#ff5fa2" {S3} transform="rotate({a * 57.3} {30 + 14 * __import__("math").cos(a)} {96 + 14 * __import__("math").sin(a)})"/>'
        for a in [0, 1.26, 2.51, 3.77, 5.03]
    )
    + f'<circle cx="30" cy="96" r="7" fill="#ffd23f" {S3}/>'
    + f'<path d="M120 60 Q150 20 176 34 Q160 52 130 74 Z" fill="#9be7c4" opacity="0.6" {S3}/>'
    + f'<path d="M116 66 Q160 50 184 72 Q156 82 124 80 Z" fill="#9be7c4" opacity="0.6" {S3}/>'
    + f'<path d="M168 28 L178 22 M174 44 L186 42 M176 62 L190 64" stroke="#5bbf8e" stroke-width="3" stroke-linecap="round"/>'
    + f'<path d="M150 130 L182 158 L170 164 L144 140 Z" fill="#1f7a5a" {S}/>'
    + f'<ellipse cx="122" cy="110" rx="40" ry="26" fill="#2fb57d" {S} transform="rotate(30 122 110)"/>'
    + f'<path d="M96 90 Q112 112 136 116 Q128 128 110 126 Q92 116 96 90 Z" fill="#ffffff" opacity="0.85"/>'
    + f'<circle cx="92" cy="80" r="22" fill="#2fb57d" {S}/>'
    + f'<path d="M78 92 Q88 108 104 100 Q96 112 80 106 Z" fill="#e0245e" {S3}/>'
    + f'<path d="M72 76 L38 94 L72 82 Z" fill="{INK}" {S3}/>'
    + eye(94, 74, 7, (-1, 0))
    + blush(98, 88, 5, 3)
)

# Robin: puffed-out orange-red chest, brown back, a wriggly worm in its beak.
ART["robin"] = svg(
    shadow()
    + f'<path d="M140 120 L180 104 L176 132 Z" fill="#6b5a4a" {S}/>'
    + f'<ellipse cx="102" cy="118" rx="54" ry="52" fill="#6b5a4a" {S}/>'
    + f'<path d="M58 104 Q60 160 102 168 Q130 164 136 140 Q120 96 58 104 Z" fill="#ff7a2f" {S3}/>'
    + f'<path d="M110 100 Q134 92 148 112 Q140 130 116 124 Z" fill="#54473a" {S3}/>'
    + f'<circle cx="82" cy="72" r="34" fill="#4a3f36" {S}/>'
    + f'<path d="M68 60 Q80 50 92 60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    + eye(80, 66, 9, (-1, 0))
    + f'<path d="M52 72 L30 80 L52 86 Z" fill="#ffc21a" {S3}/>'
    + tube("M32 82 Q26 96 36 100 Q46 104 40 116", "#ff9fb0", 5)
    + f'<path d="M88 166 L84 184 M114 166 L118 184" {S}/>'
    + blush(70, 86, 5, 3)
)

# Butterfly: big bright wings with spots, a smiling face, curly antennae.
ART["butterfly"] = svg(
    f'<path d="M96 96 Q50 20 22 44 Q6 70 40 92 Q60 100 96 100 Z" fill="#ff6f3c" {S}/>'
    + f'<path d="M104 96 Q150 20 178 44 Q194 70 160 92 Q140 100 104 100 Z" fill="#ff6f3c" {S}/>'
    + f'<path d="M96 104 Q46 104 38 134 Q38 164 70 156 Q90 146 96 110 Z" fill="#ffc21a" {S}/>'
    + f'<path d="M104 104 Q154 104 162 134 Q162 164 130 156 Q110 146 104 110 Z" fill="#ffc21a" {S}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {S3}/>' for x, y, r, c in [
        (44, 60, 9, "#fff"), (70, 76, 7, "#4fc3f7"), (156, 60, 9, "#fff"), (130, 76, 7, "#4fc3f7"),
        (60, 136, 8, "#ff5fa2"), (140, 136, 8, "#ff5fa2")])
    + f'<ellipse cx="100" cy="118" rx="11" ry="40" fill="#5b3a9e" {S}/>'
    + f'<circle cx="100" cy="74" r="18" fill="#5b3a9e" {S}/>'
    + tube("M92 58 Q84 34 70 36 Q64 40 70 44", "#5b3a9e", 3)
    + tube("M108 58 Q116 34 130 36 Q136 40 130 44", "#5b3a9e", 3)
    + eye(93, 72, 6) + eye(108, 72, 6)
    + f'<path d="M94 82 Q100 88 106 82" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    + blush(88, 82, 4, 3) + blush(112, 82, 4, 3)
)

# Fish (salmon): a silvery-pink salmon leaping out of a splash.
ART["salmon"] = svg(
    f'<path d="M20 170 Q40 150 60 170 Q80 150 100 170 Q120 150 140 170 Q160 150 180 170 L180 190 L20 190 Z" fill="#4fc3f7" {S3}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b3e5fc" {S3}/>' for x, y, r in [(60, 140, 6), (150, 132, 7), (40, 120, 4), (164, 108, 4)])
    + f'<path d="M150 64 L186 40 L180 76 L190 104 Z" fill="#e05a6a" {S}/>'
    + f'<path d="M30 112 Q56 52 128 54 Q160 58 158 82 Q140 128 70 140 Q38 140 30 112 Z" fill="#ff8a9a" {S}/>'
    + f'<path d="M42 116 Q70 96 140 84 Q120 124 70 136 Q48 134 42 116 Z" fill="#dfe8ee"/>'
    + f'<path d="M80 54 Q96 34 112 54 Z" fill="#e05a6a" {S3}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="2.5" fill="#b03a4c"/>' for x, y in [(92, 70), (108, 66), (122, 72), (100, 82), (116, 84)])
    + f'<path d="M62 74 Q72 96 64 118" fill="none" {S3}/>'
    + eye(50, 88, 8, (-1, -1))
    + f'<path d="M30 110 Q38 114 46 108" fill="none" {S3}/>'
    + f'<path d="M84 120 L96 138 L104 122 Z" fill="#e05a6a" {S3}/>'
)

# Orca: black and white, leaping in an arc, big grin, white eye patch.
ART["orca"] = svg(
    f'<path d="M10 176 Q30 160 50 176 Q70 160 90 176 Q110 160 130 176 Q150 160 170 176 Q180 168 190 176 L190 196 L10 196 Z" fill="#4fc3f7" {S3}/>'
    + f'<path d="M150 150 L186 136 L176 160 L188 180 Z" fill="#16161e" {S}/>'
    + f'<path d="M96 70 L104 26 L122 72 Z" fill="#16161e" {S}/>'
    + f'<path d="M20 120 Q30 64 96 62 Q150 64 160 120 Q160 160 120 162 Q60 164 20 120 Z" fill="#16161e" {S}/>'
    + f'<path d="M24 124 Q52 150 100 152 Q138 152 150 136 Q130 148 100 146 Q60 142 34 118 Z" fill="#fff" {S3}/>'
    + f'<ellipse cx="58" cy="94" rx="16" ry="8" fill="#fff" transform="rotate(-12 58 94)"/>'
    + f'<path d="M100 104 Q120 112 132 104 Q124 122 104 120 Z" fill="#cfd8dc"/>'
    + dot_eye(44, 104, 5)
    + f'<path d="M22 118 Q40 132 62 124" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    + f'<path d="M70 130 L58 158 L84 140 Z" fill="#16161e" {S3}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b3e5fc" {S3}/>' for x, y, r in [(176, 128, 6), (24, 160, 5), (186, 112, 4)])
)

# Otter: floating on its back, holding a shell, whiskery and content.
ART["otter"] = svg(
    f'<path d="M6 140 Q26 126 46 140 Q66 126 86 140 Q106 126 126 140 Q146 126 166 140 Q182 128 196 140 L196 196 L6 196 Z" fill="#4fc3f7"/>'
    + tube("M150 128 Q180 120 188 98", "#7a4a2c", 16)
    + f'<ellipse cx="104" cy="122" rx="62" ry="34" fill="#8a5a36" {S}/>'
    + f'<ellipse cx="104" cy="118" rx="44" ry="22" fill="#d9b48c"/>'
    + f'<ellipse cx="142" cy="96" rx="9" ry="12" fill="#8a5a36" {S3} transform="rotate(20 142 96)"/>'
    + f'<circle cx="52" cy="92" r="36" fill="#8a5a36" {S}/>'
    + f'<circle cx="26" cy="68" r="8" fill="#8a5a36" {S3}/><circle cx="74" cy="62" r="8" fill="#8a5a36" {S3}/>'
    + f'<ellipse cx="52" cy="104" rx="22" ry="16" fill="#d9b48c"/>'
    + happy_eye(40, 88, 7) + happy_eye(64, 88, 7)
    + f'<ellipse cx="52" cy="98" rx="6" ry="4.5" fill="{INK}"/>'
    + f'<path d="M46 106 Q52 110 58 106" fill="none" {S3}/>'
    + f'<path d="M36 102 L14 98 M36 106 L16 110 M68 102 L90 98 M68 106 L88 110" {S3} fill="none"/>'
    + blush(34, 98, 6, 4) + blush(70, 98, 6, 4)
    + f'<path d="M94 112 Q106 92 120 112 Q108 124 94 112 Z" fill="#ffb3c1" {S3}/><path d="M100 112 L106 100 L112 112" fill="none" stroke="#e8889b" stroke-width="2"/>'
    + f'<ellipse cx="90" cy="114" rx="8" ry="7" fill="#8a5a36" {S3}/><ellipse cx="124" cy="114" rx="8" ry="7" fill="#8a5a36" {S3}/>'
    + f'<path d="M6 154 Q26 140 46 154 Q66 140 86 154 Q106 140 126 154 Q146 140 166 154 Q182 142 196 154 L196 196 L6 196 Z" fill="#4fc3f7" opacity="0.85"/>'
)

# Octopus: purple, eight curly arms, one waving hello, big round eyes.
ART["octopus"] = svg(
    shadow(100, 188, 70, 7)
    + tube("M60 120 Q30 140 40 170 Q52 182 60 168", "#9c6ad6", 14)
    + tube("M76 128 Q60 160 72 182", "#9c6ad6", 14)
    + tube("M92 132 Q90 166 96 184", "#9c6ad6", 14)
    + tube("M108 132 Q112 166 106 184", "#9c6ad6", 14)
    + tube("M124 128 Q140 160 128 182", "#9c6ad6", 14)
    + tube("M140 120 Q170 140 162 170 Q150 182 142 168", "#9c6ad6", 14)
    + tube("M54 110 Q20 96 26 70 Q32 56 44 64", "#9c6ad6", 14)
    + tube("M146 110 Q182 92 178 54 Q174 40 162 46", "#9c6ad6", 14)
    + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#e6c9ff"/>' for x, y in [(40, 158), (68, 166), (94, 170), (108, 170), (132, 166), (158, 158), (176, 66), (30, 80)])
    + f'<path d="M100 26 Q156 26 156 84 Q156 126 100 130 Q44 126 44 84 Q44 26 100 26 Z" fill="#9c6ad6" {S}/>'
    + f'<ellipse cx="80" cy="44" rx="10" ry="6" fill="#c9a6f0" transform="rotate(-25 80 44)"/>'
    + eye(80, 84, 12) + eye(120, 84, 12)
    + f'<path d="M86 108 Q100 118 114 108" fill="none" {S3}/>'
    + blush(66, 104) + blush(134, 104)
)

# Shark: grey, toothy goofy grin, dorsal fin, swimming along.
ART["shark"] = svg(
    f'<path d="M6 176 Q26 162 46 176 Q66 162 86 176 Q106 162 126 176 Q146 162 166 176 Q182 166 196 176 L196 196 L6 196 Z" fill="#4fc3f7"/>'
    + f'<path d="M156 100 L194 68 L184 104 L196 140 Z" fill="#6f8a9c" {S}/>'
    + f'<path d="M88 66 L110 20 L124 70 Z" fill="#6f8a9c" {S}/>'
    + f'<path d="M14 110 Q30 64 100 64 Q150 66 166 104 Q150 148 100 150 Q34 150 14 110 Z" fill="#7f9aad" {S}/>'
    + f'<path d="M20 116 Q60 148 110 146 Q148 142 160 116 Q120 132 80 128 Q44 124 20 116 Z" fill="#eef3f6"/>'
    + f'<path d="M24 108 Q56 136 96 116 Q60 124 24 108 Z" fill="#c2406a" {S3}/>'
    + ''.join(f'<path d="M{x} {112 + (x - 24) * 0.12:.0f} l5 9 l5 -9 Z" fill="#fff" stroke="{INK}" stroke-width="1.5"/>' for x in range(30, 90, 10))
    + eye(56, 90, 10, (-1, 0))
    + f'<path d="M110 100 Q114 108 110 116 M120 98 Q124 108 120 118 M130 100 Q134 108 130 116" fill="none" {S3}/>'
    + f'<path d="M96 130 L84 160 L114 138 Z" fill="#6f8a9c" {S3}/>'
    + blush(70, 106)
)

# Frog: bright green, sitting on a lily pad, wide grin, tongue catching a fly.
ART["frog"] = svg(
    f'<ellipse cx="100" cy="172" rx="86" ry="18" fill="#3fae49" {S}/><path d="M100 172 L150 158" {S3}/>'
    + f'<ellipse cx="100" cy="132" rx="56" ry="40" fill="#7bd43a" {S}/>'
    + f'<ellipse cx="100" cy="142" rx="36" ry="24" fill="#d8f5a2"/>'
    + f'<ellipse cx="56" cy="160" rx="22" ry="10" fill="#7bd43a" {S3}/><ellipse cx="144" cy="160" rx="22" ry="10" fill="#7bd43a" {S3}/>'
    + f'<circle cx="68" cy="78" r="24" fill="#7bd43a" {S}/><circle cx="132" cy="78" r="24" fill="#7bd43a" {S}/>'
    + eye(68, 76, 14) + eye(132, 76, 14)
    + f'<path d="M58 116 Q100 140 142 116" fill="none" {S}/>'
    + tube("M124 122 Q152 96 168 46", "#ff6f8a", 6)
    + f'<ellipse cx="170" cy="40" rx="7" ry="5" fill="{INK}"/><ellipse cx="164" cy="32" rx="7" ry="4" fill="#cfe8ff" {S3}/><ellipse cx="176" cy="32" rx="7" ry="4" fill="#cfe8ff" {S3}/>'
    + blush(62, 110) + blush(138, 110)
)


# Jellyfish: a glowing pink bell, wavy tentacles, a sweet sleepy smile.
ART["jellyfish"] = svg(
    '<rect x="0" y="0" width="200" height="200" rx="0" fill="none"/>'
    + ''.join(tube(d, "#ff9ccf", 5) for d in [
        "M62 110 Q52 136 64 156 Q74 176 62 192",
        "M84 114 Q92 140 82 162 Q74 180 86 194",
        "M116 114 Q108 140 118 162 Q126 180 114 194",
        "M138 110 Q148 136 136 156 Q126 176 138 192"])
    + f'<path d="M100 110 Q104 140 98 168" fill="none" stroke="#c77dff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>'
    + f'<path d="M38 112 Q36 34 100 30 Q164 34 162 112 Q150 104 140 114 Q128 104 118 114 Q108 104 100 114 Q90 104 80 114 Q70 104 60 114 Q50 104 38 112 Z" fill="#ff8fc8" {S}/>'
    + f'<path d="M60 64 Q72 44 96 42" fill="none" stroke="#ffd6ec" stroke-width="7" stroke-linecap="round"/>'
    + happy_eye(80, 84, 9) + happy_eye(120, 84, 9)
    + f'<path d="M90 96 Q100 104 110 96" fill="none" {S3}/>'
    + blush(70, 96) + blush(130, 96)
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b3e5fc" opacity="0.8" {S3}/>' for x, y, r in [(26, 50, 6), (176, 72, 7), (168, 30, 4)])
)

# Duck: a mallard drake, green head, yellow bill, paddling and quacking.
ART["duck"] = svg(
    f'<path d="M6 160 Q26 146 46 160 Q66 146 86 160 Q106 146 126 160 Q146 146 166 160 Q182 148 196 160 L196 196 L6 196 Z" fill="#4fc3f7"/>'
    + f'<path d="M146 120 L182 96 L176 128 Z" fill="#6b5a4a" {S}/><path d="M168 102 Q176 96 182 100" fill="none" stroke="#fff" stroke-width="3"/>'
    + f'<ellipse cx="114" cy="138" rx="62" ry="34" fill="#c9b8a6" {S}/>'
    + f'<path d="M96 126 Q130 112 160 130 Q140 150 104 146 Z" fill="#8a7564" {S3}/>'
    + f'<path d="M126 132 L146 132" stroke="#3f5fd6" stroke-width="6" stroke-linecap="round"/>'
    + f'<path d="M58 108 Q60 130 80 132 Q96 120 92 104 Z" fill="#7a4a2c" {S3}/>'
    + f'<path d="M66 110 L88 108" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'
    + f'<circle cx="72" cy="78" r="30" fill="#1f8a4c" {S}/>'
    + f'<path d="M58 60 Q70 52 84 58" fill="none" stroke="#5fd18a" stroke-width="4" stroke-linecap="round"/>'
    + eye(80, 74, 9, (-1, 0))
    + f'<path d="M46 84 Q30 82 16 90 Q30 98 48 96 Z" fill="#ffc21a" {S3}/><path d="M18 90 L46 90" stroke="{INK}" stroke-width="2"/>'
    + f'<text x="2" y="58" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="22" fill="#ffc21a" stroke="{INK}" stroke-width="1.5" transform="rotate(-12 2 58)">QUACK!</text>'
    + f'<path d="M6 172 Q26 158 46 172 Q66 158 86 172 Q106 158 126 172 Q146 158 166 172 Q182 160 196 172 L196 196 L6 196 Z" fill="#4fc3f7" opacity="0.85"/>'
)

# Chicken: a plump white hen, red comb, proudly sitting on a fresh egg.
ART["chicken"] = svg(
    shadow()
    + f'<ellipse cx="100" cy="174" rx="54" ry="12" fill="#e8c46c" {S3}/>'
    + ''.join(f'<path d="M{x} 172 L{x + 8} 160" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/>' for x in range(56, 146, 14))
    + f'<path d="M140 108 Q178 84 170 132 Q160 120 150 134 Z" fill="#ffffff" {S}/>'
    + f'<ellipse cx="104" cy="132" rx="52" ry="40" fill="#ffffff" {S}/>'
    + f'<path d="M98 126 Q126 114 146 134 Q126 156 100 146 Z" fill="#eef0f2" {S3}/>'
    + f'<ellipse cx="74" cy="72" rx="30" ry="32" fill="#ffffff" {S}/>'
    + f'<path d="M58 44 Q60 28 70 38 Q74 22 82 36 Q90 26 92 44 Z" fill="#e23b3b" {S3}/>'
    + eye(76, 68, 9, (-1, 0))
    + f'<path d="M48 74 L32 80 L48 86 Z" fill="#ffc21a" {S3}/>'
    + f'<path d="M50 88 Q48 102 56 104 Q62 96 58 88 Z" fill="#e23b3b" {S3}/>'
    + blush(84, 84, 6, 4)
    + f'<ellipse cx="150" cy="166" rx="13" ry="16" fill="#fff6e0" {S}/>'
    + f'<path d="M136 146 L132 138 M150 142 L150 132 M164 146 L168 138" stroke="#ffc21a" stroke-width="3" stroke-linecap="round"/>'
)

# Chinook salmon: the king salmon, big and silvery-blue with black spots, wearing a crown.
ART["chinook-salmon"] = svg(
    f'<path d="M6 172 Q26 158 46 172 Q66 158 86 172 Q106 158 126 172 Q146 158 166 172 Q182 160 196 172 L196 196 L6 196 Z" fill="#4fc3f7" {S3}/>'
    + f'<path d="M156 100 L196 74 L188 112 L196 146 Z" fill="#3f6f8f" {S}/>'
    + f'<path d="M18 112 Q36 64 108 62 Q160 66 166 110 Q156 150 100 154 Q36 154 18 112 Z" fill="#5d8fb0" {S}/>'
    + f'<path d="M22 118 Q60 146 110 148 Q150 146 162 120 Q120 132 70 128 Q38 124 22 118 Z" fill="#e6edf2"/>'
    + f'<path d="M30 104 Q80 92 160 104" fill="none" stroke="#c9d8e2" stroke-width="5" stroke-linecap="round"/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#1d2a36"/>' for x, y in [(70, 80), (86, 74), (102, 78), (118, 74), (134, 82), (94, 90), (112, 92), (128, 96), (148, 92)])
    + f'<path d="M88 64 Q104 38 124 64 Z" fill="#3f6f8f" {S3}/>'
    + f'<path d="M56 76 Q66 98 58 124" fill="none" {S3}/>'
    + eye(42, 96, 9, (-1, 0))
    + f'<path d="M20 116 Q30 122 40 114" fill="none" {S3}/>'
    + f'<path d="M92 128 L102 150 L114 130 Z" fill="#3f6f8f" {S3}/>'
    # The crown of the king salmon.
    + f'<path d="M28 70 L32 44 L42 58 L50 38 L58 58 L68 44 L66 72 Z" fill="#ffd23f" {S3}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#e23b3b"/>' for x, y in [(40, 64), (50, 62), (60, 64)])
)

# Crab: bright red, claws up, eyes on stalks, scuttling sideways on the sand.
ART["crab"] = svg(
    f'<ellipse cx="100" cy="180" rx="90" ry="14" fill="#f2d49b"/>'
    + ''.join(tube(d, "#e8462c", 6) for d in [
        "M62 150 Q36 154 28 176", "M58 138 Q30 136 18 156", "M66 160 Q50 170 48 186",
        "M138 150 Q164 154 172 176", "M142 138 Q170 136 182 156", "M134 160 Q150 170 152 186"])
    + tube("M60 118 Q34 102 36 70", "#e8462c", 9) + tube("M140 118 Q166 102 164 70", "#e8462c", 9)
    + f'<path d="M36 70 Q14 60 22 36 Q34 44 38 56 Q44 40 56 42 Q56 64 36 70 Z" fill="#e8462c" {S}/>'
    + f'<path d="M164 70 Q186 60 178 36 Q166 44 162 56 Q156 40 144 42 Q144 64 164 70 Z" fill="#e8462c" {S}/>'
    + tube("M86 112 L82 82", "#e8462c", 5) + tube("M114 112 L118 82", "#e8462c", 5)
    + eye(82, 76, 11) + eye(118, 76, 11)
    + f'<ellipse cx="100" cy="138" rx="52" ry="36" fill="#e8462c" {S}/>'
    + f'<path d="M66 128 Q100 112 134 128" fill="none" stroke="#ff8a6c" stroke-width="5" stroke-linecap="round"/>'
    + f'<path d="M84 148 Q100 162 116 148" fill="none" {S}/>'
    + blush(72, 146) + blush(128, 146)
)

# Flounder: a flat fish lying on the sand, both eyes on one side, looking a little puzzled.
ART["flounder"] = svg(
    f'<ellipse cx="100" cy="166" rx="94" ry="26" fill="#f2d49b"/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="2.5" fill="#d9b672"/>' for x, y in [(20, 166), (40, 180), (170, 176), (184, 160), (150, 186), (60, 186)])
    + f'<path d="M160 116 L194 92 L188 120 L196 146 Z" fill="#a8835a" {S}/>'
    + f'<path d="M20 120 Q60 50 140 76 Q170 96 162 128 Q140 168 80 164 Q30 158 20 120 Z" fill="#c49a68" {S}/>'
    # A frilly fin all the way round.
    + f'<path d="M30 104 Q60 58 132 70 Q120 60 96 56 Q50 56 30 104 Z" fill="#a8835a" {S3}/>'
    + f'<path d="M30 136 Q70 178 140 156 Q120 172 84 172 Q44 168 30 136 Z" fill="#a8835a" {S3}/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#8a6640" opacity="0.7"/>' for x, y, r in [(96, 120, 6), (120, 100, 5), (124, 136, 7), (146, 118, 5), (104, 146, 4)])
    # Both eyes on the same side, one higher than the other.
    + eye(52, 98, 10, (1, 0)) + eye(72, 86, 10, (1, 0))
    + f'<path d="M44 82 Q52 76 58 82" fill="none" {S3}/>'
    + f'<path d="M30 126 Q38 122 44 128" fill="none" {S3}/>'
    + f'<path d="M86 52 L90 40 M96 50 L104 40" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    + f'<text x="80" y="36" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="22" fill="#2f9bff" stroke="{INK}" stroke-width="1">?</text>'
)
