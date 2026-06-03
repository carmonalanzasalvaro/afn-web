# Local ComfyUI Runtime Install

## Runtime Root
- `/home/alvaro/.local/share/afn-local-gen/`

## Python Environment
- Venv path: `/home/alvaro/.local/share/afn-local-gen/venv`
- Python binary: `/home/alvaro/.local/share/afn-local-gen/venv/bin/python`
- Python version: `3.12.3`

## ComfyUI Runtime
- Repo path: `/home/alvaro/.local/share/afn-local-gen/comfyui`
- Frozen tag: `v0.9.2`
- Checked out commit: `8f40b43e0204d5b9780f3e9618e140e929e80594`

## Install Commands Used
```bash
mkdir -p /home/alvaro/.local/share/afn-local-gen /home/alvaro/.local/share/afn-local-gen/models/checkpoints
python3 -m venv /home/alvaro/.local/share/afn-local-gen/venv
git clone --branch v0.9.2 --depth 1 https://github.com/comfyanonymous/ComfyUI.git /home/alvaro/.local/share/afn-local-gen/comfyui
/home/alvaro/.local/share/afn-local-gen/venv/bin/python -m pip install --upgrade pip
/home/alvaro/.local/share/afn-local-gen/venv/bin/pip install -r /home/alvaro/.local/share/afn-local-gen/comfyui/requirements.txt
/home/alvaro/.local/share/afn-local-gen/venv/bin/pip install requests
```

## Smoke Boot Command
```bash
/home/alvaro/.local/share/afn-local-gen/venv/bin/python /home/alvaro/.local/share/afn-local-gen/comfyui/main.py --disable-auto-launch --listen 127.0.0.1 --port 8199
```

## Smoke Boot Result
- Evidence log: `.omo/evidence/local-gen-tablet-refinement/task-2-comfy-boot.txt`
- Startup marker: `True`
- OOM absent: `True`
- CUDA crash absent: `True`
- Missing `requests` fixed and absent on rerun: `True`

## Notes
- Initial boot exposed one missing dependency: `requests`.
- The runtime now reaches startup on the 4090 without immediate CUDA/OOM failure.
- Keep this runtime outside the repo; do not commit any runtime files or model weights.
