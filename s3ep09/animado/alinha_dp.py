import json,subprocess,numpy as np
SR=48000
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','saida/voz_full.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
exec(open('plano.py').read())
hop=int(.01*SR);env=20*np.log10(np.sqrt(np.convolve(v**2,np.ones(hop)/hop,'same'))[::hop]+1e-9)
q=env<-36;S=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]:j+=1
        if (j-i)>=12:S.append((i/100,j/100))
        i=j
    else:i+=1
T=len(q)/100
st0=S[0][1] if S[0][0]<=.05 else 0
end=S[-1][0] if S[-1][1]>=T-.05 else T
C=[s for s in S if s[0]>st0+.3 and s[1]<end-.3]   # fronteiras candidatas
n=len(FALAS);let=[len(f.replace(' ',''))+3 for f in FALAS];
speech=(end-st0)-sum(min(s[1]-s[0],.6) for s in C)*0.0
rate=sum(let)/((end-st0)-0.4*(n-1))
m=len(C);INF=1e18
# pontos: 0=start, 1..m = candidatos, m+1=end
P=[(st0,st0)]+C+[(end,end)]
def cost(a,b,k):
    d=P[b][0]-P[a][1];e=let[k]/rate
    if d<=.3:return INF
    w=np.log(d/e)**2
    gap=P[b][1]-P[b][0] if b<=m else 1
    return w-0.15*min(gap,.8)
dp=np.full((n+1,m+2),INF);bk=np.zeros((n+1,m+2),int);dp[0][0]=0
for k in range(n):
    for a in range(m+2):
        if dp[k][a]>=INF:continue
        rng_=range(a+1,m+1) if k<n-1 else [m+1]
        for b in rng_:
            c=dp[k][a]+cost(a,b,k)
            if c<dp[k+1][b]:dp[k+1][b]=c;bk[k+1][b]=a
idx=[m+1];k=n
while k>0:idx.append(bk[k][idx[-1]]);k-=1
idx=idx[::-1]
L=[]
for k in range(n):
    a,b=P[idx[k]][1],P[idx[k+1]][0];x=v[int(a*SR):int(b*SR)];db=20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
    L.append({'a':round(a,2),'b':round(b,2),'txt':FALAS[k],'db':round(db,1)})
    print(k,round(a,2),round(b,2),round(b-a,2),round(let[k]/(b-a),1),round(db,1),FALAS[k][:40])
json.dump(L,open('animado/lines_raw.json','w'),ensure_ascii=False)
