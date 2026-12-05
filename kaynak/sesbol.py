import re,subprocess,sys,json,base64,itertools
F=sys.argv[1];L=json.load(open(sys.argv[2]));out=sys.argv[3]
log=subprocess.run(['ffmpeg','-hide_banner','-i',F,'-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
dur=float(subprocess.run(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',F],capture_output=True,text=True).stdout)
sil=[(a,b) for a,b in zip(st,en) if a>0.2 and b<dur-0.2]
w=[len(t)+8*len(re.findall(r'[.!?…]',t)) for t in L];speech=dur-sum(b-a for a,b in sil)
exp=[x/sum(w)*dur for x in w]
n=len(L);INF=1e18;pts=[(0,0)]+sil+[(dur,dur)];m=len(pts)
best={(0,0):(0,None)}
for k in range(1,n+1):
    for j in range(1,m):
        if (k==n)!=(j==m-1):continue
        for i in range(j):
            if (k-1,i) not in best:continue
            d=pts[j][0]-pts[i][1]
            c=best[(k-1,i)][0]+(d-exp[k-1]*0.92)**2/exp[k-1]-(0 if k==n else 1.2*min(pts[j][1]-pts[j][0],1))
            if (k,j) not in best or c<best[(k,j)][0]:best[(k,j)]=(c,i)
j=m-1;seg=[]
for k in range(n,0,-1):
    i=best[(k,j)][1];seg.append((pts[i][1],pts[j][0]));j=i
seg.reverse();res=[]
for t,(a,b) in zip(L,seg):
    a=max(0,a-.08);b=min(dur,b+.15)
    mp=subprocess.run(['ffmpeg','-v','0','-i',F,'-ss',str(a),'-to',str(b),'-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],capture_output=True).stdout
    res.append([t,[base64.b64encode(mp).decode(),round(b-a,2)]]);print(f'{a:6.2f}-{b:6.2f} {len(t)/(b-a):5.1f} k/sn  {t[:50]}')
json.dump(res,open(out,'w'),ensure_ascii=False)
