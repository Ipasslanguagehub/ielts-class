#!/usr/bin/env python3
"""Makes listening-dictation.js (the ✍️ Listening dictation after each part of a Listening test).
Input: tools/listening-dictation.txt: "## <test>.<part>", then 5 lines: phrase | Vietnamese | from-to (seconds in the recording, for 🔊) | (optional) own "say" text.
Each item in the output: p = phrase, vi = meaning, say = connected speech ("half‿an‿hour", "las(t) night"), tip = weak forms, t = [from, to].
The phrase must be written exactly as in the audioscript. Phrases should be HARD to hear: joined words, lost t/d/h, weak forms, expressions.
Needs: pip install cmudict"""
import json, re, html, sys, pathlib
import cmudict
ROOT = pathlib.Path(__file__).resolve().parent.parent
CMU = cmudict.dict()
VOWELS = {'AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW'}
WEAK = {'to': '/tə/', 'of': '/əv/', 'for': '/fə/', 'and': '/ən/', 'at': '/ət/', 'from': '/frəm/', 'than': '/ðən/', 'as': '/əz/', 'them': '/ðəm/', 'a': '/ə/', 'an': '/ən/'}
SOUND = {'litre': 'L IY T ER', 'toothache': 'T UW TH EY K', 'wi-fi': 'W AY F AY', 'dvd': 'D IY V IY D IY', "there'll": 'DH EH R AH L', "teacher's": 'T IY CH ER Z'}

def phones(w):
    w = w.lower().replace('’', "'").strip('.,!?')
    if w in SOUND: return SOUND[w].split()
    if CMU.get(w): p = CMU[w][0]
    elif '-' in w: return phones(w.split('-')[0])[:1] + phones(w.split('-')[-1])[-1:]
    elif w.endswith("'s") and CMU.get(w[:-2]): p = CMU[w[:-2]][0] + ['Z']
    else: return ['?']
    return [re.sub(r'\d', '', x) for x in p]

def say(phrase):
    ws = phrase.split(); out = ws[0]; tips = []
    clean = [re.sub(r"[^a-z']", '', w.lower().replace('’', "'")) for w in ws]
    for i, w in enumerate(ws[1:], 1):
        prev = ws[i-1]; a, b = phones(prev)[-1], phones(w)[0]; stop = prev[-1] in '.,!?'
        if clean[i] in ('him', 'her', 'his', 'he') and not stop and a not in VOWELS:
            out += '‿(' + w[0] + ')' + w[1:]; continue
        if stop or '?' in (a, b): out += ' ' + w; continue
        if a in ('T', 'D') and b == 'Y' and clean[i] in ('you', 'your'):
            out += '‿' + w; tips.append(f"{prev} {w}: {'t' if a == 'T' else 'd'} + y can sound like {'“ch”' if a == 'T' else '“j”'}"); continue
        if a in ('T', 'D') and b not in VOWELS and b not in ('HH', 'Y'):
            k = max(out.rfind('t'), out.rfind('d'))
            if k > out.rfind(' ') and k >= len(out) - 2: out = out[:k] + '(' + out[k] + ')' + out[k+1:]
            out += ' ' + w; continue
        r_link = a in ('R', 'ER') and prev.rstrip("'")[-1:].lower() in 're'
        if (a not in VOWELS or r_link) and b in VOWELS: out += '‿' + w; continue
        out += ' ' + w
    weak = [c for i, c in enumerate(clean) if c in WEAK and (i < len(clean) - 1 or c == 'them') and not (c == 'to' and phones(ws[i+1])[0] in VOWELS)]
    weak = list(dict.fromkeys(weak))
    if weak: tips.append('weak: ' + ', '.join(f'{w} {WEAK[w]}' for w in weak))
    return out, ' · '.join(tips)

def main():
    out, k, bad = {}, None, 0
    for line in (ROOT / 'tools/listening-dictation.txt').read_text(encoding='utf-8').splitlines():
        if line.startswith('## '): k = line[3:].strip(); out[k] = []; continue
        if not line.strip() or line.startswith('#'): continue
        phrase, vi, t, own = (line.split('|') + [''])[:4]
        s, tip = say(phrase)
        out[k].append({'p': phrase, 'vi': vi, 'say': own or s, **({'tip': tip} if tip else {}), 't': [float(x) for x in t.split('-')]})
    for k, L in out.items():
        if len(L) != 5: print('NOT 5 PHRASES', k, len(L)); bad += 1
    body = ',\n'.join(json.dumps(k) + ': ' + json.dumps(L, ensure_ascii=False, separators=(',', ':')) for k, L in out.items())
    (ROOT / 'listening-dictation.js').write_text("// Phrases for the ✍️ Listening dictation. Made by tools/make-listening-dictation.py from tools/listening-dictation.txt – don't edit by hand.\nwindow.LISTENING_DICTATION = {\n" + body + '\n};\n', encoding='utf-8')
    print(len(out), 'parts,', sum(map(len, out.values())), 'phrases,', bad, 'problems'); return bad

if __name__ == '__main__': sys.exit(1 if main() else 0)
