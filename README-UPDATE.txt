QuickKeep V3.24 - offline WebLLM runtime test

IMPORTANT: Back up tasks before updating. Replace root index.html, service-worker.js, manifest.webmanifest and icons in your GitHub Pages repository, and ADD webllm-runtime.js (about 6.8 MB). Keep all files in the repository root. Commit, wait for deployment, open online and reload until V3.24 is shown.

This release bundles WebLLM 0.2.89 JavaScript locally and caches it in the app shell. No CDN import is needed for the WebLLM JavaScript runtime. Model weights, tokenizers and model-specific WASM libraries still need to download on first load and must remain in Waterfox browser cache for offline AI. The app selects the WebLLM Cache API backend. Cache eviction, site-data clearing, private mode or different browser origins can remove the model. No model weights are included in this ZIP.

TEST: While online choose the working Qwen2.5 0.5B q4f32 model, load it fully and process a sample note. Then enable airplane mode, close Waterfox, reopen QuickKeep and retry AI on a new harmless note. If the offline model load fails, capture the exact error. Do not clear site data; it may delete tasks and model cache.

This is a test release. Runtime JavaScript is bundled and cached, but complete offline model loading is NOT verified on Waterfox Android. Do not use confidential work notes until you have validated your organisation's policy.

Waterfox: open QuickKeep, tap the browser three-dot menu, look for Install or Add to Home Screen. A full standalone app icon may not be offered; a shortcut may still launch with Waterfox chrome. If no option, use the browser menu and check whether site shortcuts are permitted in Android settings.
