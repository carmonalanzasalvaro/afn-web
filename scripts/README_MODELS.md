# Model Download Setup

## Problem
HuggingFace blocks large downloads (>50MB) for unauthenticated users with strict rate limits.
To download photorealistic models like Juggernaut XL (~7GB), authentication is required.

## Solution: HuggingFace Token

### 1. Create a free HuggingFace account
- Go to: https://huggingface.co/join
- Sign up (free, no credit card required)

### 2. Generate an access token
- Go to: https://huggingface.co/settings/tokens
- Click "New token"
- Give it a name (e.g., "afn-local")
- Select "Read" role (sufficient for downloading models)
- Copy the token (starts with `hf_`)

### 3. Download models

**Option A: Environment variable (recommended)**
```bash
export HF_TOKEN=hf_your_token_here
bun run download-model
```

**Option B: Pass token directly**
```bash
python scripts/download_model.py --token hf_your_token_here
```

**Option C: Interactive**
```bash
python scripts/download_model.py
# Will prompt for token if not provided
```

## Available Models

| Model | Size | Use Case |
|-------|------|----------|
| `juggernaut-xl` | ~6.9GB | Best photorealistic SDXL |
| `realistic-vision` | ~6.9GB | Alternative photorealistic |
| `sd-xl-base` | ~6.9GB | Base SDXL 1.0 |

## Alternative: CivitAI (no account needed)

If you prefer not to create a HuggingFace account, models are also available on CivitAI:
- Juggernaut XL: https://civitai.com/models/133005/juggernaut-xl
- Download the `.safetensors` file manually
- Place it in: `~/.local/share/afn-local-gen/models/checkpoints/juggernaut-xl/`

## Current Models

✅ **Installed:**
- `juggernaut-xl` (~6.7GB) - Best-in-class photorealism for product/UI mockups
- `z-image-fp8` (~7GB) - Good for artistic/digital art, NOT photorealistic

Status: **Juggernaut XL ready to use**

## Troubleshooting

**"Rate limit exceeded" error**
→ You need to provide a valid HF_TOKEN

**"401 Unauthorized"**
→ Token is invalid or expired. Generate a new one at https://huggingface.co/settings/tokens

**Download interrupted**
→ The script supports resume. Just run it again with the same command.

## Integration with ComfyUI

After downloading, the model will be available in ComfyUI at:
```
~/.local/share/afn-local-gen/models/checkpoints/juggernaut-xl/Juggernaut-XL-v9.safetensors
```

ComfyUI should auto-detect it on next restart.
