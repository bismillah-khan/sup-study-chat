#!/usr/bin/env python3
"""Download Phi-2 GGUF model for Sup Study Chat"""

import urllib.request
import os
from pathlib import Path
import sys

def download_model():
    # Create models directory
    models_dir = Path("backend/data/models")
    models_dir.mkdir(parents=True, exist_ok=True)
    
    # Phi-2 GGUF model from Hugging Face
    model_url = "https://huggingface.co/TheBloke/phi-2-GGUF/resolve/main/phi-2.Q4_K_M.gguf?download=true"
    model_path = models_dir / "phi-2.Q4_K_M.gguf"
    
    print("=" * 70)
    print("Sup Study Chat: Downloading Phi-2 GGUF Model")
    print("=" * 70)
    print(f"\nModel: Phi-2 (2.7B parameters, Quantized Q4_K_M)")
    print(f"Size: ~2.3 GB")
    print(f"Target: {model_path.absolute()}")
    print()
    
    if model_path.exists():
        size_gb = model_path.stat().st_size / (1024**3)
        print(f"✓ Model already exists!")
        print(f"  Size: {size_gb:.2f} GB")
        return True
    
    print("Downloading (this may take 5-15 minutes depending on internet speed)...")
    print("-" * 70)
    
    try:
        # Download with progress
        def download_progress(block_num, block_size, total_size):
            downloaded = block_num * block_size
            if total_size > 0:
                percent = min(100, (downloaded / total_size) * 100)
                mb_downloaded = downloaded / (1024**2)
                mb_total = total_size / (1024**2)
                print(f"\r  Progress: {mb_downloaded:.1f} MB / {mb_total:.1f} MB ({percent:.1f}%)", end='', flush=True)
        
        urllib.request.urlretrieve(model_url, model_path, download_progress)
        print("\n")
        
        size_gb = model_path.stat().st_size / (1024**3)
        print("✓ Download complete!")
        print(f"  Size: {size_gb:.2f} GB")
        print(f"  Location: {model_path.absolute()}")
        return True
        
    except Exception as e:
        print(f"\n✗ Download failed: {e}")
        print(f"\nPlease download manually from:")
        print(f"  {model_url}")
        return False

if __name__ == "__main__":
    success = download_model()
    
    # List available models
    models_dir = Path("backend/data/models")
    if models_dir.exists():
        print("\n" + "=" * 70)
        print("Available models:")
        print("=" * 70)
        model_count = 0
        for model_file in sorted(models_dir.glob("*")):
            if model_file.is_file():
                size_gb = model_file.stat().st_size / (1024**3)
                print(f"  ✓ {model_file.name} ({size_gb:.2f} GB)")
                model_count += 1
        
        if model_count == 0:
            print("  (No models found)")
    
    sys.exit(0 if success else 1)

