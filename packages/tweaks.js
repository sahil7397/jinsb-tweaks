let locked = false;

function anim(layer, fromX, fromY, duration, delay) {
    const a = cls("CABasicAnimation").call("animationWithKeyPath:", "position");
    a.setFromValue_([fromX, fromY]);
    a.setToValue_(layer.call("position"));
    a.setDuration_(duration);
    a.setBeginTime_(Date.now() / 1000 + delay);
    a.setFillMode_("backwards");
    a.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
    layer.call("addAnimation:forKey:", a, "flyIn7");
}

function fly() {
    if (locked) return;
    locked = true;

    const b = cls("UIScreen").call("mainScreen").call("bounds");
    const midX = b[2] / 2;
    const midY = b[3] / 2;

    const icons = views("SBIconView");
    log("FlyIn7: icons " + icons.length);

    for (let i = 0; i < icons.length; i++) {
        const icon = icons[i];
        const layer = icon.call("layer");
        const delay = i * 0.02;

        anim(layer, midX, midY, 0.45, delay);

        const scale = cls("CABasicAnimation").call("animationWithKeyPath:", "transform.scale");
        scale.setFromValue_(0.4);
        scale.setToValue_(1.0);
        scale.setDuration_(0.45);
        scale.setBeginTime_(Date.now() / 1000 + delay);
        scale.setFillMode_("backwards");
        scale.setTimingFunction_(cls("CAMediaTimingFunction").call("functionWithName:", "easeOut"));
        layer.call("addAnimation:forKey:", scale, "flyIn7Scale");
    }
}

fly();