#!/usr/bin/env python3
"""
Download checkpoint models for ComfyUI with HuggingFace auth support.
Usage:
    export HF_TOKEN=hf_xxxxxxxxxxxxxxxxxxxxxxxx
    python download_model.py --model juggernaut-xl

Models:
    juggernaut-xl    : RunDiffusion/Juggernaut-XL-v9 (photorealistic, ~6.9GB)
    realistic-vision : SG161222/Realistic_Vision_V6.0_B1 (photorealistic, ~6.9GB)
    sd-xl-base       : stabilityai/stable-diffusion-xl-base-1.0 (base SDXL, ~6.9GB)
"""
import os
import sys
import argparse
from pathlib import Path

try:
    from huggingface_hub import hf_hub_download, login
except ImportError:
    print("Installing huggingface_hub...")
    os.system(f"{sys.executable} -m pip install huggingface_hub")
    from huggingface_hub import hf_hub_download, login

MODELS = {
    "juggernaut-xl": {
        "repo_id": "RunDiffusion/Juggernaut-XL-v9",
        "filename": "Juggernaut-XL_v9_RunDiffusionPhoto_v2.safetensors",
        "description": "Photorealistic SDXL model by RunDiffusion",
    },
    "realistic-vision": {
        "repo_id": "SG161222/Realistic_Vision_V6.0_B1",
        "filename": "Realistic_Vision_V6.0_B1.safetensors",
        "description": "Photorealistic SDXL model by SG161222",
    },
    "sd-xl-base": {
        "repo_id": "stabilityai/stable-diffusion-xl-base-1.0",
        "filename": "sd_xl_base_1.0.safetensors",
        "description": "Base SDXL 1.0 model by Stability AI",
    },
}

COMFY_MODELS_DIR = Path.home() / ".local/share/afn-local-gen/models/checkpoints"

def main():
    parser = argparse.ArgumentParser(description="Download ComfyUI checkpoint models")
    parser.add_argument("--model", choices=list(MODELS.keys()), default="juggernaut-xl",
                       help="Model to download")
    parser.add_argument("--token", default=os.environ.get("HF_TOKEN"),
                       help="HuggingFace token (or set HF_TOKEN env var)")
    args = parser.parse_args()

    token = args.token
    if not token:
        print("=" * 60)
        print("ERROR: No HuggingFace token provided!")
        print("=" * 60)
        print("\nTo download models without rate limits, you need a free HuggingFace account.")
        print("\nSteps:")
        print("  1. Go to https://huggingface.co/join and create a free account")
        print("  2. Go to https://huggingface.co/settings/tokens")
        print("  3. Create a new token (read access is enough)")
        print("  4. Run this script with: export HF_TOKEN=hf_xxx && python download_model.py")
        print("\nAlternative: Pass token directly:")
        print("  python download_model.py --token hf_xxx")
        print("=" * 60)
        sys.exit(1)

    # Login with token
    print(f"Logging in to HuggingFace...")
    login(token=token)

    model_info = MODELS[args.model]
    output_dir = COMFY_MODELS_DIR / args.model
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / model_info["filename"]

    if output_path.exists():
        size_mb = output_path.stat().st_size / (1024 * 1024)
        print(f"Model already exists: {output_path} ({size_mb:.1f} MB)")
        return

    print(f"\nDownloading: {model_info['description']}")
    print(f"Repository: {model_info['repo_id']}")
    print(f"File: {model_info['filename']}")
    print(f"Output: {output_path}\n")

    try:
        downloaded = hf_hub_download(
            repo_id=model_info["repo_id"],
            filename=model_info["filename"],
            local_dir=str(output_dir),
            local_dir_use_symlinks=False,
            resume_download=True,
        )
        size_mb = Path(downloaded).stat().st_size / (1024 * 1024)
        print(f"\n✓ Download complete: {downloaded} ({size_mb:.1f} MB)")
        print(f"\nTo use in ComfyUI, the model is available at:")
        print(f"  {output_dir}")
    except Exception as e:
        print(f"\n✗ Download failed: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
