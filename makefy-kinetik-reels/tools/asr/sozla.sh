#!/bin/bash
# Whisper medium (sherpa-onnx) ni GitHub'dan yuklaydi — huggingface yopiq bo'lsa ham ishlaydi.
set -e
D=${SHERPA_DIR:-$HOME/sherpa-onnx-whisper-medium}
pip install -q sherpa-onnx numpy
if [ ! -f "$D/medium-encoder.int8.onnx" ]; then
  cd "$(dirname "$D")"
  curl -sL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-medium.tar.bz2
  tar xjf w.tar.bz2 && rm w.tar.bz2
fi
echo "Model: $D"
