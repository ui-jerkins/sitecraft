#!/usr/bin/env python3
"""WCAG 2.1 contrast checker.

Usage:
  python3 contrast.py "#16211D:#F3EEE4" "#FFFFFF:#D39A2C"
  python3 contrast.py --file pairs.txt      # lines: "#fg:#bg  optional label"
  python3 contrast.py --ui "#747E79:#F3EEE4" # check against the 3:1 UI-boundary threshold

Exit code 1 if any pair fails its threshold.
"""
import sys


def _lin(c):
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hexv):
    h = hexv.strip().lstrip('#')
    if len(h) == 3:
        h = ''.join(ch * 2 for ch in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return 0.2126 * _lin(r) + 0.7152 * _lin(g) + 0.0722 * _lin(b)


def ratio(fg, bg):
    a, b = sorted([luminance(fg), luminance(bg)], reverse=True)
    return (a + 0.05) / (b + 0.05)


def main(argv):
    ui = False
    pairs = []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == '--ui':
            ui = True
        elif a == '--file':
            i += 1
            for line in open(argv[i], encoding='utf-8'):
                line = line.strip()
                if not line or line.startswith('#!'):
                    continue
                spec, _, label = line.partition(' ')
                pairs.append((spec, label.strip()))
        else:
            pairs.append((a, ''))
        i += 1
    if not pairs:
        print(__doc__)
        return 2
    failed = False
    for spec, label in pairs:
        fg, bg = spec.split(':')
        r = ratio(fg, bg)
        if ui:
            verdict = 'PASS UI' if r >= 3 else 'FAIL UI'
        else:
            verdict = 'AA' if r >= 4.5 else ('AA large only' if r >= 3 else 'FAIL')
        if verdict.startswith('FAIL'):
            failed = True
        print(f"{fg} on {bg}: {r:5.2f}:1  {verdict}  {label}")
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
