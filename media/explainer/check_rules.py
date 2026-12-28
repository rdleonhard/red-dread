"""Checks narration and on-screen words against the brief."""
import re,json
from script import SCENES
s=open('scenes.js').read(); said=[l[0] for _,ls in SCENES for l in ls]; j=' | '.join(said)+' | '+s; ok=True
def t(n,c,d=''):
    global ok; ok&=bool(c); print('PASS' if c else 'FAIL',n,d)
t('no consciousness or mind',not re.search(r'conscious|\bmind\b|sentien',j,re.I)); t('no hype',not re.search(r'baffl|shock|amazing|incredible|breakthrough',j,re.I))
t('no job, employer or firm',not re.search(r'esquire|counsel|attorney|lawyer|LLP',j,re.I)); t('byline exact',"BY='Robert Donald Leonhard, J.D., LL.M.'" in s)
t('introduced once as his conjecture',[x for x in said if 'conjecture' in x.lower()]==[said[1]] and "Leonhard's conjecture" in s)
t('no pushback scene','pushback' not in j.lower() and 'Claude' not in j)
P=[(n,x[0]) for n,ls in SCENES for x in ls if x[1]=='Published']; t('Published tag only on reports of research',{n for n,_ in P}=={'rise','blows','sleep','red','blue','test'} and all('Leonhard' not in x for _,x in P),len(P))
t('published lines say who found it',all(re.search(r'esearchers|^And |^In the larvae',x) for _,x in P))
t('his terms introduced as his',all(any(('Leonhard calls' in x or 'He calls' in x) and k in x for x in said) for k in('Apothecary','Red Dread')))
t('his readings marked as his',all(any(re.search(r"Leonhard|his prediction|he thinks",x) and k in x for x in said) for k in('every animal lineage','famine','two blows','Sleep began','primitive eyes','first colour','blue','consumed it','coral reef')))
t('no dates of papers, citations or named researchers',not re.search(r'\b(19|20)\d\d\b|et al|doi',' | '.join(said)))
t('end card',"'An open call to test it.'" in s and "github.com/rdleonhard/red-dread" in s)
T=json.load(open('timeline.json')); a=[l for z in T['scenes'] for l in z['lines']]; t('captions match narration, in order',[l['cap'] for l in a]==said and all(x['t1']<=y['t0'] for x,y in zip(a,a[1:])))
print('length %.1f s'%T['duration']); print('ALL PASS' if ok else 'PROBLEMS')
