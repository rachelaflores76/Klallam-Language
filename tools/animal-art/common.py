"""Shared pieces for the animal pictures: one outline, one eye, one style."""

INK = "#2b1d14"
S = f'stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
S3 = f'stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'


def svg(body: str) -> str:
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">'
        + body
        + "</svg>\n"
    )


def shadow(cx=100, cy=186, rx=58, ry=8):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#000" opacity="0.12"/>'


def eye(cx, cy, r=9, look=(1, 1), white="#fff"):
    dx, dy = look
    return (
        f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r * 1.12:.1f}" fill="{white}" {S3}/>'
        f'<circle cx="{cx + dx * r * 0.18:.1f}" cy="{cy + dy * r * 0.18:.1f}" r="{r * 0.58:.1f}" fill="{INK}"/>'
        f'<circle cx="{cx + dx * r * 0.18 + r * 0.25:.1f}" cy="{cy + dy * r * 0.18 - r * 0.25:.1f}" r="{r * 0.22:.1f}" fill="#fff"/>'
    )


def dot_eye(cx, cy, r=5):
    return (
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{INK}"/>'
        f'<circle cx="{cx + r * 0.35:.1f}" cy="{cy - r * 0.35:.1f}" r="{r * 0.35:.1f}" fill="#fff"/>'
    )


def happy_eye(cx, cy, w=9):
    """A closed, smiling eye: an upside-down U."""
    return f'<path d="M{cx - w} {cy + 2} Q{cx} {cy - w} {cx + w} {cy + 2}" fill="none" {S}/>'


def blush(cx, cy, rx=8, ry=5):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#ff7a8a" opacity="0.45"/>'


def tube(d, color, width):
    """A thick outlined stroke, for tails, legs and antennae."""
    return (
        f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{width + 8}" stroke-linecap="round" stroke-linejoin="round"/>'
        f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
    )
