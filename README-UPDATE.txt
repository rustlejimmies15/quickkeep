QuickKeep V3.21 Waterfox AI compatibility test

1. Export a QuickKeep backup before updating.
2. In your GitHub repository replace the root index.html with QuickKeep_V3_21_index.html (rename it index.html).
3. Replace the root service-worker.js with QuickKeep_V3_21_service-worker.js (rename it service-worker.js).
4. Keep the existing manifest.webmanifest and icons. Commit both files.
5. Allow GitHub Pages to deploy, then reload QuickKeep in Waterfox. Check the version reads V3.21.
6. Open Settings > AI, choose Qwen2.5 0.5B mobile compatible (q4f32), then load it.
7. Test a new Personal note with AI. Keep V3.20 backup for rollback.

This uses the same WebLLM import and q4f32 model as the successful standalone test. It does not guarantee task extraction quality. Larger q4f16 models are blocked on GPUs lacking shader-f16. Local browser storage is preserved on the same origin, but backups are recommended.
