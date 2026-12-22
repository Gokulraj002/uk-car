"""Run from the project root with Python, NumPy and FFmpeg."""
import numpy as np, subprocess as sp, wave, tempfile
from pathlib import Path

rate = 44100
duration = 20
mix = np.zeros((rate * duration, 2))
rng = np.random.default_rng(24)
def sound(start, length, fn, pan=0):
    pos = round(start*rate)
    part = mix[pos:pos+round(rate*length)]
    t = np.arange(len(part))/rate
    v = fn(t)*np.minimum(1,t*500)*np.clip((length-t)*16,0,1)
    part += v[:, None]*np.sqrt([1-pan,1+pan])

tau = 2*np.pi
def tone(note):
    return tau*440*2**((note-69)/12)
for bar, notes in enumerate([(38,57,60,64,65),(34,53,57,60,62),(41,55,57,60,64),(36,55,58,62,64),
                              (38,53,57,60,64),(34,53,57,60,62),(36,55,60,62,67),(38,57,60,64,65)]):
    at = bar*2.5
    for j,n in enumerate(notes):
        f=tone(n)
        sound(at, 3.6, lambda t: (.16 if j==0 else .044)*(1-np.exp(-t*7))*np.exp(-t*.72)*(np.sin(t*f)+.45*np.sin(t*f*1.004)), (j%2-.5)*.65)
    for i,j in enumerate([3,2,4,1]):
        if bar==7 and i: break
        f=tone(notes[j]+12)
        sound(at+i*.625, 1.9,lambda t: .067*np.exp(-t*3)*(np.sin(f*t)+.22*np.sin(2.003*f*t)*np.exp(-t*7)),(-1)**i*.42)
    if bar<7:
        for beat in [0,1.5,2.5]:
            sound(at+beat*.625,.48,lambda t:.35*np.sin(tau*(49*t+1.8*(1-np.exp(-t*48))))*np.exp(-t*10))
        for beat in [.5,1.5,2,3.5]:
            sound(at+beat*.625,.18,lambda t: .035*np.diff(rng.normal(size=len(t)+1))*np.exp(-t*32),.25)
for delay in [.3125,.625]:
    k=round(rate*delay)
    mix[k:] += .13*mix[:-k,::-1]
mix[-rate:] *= np.linspace(1,0,rate)[:,None]
with tempfile.TemporaryDirectory() as tmp:
    wav=tmp+'/music.wav'
    with wave.open(wav,'wb') as w:
        w.setparams((2,2,rate,0,'NONE','NONE'))
        w.writeframes((mix*.86/np.max(abs(mix))*32767).astype('<i2').tobytes())
    inputs=[]
    for code in ['181858','180514']:
        inputs+=['-i',str(next(Path('source-assets').glob('hf_*_'+code+'_*.mp4')))]
    cuts=[(0,.4,60),(1,6.4,60),(0,5.5,45),(0,7.9,45),(1,10.9,60),(1,3.3,30),(0,10.35,30),(0,11.85,75)]
    filters=[f'[{s}:v]trim=start_frame={round(t*24)}:end_frame={round(t*24)+frames},setpts=PTS-STARTPTS,crop=1220:610,scale=1280:640,setsar=1[v{i}]' for i,(s,t,frames) in enumerate(cuts)]
    filters+=[''.join(f'[v{i}]' for i in range(len(cuts)))+'concat=n=8:v=1:a=0,fade=in:d=0.32,fade=out:st=16.4:d=0.475:color=white[shots]',
              'color=white:s=1280x640:r=24:d=3.125[bg]',
              '[2:v]scale=210:-2[mark]','[3:v]scale=450:-2[word]',
              '[bg][mark]overlay=(W-w)/2:240[tmp]','[tmp][word]overlay=(W-w)/2:363,fade=in:d=0.4:color=white[end]',
              '[shots][end]concat=n=2:v=1:a=0[out]']
    sp.run(['ffmpeg','-y','-v','error',*inputs,'-i','public/brand/mark-dark.webp','-i','public/brand/wordmark-dark.webp','-i',wav,'-filter_complex',';'.join(filters),'-map','[out]','-map','4:a','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-movflags','+faststart','-c:a','aac','-b:a','160k','public/video/detail-circuit.mp4'],check=True)

    # Keep the music and replace the end card with a slower, text-free banner cut.
    banner = filters[:len(cuts)] + [
        ''.join(f'[v{i}]' for i in range(len(cuts))) +
        'concat=n=8:v=1:a=0,setpts=PTS*480/405,fps=24,eq=gamma=1.12:saturation=0.86,'
        'fade=in:d=0.5:color=white,fade=out:st=19.5:d=0.5:color=white[out]'
    ]
    sp.run(['ffmpeg','-y','-v','error',*inputs,'-i',wav,'-filter_complex',';'.join(banner),
            '-map','[out]','-map','2:a','-c:v','libx264','-pix_fmt','yuv420p','-crf','19',
            '-movflags','+faststart','-c:a','aac','-b:a','160k','public/video/banner.mp4'],check=True)
