"""Approved V5 ship edit. Durations are in frames at 30 fps."""
import numpy as np
from sound import synth, score_bed
import reel_gate as gate
import soundfile as sf
from caption_engine import attach_cues

# Scene phase, camera insert, frames, delivery speed and line
SHOTS = [
    (0, 'slide', 63, 1.17, "We are sinking! I ordered it."),
    (0, 'captain', 64, 1.11, "You ordered us to sink?"),
    (1, 'empty', 71, 1.12, "Without cargo, we ride too high."),
    (1, 'prop', 69, 1.15, "The propeller can gulp air."),
    (2, 'valve', 69, 1.1, "Open the valve. Let water in."),
    (2, 'inlet', 65, 1.1, "Wait! Into the ship?"),
    (2, 'fill', 67, 1.15, "Into ballast tanks, down low."),
    (3, 'steady', 69, 1.16, "Now the propeller stays submerged."),
    (3, 'right', 73, 1.18, "Like a roly-poly toy, we rock back."),
    (4, 'half', 63, 1.1, "What if we stop halfway?"),
    (4, 'surge', 69, 1.17, "Water rushes to the low side."),
    (4, 'heel', 67, 1.15, "That makes us tip even more!"),
    (5, 'load', 74, 1.2, "Never half? Check the loading plan."),
    (5, 'out', 75, 1.2, "Cargo in. Treated ballast out."),
    (3, 'tea', 66, 1.1, "My tea didn't spill a drop!"),
    (3, 'payoff', 71, 1.02, "Sink a little. Sail a lot."),
]

def sequence(report):
    scenes, tracks, takes = [], [], []
    for phase, shot, frames, speed, text in SHOTS:
        scene = dict(text=text, mechanism3d='ship-tank-cutaway', mechanismOverlay=False,
                     world='Coast', actor='Sailor', action='Wonder', camera='Push in')
        audio, (tr,) = synth(dict(voice='am_michael', voiceEngine='kokoro', speed=speed,
                                  music=False, scenes=[scene]), report)
        n = frames * 800
        gate.require(tr['words'][-1][2] <= frames/30 - .08, 'Clipped line: '+shot)
        tr.update(duration=frames/30, phase=phase, insert=shot)
        takes.append(np.pad(audio[:n], (0,max(0,n-len(audio)))))
        scenes.append(scene)
        tracks.append(tr)
    attach_cues(tracks)
    for cue in tracks[0]['captionCues'][:3]:
        cue['label'] = cue['label'].upper()
    for cue in tracks[12]['captionCues'][:2]:
        cue['label'] = cue['label'].upper()
    tracks[12]['captionCues'][1]['label'] += '?'
    scenes.append(dict(scenes[0],text='COMMENT REEL'))
    tracks.append(dict(duration=2,words=[],phones=[],cta='COMMENT REEL',phase=6))
    takes.append(np.zeros(48000))
    return scenes, tracks, takes


def mix(tracks, takes, path):
    voice = gate.process_voice(np.concatenate(takes))
    bed = .072 * score_bed(takes)
    rng = np.random.default_rng(502)
    start, spans = 0, []
    for tr, take in zip(tracks, takes):
        if tr['words']:
            spans.append((start/24000 + tr['words'][0][1], start/24000 + tr['words'][-1][2]))
        t = np.arange(len(take)) / 24000
        # Low wash, spray and a short resonant transient at each physical cue.
        noise = rng.normal(size=len(t))
        wash = np.convolve(noise, np.ones(42)/np.sqrt(42), 'same')
        shot = tr.get('insert')
        fx = wash * .006
        if tr['phase'] == 0:
            fx += (.052*wash+.012*noise)*np.exp(-1.5*t) + .11*np.sin(330*t)*np.exp(-3*t)
        if shot in ('prop','steady'):
            fx += .048*np.sin(530*t)*(1+.57*np.sin(42*t))
        if shot in ('valve','inlet','fill','surge','heel','out'):
            fx += (.035*wash+.008*noise)*(.6+.4*np.sin(6*t))
        if shot in ('valve','out','tea',None):
            cues = {'valve':[.21,.64,1.1], 'out':[1.52], 'tea':[.54], None:[0,.21]}
            freq = {'valve':780,'out':78,'tea':1480,None:660}[shot]
            for j, cue in enumerate(cues[shot]):
                u = np.maximum(t-cue,0)
                fx += .14*np.sin(2*np.pi*freq*(1+.25*j)*u)*np.exp(-11*u)
        bed[start:start+len(t)] += fx * np.minimum(1,(t[-1]-t)*25)
        start += len(t)
    bed[-12000:] *= np.linspace(1,0,12000)
    raw = path.with_suffix('.mix.wav')
    sf.write(raw, voice + bed*gate.duck(len(bed),spans), 24000, subtype='FLOAT')
    gate.master(raw,path,-2.4)
    # A transient-limited loudnorm pass can undershoot the target.
    limited = path.with_suffix('.limited.wav')
    gate.ff(['-i',path,'-af','aresample=192000,volume=4.5dB,alimiter=limit=0.76:level=false:latency=true:release=18',
             '-ar','48000',limited])
    limited.replace(path)
    gate.require(abs(float(gate.measure(path)['input_i'])+14) < .25, 'Recheck ship mix')


def render(direction):
    import studio as app
    import threading
    import subprocess
    from production import ship_review
    from mechanism_templates import load

    def report(label, pct):
        if not label.startswith('Rendering') or pct % 10 == 0:
            print(label, flush=True)

    # Validate the approved six V5 phases before expanding them into inserts.
    template = load('ship-tank-cutaway')
    phases = [dict(sc, mechanism3d=template['id']) for sc in template['scenes']]
    ship_review(dict(scenes=phases, direction=direction))
    scenes, tracks, takes = sequence(report)
    project = app.validate(dict(title='Ship-Reel', voice='am_michael', voiceEngine='kokoro',
        speed=1, scenes=scenes, music=True, captions=True, talk=True, mode='Cinematic'))
    cuts = np.cumsum([0]+[tr['duration'] for tr in tracks]).tolist()
    plan = dict(cuts=cuts,lines=[s['text'] for s in scenes[:-1]],shots=SHOTS)
    audio = app.DATA/'ship-final.wav'
    mix(tracks,takes,audio)
    import shutil
    app.WEB = app.DATA/'ship-web'
    app.WEB.mkdir(exist_ok=True)
    shutil.copyfile(app.ROOT/'web/render.html',app.WEB/'render.html')
    subprocess.run(['node',str(app.SOURCE/'node_modules/esbuild/bin/esbuild'),'film.ts',
                    '--bundle','--minify','--outfile='+str(app.WEB/'film.js')],cwd=app.ROOT,check=True)
    with app.ThreadingHTTPServer(('127.0.0.1',0),app.Handler) as server:
        app.URL = 'http://127.0.0.1:'+str(server.server_port)
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            app.encode('Final',project,tracks,audio,report,plan)
        finally:
            server.shutdown()
