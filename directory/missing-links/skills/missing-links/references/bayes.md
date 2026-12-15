# The sealed-guess code

The probability code the missing-links skill uses for the sealed guess. Only with explicit approval for isolated offline calculation, save the block below as `bayes.py` and run it with your code tool; it needs only Python's standard library.

```python
"""Proposed validation-only hardening of Missing Links bayes.py (not a release).
Valid-input formulas and JSON seal bytes are retained. Caller must handle ValueError
as an evidence refusal and show no unsupported probability. Score is not a choice.
No new calibration policy is introduced.
"""
import hashlib, json, math
from collections.abc import Mapping

def _number(v, lo=0., hi=None):
    if isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) or v < lo or (hi is not None and v > hi):
        raise ValueError('Invalid numeric input')
    return v

def _options(options):
    if not isinstance(options,(list,tuple)) or not options or any(not isinstance(o,str) or not o.strip() for o in options) or len(set(options)) != len(options):
        raise ValueError('Options must be distinct nonempty strings')
    return options

def _counts(values, options, hi=None):
    if not isinstance(values,Mapping) or set(values)!=set(options):
        raise ValueError('Values must match every option exactly')
    return {o:_number(values[o],hi=hi) for o in options}

def _distribution(values,options):
    p=_counts(values,options,1.)
    if not math.isclose(sum(p.values()),1.,rel_tol=0.,abs_tol=1e-9):
        raise ValueError('Probability total must be one')
    return p

def from_decision_answer(ans,options,strength=2.0):
    options=_options(options); strength=_number(strength)
    if not isinstance(ans,Mapping): raise ValueError('Expected typed answer')
    t=ans.get('type')
    if t=='refusal': return {o:0.0 for o in options}
    if t=='noul':
        if len(options)!=2: raise ValueError('Noul requires exactly two ordered options')
        p=_number(ans.get('noul'),hi=1.); probs={options[0]:p,options[1]:1-p}; conf=1.0
    elif t=='choice':
        probs=_distribution(ans.get('probabilities'),options); conf=_number(ans.get('confidence',1.0),hi=1.)
    else: raise ValueError('Unsupported answer type; score is not a choice distribution')
    return {o:_number(strength*conf*probs[o]) for o in options}

def from_rubric(people,options,strength=2.0):
    options=_options(options); strength=_number(strength); w={o:0.0 for o in options}
    for p in people:
        if not isinstance(p,Mapping): raise ValueError('Invalid rubric person')
        level=p.get('level'); _number(level,hi=3.)
        if level not in (0,1,2,3): raise ValueError('Invalid rubric level')
        lean=p.get('lean')
        if not isinstance(lean,Mapping): raise ValueError('Invalid lean')
        for o,l in lean.items():
            if o not in w or isinstance(l,bool) or l not in (-1,0,1): raise ValueError('Invalid option or lean')
            if l>0: w[o]=_number(w[o]+level)
    tot=_number(sum(w.values())) or 1.0
    return {o:_number(strength*w[o]/tot) for o in options}

def belief(options,sources,taps):
    options=_options(options); a={o:1.0 for o in options}
    for name,counts,weight in sources:
        weight=_number(weight); counts=_counts(counts,options)
        for o in options: a[o]=_number(a[o]+weight*counts[o])
    for t in taps:
        if t not in a: raise ValueError('Unknown tap')
        a[t]=_number(a[t]+1.0)
    tot=_number(sum(a.values()))
    return a,{o:a[o]/tot for o in options}

def seal(card_id,forecast,at):
    if not isinstance(forecast,Mapping): raise ValueError('Invalid forecast')
    _distribution(forecast,_options(list(forecast)))
    body=json.dumps({'card':card_id,'forecast':forecast,'at':at},sort_keys=True,allow_nan=False)
    return body,hashlib.sha256(body.encode()).hexdigest()

def brier(forecast,picked):
    if not isinstance(forecast,Mapping): raise ValueError('Invalid forecast')
    p=_distribution(forecast,_options(list(forecast)))
    if picked not in p: raise ValueError('Unknown pick')
    return sum((p[o]-(1.0 if o==picked else 0.0))**2 for o in p)

def earned_weight(scores,base=1.0):
    base=_number(base)
    if not scores: return base
    m=sum(_number(s,hi=2.) for s in scores)/len(scores)
    # Existing 0.5 cutoff retained for compatibility, not endorsed for multiclass.
    return max(0.0,base*(1-m/0.5)) if m<0.5 else 0.0
```
