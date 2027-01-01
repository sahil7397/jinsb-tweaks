log("FlyIn7: Script loaded!");

function animateIcons() {
    const icons = views("SBIconView");
    log("FlyIn7: Found " + icons.length + " icons");
    if (icons.length === 0) return;

    const screen = cls("UIScreen").call("mainScreen");
    const bounds = screen.call("bounds");
    const midX = bounds[2] / 2;
    const midY = bounds[3] / 2;

    for (let i = 0; i < icons.length; i++) {
        const layer = icons[i].call("layer");
        const pos = layer.call("position");
        const delay = i * 0.025;

        // NSValue se CGPoint banao
        const fromPoint = cls("NSValue").call("valueWithCGPoint:", midX, midY);
        const toPoint = cls("NSValue").call("valueWithCGPoint:", pos[0], pos[1]);

        const posAnim = cls("CABasicAnimation").call("animationWithKeyPath:", "position");
        posAnim.setFromValue_(fromPoint);
        posAnim.setToValue_(toPoint);
        posAnim.setDuration_(0.45);
        posAnim.setBeginTime_(Date.now() / 1000 + delay);
        posAnim.setFillMode_("backwards");
        posAnim.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
        layer.call("addAnimation:forKey:", posAnim, "flyInPos");

        const scaleAnim = cls("CABasicAnimation").call("animationWithKeyPath:", "transform.scale");
        scaleAnim.setFromValue_(0.4);
        scaleAnim.setToValue_(1.0);
        scaleAnim.setDuration_(0.45);
        scaleAnim.setBeginTime_(Date.now() / 1000 + delay);
        scaleAnim.setFillMode_("backwards");
        scaleAnim.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
        layer.call("addAnimation:forKey:", scaleAnim, "flyInScale");
    }
    log("FlyIn7: Icons animated!");
}

// Unlock detect karne ke liye multiple fallback
try {
    let lastLocked = null;
    
    // SBLockScreenManager try karo
    const lockManager = cls("SBLockScreenManager").call("sharedInstance");
    if (lockManager) {
        lastLocked = lockManager.call("isLocked");
        log("FlyIn7: Lock manager found, initial locked=" + lastLocked);
        
        setInterval(() => {
            try {
                const currentLocked = lockManager.call("isLocked");
                if (lastLocked === true && currentLocked === false) {
                    log("FlyIn7: Unlocked! Animating...");
                    animateIcons();
                }
                lastLocked = currentLocked;
            } catch (e) {
                log("FlyIn7: Lock check error: " + e);
            }
        }, 1000);
    } else {
        log("FlyIn7: SBLockScreenManager not found, using fallback");
        // Fallback: SpringBoard lock state
        setInterval(() => {
            try {
                const sb = cls("SpringBoard");
                if (sb) {
                    log("FlyIn7: SpringBoard found");
                }
            } catch (e) {}
        }, 2000);
    }
} catch (e) {
    log("FlyIn7: Hook failed: " + e);
}
