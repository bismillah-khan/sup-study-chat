#!/usr/bin/env python
"""
Download LLM models for offline use.

This script downloads selected models from Hugging Face hub
and saves them locally for offline operation.
"""

import os
import sys
from pathlib import Path
from transformers import AutoTokenizer, AutoModelForCausalLM

# Models to download
MODELS = {
    "microsoft/phi-2": "Microsoft Phi-2 (2.7B) - Recommended for fast inference",
    "gpt2": "OpenAI GPT-2 (124M) - Small, good for testing",
    # "meta-llama/Llama-2-7b": "Meta Llama 2 7B - Requires license",
    # "mistralai/Mistral-7B": "Mistral 7B - Good performance",
}

EMBEDDING_MODELS = {
    "sentence-transformers/all-MiniLM-L6-v2": "Small embedding model (22M)",
}


def download_model(model_id: str, save_dir: str) -> bool:
    """Download a model from Hugging Face"""
    try:
        print(f"\nDownloading {model_id}...")
        tokenizer = AutoTokenizer.from_pretrained(model_id)
        model = AutoModelForCausalLM.from_pretrained(model_id)
        
        model_dir = Path(save_dir) / model_id
        model_dir.mkdir(parents=True, exist_ok=True)
        
        print(f"Saving to {model_dir}...")
        tokenizer.save_pretrained(model_dir)
        model.save_pretrained(model_dir)
        
        print(f"✓ Successfully downloaded {model_id}")
        return True
    except Exception as e:
        print(f"✗ Failed to download {model_id}: {e}")
        return False


def download_embedding_model(model_id: str, save_dir: str) -> bool:
    """Download an embedding model"""
    try:
        print(f"\nDownloading embedding model {model_id}...")
        from sentence_transformers import SentenceTransformer
        
        model = SentenceTransformer(model_id)
        model_dir = Path(save_dir) / model_id
        model.save(str(model_dir))
        
        print(f"✓ Successfully downloaded {model_id}")
        return True
    except Exception as e:
        print(f"✗ Failed to download {model_id}: {e}")
        return False


def main():
    """Main function"""
    # Create models directory
    backend_dir = Path(__file__).parent.parent
    models_dir = backend_dir / "data" / "models"
    models_dir.mkdir(parents=True, exist_ok=True)
    
    print("=" * 60)
    print("Sup Study Chat - Model Downloader")
    print("=" * 60)
    
    print("\nAvailable LLM Models:")
    for i, (model_id, description) in enumerate(MODELS.items(), 1):
        print(f"  {i}. {model_id}")
        print(f"     {description}")
    
    print("\nAvailable Embedding Models:")
    for i, (model_id, description) in enumerate(EMBEDDING_MODELS.items(), 1):
        print(f"  {i}. {model_id}")
        print(f"     {description}")
    
    print("\nOptions:")
    print("  'all' - Download all models")
    print("  '1,2' - Download models 1 and 2")
    print("  'ctrl+c' - Cancel")
    
    try:
        user_input = input("\nWhat to download? ").strip().lower()
        
        if user_input == "all":
            selection = list(MODELS.keys()) + list(EMBEDDING_MODELS.keys())
        else:
            selection = [v.strip() for v in user_input.split(",")]
            selection = [list(MODELS.keys() + list(EMBEDDING_MODELS.keys()))[int(s)-1] 
                        for s in selection if s.isdigit()]
        
        successful = 0
        failed = 0
        
        for model_id in selection:
            if model_id in EMBEDDING_MODELS:
                if download_embedding_model(model_id, models_dir):
                    successful += 1
                else:
                    failed += 1
            else:
                if download_model(model_id, models_dir):
                    successful += 1
                else:
                    failed += 1
        
        print("\n" + "=" * 60)
        print(f"Download Complete: {successful} successful, {failed} failed")
        print(f"Models saved to: {models_dir}")
        print("=" * 60)
        
    except KeyboardInterrupt:
        print("\n\nCancelled by user")
        sys.exit(0)
    except Exception as e:
        print(f"\nError: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()

