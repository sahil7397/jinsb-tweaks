// jinsb ke liye sahi syntax mein likha gaya code
log("FlyIn7: Script loaded!");

// Har icon ko animate karne ka function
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
        const delay = i * 0.025; // Staggered effect

        // 1. Position Animation (Center se apni jagah tak)
        const posAnim = cls("CABasicAnimation").call("animationWithKeyPath:", "position");
        
        // CGPoint ko [x, y] array ke roop mein pass karna zaroori hai
        posAnim.setFromValue_([midX, midY]);
        posAnim.setToValue_([pos[0], pos[1]]);
        posAnim.setDuration_(0.45);
        posAnim.setBeginTime_(Date.now() / 1000 + delay);
        posAnim.setFillMode_("backwards");
        posAnim.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
        layer.call("addAnimation:forKey:", posAnim, "flyInPos");

        // 2. Scale Animation (Chhote se bade tak)
        const scaleAnim = cls("CABasicAnimation").call("animationWithKeyPath:", "transform.scale");
        scaleAnim.setFromValue_(0.4);
        scaleAnim.setToValue_(1.0);
        scaleAnim.setDuration_(0.45);
        scaleAnim.setBeginTime_(Date.now() / 1000 + delay);
        scaleAnim.setFillMode_("backwards");
        scaleAnim.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
        layer.call("addAnimation:forKey:", scaleAnim, "flyInScale");
    }
}

// Lock/Unlock detect karne ke liye observer
try {
    log("FlyIn7: Setting up lock observer...");
    const lockManager = cls("SBLockScreenManager").call("sharedInstance");
    
    // Check har 1 second mein ki phone unlocked hua ya nahi
    let lastLocked = lockManager.call("isLocked");
    
    setInterval(() => {
        try {
            const currentLocked = lockManager.call("isLocked");
            if (lastLocked === true && currentLocked === false) {
                log("FlyIn7: Unlocked! Animating...");
                animateIcons();
            }
            lastLocked = currentLocked;
        } catch (e) {
            log("FlyIn7: Error checking lock state: " + e);
        }
    }, 1000);

} catch (e) {
    log("FlyIn7: Hook setup failed: " + e);
}
