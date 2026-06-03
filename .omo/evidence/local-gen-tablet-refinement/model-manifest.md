# Model Manifest — Local Image Gen + Tablet Refinement

## Installed Default Artifacts

### Primary Checkpoint
- **Artifact URL**: `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-e4m3fn-scaled.safetensors`
- **Local Path**: `/home/alvaro/.local/share/afn-local-gen/models/checkpoints/z-image-fp8/z-img_fp8-e4m3fn-scaled.safetensors`
- **Purpose**: primary model for both pass 1 direction generation and pass 2 final generation
- **Observed Size**: `6154959848` bytes

### Primary Workflow Template
- **Artifact URL**: `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-workflow.json`
- **Local Path**: `/home/alvaro/.local/share/afn-local-gen/models/checkpoints/z-image-fp8/z-img_fp8-workflow.json`
- **Purpose**: reference graph to derive the built-in-node pass1/pass2 workflows
- **Observed Size**: `20070` bytes

### Fallback Checkpoint
- **Artifact URL**: `https://huggingface.co/Comfy-Org/HiDream-O1-Image/resolve/main/checkpoints/hidream_o1_image_dev_fp8_scaled.safetensors`
- **Local Path**: `/home/alvaro/.local/share/afn-local-gen/models/checkpoints/hidream-o1-dev-fp8/hidream_o1_image_dev_fp8_scaled.safetensors`
- **Purpose**: fallback generation path only if the primary checkpoint fails to load or produces repeated unusable outputs on 3 consecutive slots
- **Observed Size**: `8067535296` bytes

## Built-in Upscale Path
- `LatentUpscaleBy 1.5x`
- `ImageScale` with Lanczos-equivalent high-quality downsample before export

## Auxiliary Runtime Dependencies Discovered in the Primary Workflow Template

The downloaded `z-img_fp8-workflow.json` is not directly executable with only the primary checkpoint. It references these additional assets:

### Required Text Encoder
- **Artifact URL**: `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/qwen_3_4b_fp8_mixed.safetensors?download=true`
- **Expected ComfyUI Path**: `/home/alvaro/.local/share/afn-local-gen/comfyui/models/text_encoders/qwen_3_4b_fp8_mixed.safetensors`
- **Reason**: referenced by `CLIPLoader` in the vendor workflow template

### Required VAE
- **Artifact URL**: `https://huggingface.co/Comfy-Org/z_image_turbo/resolve/main/split_files/vae/ae.safetensors`
- **Expected ComfyUI Path**: `/home/alvaro/.local/share/afn-local-gen/comfyui/models/vae/ae.safetensors`
- **Reason**: referenced by `VAELoader` in the vendor workflow template

## Workflow Reality Notes
- The vendor workflow template uses `UNETLoader`, not `CheckpointLoaderSimple`.
- The vendor workflow template also contains a disabled custom-node optimization hint (`PathchSageAttentionKJ`) that must not be part of the execution-critical path.
- The actual pass1/pass2 workflows for this project must be rewritten into repo evidence under `.omo/evidence/local-gen-tablet-refinement/workflows/` with a clean, reproducible node path.

## Excluded Execution Path
- Z-Image Turbo split-file path
- Flux.1 Dev
- Qwen Image (full image model family)
- Flux.2 Dev
- Forge runtime
- SwarmUI in the execution-critical path

## Notes
- All heavyweight artifacts are stored outside the app repo.
- The primary checkpoint and fallback checkpoint are present locally.
- The auxiliary text encoder and VAE are now explicitly known requirements for making the vendor Z-Image graph runnable.
