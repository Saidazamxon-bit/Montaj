import os, sherpa_onnx
def model(lang='uz'):
    M = os.environ.get('SHERPA_DIR', os.path.expanduser('~/sherpa-onnx-whisper-medium')) + '/'
    return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'medium-encoder.int8.onnx', decoder=M+'medium-decoder.int8.onnx',
        tokens=M+'medium-tokens.txt', language=lang, task='transcribe', num_threads=4)
