// ===== stars_premium =====
// Qatorlar: L1, L2 ... (script.md raqamlari). PS('L2') boshi, PE('L2') oxiri, A('L2', 'so\'z') so'z boshi.
urgu(['bepul']);                     // katta bo'lib chiqadigan so'zlar
bgAt(0, 'light');
textY(0, 560);                       // matn qayerda turadi (y, piksel)
obj('3d_telegram.png', 520, PS('L1'), PE('L1') + .1, CX, 1250, { color: true });

bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 960);

bgAt(PS('L3') - .3, 'green', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 960);

endCard(PE('L3') + .35);
