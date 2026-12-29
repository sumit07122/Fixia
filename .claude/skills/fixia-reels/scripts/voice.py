"""usage: voice.py [ids...]   beats.json -> vo/<id>.wav   (Chatterbox multilingual, MIT, free, CPU ok: ~5-8s per second of speech)
Install: uv venv --python 3.11 cb && uv pip install --python cb/bin/python torch torchaudio --index-url https://download.pytorch.org/whl/cpu
         uv pip install --python cb/bin/python chatterbox-tts "setuptools<81"
Each beat's "ref" is a 5-10 s wav at vo/ref-<ref>.wav. Use a person who agreed (best: the user's own voice) or a synthetic voice.
If a human recorded vo/<id>.wav already, that file is kept: real voice always beats this."""
import json,os,sys,torch,torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
B=json.load(open('beats.json'));ids=sys.argv[1:];todo=[b for b in B if (str(b['id']) in ids) or (not ids and not os.path.exists(f"vo/{b['id']}.wav"))]
if todo:
    m=C.from_pretrained(device='cuda' if torch.cuda.is_available() else 'cpu')
    for b in todo:
        torch.manual_seed(b.get('seed',7));w=m.generate(b['say'],language_id='hi',audio_prompt_path=f"vo/ref-{b['ref']}.wav",exaggeration=b.get('energy',.75),cfg_weight=.4);ta.save(f"vo/{b['id']}.wav",w,m.sr);print(b['id'],round(w.shape[1]/m.sr,2),flush=True)
