log("NoIconBorder: Script loaded!");

function stripLayer(layer) {
    if (!layer) return;
    try {
        layer.call("setBorderWidth:", 0);
        layer.call("setBorderColor:", null);
        layer.call("setShadowOpacity:", 0);
        layer.call("setShadowRadius:", 0);
        layer.call("setShadowPath:", null);
        layer.call("setCompositingFilter:", null);
        layer.call("setFilters:", null);
    } catch (e) {}
}

function cleanIcon(iconView) {
    try {
        stripLayer(iconView.call("layer"));

        const subviews = iconView.call("subviews");
        if (subviews) {
            for (let i = 0; i < subviews.count(); i++) {
                const v = subviews.objectAtIndex(i);
                stripLayer(v.call("layer"));
                const inner = v.call("subviews");
                if (inner) {
                    for (let j = 0; j < inner.count(); j++) {
                        stripLayer(inner.objectAtIndex(j).call("layer"));
                    }
                }
            }
        }

        try {
            const iv = iconView.call("iconImageView");
            if (iv) {
                stripLayer(iv.call("layer"));
                iv.call("setClipsToBounds:", true);
            }
        } catch (e) {}

        try {
            const glass = iconView.call("glassView");
            if (glass) glass.call("setHidden:", true);
        } catch (e) {}

        const layer = iconView.call("layer");
        const sublayers = layer.call("sublayers");
        if (sublayers) {
            for (let k = 0; k < sublayers.count(); k++) {
                stripLayer(sublayers.objectAtIndex(k));
            }
        }
    } catch (e) {
        log("NoIconBorder: cleanIcon error: " + e);
    }
}

function runCleanup() {
    const icons = views("SBIconView");
    log("NoIconBorder: Found " + icons.length + " icons");
    for (let i = 0; i < icons.length; i++) {
        cleanIcon(icons[i]);
    }
    log("NoIconBorder: Cleanup done");
}

runCleanup();
setInterval(runCleanup, 2000);
