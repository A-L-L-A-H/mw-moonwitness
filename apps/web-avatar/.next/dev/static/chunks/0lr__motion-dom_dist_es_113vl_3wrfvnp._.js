(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MultiValueAnimation",
    ()=>MultiValueAnimation,
    "ValueTrack",
    ()=>ValueTrack,
    "endValues",
    ()=>endValues,
    "fire",
    ()=>fire,
    "hold",
    ()=>hold,
    "leaveGroups",
    ()=>leaveGroups,
    "natives",
    ()=>natives,
    "regroup",
    ()=>regroup,
    "run",
    ()=>run,
    "syncNative",
    ()=>syncNative,
    "teardown",
    ()=>teardown,
    "timelineSupport",
    ()=>timelineSupport,
    "watch",
    ()=>watch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/output.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/sample-delta.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$drivers$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/drivers/frame.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/track.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$start$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$notify$2d$inspector$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$WithPromise$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * One value of a MultiValueAnimation. It's the value's animation (what the motion value
 * holds and stops) and keeps what it takes to sample the value at the
 * animation's time. It has no clock of its own: a control of one value
 * controls the shared animation.
 */ class ValueTrack extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$WithPromise$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WithPromise"] {
    constructor(parent, options, value, plan, /** @internal */ onDone){
        super();
        this.parent = parent;
        this.options = options;
        this.value = value;
        this.plan = plan;
        this.onDone = onDone;
        this.name = options.name;
        this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0;
        this.stop = ()=>stopTrack(this);
    }
    /**
     * Set the value, and call the transition's onUpdate.
     */ update(latest) {
        this.value.set(latest);
        this.plan.transition.onUpdate?.(latest);
    }
    /**
     * Keyframes are resolved: work out the generator and durations.
     */ init() {
        this.resolver = undefined;
        if (this.isStopped) return;
        this.isReady = true;
        /**
         * Before its type is replaced with its generator.
         */ if (this.isTransform) {
            this.canAccelerate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canAccelerateTransform"])(this.options);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initTrack"])(this);
        this.parent.onTrackReady(this);
        this.isTransform && this.parent.state === "running" && joinTrack(this);
    }
    /**
     * Its time in ms, delay included: the shared clock's, or where a
     * native scroll timeline has it.
     */ at(timestamp) {
        return (this.scrollTimeline && this.group?.scrollTime(this)) ?? timeOf(this.parent, this, at(this.parent, timestamp));
    }
    sampleAt(timestamp, resolved) {
        return this.sampleTime(this.at(timestamp), resolved);
    }
    /**
     * Its value at a time in ms, delay included. Past its end that's its
     * final keyframe, unless `sampled`, which reads its generator there
     * too.
     */ sampleTime(t, resolved, sampled) {
        this.generator || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initTrack"])(this);
        const { options, totalDuration } = this;
        t -= options.delay || 0;
        return !sampled && t >= totalDuration && options.type !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inertia"] ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFinalKeyframe"])(options.keyframes, options, resolved ? undefined : options.finalKeyframe) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateTrack"])(this, Math.max(t, 0), t < 0).value;
    }
    /**
     * Whether its group runs it on the compositor.
     */ isAccelerated() {
        const { group } = this;
        return group && !group.isJS && this.canAccelerate && !this.isDone && group.tracks.has(this);
    }
    /**
     * A `transform` moves from WAAPI to the main thread, while too many
     * elements repaint.
     */ demote() {
        const { parent } = this;
        if (!this.native) return;
        release(parent, this);
        this.generator || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initTrack"])(this);
        parent.state === "running" && parent.driver?.start();
    }
    /**
     * And back, from where the clock has it. One that follows a timeline
     * from the main thread stays there, as WAAPI would run it on a clock.
     */ schedule() {
        const { parent, pooled } = this;
        if (this.native || this.isDone || this.isStopped || parent.isStopped || parent.isCancelled || parent.unfollow || !pooled) return;
        try {
            const native = playPooled(this, ...pooled);
            native.playbackRate = parent.playbackSpeed;
            syncNative(parent, native);
        } catch  {}
    }
    /**
     * Write where the compositor has it, and its velocity, to the value.
     */ sync() {
        const now = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        const value = this.sampleAt(now, true);
        this.value.setWithVelocity(this.parent.holdTime !== null ? value : this.sampleAt(now - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sampleDelta"], true), value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sampleDelta"]);
    }
    /**
     * What a group of animations holds for this value: the shared animation, while
     * the value plays in it.
     */ get grouped() {
        return this.parent;
    }
    /**
     * The value now, while WAAPI plays it and doesn't set it.
     */ liveValue() {
        return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now()) : undefined;
    }
    get state() {
        return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
    }
    get startTime() {
        return this.parent.startTime;
    }
    get speed() {
        return this.parent.playbackSpeed;
    }
    set speed(newSpeed) {
        this.parent.speed = newSpeed;
    }
    /**
     * Finish this value now, at its end, or played backwards, its start.
     * Inertia has no target to end at, only where it is by now.
     */ complete() {
        if (this.isDone) return;
        this.update(this.options.type === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inertia"] ? this.sampleAt(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now()) : endTrack(this));
        finishTrack(this);
    }
}
/**
 * Join its element's transform group, which composes it from now.
 */ function joinTrack(track) {
    anchor(track.parent, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now());
    const group = track.group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["joinGroup"])(track);
    group.isJS || group.schedule(false);
}
function finishTrack(track) {
    const { parent, group } = track;
    track.isDone || parent.numDone++;
    track.isDone = true;
    track.notifyFinished();
    track.onDone();
    track.pooled && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forgetLayer"])(track);
    track.plan.transition.onComplete?.();
    group && !group.isFinishing && group.release(track);
    (track.native || group) && check(parent);
}
/**
 * Its last keyframe, or played backwards, its first.
 */ function endTrack(track) {
    const { options } = track;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFinalKeyframe"])(options.keyframes, options, options.finalKeyframe, track.parent.playbackSpeed);
}
function stopTrack(track) {
    if (track.isStopped) return;
    track.parent.state === "idle" || track.options.onStop?.();
    track.isStopped = true;
    track.resolver?.cancel();
    endValue(track);
    removeTrack(track.parent, track);
}
/**
 * What makes a shared animation follow a timeline, held here so that
 * animations that are never attached to one don't carry it.
 */ const timelineSupport = {};
/**
 * Many values animated on one clock, as one animate() call makes them.
 * Time, speed and playback are kept once, and each frame is one loop over
 * the values rather than one animation each.
 */ class MultiValueAnimation extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$WithPromise$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WithPromise"] {
    constructor(driver){
        super();
        this.state = "idle";
        /**
         * Playback speed as a factor. 0 would be stopped, -1 reverse and 2 double speed.
         */ /** @internal */ this.playbackSpeed = 1;
        this.tracks = [];
        this.startTime = this.holdTime = null;
        this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0;
        this.options = {
            driver
        };
        this.stop = ()=>this.stopAnimation();
    }
    updateTime(timestamp) {
        // Rounding the time because floating point arithmetic is not always accurate, e.g. 3000.367 - 1000.367 =
        // 2000.0000000000002. This is a problem when we are comparing the currentTime with the duration, for
        // example.
        this.currentTime = this.holdTime ?? Math.round(timestamp - this.startTime) * this.playbackSpeed;
    }
    /**
     * Add a value. Its track joins the clock once init() is called with
     * its keyframes resolved.
     */ add(options, value, plan, onComplete) {
        const track = new ValueTrack(this, options, value, plan, onComplete);
        this.tracks.push(track);
        this.numPending++;
        return track;
    }
    onTrackReady(track, handle = track) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$notify$2d$inspector$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyAnimationStart"])(handle, track.options);
        this.numPending--;
        this.js?.start();
        const { calculatedDuration, totalDuration, options } = track;
        if (calculatedDuration > this.calculatedDuration) {
            this.calculatedDuration = calculatedDuration;
        }
        const end = totalDuration + (options.delay || 0);
        if (end > this.totalDuration) this.totalDuration = end;
    }
    /**
     * Start the clock, once every value is added.
     */ start() {
        run(this);
        this.options.autoplay === false ? hold(this) : regroup(this, false, true);
        natives(this, (native)=>syncNative(this, native));
    }
    /**
     * Play a track on WAAPI, pooled with the animation's other WAAPI values:
     * the shared animation controls each one directly, with timing worked out once
     * for the plan.
     */ pool(track, element, timing) {
        /**
         * A `transform` makes a layer, as a group of transforms does, so
         * it follows the same rule while too many elements repaint.
         */ if (track.name === "transform" && !timing[0].pseudoElement) {
            track.pooled = [
                element,
                timing
            ];
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["holdTransforms"])(track)) return track.init();
        }
        const native = playPooled(track, element, timing);
        /**
         * Its generator is only made if it's read or interrupted.
         */ const { duration, iterations } = timing[0];
        track.calculatedDuration = track.resolvedDuration = duration;
        track.totalDuration = duration * iterations;
        track.isReady = true;
        track.resolver = undefined;
        this.onTrackReady(track);
        syncNative(this, native);
    }
    /**
     * Run the clock again, for values that move to the main thread.
     */ get js() {
        return this.isOffloaded ? this.driver : undefined;
    }
    tick(timestamp) {
        if (this.startTime === null) return undefined;
        anchor(this, timestamp);
        const { playbackSpeed: speed, holdTime, totalDuration, tracks } = this;
        if (speed) {
            this.startTime = Math.min(this.startTime, speed > 0 ? timestamp : timestamp - totalDuration / speed);
        }
        this.updateTime(timestamp);
        const clockTime = this.currentTime;
        const isForwards = speed >= 0;
        const isUnheld = holdTime === null;
        const isFinished = this.state === "finished" && isUnheld;
        const isRunning = this.state === "running" && isUnheld;
        const currentSpan = span(this);
        let numActive = this.numPending;
        let numOff = 0;
        let hasTime = false;
        for(let i = 0; i < tracks.length; i++){
            const track = tracks[i];
            if (track.isDone || track.isStopped || !track.isReady) continue;
            const { options } = track;
            const delay = options.delay || 0;
            const trackDuration = track.totalDuration;
            const timeWithoutDelay = timeOf(this, track, clockTime, currentSpan) - (isForwards ? delay : -delay);
            const isInDelayPhase = isForwards ? timeWithoutDelay < 0 : timeWithoutDelay > trackDuration;
            const t = isFinished ? trackDuration : Math.max(timeWithoutDelay, 0);
            /**
             * The shared animation reports its first value's time. It's set before
             * any value updates, so a seek from an update stands.
             */ if (!hasTime) {
                hasTime = true;
                this.currentTime = t;
            }
            /**
             * WAAPI plays it, and finishes it.
             */ if (track.native || !isFinished && !this.isCancelling && track.isAccelerated()) {
                numActive++;
                numOff++;
                continue;
            }
            /**
             * A value waiting out its delay holds its first keyframe. Once
             * it's there, nothing changes until the delay ends, unless an
             * onUpdate or a passive effect wants every frame.
             */ if (isInDelayPhase && !isFinished && track.value.get?.() === options.keyframes[0] && !track.plan.transition.onUpdate && !track.value.passiveEffect) {
                numActive++;
                continue;
            }
            const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$track$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateTrack"])(track, t, isInDelayPhase);
            let { value } = state;
            const done = !isInDelayPhase && (isForwards ? track.calculatedDuration < Infinity ? t >= trackDuration : state.done : t <= 0);
            const isTrackFinished = isFinished || isRunning && done;
            if (isTrackFinished && options.type !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inertia"]) {
                value = endTrack(track);
            }
            track.update(value);
            if (isTrackFinished) {
                finishTrack(track);
            } else {
                numActive++;
            }
        }
        if (this.numOut) {
            this.tracks = tracks.filter((track)=>!track.isStopped);
            this.numOut = 0;
        }
        this.isOffloaded = numActive > 0 && numActive === numOff;
        if (!numActive && (isRunning || isFinished)) this.finish();
        return undefined;
    }
    finish() {
        teardown(this, "finished");
        check(this);
    }
    stopAnimation() {
        /**
         * Values not yet set this frame are caught up to now.
         */ for (const track of this.tracks){
            track.isStopped || leave(this, track);
        }
        this.isStopped = true;
        endValues(this);
        if (this.state !== "idle") {
            teardown(this);
            fire(this, "onStop");
        }
        leaveGroups(this);
    }
}
/**
 * This animation's time, including delay, at a timestamp.
 */ function at(anim, timestamp) {
    return anim.holdTime ?? Math.round((timestamp - anim.startTime) * anim.playbackSpeed * 10000) / 10000;
}
/**
 * Call a lifecycle callback of each value still in the animation.
 */ function fire(anim, key) {
    for (const track of anim.tracks){
        track.isStopped || track.options[key]?.();
    }
}
/**
 * Make the WAAPI animation of a track.
 */ function playPooled(track, element, [timing, easing]) {
    const { name, keyframes, times, delay } = track.options;
    const frames = {
        [name]: keyframes
    };
    if (times) frames.offset = times;
    if (easing) frames.easing = easing;
    const native = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateStyle"])(element, frames, {
        ...timing,
        delay
    });
    watch(track.native = native, track);
    return native;
}
/**
 * Start a WAAPI animation from the animation's start time and state.
 */ function syncNative(anim, native) {
    if (anim.isCancelled) return native.cancel();
    if (anim.startTime === null) return;
    if (anim.state === "paused") {
        native.pause();
        native.currentTime = anim.holdTime ?? 0;
    } else {
        native.startTime = anchor(anim, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now());
        /**
         * At a speed of 0 it's running, but held. A start time alone
         * would leave it at 0.
         */ anim.holdTime === null || (native.currentTime = anim.holdTime);
    }
}
/**
 * A start time that was given is kept. One the animation picked may
 * have been long ago by the time its keyframes resolve, or its first
 * frame renders, so it starts from then instead. That's decided once,
 * by whichever of WAAPI and the first tick needs it first, so the
 * values WAAPI plays and the clock run from the same time.
 */ function anchor(anim, now) {
    if (anim.startTime === anim.pendingStartTime) {
        anim.startTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$start$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveStartTime"])(anim.startTime, now);
    }
    anim.pendingStartTime = undefined;
    return anim.startTime;
}
/**
 * Apply a control to the tracks on WAAPI. Those on a scroll timeline
 * follow it, so only a cancel reaches them.
 */ function natives(anim, control, all) {
    for (const track of anim.tracks){
        const { native } = track;
        native && !track.isStopped && (all || !track.isScrolling) && control(native, track);
    }
}
/**
 * A track's value at a timestamp, from the animation's time.
 */ const valueAt = (track, timestamp)=>track.sampleTime(track.at(timestamp), false, true);
/**
 * A track's time, delay included, at a time of the clock. Following a
 * timeline from JS, the clock runs over the longest value, and each
 * value spans the timeline, as an animation of its own would.
 */ function timeOf(anim, { calculatedDuration, options }, clockTime, currentSpan = span(anim)) {
    return currentSpan ? clockTime * (calculatedDuration + (options.delay || 0)) / currentSpan : clockTime;
}
/**
 * The time the clock runs over while it follows a timeline from JS.
 */ function span(anim) {
    return anim.unfollow && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(anim.iterationDuration);
}
/**
 * Take a track off WAAPI, leaving its value, with velocity, and the
 * style where it was.
 */ function release(anim, track) {
    const native = track.native;
    const isPseudo = track.options.pseudoElement;
    track.native = undefined;
    watch(native);
    if (!track.isDone && anim.startTime !== null) {
        const now = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        const speed = anim.playbackSpeed;
        const delta = anim.state === "running" && speed ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sampleDelta"] : 0;
        const current = valueAt(track, now);
        isPseudo || commit(track, current);
        track.value.setWithVelocity(valueAt(track, now - delta * Math.sign(speed)), current, delta / Math.abs(speed || 1));
    }
    isPseudo || native.cancel();
}
/**
 * The shared animation is finished once every value still in it is.
 * Its promise resolves then, unless a value was stopped, as with a
 * group of animations.
 */ function check(anim) {
    if (anim.numDone < anim.tracks.length - anim.numOut) return;
    /**
     * WAAPI finished its last values before the animation's next frame.
     */ if (anim.startTime !== null) {
        anim.currentTime = anim.playbackSpeed < 0 ? 0 : anim.totalDuration;
        teardown(anim, "finished");
    }
    anim.isInterrupted || anim.notifyFinished();
}
/**
 * Start, or resume, the clock.
 */ function run(anim) {
    const { driver = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$drivers$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameloopDriver"], startTime } = anim.options;
    if (!anim.driver) {
        anim.driver = driver((timestamp)=>{
            anim.tick(timestamp);
            anim.isOffloaded && anim.driver?.stop();
        });
    }
    fire(anim, "onPlay");
    const now = anim.driver.now();
    if (anim.state === "finished") {
        anim.updateFinished();
        anim.startTime = now + (anim.playbackSpeed < 0 ? anim.calculatedDuration : 0);
    } else if (anim.holdTime !== null) {
        anim.startTime = now - anim.holdTime / (anim.playbackSpeed || 1);
    } else if (!anim.startTime) {
        anim.startTime = startTime ?? (anim.pendingStartTime = now);
    }
    anim.holdTime = null;
    /**
     * Set playState to running only after we've used it in
     * the previous logic.
     */ anim.state = "running";
    anim.driver.start();
}
/**
 * Hold the clock where it is.
 */ function hold(anim) {
    anim.state = "paused";
    anim.updateTime(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now());
    anim.holdTime = anim.currentTime;
}
/**
 * The transform groups of its values follow a change to its playback,
 * which a seek may need them to rebuild for. Played, values that left
 * their group join it again.
 */ function regroup(anim, isSeek, isPlay) {
    for (const track of anim.tracks){
        const { group } = track;
        if (!track.isTransform || !track.isReady || track.isStopped || track.isDone || track.scrollTimeline) {
            continue;
        }
        isPlay ? joinTrack(track) : group && !group.isJS && group.schedule(false, isSeek);
    }
}
/**
 * Stopped or cancelled, its values are no longer animating.
 */ function endValue(track) {
    const { value } = track;
    value.animation === track && (value.animation = undefined);
}
function endValues(anim) {
    anim.tracks.forEach(endValue);
}
function leaveGroups(anim) {
    for (const track of anim.tracks)track.group?.release(track);
}
function teardown(anim, nextState = "idle") {
    anim.state = nextState;
    anim.driver?.stop();
    anim.driver = undefined;
    anim.startTime = anim.holdTime = null;
}
/**
 * Take a track off WAAPI, or the compositor, or catch it up, so its
 * value is where it was stopped.
 */ function leave(anim, track) {
    track.pooled && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forgetLayer"])(track);
    if (track.native) {
        release(anim, track);
    } else if (track.isAccelerated()) {
        track.sync();
    } else {
        const now = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        if (track.isReady && !track.isDone && anim.startTime !== null && track.value.updatedAt !== now) {
            /**
             * Marked as updated now, the value keeps its sample from the
             * previous frame, so the velocity an interrupting animation
             * inherits is measured from there, not from the part of a
             * frame since.
             */ track.value.updatedAt = now;
            track.update(valueAt(track, now));
        }
    }
}
/**
 * A track stopped by another animation of its value. It's sampled
 * now, so the value and its velocity are current.
 */ function removeTrack(anim, track) {
    leave(anim, track);
    track.group?.release(track);
    if (!track.isReady) anim.numPending--;
    if (track.isDone) {
        track.isDone = false;
        anim.numDone--;
    }
    anim.isInterrupted = true;
    anim.numOut++;
    if (anim.numOut === anim.tracks.length) teardown(anim);
}
/**
 * A pooled WAAPI animation's finish: set its value and style to the end,
 * as the animation's fill is removed.
 */ function onNativeFinish() {
    const track = this.track;
    const keyframe = endTrack(track);
    watch(this);
    if (!track.options.pseudoElement) {
        track.update(keyframe);
        commit(track, keyframe);
        this.cancel();
    }
    finishTrack(track);
}
/**
 * Write a value as its element's inline style, unless the element has
 * unmounted since.
 */ const commit = (track, value)=>{
    const element = track.value.owner.current;
    element && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStyle"])(element, track.name, value);
};
/**
 * A pooled WAAPI animation points at its track only while it can finish.
 * WebKit never collects an animation once it has run, nor anything it
 * references (#4034), so it's left pointing at nothing.
 */ function watch(native, track) {
    const watched = native.track;
    watched?.pooled && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCompositorLayer"])(watched, false);
    track?.pooled && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCompositorLayer"])(track, true);
    native.track = track;
    native.onfinish = track ? onNativeFinish : null;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "startValueAnimation",
    ()=>startValueAnimation
]);
/**
     * An inspector controls the animations it is told of, including
     * those of components, which hand out no controls otherwise. It
     * runs on development builds, so that production builds of
     * components stay without the code.
     */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/map.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$fill$2d$wildcards$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$can$2d$animate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$default$2d$transitions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$get$2d$value$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$transition$2d$defined$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$make$2d$animation$2d$instant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolved$2d$options$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$supports$2f$waapi$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$is$2d$generator$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$replace$2d$transition$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$map$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$create$2d$generator$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$notify$2d$inspector$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$playback$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/playback.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Value transitions differ between subjects by a stagger's delay, or a
 * sequence's times, so a plan is reused for a transition with the same
 * options otherwise.
 */ function isSameTransition(a, b) {
    if (a === b) return true;
    let n = 0;
    for(const key in a){
        if (key !== "delay" && key !== "times" && !isSame(a[key], b[key])) {
            return false;
        }
        n++;
    }
    for(const _ in b)n--;
    return n === 0;
}
/**
 * Sequences make new easing arrays for each value.
 */ const isSame = (a, b)=>a === b || Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i)=>v === b[i]);
function makePlan(name, transition, keyframes, element) {
    const base = {
        ease: "easeOut",
        ...transition,
        name,
        element,
        hasOnUpdate: !!transition.onUpdate
    };
    base.onUpdate = base.onComplete = base.velocity = undefined;
    /**
     * Without a transition for this value, it's given one for its kind.
     */ if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$transition$2d$defined$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTransitionDefined"])(transition)) {
        Object.assign(base, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$default$2d$transitions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultTransition"])(name, {
            keyframes
        }));
    }
    base.duration && (base.duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(base.duration));
    base.repeatDelay && (base.repeatDelay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(base.repeatDelay));
    const isInstant = base.type === false || base.duration === 0 && !base.repeatDelay;
    const isSkipped = Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].instantAnimations || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].skipAnimations || element?.shouldSkipAnimations || transition.skipAnimations);
    (isInstant || isSkipped) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$make$2d$animation$2d$instant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeAnimationInstant"])(base);
    base.allowFlatten = !transition.type && !transition.ease;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolved$2d$options$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fillAnimationDefaults"])(base);
    return {
        transition,
        base,
        isInstant,
        isSkipped,
        isLong: keyframes.length > 2,
        target: keyframes[1]
    };
}
/**
 * The plan's easing as a function, made once for its values on the shared animation.
 */ function planEase(plan) {
    if (!("ease" in plan)) {
        const { ease } = plan.base;
        plan.ease = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isEasingArray"])(ease) ? ease : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easingDefinitionToFunction"])(ease);
    }
    return plan.ease;
}
function getPlan(ref, name, transition, keyframes, element) {
    const plans = ref.plans || (ref.plans = {});
    let plan = plans[name];
    if (!plan || !isSameTransition(plan.transition, transition) || plan.isLong !== keyframes.length > 2 || plan.target !== keyframes[1] && (plan.target === 0 || keyframes[1] === 0) || plan.base.element?.shouldSkipAnimations !== element?.shouldSkipAnimations) {
        plan = plans[name] = makePlan(name, transition, keyframes, element);
    }
    return plan;
}
/**
 * WAAPI timing and keyframe easing for a value. A tween's is made once
 * for its plan. A generator's depends on the value's own keyframes and
 * velocity.
 */ function waapiTiming(options, ease) {
    const { type, repeat = 0, repeatType, pseudoElement } = options;
    let { duration = 300 } = options;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$is$2d$generator$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isGenerator"])(type)) {
        /**
         * Without linear() to trace it with, WAAPI runs it as a tween.
         */ if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsLinearEasing"])()) {
            ({ duration, ease } = type.applyToOptions({
                ...options
            }));
        }
    } else if (type !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"]) {
        return false;
    }
    const easing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$map$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapEasingToNativeEasing"])(ease === "anticipate" || ease === "backInOut" || ease === "circInOut" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easingDefinitionToFunction"])(ease) : ease, duration);
    const isArray = Array.isArray(easing);
    return [
        {
            duration,
            easing: isArray ? "linear" : easing,
            fill: "both",
            iterations: repeat + 1,
            direction: repeatType === "reverse" ? "alternate" : "normal",
            pseudoElement
        },
        isArray ? easing : undefined
    ];
}
/**
 * Without a subject to read, the origin is the value's own, as the
 * default keyframe resolver reads it, without making one. A value without
 * one is set to its target, which its subscribers are told of.
 */ function resolveNow(target, value) {
    const keyframes = [
        ...target
    ];
    if (keyframes[0] === null) {
        const current = value.get();
        keyframes[0] = current ?? keyframes[keyframes.length - 1];
        current === undefined && value.set(keyframes[0]);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$fill$2d$wildcards$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fillWildcards"])(keyframes);
    return keyframes;
}
/**
 * A spring from rest follows the same curve over any distance. Only when
 * it's near and slow enough to stop depends on how far it moves. So it's
 * made into an easing over the distance the value moves, which the values
 * of a call that move as far, with the same spring, share. An element's
 * transforms then compose into two keyframes rather than many sampled
 * ones, which the browser parses slowly.
 */ function shareSpring(options, springs) {
    const { keyframes: keyframes$1 } = options;
    const distance = Math.abs(parseFloat(keyframes$1[1]) - parseFloat(keyframes$1[0])) || 100;
    const curve = [
        options.stiffness,
        options.damping,
        options.mass,
        options.duration,
        options.bounce,
        options.visualDuration,
        options.restDelta,
        options.restSpeed
    ] + "";
    const id = curve + distance;
    if (!springs[id]) {
        const easing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$create$2d$generator$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGeneratorEasing"])(options, distance, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"]);
        springs[id] = {
            ease: easing.ease,
            duration: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(easing.duration),
            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"],
            curve
        };
    }
    Object.assign(options, springs[id]);
}
function resolve(track, parent, value, element, springs) {
    const { options } = track;
    const onResolved = (keyframes$1, finalKeyframe)=>{
        const { name, type, velocity, delay } = options;
        /**
         * A value that can't animate between these keyframes is set to
         * its target.
         */ const canAnimateValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$can$2d$animate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canAnimate"])(keyframes$1, name, type, velocity);
        if (!canAnimateValue) {
            if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].instantAnimations || !delay) {
                track.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFinalKeyframe"])(keyframes$1, options, finalKeyframe));
            }
            keyframes$1[0] = keyframes$1[keyframes$1.length - 1];
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$make$2d$animation$2d$instant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeAnimationInstant"])(options);
            options.repeat = 0;
        }
        options.finalKeyframe = finalKeyframe;
        options.keyframes = keyframes$1;
        springs && canAnimateValue && shareSpring(options, springs);
        if (canAnimateValue && !track.isTransform && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$supports$2f$waapi$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsBrowserAnimation"])(options)) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$replace$2d$transition$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceTransitionType"])(options);
            const { plan } = track;
            const timing = options.type === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"] ? plan.waapi ?? (plan.waapi = waapiTiming(options, plan.base.ease)) : waapiTiming(options, plan.base.ease);
            if (track.isStopped || parent.isStopped) return;
            if (timing) {
                try {
                    return parent.pool(track, value.owner.current, timing);
                } catch  {}
            }
        }
        track.init();
    };
    const KeyframeResolver$1 = element && (element.KeyframeResolver || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KeyframeResolver"]);
    if (KeyframeResolver$1) {
        const resolver = new KeyframeResolver$1(options.keyframes, onResolved, options.name, value, element);
        track.resolver = resolver;
        resolver.scheduleResolve();
    } else {
        onResolved(resolveNow(options.keyframes, value));
    }
}
/**
 * Start a value's animation on the call's shared animation, or on an animation of its
 * own when it can't share it.
 */ const startValueAnimation = (ref, name, value, target, transition, element, composes, /**
 * It carries on from an optimised appear animation, so it's never
 * set straight to its target, and reads its origin from its value
 * rather than the element.
 */ isHandoff)=>(onComplete)=>{
        const valueTransition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$get$2d$value$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueTransition"])(transition, name) || {};
        const keyframes = Array.isArray(target) ? target : [
            null,
            target
        ];
        const plan = getPlan(ref, name, valueTransition, keyframes, element);
        const { base } = plan;
        /**
     * Delay inherits from the root transition, unlike the rest.
     */ const delay = plan.isSkipped ? 0 : -((transition.elapsed || 0) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(valueTransition.delay || transition.delay || 0));
        /**
     * Support deprecated way to set initial value. Prefer keyframe
     * syntax.
     */ if (base.from !== undefined) keyframes[0] = base.from;
        /**
     * Set straight to the target, without an animation.
     */ if ((plan.isSkipped || plan.isInstant && !delay) && !isHandoff && value.get() !== undefined) {
            const finalKeyframe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$get$2d$final$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFinalKeyframe"])(keyframes, valueTransition);
            if (finalKeyframe !== undefined) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(()=>{
                    value.set(finalKeyframe);
                    valueTransition.onUpdate?.(finalKeyframe);
                    onComplete();
                    valueTransition.onComplete?.();
                });
                return;
            }
        }
        const velocity = "velocity" in valueTransition ? valueTransition.velocity : value.getVelocity();
        /**
     * Transforms and other compositor values on an HTML element join
     * its group, which plays them in one WAAPI animation.
     */ const isTransform = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canGroupValue"])(name, value, composes);
        ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$notify$2d$inspector$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInspected"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$playback$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportPlayback"])();
        const parent = ref.animation || (ref.animation = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MultiValueAnimation"](base.driver));
        const parentOptions = parent.options;
        if (base.autoplay === false) parentOptions.autoplay = false;
        parentOptions.startTime ?? (parentOptions.startTime = base.startTime);
        /**
     * Then, or if it must start now, its origin is its value's.
     */ if (isHandoff || base.isSync) element = undefined;
        const options = {
            ...base,
            element,
            ease: isTransform ? base.ease : planEase(plan),
            keyframes,
            times: valueTransition.times,
            delay,
            velocity,
            motionValue: value
        };
        /**
     * A spring from rest is made into an easing once its keyframes
     * are read.
     */ const { type } = options;
        const springs = isTransform && (type === "spring" || type === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"]) && !velocity && (ref.springs || (ref.springs = {}));
        const track = parent.add(options, value, plan, onComplete);
        track.isTransform = isTransform;
        resolve(track, parent, value, element, springs);
        return track;
    };
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/drivers/frame.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "frameloopDriver",
    ()=>frameloopDriver
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
const frameloopDriver = (update)=>{
    const passTimestamp = ({ timestamp })=>update(timestamp);
    return {
        start: (keepAlive = true)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(passTimestamp, keepAlive),
        stop: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(passTimestamp),
        /**
         * If we're processing this frame we can use the
         * framelocked timestamp to keep things in sync.
         */ now: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].isProcessing ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].timestamp : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now()
    };
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "inertia",
    ()=>inertia
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/spring.mjs [app-client] (ecmascript)");
;
function inertia({ keyframes, velocity = 0.0, power = 0.8, timeConstant = 325, bounceDamping = 10, bounceStiffness = 500, modifyTarget, min, max, restDelta = 0.5, restSpeed }) {
    const origin = keyframes[0];
    const state = {
        done: false,
        value: origin
    };
    const isOutOfBounds = (v)=>v < min || v > max;
    const nearestBoundary = (v)=>{
        if (min === undefined) return max;
        if (max === undefined) return min;
        return Math.abs(min - v) < Math.abs(max - v) ? min : max;
    };
    let amplitude = power * velocity;
    const ideal = origin + amplitude;
    const target = modifyTarget ? modifyTarget(ideal) : ideal;
    /**
     * If the target has changed we need to re-calculate the amplitude, otherwise
     * the animation will start from the wrong position.
     */ if (target !== ideal) amplitude = target - origin;
    const calcDelta = (t)=>-amplitude * Math.exp(-t / timeConstant);
    const applyFriction = (t)=>{
        const delta = calcDelta(t);
        state.done = Math.abs(delta) <= restDelta;
        // target + delta can be off from origin by a float error at t = 0
        state.value = state.done ? target : t ? target + delta : origin;
    };
    /**
     * Ideally this would resolve for t in a stateless way, we could
     * do that by always precalculating the animation but as we know
     * this will be done anyway we can assume that spring will
     * be discovered during that.
     */ let timeReachedBoundary;
    let spring$1;
    const checkCatchBoundary = (t)=>{
        if (!isOutOfBounds(state.value)) return;
        timeReachedBoundary = t;
        spring$1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])({
            keyframes: [
                state.value,
                nearestBoundary(state.value)
            ],
            /**
             * The friction curve is target + calcDelta(t), so its exact
             * derivative is -calcDelta(t) / timeConstant in units/ms,
             * converted here to the units/second expected by spring.
             */ velocity: -calcDelta(t) / timeConstant * 1000,
            damping: bounceDamping,
            stiffness: bounceStiffness,
            restDelta,
            restSpeed
        });
    };
    checkCatchBoundary(0);
    return {
        calculatedDuration: null,
        next: (t)=>{
            /**
             * We need to resolve the friction to figure out if we need a
             * spring but we don't want to do this twice per frame. So here
             * we flag if we updated for this frame and later if we did
             * we can skip doing it again.
             */ let hasUpdatedFrame = false;
            if (!spring$1 && timeReachedBoundary === undefined) {
                hasUpdatedFrame = true;
                applyFriction(t);
                checkCatchBoundary(t);
            }
            /**
             * If we have a spring and the provided t is beyond the moment the friction
             * animation crossed the min/max boundary, use the spring.
             */ if (timeReachedBoundary !== undefined && t >= timeReachedBoundary) {
                return spring$1.next(t - timeReachedBoundary);
            } else {
                !hasUpdatedFrame && applyFriction(t);
                return state;
            }
        }
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defaultEasing",
    ()=>defaultEasing,
    "keyframes",
    ()=>keyframes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/ease.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/map.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$interpolate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/interpolate.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$default$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs [app-client] (ecmascript)");
;
;
;
;
;
function defaultEasing(values, easing) {
    return values.map(()=>easing || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeInOut"]).splice(0, values.length - 1);
}
function keyframes({ duration = 300, keyframes: keyframeValues, times, ease = "easeInOut", mixer: transitionMixer }) {
    /**
     * A mixer only blends values that aren't numbers. Numbers blend as
     * usual, as they do in springs, and so do the progress animations
     * behind layout and path animations, which take the same transition.
     */ const customMixer = typeof keyframeValues[0] === "number" ? undefined : transitionMixer;
    /**
     * Easing functions can be externally defined as strings. Here we convert them
     * into actual functions.
     */ const easingFunctions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isEasingArray"])(ease) ? ease.map(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easingDefinitionToFunction"]) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easingDefinitionToFunction"])(ease) || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeInOut"];
    /**
     * This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
     * to reduce GC during animation.
     */ const state = {
        done: false,
        value: keyframeValues[0]
    };
    /**
     * Two keyframes, or keyframes that hold, move once, then hold, as each
     * value of a sequence does, ease and mix only the pair that moves.
     */ let span = -1;
    if (!customMixer) {
        for(let i = 1; i < keyframeValues.length; i++){
            if (keyframeValues[i] !== keyframeValues[i - 1]) {
                if (span >= 0) {
                    span = -2;
                    break;
                }
                span = i - 1;
            }
        }
    }
    /**
     * Only use the provided offsets if they're the correct length
     * TODO Maybe we should warn here if there's a length mismatch
     */ const offsets = times && times.length === keyframeValues.length ? times : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$default$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultOffset"])(keyframeValues);
    if (span >= 0) {
        const from = offsets[span] * duration;
        const to = offsets[span + 1] * duration;
        const origin = keyframeValues[span];
        const target = keyframeValues[span + 1];
        const ease = Array.isArray(easingFunctions) ? easingFunctions[span] : easingFunctions;
        const mixer = (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].mix || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(origin, target);
        const last = keyframeValues.length - 2;
        return {
            calculatedDuration: duration,
            next: (t)=>{
                /**
                 * Held keyframes either side of the move are mixed as
                 * interpolate() mixes them, so colours keep its format.
                 */ state.value = span && t < from ? mixer(0) : span < last && (t >= to || !duration) ? typeof target === "number" ? target : mixer(1) : mixer(ease(t >= to || !duration ? 1 : t <= from ? 0 : (t - from) / (to - from)));
                state.done = t >= duration;
                return state;
            }
        };
    }
    /**
     * Create a times array based on the provided 0-1 offsets
     */ const absoluteTimes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["convertOffsetToTimes"])(offsets, duration);
    const mapTimeToKeyframe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$interpolate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["interpolate"])(absoluteTimes, keyframeValues, {
        ease: Array.isArray(easingFunctions) ? easingFunctions : defaultEasing(keyframeValues, easingFunctions),
        mixer: customMixer
    });
    return {
        calculatedDuration: duration,
        next: (t)=>{
            state.value = mapTimeToKeyframe(t);
            state.done = t >= duration;
            return state;
        }
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/spring.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSpringOptions",
    ()=>getSpringOptions,
    "spring",
    ()=>spring
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$create$2d$generator$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs [app-client] (ecmascript)");
;
;
;
;
// Default spring physics
const defaultStiffness = 100;
const defaultDamping = 10;
const defaultMass = 1.0;
// Default duration/bounce-based options
const defaultDuration = 800; // in ms
const defaultBounce = 0.3;
const defaultVisualDuration = 0.3; // in seconds
// Rest thresholds
const restSpeedGranular = 0.01;
const restSpeedDefault = 2;
const restDeltaGranular = 0.005;
const restDeltaDefault = 0.5;
// Limits
const minDuration = 0.01; // in seconds
const maxDuration = 10.0; // in seconds
const minDamping = 0.05;
/**
 * Maps bounce to a damping ratio as SwiftUI does: 0 is critically damped, and
 * it approaches undamped towards 1 and infinitely overdamped towards -1. Both
 * ends are limited so the spring still moves and settles.
 */ const bounceToDampingRatio = (bounce)=>bounce < 0 ? 1 / Math.max(1 + bounce, minDamping) : Math.max(1 - bounce, minDamping);
/**
 * Scales an overdamped spring's undamped frequency so that, at its defining
 * time, it has as far left to go as the critically damped spring that's
 * criticalFreqTime radians in by then. A negative bounce then changes the
 * shape of the curve, not when it arrives. 1 at a damping ratio of 1, so
 * there's no jump at a bounce of 0.
 *
 * Solved by Newton on the remaining distance (times fast - slow), which is
 * convex from criticalFreqTime onwards. criticalFreqTime is always below the
 * answer, so it converges from below without overshooting.
 */ function overdampedFreqScale(dampingRatio, criticalFreqTime) {
    if (!(dampingRatio > 1)) return 1;
    const root = Math.sqrt(dampingRatio * dampingRatio - 1);
    const slow = dampingRatio - root;
    const fast = dampingRatio + root;
    const target = 2 * root * Math.exp(-criticalFreqTime) * (1 + criticalFreqTime);
    return approximateRoot((freqTime)=>fast * Math.exp(-slow * freqTime) - slow * Math.exp(-fast * freqTime) - target, (freqTime)=>Math.exp(-fast * freqTime) - Math.exp(-slow * freqTime), criticalFreqTime) / criticalFreqTime;
}
function calcAngularFreq(undampedFreq, dampingRatio) {
    return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
}
const rootIterations = 12;
function approximateRoot(envelope, derivative, initialGuess) {
    let result = initialGuess;
    for(let i = 1; i < rootIterations; i++){
        result = result - envelope(result) / derivative(result);
    }
    return result;
}
/**
 * This is ported from the Framer implementation of duration-based spring resolution.
 */ const safeMin = 0.001;
/**
 * Assumes zero initial velocity and the default mass: duration springs start
 * from rest so they end exactly at their duration. Only resolves without
 * valid physics. Returns NaN physics when the root search doesn't converge.
 */ function findSpring({ duration = defaultDuration, bounce = defaultBounce }) {
    let envelope;
    let derivative;
    ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warning"])(duration <= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    const dampingRatio = bounceToDampingRatio(bounce);
    duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(minDuration, maxDuration, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(duration));
    if (dampingRatio < 1) {
        /**
         * Underdamped spring
         */ envelope = (undampedFreq)=>{
            const exponentialDecay = undampedFreq * dampingRatio;
            const delta = exponentialDecay * duration;
            const b = calcAngularFreq(undampedFreq, dampingRatio);
            const c = Math.exp(-delta);
            return safeMin - exponentialDecay / b * c;
        };
        derivative = (undampedFreq)=>{
            const exponentialDecay = undampedFreq * dampingRatio;
            const delta = exponentialDecay * duration;
            const e = dampingRatio * dampingRatio * undampedFreq * undampedFreq * duration;
            const f = Math.exp(-delta);
            const g = calcAngularFreq(undampedFreq * undampedFreq, dampingRatio);
            const factor = -envelope(undampedFreq) + safeMin > 0 ? -1 : 1;
            return factor * -e * f / g;
        };
    } else {
        /**
         * Critically-damped spring. Overdamped springs reuse this root,
         * scaled below.
         */ envelope = (undampedFreq)=>{
            const a = Math.exp(-undampedFreq * duration);
            const b = undampedFreq * duration + 1;
            return -safeMin + a * b;
        };
        derivative = (undampedFreq)=>{
            const a = Math.exp(-undampedFreq * duration);
            const b = -undampedFreq * (duration * duration);
            return a * b;
        };
    }
    const initialGuess = 5 / duration;
    const criticalFreq = approximateRoot(envelope, derivative, initialGuess);
    const undampedFreq = criticalFreq * overdampedFreqScale(dampingRatio, criticalFreq * duration);
    const stiffness = undampedFreq * undampedFreq;
    return {
        stiffness,
        damping: dampingRatio * 2 * Math.sqrt(stiffness),
        duration: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(duration)
    };
}
/**
 * Spring physics must be finite. stiffness and mass are also divisors so must
 * be positive, whereas a damping of 0 is a valid, perpetually oscillating
 * spring. Relational rather than Number.isFinite so numeric strings still
 * coerce.
 */ const isValidPhysics = (value, canBeZero)=>(canBeZero ? value >= 0 : value > 0) && value < Infinity;
/**
 * Returns value if it's usable spring physics, otherwise undefined so callers
 * fall back to the default. An explicit `undefined`, e.g. from a forwarded
 * optional prop, must fall back too. Invalid physics would otherwise resolve
 * to NaN spring values that never report done.
 */ function resolvePhysics(value, canBeZero) {
    if (isValidPhysics(value, canBeZero)) return value;
    if ("TURBOPACK compile-time truthy", 1) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warning"])(value === undefined || value === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
    }
    return undefined;
}
function getSpringOptions(options) {
    /**
     * Resolve physics before choosing between physics- and duration-based
     * resolution, so an invalid stiffness doesn't also silently discard a
     * valid duration/bounce.
     */ const validStiffness = resolvePhysics(options.stiffness);
    const validDamping = resolvePhysics(options.damping, true);
    const validMass = resolvePhysics(options.mass);
    const springOptions = {
        ...options,
        stiffness: validStiffness ?? defaultStiffness,
        damping: validDamping ?? defaultDamping,
        mass: validMass ?? defaultMass,
        isResolvedFromDuration: false,
        // stiffness/damping/mass overrides duration/bounce
        isTimeDefined: (validStiffness ?? validDamping ?? validMass) === undefined && (options.duration !== undefined || options.bounce !== undefined)
    };
    if (springOptions.isTimeDefined) {
        if (options.visualDuration) {
            const dampingRatio = bounceToDampingRatio(options.bounce || 0);
            const root = 2 * Math.PI / (options.visualDuration * 1.2) * overdampedFreqScale(dampingRatio, 2 * Math.PI / 1.2);
            springOptions.stiffness = root * root;
            springOptions.damping = 2 * dampingRatio * Math.sqrt(springOptions.stiffness);
        } else {
            Object.assign(springOptions, findSpring(springOptions));
            springOptions.isResolvedFromDuration = true;
        }
        /**
         * Time options can degenerate: a NaN bounce gives a NaN damping, an
         * infinite visualDuration a 0 stiffness, and findSpring NaN for both
         * when it doesn't converge. Replace the two together, so the
         * relationship duration resolution establishes between them is never
         * left half-overwritten.
         */ if (!isValidPhysics(springOptions.stiffness) || !isValidPhysics(springOptions.damping, true)) {
            springOptions.stiffness = defaultStiffness;
            springOptions.damping = defaultDamping;
        }
    }
    return springOptions;
}
function springGenerator(optionsOrVisualDuration = defaultVisualDuration, bounce = defaultBounce) {
    const options = typeof optionsOrVisualDuration !== "object" ? {
        visualDuration: optionsOrVisualDuration,
        keyframes: [
            0,
            1
        ],
        bounce
    } : optionsOrVisualDuration;
    const origin = options.keyframes[0];
    const target = options.keyframes[options.keyframes.length - 1];
    /**
     * This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
     * to reduce GC during animation.
     */ const state = {
        done: false,
        value: origin
    };
    const { stiffness, damping, mass, duration, isResolvedFromDuration, isTimeDefined } = getSpringOptions(options);
    /**
     * A duration spring must end exactly at its duration, and it's settled
     * from rest by then. Inherited velocity could leave it still moving, so
     * it starts from rest. Every other spring, visualDuration included, ends
     * when it comes to rest, so inherits velocity as its initial condition.
     */ const inheritVelocity = (velocity)=>isResolvedFromDuration ? 0 : -(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(velocity);
    const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
    const undampedAngularFreq = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(Math.sqrt(stiffness / mass));
    const decay = dampingRatio * undampedAngularFreq;
    /**
     * Everything that changes when the spring is retargeted: written by
     * retarget() and update(), read by the resolvers. Grouped on one object,
     * like the coefficients (c) below. Writing doubles to object fields
     * measured marginally faster than to captured let variables in optimised
     * code; neither allocates, so this is a grouping choice, not a GC one.
     */ const s = {
        target,
        delta: target - origin,
        velocity: inheritVelocity(options.velocity) || 0,
        restSpeed: 0,
        restDelta: 0
    };
    /**
     * If we're working on a granular scale, use smaller defaults for determining
     * when the spring is finished.
     *
     * These defaults have been selected empirically based on what strikes a good
     * ratio between feeling good and finishing as soon as changes are imperceptible.
     */ const setRestThresholds = ()=>{
        const isGranularScale = Math.abs(s.delta) < 5;
        s.restSpeed = options.restSpeed || (isGranularScale ? restSpeedGranular : restSpeedDefault);
        s.restDelta = options.restDelta || (isGranularScale ? restDeltaGranular : restDeltaDefault);
    };
    setRestThresholds();
    let resolveSpring;
    let resolveVelocity;
    /**
     * Derives the coefficients that depend on origin, target and initial
     * velocity. Called once now and again whenever the spring is retargeted.
     */ let update;
    if (dampingRatio < 1) {
        const angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
        /**
         * A is the position coefficient, sinC/cosC the coefficients of the
         * analytical derivative (px/ms). The exp/sin/cos terms depend only
         * on t, so they're memoized by t independently of the target: a
         * spring retargeted every frame samples the same t each frame and
         * skips the transcendentals entirely.
         */ const c = {
            A: 0,
            sinC: 0,
            cosC: 0,
            t: -1,
            env: 0,
            sin: 0,
            cos: 0
        };
        update = ()=>{
            c.A = (s.velocity + decay * s.delta) / angularFreq;
            c.sinC = decay * c.A + s.delta * angularFreq;
            c.cosC = decay * s.delta - c.A * angularFreq;
        };
        const sample = (t)=>{
            if (t !== c.t) {
                c.t = t;
                c.env = Math.exp(-decay * t);
                c.sin = Math.sin(angularFreq * t);
                c.cos = Math.cos(angularFreq * t);
            }
        };
        // Underdamped spring
        resolveSpring = (t)=>{
            sample(t);
            return s.target - c.env * (c.A * c.sin + s.delta * c.cos);
        };
        resolveVelocity = (t)=>{
            sample(t);
            return c.env * (c.sinC * c.sin + c.cosC * c.cos);
        };
    } else if (dampingRatio === 1) {
        const c = {
            C: 0
        };
        update = ()=>{
            c.C = s.velocity + undampedAngularFreq * s.delta;
        };
        // Critically damped spring
        resolveSpring = (t)=>s.target - Math.exp(-undampedAngularFreq * t) * (s.delta + c.C * t);
        // Analytical derivative of critically damped spring (px/ms)
        resolveVelocity = (t)=>Math.exp(-undampedAngularFreq * t) * (undampedAngularFreq * c.C * t - s.velocity);
    } else {
        /**
         * Overdamped spring: the sum of a slow and a fast decaying
         * exponential, so no term can overflow however heavily it's damped.
         */ const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
        const slow = decay - dampedAngularFreq;
        const fast = decay + dampedAngularFreq;
        /**
         * Physics-defined springs keep a non-physical limit: once
         * dampedAngularFreq * t passes 300, both terms decay at the damping
         * rate. Heavily overdamped drag springs (dragElastic: 0,
         * dragTransition) rely on this to settle almost at once rather than
         * creep at stiffness / damping. It only applies when reached within
         * 300ms (a dampedAngularFreq of 1 rad/ms), so it reads as a stiff
         * spring snapping into place: any later and it cuts off a slow spring
         * that's visibly still moving (#1207). Negative bounce needs the
         * exact curve, so time-defined springs are exempt.
         */ const limit = dampedAngularFreq < 1 || isTimeDefined ? Infinity : 300 / dampedAngularFreq;
        const decayAt = (rate, t)=>Math.exp(t > limit ? (decay - rate) * limit - decay * t : -rate * t);
        const c = {
            S: 0,
            F: 0
        };
        update = ()=>{
            const P = (s.velocity + decay * s.delta) / dampedAngularFreq;
            c.S = (s.delta + P) / 2;
            c.F = (s.delta - P) / 2;
        };
        resolveSpring = (t)=>s.target - c.S * decayAt(slow, t) - c.F * decayAt(fast, t);
        // Analytical derivative of overdamped spring (px/ms)
        resolveVelocity = (t)=>slow * c.S * decayAt(slow, t) + fast * c.F * decayAt(fast, t);
    }
    update();
    const calculatedDuration = isResolvedFromDuration ? duration || null : null;
    const generator = {
        calculatedDuration,
        /**
         * Aim the spring at a new target from its current position and
         * velocity, reusing the resolved physics and closures.
         */ retarget: (keyframes, newVelocity)=>{
            s.target = keyframes[keyframes.length - 1];
            s.delta = s.target - keyframes[0];
            s.velocity = inheritVelocity(newVelocity);
            // Default thresholds depend on the scale of the new delta
            if (!(options.restSpeed && options.restDelta)) setRestThresholds();
            // Invalidate any duration lazily cached by JSAnimation
            generator.calculatedDuration = calculatedDuration;
            state.done = false;
            update();
        },
        velocity: (t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(resolveVelocity(t)),
        next: (t)=>{
            const current = resolveSpring(t);
            if (!isResolvedFromDuration) {
                const currentVelocity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(resolveVelocity(t));
                state.done = Math.abs(currentVelocity) <= s.restSpeed && Math.abs(s.target - current) <= s.restDelta;
            } else {
                state.done = t >= duration;
            }
            state.value = state.done ? s.target : current;
            return state;
        },
        toString: ()=>{
            const easingDuration = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcGeneratorDuration"])(generator), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maxGeneratorDuration"]);
            const easing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateLinearEasing"])((progress)=>generator.next(easingDuration * progress).value, easingDuration, 30);
            return easingDuration + "ms " + easing;
        }
    };
    return generator;
}
const spring = /* @__PURE__ */ Object.assign(springGenerator, {
    applyToOptions: (options)=>{
        const generatorOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$create$2d$generator$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGeneratorEasing"])(options, 100, springGenerator);
        options.ease = generatorOptions.ease;
        options.duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(generatorOptions.duration);
        options.type = "keyframes";
        return options;
    }
});
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calcGeneratorDuration",
    ()=>calcGeneratorDuration,
    "maxGeneratorDuration",
    ()=>maxGeneratorDuration
]);
/**
 * Implement a practical max duration for keyframe generation
 * to prevent infinite loops
 */ const maxGeneratorDuration = 20000;
function calcGeneratorDuration(generator, timeStep = 50, maxDuration = maxGeneratorDuration, keyframes) {
    let duration = 0;
    let state = generator.next(duration);
    keyframes?.push(state.value);
    while(!state.done && duration < maxDuration){
        duration += timeStep;
        state = generator.next(duration);
        keyframes?.push(state.value);
    }
    return duration >= maxDuration ? Infinity : duration;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createGeneratorEasing",
    ()=>createGeneratorEasing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs [app-client] (ecmascript)");
;
;
/**
 * Create a progress => progress easing function from a generator.
 */ function createGeneratorEasing(options, scale = 100, createGenerator) {
    /**
     * The easing is generated over 0 - scale, but velocity is in the
     * value's own units, so scale it to match. Otherwise an interrupted
     * spring hands off the wrong speed, or direction. Keyframes with
     * units (colours, filters, mixed units) give NaN, which is falsy,
     * so their velocity passes through unscaled.
     */ const { keyframes: k, velocity: v } = options;
    const delta = k && k[k.length - 1] - k[0];
    const generator = createGenerator({
        ...options,
        velocity: v && delta ? v * scale / delta : v,
        keyframes: [
            0,
            scale
        ]
    });
    const duration = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcGeneratorDuration"])(generator), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maxGeneratorDuration"]);
    return {
        type: "keyframes",
        ease: (progress)=>{
            return generator.next(duration * progress).value / scale;
        },
        duration: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(duration)
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isGenerator",
    ()=>isGenerator
]);
function isGenerator(type) {
    return typeof type === "function" && "applyToOptions" in type;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "animateTarget",
    ()=>animateTarget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$get$2d$value$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$position$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-position.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$setters$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/setters.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$will$2d$change$2f$add$2d$will$2d$change$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$optimized$2d$appear$2f$get$2d$appear$2d$id$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$animate$2f$multi$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const isBrowser = typeof window !== "undefined";
/**
 * Decide whether we should block this animation. Previously, we achieved this
 * just by checking whether the key was listed in protectedKeys, but this
 * posed problems if an animation was triggered by afterChildren and protectedKeys
 * had been set to true in the meantime.
 */ function shouldBlockAnimation({ protectedKeys, needsAnimating }, key) {
    const shouldBlock = key in protectedKeys && !needsAnimating[key];
    needsAnimating[key] = false;
    return shouldBlock;
}
function animateTarget(visualElement, targetAndTransition, { delay = 0, transitionOverride, type } = {}) {
    let { transition, transitionEnd, ...target } = targetAndTransition;
    const defaultTransition = visualElement.getDefaultTransition();
    transition = transition ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveTransition"])(transition, defaultTransition) : defaultTransition;
    const reduceMotion = transition?.reduceMotion;
    const skipAnimations = transition?.skipAnimations;
    if (transitionOverride) transition = transitionOverride;
    const animations = [];
    /**
     * The values of this call share one clock. Those that carry on from
     * an optimised appear animation started when it did, so share another.
     */ const ref = {};
    const handoffRef = {};
    const animationTypeState = type && visualElement.animationState?.getState()[type];
    const path = transition?.path;
    if (path) {
        // path mutates `target` to claim x/y; loop below skips them.
        path.animateValues ? path.animateValues((key)=>visualElement.getValue(key, visualElement.latestValues[key] ?? 0), target, transition, delay, animations) : path.animateVisualElement?.(visualElement, target, transition, delay, animations);
    }
    for(const key in target){
        const value = visualElement.getValue(key, visualElement.latestValues[key] ?? null);
        const valueTarget = target[key];
        if (valueTarget === undefined || animationTypeState && shouldBlockAnimation(animationTypeState, key)) {
            continue;
        }
        const valueTransition = {
            delay,
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$get$2d$value$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueTransition"])(animationTypeState?.out[key] || transition, key)
        };
        if (skipAnimations) valueTransition.skipAnimations = true;
        /**
         * If the value is already at the defined target, skip the animation.
         * We still re-assert the value via frame.update to take precedence
         * over any stale transitionEnd callbacks from previous animations.
         */ const currentValue = value.get();
        if (currentValue !== undefined && !value.isAnimating() && !Array.isArray(valueTarget) && valueTarget === currentValue && !valueTransition.velocity) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(()=>value.set(valueTarget));
            continue;
        }
        /**
         * If this is the first time a value is being animated, check
         * to see if we're handling off from an existing animation.
         */ let isHandoff = false;
        if (isBrowser && window.MotionHandoffAnimation) {
            const appearId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$optimized$2d$appear$2f$get$2d$appear$2d$id$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOptimisedAppearId"])(visualElement);
            if (appearId) {
                const startTime = window.MotionHandoffAnimation(appearId, key, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"]);
                if (startTime !== null) {
                    valueTransition.startTime = startTime;
                    isHandoff = true;
                }
            }
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$will$2d$change$2f$add$2d$will$2d$change$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addValueToWillChange"])(visualElement, key);
        const shouldReduceMotion = reduceMotion ?? visualElement.shouldReduceMotion;
        value.run((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$animate$2f$multi$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startValueAnimation"])(isHandoff ? handoffRef : ref, key, value, valueTarget, shouldReduceMotion && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$position$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionalKeys"].has(key) ? {
            type: false
        } : valueTransition, visualElement, false, isHandoff));
        const animation = value.animation;
        if (animation) {
            animations.push(animation);
        }
    }
    ref.animation?.start();
    handoffRef.animation?.start();
    if (transitionEnd) {
        const applyTransitionEnd = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$setters$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTarget"])(visualElement, transitionEnd));
        if (animations.length) {
            Promise.all(animations).then(applyTransitionEnd);
        } else {
            applyTransitionEnd();
        }
    }
    return animations;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "animateVariant",
    ()=>animateVariant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$calc$2d$child$2d$stagger$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs [app-client] (ecmascript)");
;
;
;
function animateVariant(visualElement, variant, options = {}) {
    const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(visualElement, variant, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTypeCustom"])(visualElement, options.type));
    const transition = options.transitionOverride || (resolved?.transition ?? (visualElement.getDefaultTransition() || {}));
    const getAnimation = ()=>Promise.all(resolved ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateTarget"])(visualElement, resolved, options) : []);
    const getChildAnimations = (delay = 0)=>{
        const { variantChildren } = visualElement;
        const { delayChildren = 0, staggerChildren, staggerDirection } = transition;
        const animations = [];
        /**
         * The children's document order, sorted once for all of them, and
         * only if a delay depends on it.
         */ const order = variantChildren && (typeof delayChildren === "function" || staggerChildren) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$calc$2d$child$2d$stagger$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getChildOrder"])(variantChildren);
        variantChildren?.forEach((child)=>{
            child.notify("AnimationStart", variant);
            animations.push(animateVariant(child, variant, {
                ...options,
                delay: delay + (typeof delayChildren === "function" ? 0 : delayChildren) + (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$calc$2d$child$2d$stagger$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcChildStagger"])(variantChildren, child, delayChildren, staggerChildren, staggerDirection, order || undefined)
            }).then(()=>child.notify("AnimationComplete", variant)));
        });
        return Promise.all(animations);
    };
    /**
     * when: "beforeChildren" | "afterChildren" runs this element's animation
     * and its children's in sequence.
     */ const { when } = transition;
    return when ? when === "beforeChildren" ? getAnimation().then(()=>getChildAnimations()) : getChildAnimations().then(getAnimation) : Promise.all([
        getAnimation(),
        getChildAnimations(options.delay)
    ]);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "animateVisualElement",
    ()=>animateVisualElement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$variant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs [app-client] (ecmascript)");
;
;
;
function animateVisualElement(visualElement, definition, options = {}) {
    visualElement.notify("AnimationStart", definition);
    const animation = Array.isArray(definition) ? Promise.all(definition.map((variant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$variant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateVariant"])(visualElement, variant, options))) : typeof definition === "string" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$variant$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateVariant"])(visualElement, definition, options) : Promise.all((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateTarget"])(visualElement, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(visualElement, definition, options.custom), options));
    return animation.then(()=>{
        visualElement.notify("AnimationComplete", definition);
    });
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DOMKeyframesResolver",
    ()=>DOMKeyframesResolver
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$position$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-position.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$dimensions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/dimensions.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$css$2d$variables$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$is$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$make$2d$none$2d$animatable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
class DOMKeyframesResolver extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KeyframeResolver"] {
    /**
     * Passes isAsync to the base constructor rather than setting it as a
     * class field, which would compile to a constructor that spreads
     * `arguments` into super(). That spread is slow in the interpreter,
     * and animate() constructs one resolver per value.
     */ constructor(unresolvedKeyframes, onComplete, name, motionValue, element){
        super(unresolvedKeyframes, onComplete, name, motionValue, element, true);
    }
    /**
     * Keyframes that don't need reading from the DOM, or measuring,
     * resolve straight away rather than in the frame loop's batched read.
     */ scheduleResolve() {
        if (this.canReadNow()) {
            this.readKeyframes();
            if (!this.needsMeasurement) return this.complete();
        }
        super.scheduleResolve();
    }
    canReadNow() {
        const { unresolvedKeyframes, element, motionValue } = this;
        const origin = unresolvedKeyframes[0] ?? motionValue?.get();
        if (!element?.current || origin === undefined) return false;
        for(let i = 0; i < unresolvedKeyframes.length; i++){
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["containsCSSVariable"])(i ? unresolvedKeyframes[i] : origin)) {
                return false;
            }
        }
        return true;
    }
    readKeyframes() {
        const { unresolvedKeyframes, element, name } = this;
        if (!element?.current) return;
        super.readKeyframes();
        /**
         * If any keyframe is a CSS variable, we need to find its value by sampling the element
         */ for(let i = 0; i < unresolvedKeyframes.length; i++){
            let keyframe = unresolvedKeyframes[i];
            if (typeof keyframe === "string") {
                keyframe = keyframe.trim();
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableToken"])(keyframe)) {
                    const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$css$2d$variables$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVariableValue"])(keyframe, element.current);
                    if (resolved !== undefined) {
                        unresolvedKeyframes[i] = resolved;
                    }
                    if (i === unresolvedKeyframes.length - 1) {
                        this.finalKeyframe = keyframe;
                    }
                }
            }
        }
        /**
         * Resolve "none" values. We do this potentially twice - once before and once after measuring keyframes.
         * This could be seen as inefficient but it's a trade-off to avoid measurements in more situations, which
         * have a far bigger performance impact.
         */ this.resolveNoneKeyframes();
        /**
         * Check to see if unit type has changed. If so schedule jobs that will
         * temporarily set styles to the destination keyframes.
         * Skip if we have more than two keyframes or this isn't a positional value.
         * TODO: We can throw if there are multiple keyframes and the value type changes.
         */ if (!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$position$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionalKeys"].has(name) || unresolvedKeyframes.length !== 2) {
            return;
        }
        const [origin, target] = unresolvedKeyframes;
        // Two numbers share a unit, so skip the value type search.
        if (typeof origin === "number" && typeof target === "number") return;
        const originType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$dimensions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findDimensionValueType"])(origin);
        const targetType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$dimensions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findDimensionValueType"])(target);
        /**
         * If one keyframe contains embedded CSS variables (e.g. in calc()) and the other
         * doesn't, we need to measure to convert to pixels. This handles GitHub issue #3410.
         */ const originHasVar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["containsCSSVariable"])(origin);
        const targetHasVar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["containsCSSVariable"])(target);
        if (originHasVar !== targetHasVar && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionalValues"][name]) {
            this.needsMeasurement = true;
            return;
        }
        /**
         * Either we don't recognise these value types or we can animate between them.
         */ if (originType === targetType) return;
        /**
         * If both values are numbers or pixels, we can animate between them by
         * converting them to numbers.
         */ if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNumOrPxType"])(originType) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNumOrPxType"])(targetType)) {
            for(let i = 0; i < unresolvedKeyframes.length; i++){
                const value = unresolvedKeyframes[i];
                if (typeof value === "string") {
                    unresolvedKeyframes[i] = parseFloat(value);
                }
            }
        } else if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionalValues"][name]) {
            /**
             * Else, the only way to resolve this is by measuring the element.
             */ this.needsMeasurement = true;
        }
    }
    resolveNoneKeyframes() {
        const { unresolvedKeyframes, name } = this;
        const noneKeyframeIndexes = [];
        for(let i = 0; i < unresolvedKeyframes.length; i++){
            if (unresolvedKeyframes[i] === null || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$is$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNone"])(unresolvedKeyframes[i])) {
                noneKeyframeIndexes.push(i);
            }
        }
        if (noneKeyframeIndexes.length) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$make$2d$none$2d$animatable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeNoneKeyframesAnimatable"])(unresolvedKeyframes, noneKeyframeIndexes, name);
        }
    }
    measure() {
        const { element, name } = this;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionalValues"][name](window.getComputedStyle(element.current), ()=>element.measureViewportBox());
    }
    measureInitialState() {
        const { element, unresolvedKeyframes, name } = this;
        if (!element?.current) return;
        if (name === "height") this.suspendedScrollY = window.pageYOffset;
        this.measuredOrigin = this.measure();
        unresolvedKeyframes[0] = this.measuredOrigin;
        // Set final key frame to measure after next render
        const measureKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
        if (measureKeyframe !== undefined) {
            this.motionValue?.jump(measureKeyframe, false);
        }
    }
    measureEndState() {
        const { element, unresolvedKeyframes } = this;
        if (!element?.current) return;
        this.motionValue?.jump(this.measuredOrigin, false);
        const finalKeyframeIndex = unresolvedKeyframes.length - 1;
        const finalKeyframe = unresolvedKeyframes[finalKeyframeIndex];
        unresolvedKeyframes[finalKeyframeIndex] = this.measure();
        if (finalKeyframe !== null && this.finalKeyframe === undefined) {
            this.finalKeyframe = finalKeyframe;
        }
        this.resolveNoneKeyframes();
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KeyframeResolver",
    ()=>KeyframeResolver,
    "flushKeyframeResolvers",
    ()=>flushKeyframeResolvers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-numerical-string.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-zero-value-string.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$fill$2d$wildcards$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
const toResolve = new Set();
let isScheduled = false;
let anyNeedsMeasurement = false;
let isForced = false;
function measureAllKeyframes() {
    if (anyNeedsMeasurement) {
        const resolversToMeasure = [];
        const elementsToMeasure = new Set();
        const elementsToUntransform = new Set();
        toResolve.forEach((resolver)=>{
            if (!resolver.needsMeasurement) return;
            resolversToMeasure.push(resolver);
            elementsToMeasure.add(resolver.element);
            if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boxDependentValues"].has(resolver.name)) {
                elementsToUntransform.add(resolver.element);
            }
        });
        const transformsToRestore = new Map();
        /**
         * Write pass
         * Values measured from the bounding box need bounding box-changing
         * transforms removed first. Values read from computed style don't.
         */ elementsToUntransform.forEach((element)=>{
            const removedTransforms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$unit$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeNonTranslationalTransform"])(element);
            if (!removedTransforms.length) return;
            transformsToRestore.set(element, removedTransforms);
            element.render();
        });
        // Read
        resolversToMeasure.forEach((resolver)=>resolver.measureInitialState());
        // Write
        elementsToMeasure.forEach((element)=>{
            element.render();
            const restore = transformsToRestore.get(element);
            if (restore) {
                restore.forEach(([key, value])=>{
                    element.getValue(key)?.set(value);
                });
            }
        });
        // Read
        resolversToMeasure.forEach((resolver)=>resolver.measureEndState());
        // Write
        resolversToMeasure.forEach((resolver)=>{
            if (resolver.suspendedScrollY !== undefined) {
                window.scrollTo(0, resolver.suspendedScrollY);
            }
        });
    }
    anyNeedsMeasurement = false;
    isScheduled = false;
    toResolve.forEach((resolver)=>resolver.complete(isForced));
    toResolve.clear();
}
function readAllKeyframes() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["batchTransformReads"])(()=>toResolve.forEach((resolver)=>{
            resolver.readKeyframes();
            if (resolver.needsMeasurement) {
                anyNeedsMeasurement = true;
            }
        }));
}
function flushKeyframeResolvers() {
    isForced = true;
    readAllKeyframes();
    measureAllKeyframes();
    isForced = false;
}
/**
 * Normalise a value read from the subject into an animation origin: a
 * number read as a string ("0", "200") becomes a number, and a value
 * that isn't animatable (e.g. "none") but whose target is becomes an
 * animatable zero in the shape of the target.
 */ function readOrigin(value, name, target) {
    if (typeof value === "string") {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNumericalString"])(value) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isZeroValueString"])(value)) {
            return parseFloat(value);
        } else if (!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].test(value) && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].test(target)) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAnimatableNone"])(name, target);
        }
    }
    return value ?? undefined;
}
/**
 * Give a value its origin without telling its subscribers, so nothing
 * is written. The node that renders it still learns of it, as it
 * writes a shared style like `transform` from every key's latest value.
 */ function setOrigin(motionValue, origin, element, name) {
    motionValue.setCurrent(origin);
    if (name && element?.latestValues) element.latestValues[name] = origin;
}
class KeyframeResolver {
    constructor(unresolvedKeyframes, onComplete, name, motionValue, element, isAsync = false){
        this.state = "pending";
        /**
         * Track whether this resolver needs to perform a measurement
         * to resolve its keyframes.
         */ this.needsMeasurement = false;
        this.unresolvedKeyframes = [
            ...unresolvedKeyframes
        ];
        this.onComplete = onComplete;
        this.name = name;
        this.motionValue = motionValue;
        this.element = element;
        this.isAsync = isAsync;
    }
    scheduleResolve() {
        this.state = "scheduled";
        if (this.isAsync) {
            toResolve.add(this);
            if (!isScheduled) {
                isScheduled = true;
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].read(readAllKeyframes);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].resolveKeyframes(measureAllKeyframes);
            }
        } else {
            this.readKeyframes();
            this.complete();
        }
    }
    readKeyframes() {
        const { unresolvedKeyframes, name, element, motionValue } = this;
        // If initial keyframe is null we need to read it from the DOM
        if (unresolvedKeyframes[0] === null) {
            const currentValue = motionValue?.get();
            // TODO: This doesn't work if the final keyframe is a wildcard
            const finalKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
            if (currentValue !== undefined) {
                unresolvedKeyframes[0] = currentValue;
            } else if (element && name) {
                const valueAsRead = readOrigin(element.readValue(name, finalKeyframe), name, finalKeyframe);
                if (valueAsRead !== undefined) {
                    unresolvedKeyframes[0] = valueAsRead;
                }
            }
            if (unresolvedKeyframes[0] === undefined) {
                unresolvedKeyframes[0] = finalKeyframe;
            }
            /**
             * A value made ahead of this read starts where the subject
             * already is, so it isn't written back to it. Writing a style
             * changes the style attribute, which on a page with rules
             * that match on it makes the browser restyle the element and
             * everything inside it.
             *
             * A value that never leaves its origin is written now, as no
             * later change would write it, and what was read isn't always
             * what the subject shows (originX reads as 0 with no
             * transform-origin set).
             */ if (motionValue && currentValue === undefined) {
                const origin = unresolvedKeyframes[0];
                unresolvedKeyframes.some((keyframe)=>keyframe !== null && keyframe !== origin) ? setOrigin(motionValue, origin, element, name) : motionValue.set(origin);
            }
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$utils$2f$fill$2d$wildcards$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fillWildcards"])(unresolvedKeyframes);
    }
    measureInitialState() {}
    measureEndState() {}
    complete(isForcedComplete = false) {
        this.state = "complete";
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, isForcedComplete);
        toResolve.delete(this);
    }
    cancel() {
        if (this.state === "scheduled") {
            toResolve.delete(this);
            this.state = "pending";
        }
    }
    resume() {
        if (this.state === "pending") this.scheduleResolve();
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getFinalKeyframe",
    ()=>getFinalKeyframe
]);
function getFinalKeyframe(keyframes, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
    /**
     * The first and last keyframes that aren't null, and how many there
     * are. Found in one pass rather than filtering into a new array, as
     * this runs for every value of every animation.
     */ let first;
    let last;
    let numResolved = 0;
    for(let i = 0; i < keyframes.length; i++){
        const keyframe = keyframes[i];
        if (keyframe !== null) {
            if (!numResolved++) first = keyframe;
            last = keyframe;
        }
    }
    const useFirstKeyframe = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1;
    const index = useFirstKeyframe ? 0 : numResolved - 1;
    return !index || finalKeyframe === undefined ? index ? last : first : finalKeyframe;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defaultOffset",
    ()=>defaultOffset
]);
function defaultOffset(arr) {
    const offset = [
        0
    ];
    const remaining = arr.length - 1;
    /**
     * The same offsets as fillOffset(offset, remaining) makes from [0].
     */ for(let i = 1; i <= remaining; i++)offset.push(i / remaining);
    return offset;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertOffsetToTimes",
    ()=>convertOffsetToTimes
]);
function convertOffsetToTimes(offset, duration) {
    return offset.map((o)=>o * duration);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fillWildcards",
    ()=>fillWildcards
]);
function fillWildcards(keyframes) {
    for(let i = 1; i < keyframes.length; i++){
        keyframes[i] ?? (keyframes[i] = keyframes[i - 1]);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isNone",
    ()=>isNone
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-zero-value-string.mjs [app-client] (ecmascript)");
;
function isNone(value) {
    if (typeof value === "number") {
        return value === 0;
    } else if (value !== null) {
        return value === "none" || value === "0" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isZeroValueString"])(value);
    } else {
        return true;
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeNoneKeyframesAnimatable",
    ()=>makeNoneKeyframesAnimatable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs [app-client] (ecmascript)");
;
;
/**
 * If we encounter keyframes like "none" or "0" and we also have keyframes like
 * "#fff" or "200px 200px" we want to find a keyframe to serve as a template for
 * the "none" keyframes. In this case "#fff" or "200px 200px" - then these get turned into
 * zero equivalents, i.e. "#fff0" or "0px 0px".
 */ const invalidTemplates = new Set([
    "auto",
    "none",
    "0"
]);
function makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name) {
    let i = 0;
    let animatableTemplate = undefined;
    while(i < unresolvedKeyframes.length && !animatableTemplate){
        const keyframe = unresolvedKeyframes[i];
        if (typeof keyframe === "string" && !invalidTemplates.has(keyframe) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasComplexValues"])(keyframe)) {
            animatableTemplate = unresolvedKeyframes[i];
        }
        i++;
    }
    if (animatableTemplate && name) {
        for (const noneIndex of noneKeyframeIndexes){
            /**
             * A zero-valued template like "0%" is already its own
             * animatable none, so there's nothing to derive.
             */ if (unresolvedKeyframes[noneIndex] === animatableTemplate) continue;
            unresolvedKeyframes[noneIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAnimatableNone"])(name, animatableTemplate);
        }
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "boxDependentValues",
    ()=>boxDependentValues,
    "isNumOrPxType",
    ()=>isNumOrPxType,
    "positionalValues",
    ()=>positionalValues,
    "removeNonTranslationalTransform",
    ()=>removeNonTranslationalTransform
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)");
;
;
;
;
const isNumOrPxType = (v)=>v === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["number"] || v === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"];
const transformKeys = new Set([
    "x",
    "y",
    "z"
]);
const nonTranslationalTransformKeys = /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"].filter((key)=>!transformKeys.has(key));
/**
 * Reset any bounding box-changing transforms so the element can be
 * measured. Returns the values to restore. Values already at their
 * default don't change the box, so they're left alone: an element with
 * only `rotate: 0` doesn't need to be re-rendered before measuring.
 */ function removeNonTranslationalTransform(visualElement) {
    const removedTransforms = [];
    nonTranslationalTransformKeys.forEach((key)=>{
        const value = visualElement.getValue(key);
        if (value !== undefined) {
            const current = value.get();
            const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultTransformValue"])(key);
            if (current === reset) return;
            removedTransforms.push([
                key,
                current
            ]);
            value.set(reset);
        }
    });
    return removedTransforms;
}
/**
 * Values that can only be measured from the bounding box. Elements with
 * these values need bounding box-changing transforms removed first.
 */ const boxDependentValues = new Set([
    "bottom",
    "right"
]);
/**
 * Computed width/height is already in pixels and unaffected by
 * transforms. It's "auto" for elements without a layout box (e.g. inline),
 * in which case we fall back to measuring the bounding box.
 */ function measureDimension(computed, measureBox, axis, paddingStart, paddingEnd, boxSizing) {
    const px = parseFloat(computed);
    if (!isNaN(px)) return px;
    const { min, max } = measureBox()[axis];
    const size = max - min;
    return boxSizing === "border-box" ? size : size - parseFloat(paddingStart) - parseFloat(paddingEnd);
}
const transformX = ({ transform })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseValueFromTransform"])(transform, "x");
const transformY = ({ transform })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseValueFromTransform"])(transform, "y");
const positionalValues = {
    // Dimensions
    width: ({ width, paddingLeft = "0", paddingRight = "0", boxSizing }, measureBox)=>measureDimension(width, measureBox, "x", paddingLeft, paddingRight, boxSizing),
    height: ({ height, paddingTop = "0", paddingBottom = "0", boxSizing }, measureBox)=>measureDimension(height, measureBox, "y", paddingTop, paddingBottom, boxSizing),
    top: ({ top })=>parseFloat(top),
    left: ({ left })=>parseFloat(left),
    bottom: ({ top }, measureBox)=>{
        const { y } = measureBox();
        return parseFloat(top) + (y.max - y.min);
    },
    right: ({ left }, measureBox)=>{
        const { x } = measureBox();
        return parseFloat(left) + (x.max - x.min);
    },
    // Transform, including translate longform names
    x: transformX,
    y: transformY,
    translateX: transformX,
    translateY: transformY
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "optimizedAppearDataAttribute",
    ()=>optimizedAppearDataAttribute,
    "optimizedAppearDataId",
    ()=>optimizedAppearDataId
]);
const optimizedAppearDataId = "framerAppearId";
const optimizedAppearDataAttribute = "data-framer-appear-id";
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getOptimisedAppearId",
    ()=>getOptimisedAppearId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$optimized$2d$appear$2f$data$2d$id$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs [app-client] (ecmascript)");
;
function getOptimisedAppearId(visualElement) {
    return visualElement.props[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$optimized$2d$appear$2f$data$2d$id$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["optimizedAppearDataAttribute"]];
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/playback.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supportPlayback",
    ()=>supportPlayback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$retime$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
/**
 * Revive values that finished, as a group of animations does when
 * it's played or seeked again.
 */ function revive(anim) {
    for (const track of anim.tracks){
        if (track.isDone) {
            track.isDone = false;
            anim.numDone--;
            track.updateFinished();
        }
    }
}
function setTime(anim, ms, isSeek) {
    revive(anim);
    /**
     * Seeking out of "finished" leaves the animation paused, so play()
     * won't renew finished. Renew it here.
     */ if (anim.state === "finished") anim.updateFinished();
    anim.currentTime = ms;
    const { driver, playbackSpeed } = anim;
    if (driver) {
        if (anim.startTime === null || anim.holdTime !== null || !playbackSpeed) {
            anim.holdTime = ms;
        } else {
            anim.startTime = driver.now() - ms / playbackSpeed;
        }
        driver.start(false);
    } else {
        anim.startTime = 0;
        anim.state = "paused";
        anim.holdTime = ms;
        anim.tick(ms);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(anim, (native, track)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["watch"])(native, track);
        native.currentTime = ms;
        anim.holdTime === null && native.play();
    });
    isSeek && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regroup"])(anim, true);
}
/**
 * The controls of a shared animation.
 */ const animationPlayback = {
    get duration () {
        this.numPending && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["flushKeyframeResolvers"])();
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(this.calculatedDuration);
    },
    get iterationDuration () {
        this.numPending && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["flushKeyframeResolvers"])();
        let max = 0;
        for (const { calculatedDuration, options } of this.tracks){
            max = Math.max(max, calculatedDuration + (options.delay || 0));
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(max);
    },
    play () {
        if (this.isStopped) return;
        if (this.state === "finished") revive(this);
        this.isCancelled = false;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["run"])(this);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(this, (native, track)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["watch"])(native, track);
            native.play();
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regroup"])(this, false, true);
    },
    pause () {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hold"])(this);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(this, (native)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncNative"])(this, native));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regroup"])(this);
    },
    complete () {
        if (this.state !== "running") {
            this.play();
        }
        this.state = "finished";
        this.holdTime = null;
        this.js?.start();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(this, (native)=>native.finish());
    },
    cancel () {
        this.isCancelling = this.isCancelled = true;
        this.holdTime = null;
        this.startTime = 0;
        this.tick(0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teardown"])(this);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fire"])(this, "onCancel");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["endValues"])(this);
        this.isCancelling = false;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(this, (native)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["watch"])(native);
            native.cancel();
        }, true);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["leaveGroups"])(this);
    },
    get time () {
        this.isOffloaded && this.tick(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now());
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(this.currentTime);
    },
    set time (newTime){
        setTime(this, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(newTime), true);
    },
    get speed () {
        return this.playbackSpeed;
    },
    set speed (newSpeed){
        const hasChanged = this.playbackSpeed !== newSpeed && this.driver;
        if (hasChanged) this.updateTime(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now());
        this.playbackSpeed = newSpeed;
        if (hasChanged) setTime(this, this.currentTime);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["natives"])(this, (native)=>native.playbackRate = newSpeed);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regroup"])(this);
    },
    /**
     * Follow a timeline. The work is done by what `timelineSupport` holds,
     * which the code that makes animations to attach sets, so that
     * animations that are never attached don't carry it.
     */ attachTimeline (timeline) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timelineSupport"].attach(this, timeline);
    },
    follow (timeline) {
        this.unfollow || (this.unfollow = (this.driver?.stop(), timeline.observe(this)));
    }
};
/**
 * The controls of one value. It has no clock of its own: a control of
 * one value controls the shared animation.
 */ const trackPlayback = {
    observe () {
        const timeline = this.scrollTimeline;
        this.scrollTimeline = undefined;
        this.canAccelerate = false;
        timeline && this.parent.follow(timeline);
    },
    get duration () {
        this.isReady || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$KeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["flushKeyframeResolvers"])();
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(this.calculatedDuration);
    },
    get iterationDuration () {
        return this.duration + (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["millisecondsToSeconds"])(this.options.delay || 0);
    },
    get time () {
        return this.parent.time;
    },
    set time (newTime){
        this.parent.time = newTime;
    },
    play () {
        this.parent.play();
    },
    pause () {
        this.parent.pause();
    },
    cancel () {
        this.parent.cancel();
    },
    attachTimeline (timeline) {
        return this.parent.attachTimeline(timeline);
    }
};
const install = (target, controls)=>{
    const descriptors = Object.getOwnPropertyDescriptors(controls);
    for(const key in descriptors)descriptors[key].enumerable = false;
    Object.defineProperties(target, descriptors);
};
let isSupported;
/**
 * Give shared animations their playback controls. Called by the code
 * that hands an animation's controls to its caller, before it does, so
 * that the animations of bundles with no such code don't carry them.
 */ const supportPlayback = ()=>{
    if (isSupported) return;
    isSupported = true;
    install(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MultiValueAnimation"].prototype, animationPlayback);
    install(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$MultiValueAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ValueTrack"].prototype, trackPlayback);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["groupSupport"].retime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$retime$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["retime"];
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/track.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateTrack",
    ()=>generateTrack,
    "initTrack",
    ()=>initTrack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$replace$2d$transition$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs [app-client] (ecmascript)");
;
;
;
;
;
function initTrack(track) {
    const { options } = track;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$replace$2d$transition$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceTransitionType"])(options);
    const { type, repeat = 0, repeatDelay = 0, repeatType, velocity = 0 } = options;
    let { keyframes: keyframes$1 } = options;
    const generatorFactory = type || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"];
    if (("TURBOPACK compile-time value", "development") !== "production" && generatorFactory !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"]) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(keyframes$1.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${keyframes$1}`, "spring-two-frames");
    }
    /**
     * This runs again when a spring is flattened to attach it to a
     * timeline, and the keyframes generator blends values itself.
     */ track.mixKeyframes = undefined;
    if (generatorFactory !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"] && typeof keyframes$1[0] !== "number") {
        const mixer = options.mixer?.(keyframes$1[0], keyframes$1[1]) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(keyframes$1[0], keyframes$1[1]);
        track.mixKeyframes = (t)=>mixer(t / 100);
        keyframes$1 = [
            0,
            100
        ];
    }
    const generator = generatorFactory(keyframes$1 === options.keyframes ? options : {
        ...options,
        keyframes: keyframes$1
    });
    /**
     * A mirror repeat ping pongs between this generator and one that
     * outputs the mirrored (not reversed) animation.
     */ if (repeatType === "mirror") {
        track.mirroredGenerator = generatorFactory({
            ...options,
            keyframes: [
                ...keyframes$1
            ].reverse(),
            velocity: -velocity
        });
    }
    /**
     * A generator without a duration (a spring with repeats) has one
     * worked out here and cached on it.
     */ if (generator.calculatedDuration === null) {
        generator.calculatedDuration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$calc$2d$duration$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcGeneratorDuration"])(generator);
    }
    const { calculatedDuration } = generator;
    track.calculatedDuration = calculatedDuration;
    track.resolvedDuration = calculatedDuration + repeatDelay;
    track.totalDuration = track.resolvedDuration * (repeat + 1) - repeatDelay;
    track.generator = generator;
}
/**
 * The track's state `currentTime` ms after its delay.
 */ function generateTrack(track, currentTime, isInDelayPhase) {
    const { generator, totalDuration, mixKeyframes, mirroredGenerator, resolvedDuration } = track;
    const { keyframes, repeat, repeatType, repeatDelay } = track.options;
    if (isInDelayPhase) {
        const state = track.delayState || (track.delayState = {
            done: false,
            value: undefined
        });
        state.value = keyframes[0];
        return state;
    }
    let elapsed = currentTime;
    let frameGenerator = generator;
    if (repeat) {
        /**
         * Progress through all iterations, so 2.5 is midway through the
         * third.
         */ const progress = Math.min(currentTime, totalDuration) / resolvedDuration;
        let currentIteration = Math.floor(progress);
        let iterationProgress = progress % 1.0;
        /**
         * If iteration progress is 1 we count that as the end
         * of the previous iteration.
         */ if (!iterationProgress && progress >= 1) {
            iterationProgress = 1;
        }
        iterationProgress === 1 && currentIteration--;
        currentIteration = Math.min(currentIteration, repeat + 1);
        if (currentIteration % 2) {
            if (repeatType === "reverse") {
                iterationProgress = 1 - iterationProgress;
                if (repeatDelay) {
                    iterationProgress -= repeatDelay / resolvedDuration;
                }
            } else if (repeatType === "mirror") {
                frameGenerator = mirroredGenerator;
            }
        }
        elapsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(0, 1, iterationProgress) * resolvedDuration;
    }
    const state = frameGenerator.next(elapsed);
    if (mixKeyframes) {
        state.value = mixKeyframes(state.value);
    }
    return state;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WithPromise",
    ()=>WithPromise
]);
class WithPromise {
    constructor(){
        this.isResolved = false;
    }
    get finished() {
        return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((resolve)=>{
            this._resolve = resolve;
        }));
    }
    /** @internal */ updateFinished() {
        this._finished = this._resolve = undefined;
        this.isResolved = false;
    }
    /** @internal */ notifyFinished() {
        this.isResolved = true;
        this._resolve?.();
    }
    /**
     * Allows the animation to be awaited.
     *
     * @deprecated Use `finished` instead.
     */ then(onResolve, onReject) {
        return this.finished.then(onResolve, onReject);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calcChildStagger",
    ()=>calcChildStagger,
    "getChildOrder",
    ()=>getChildOrder
]);
/**
 * Each child's index in document order. Sorting compares DOM positions, so
 * a parent's dispatch works it out once for all its children.
 */ const getChildOrder = (children)=>Array.from(children).sort((a, b)=>a.sortNodePosition(b));
function calcChildStagger(children, child, delayChildren, staggerChildren = 0, staggerDirection = 1, order) {
    const isFunction = typeof delayChildren === "function";
    /**
     * Without a stagger, no delay depends on the child's place, so the
     * children aren't sorted.
     */ if (!isFunction && !staggerChildren) return 0;
    const index = (order || getChildOrder(children)).indexOf(child);
    const numChildren = children.size;
    return isFunction ? delayChildren(index, numChildren) : staggerDirection === 1 ? index * staggerChildren : (numChildren - 1 - index) * staggerChildren;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAnimate",
    ()=>canAnimate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$is$2d$generator$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$animatable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs [app-client] (ecmascript)");
;
;
;
function hasKeyframesChanged(keyframes) {
    const current = keyframes[0];
    if (keyframes.length === 1) return true;
    for(let i = 0; i < keyframes.length; i++){
        if (keyframes[i] !== current) return true;
    }
}
function canAnimate(keyframes, name, type, velocity) {
    /**
     * Check if we're able to animate between the start and end keyframes,
     * and throw a warning if we're attempting to animate between one that's
     * animatable and another that isn't.
     */ const originKeyframe = keyframes[0];
    if (originKeyframe === null) {
        return false;
    }
    /**
     * These aren't traditionally animatable but we do support them.
     * In future we could look into making this more generic or replacing
     * this function with mix() === mixImmediate
     */ if (name === "display" || name === "visibility") return true;
    const targetKeyframe = keyframes[keyframes.length - 1];
    const isOriginAnimatable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$animatable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnimatable"])(originKeyframe, name);
    const isTargetAnimatable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$animatable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnimatable"])(targetKeyframe, name);
    // Always skip if any of these are true
    if (!isOriginAnimatable || !isTargetAnimatable) {
        // Only build the message when we're going to warn
        isOriginAnimatable !== isTargetAnimatable && ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warning"])(false, `You are trying to animate ${name} from "${originKeyframe}" to "${targetKeyframe}". "${isOriginAnimatable ? targetKeyframe : originKeyframe}" is not an animatable value.`, "value-not-animatable");
        return false;
    }
    return hasKeyframesChanged(keyframes) || (type === "spring" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$utils$2f$is$2d$generator$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isGenerator"])(type)) && velocity;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getVariableValue",
    ()=>getVariableValue,
    "parseCSSVariable",
    ()=>parseCSSVariable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-numerical-string.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
;
;
/**
 * Parse Framer's special CSS variable format into a CSS token and a fallback.
 *
 * ```
 * `var(--foo, #fff)` => [`--foo`, '#fff']
 * ```
 *
 * @param current
 */ const splitCSSVariableRegex = // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function parseCSSVariable(current) {
    const match = splitCSSVariableRegex.exec(current);
    if (!match) return [
        , 
    ];
    const [, token1, token2, fallback] = match;
    return [
        `--${token1 ?? token2}`,
        fallback
    ];
}
const maxDepth = 4;
function getVariableValue(current, element, depth = 1) {
    ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(depth <= maxDepth, `Max CSS variable fallback depth detected in property "${current}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [token, fallback] = parseCSSVariable(current);
    // No CSS variable detected
    if (!token) return;
    // Attempt to read this CSS variable off the element
    const resolved = window.getComputedStyle(element).getPropertyValue(token);
    if (resolved) {
        const trimmed = resolved.trim();
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNumericalString"])(trimmed) ? parseFloat(trimmed) : trimmed;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableToken"])(fallback) ? getVariableValue(fallback, element, depth + 1) : fallback;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDefaultTransition",
    ()=>getDefaultTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
;
const underDampedSpring = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
};
const criticallyDampedSpring = (target)=>({
        type: "spring",
        stiffness: 550,
        damping: target === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    });
const keyframesTransition = {
    type: "keyframes",
    duration: 0.8
};
/**
 * Default easing curve is a slightly shallower version of
 * the default browser easing curve.
 */ const ease = {
    type: "keyframes",
    ease: [
        0.25,
        0.1,
        0.35,
        1
    ],
    duration: 0.3
};
const getDefaultTransition = (valueKey, { keyframes })=>{
    if (keyframes.length > 2) {
        return keyframesTransition;
    } else if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(valueKey)) {
        return valueKey.startsWith("scale") ? criticallyDampedSpring(keyframes[1]) : underDampedSpring;
    }
    return ease;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getValueTransition",
    ()=>getValueTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs [app-client] (ecmascript)");
;
function getValueTransition(transition, key) {
    const valueTransition = transition?.[key] ?? transition?.["default"] ?? transition;
    if (valueTransition !== transition) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$resolve$2d$transition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveTransition"])(valueTransition, transition);
    }
    return valueTransition;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isAnimatable",
    ()=>isAnimatable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
;
/**
 * Check if a value is animatable. Examples:
 *
 * ✅: 100, "100px", "#fff"
 * ❌: "block", "url(2.jpg)"
 * @param value
 *
 * @internal
 */ const isAnimatable = (value, name)=>{
    // If the list of keys that might be non-animatable grows, replace with Set
    if (name === "zIndex") return false;
    // If it's a number or a keyframes array, we can animate it. We might at some point
    // need to do a deep isAnimatable check of keyframes, or let Popmotion handle this,
    // but for now lets leave it like this for performance reasons
    if (typeof value === "number" || Array.isArray(value)) return true;
    if (typeof value === "string" && // It's animatable if we have a string
    (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].test(value) || value === "0") && // And it contains numbers and/or colors
    !value.startsWith("url(") // Unless it starts with "url("
    ) {
        return true;
    }
    return false;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "containsCSSVariable",
    ()=>containsCSSVariable,
    "isCSSVariableName",
    ()=>isCSSVariableName,
    "isCSSVariableToken",
    ()=>isCSSVariableToken
]);
const checkStringStartsWith = (token)=>(key)=>typeof key === "string" && key.startsWith(token);
const isCSSVariableName = /*@__PURE__*/ checkStringStartsWith("--");
const startsAsVariableToken = /*@__PURE__*/ checkStringStartsWith("var(--");
const isCSSVariableToken = (value)=>{
    const startsWithToken = startsAsVariableToken(value);
    if (!startsWithToken) return false;
    // Ensure any comments are stripped from the value as this can harm performance of the regex.
    return singleCssVariableRegex.test(value.split("/*")[0].trim());
};
const singleCssVariableRegex = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
/**
 * Check if a value contains a CSS variable anywhere (e.g. inside calc()).
 * Unlike isCSSVariableToken which checks if the value IS a var() token,
 * this checks if the value CONTAINS var() somewhere in the string.
 */ function containsCSSVariable(value) {
    if (typeof value !== "string") return false;
    // Strip comments to avoid false positives
    return value.split("/*")[0].includes("var(--");
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isTransitionDefined",
    ()=>isTransitionDefined
]);
const orchestrationKeys = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
    "out",
    "mixer"
]);
/**
 * Decide whether a transition is defined on a given Transition.
 * This filters out orchestration options and returns true
 * if any options are left.
 */ function isTransitionDefined(transition) {
    for(const key in transition){
        if (!orchestrationKeys.has(key)) return true;
    }
    return false;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeAnimationInstant",
    ()=>makeAnimationInstant
]);
function makeAnimationInstant(options) {
    options.duration = 0;
    options.type = "keyframes";
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isInspected",
    ()=>isInspected,
    "notifyAnimationStart",
    ()=>notifyAnimationStart,
    "notifyLayoutAnimationStart",
    ()=>notifyLayoutAnimationStart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
;
;
function baseRecord(kind, animation) {
    return {
        kind,
        animation,
        timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now(),
        frameTimestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].timestamp,
        frameIsProcessing: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].isProcessing
    };
}
/**
 * Whether an inspector is listening.
 */ const isInspected = ()=>Boolean(globalThis.__MOTION_INSPECT__);
/**
 * Notify an optional inspector without adding a public Motion API.
 *
 * The record is a raw firehose: the live animation handle, the concrete
 * animation's internal options object untouched (timing fields in
 * internal milliseconds, name/keyframes/element/motionValue still
 * attached), a timestamp and the raw frameloop state at notify time.
 * All interpretation belongs to the consumer behind
 * globalThis.__MOTION_INSPECT__.
 */ function notifyAnimationStart(animation, options, transition) {
    const notify = globalThis.__MOTION_INSPECT__;
    if (!notify) return;
    try {
        notify({
            ...baseRecord("animation-start", animation),
            options: transition ? {
                ...options,
                ...transition
            } : options
        });
    } catch  {}
}
/**
 * Layout animations drive a projection node's progress rather than a
 * property, so the record forwards the live node itself: it carries the
 * DOM instance, the layout options (layoutId) and the progress handle.
 * Fired inside the frame.update that starts the animation, so nodes
 * animating in the same layout commit share frameTimestamp.
 */ function notifyLayoutAnimationStart(animation, node) {
    const notify = globalThis.__MOTION_INSPECT__;
    if (!notify) return;
    try {
        notify({
            ...baseRecord("layout-animation-start", animation),
            node
        });
    } catch  {}
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "replaceTransitionType",
    ()=>replaceTransitionType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/spring.mjs [app-client] (ecmascript)");
;
;
;
const transitionTypeMap = {
    decay: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inertia"],
    inertia: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$inertia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inertia"],
    tween: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"],
    keyframes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"],
    spring: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"]
};
function replaceTransitionType(transition) {
    if (typeof transition.type === "string") {
        transition.type = transitionTypeMap[transition.type];
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resolveStartTime",
    ()=>resolveStartTime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
;
/**
 * If an animation's keyframes resolve, or its first frame renders, more than
 * this long after its start time, it starts from then instead. While we prefer
 * to "start" an animation as soon as it's triggered, this avoids a visual jump
 * into it after main thread work.
 *
 * Manual timing steps frames by however long it likes, so never lags.
 */ const MAX_START_DELAY = 40;
const resolveStartTime = (startTime, now)=>now - startTime > MAX_START_DELAY && !__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].useManualTiming ? now : startTime;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resolveTransition",
    ()=>resolveTransition
]);
/**
 * If `transition` has `inherit: true`, shallow-merge it with
 * `parentTransition` (child keys win) and strip the `inherit` key.
 * Otherwise return `transition` unchanged.
 */ function resolveTransition(transition, parentTransition) {
    if (transition?.inherit && parentTransition) {
        const { inherit: _, ...rest } = transition;
        return {
            ...parentTransition,
            ...rest
        };
    }
    return transition;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fillAnimationDefaults",
    ()=>fillAnimationDefaults
]);
;
/**
 * Fill in the defaults of a value's options, before its keyframes
 * resolve. animateMotionValue builds a fresh options object per value, so
 * it's completed in place rather than copied.
 */ function fillAnimationDefaults(options) {
    options.autoplay ?? (options.autoplay = true);
    options.delay ?? (options.delay = 0);
    options.type ?? (options.type = "keyframes");
    options.repeat ?? (options.repeat = 0);
    options.repeatDelay ?? (options.repeatDelay = 0);
    options.repeatType ?? (options.repeatType = "loop");
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/sample-delta.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sampleDelta",
    ()=>sampleDelta
]);
/**
 * 10ms is chosen here as it strikes a balance between smooth
 * results (more than one keyframe per frame at 60fps) and
 * keyframe quantity.
 */ const sampleDelta = 10; //ms
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cubicBezierAsString",
    ()=>cubicBezierAsString
]);
const cubicBezierAsString = ([a, b, c, d])=>`cubic-bezier(${a}, ${b}, ${c}, ${d})`;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mapEasingToNativeEasing",
    ()=>mapEasingToNativeEasing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$supported$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs [app-client] (ecmascript)");
;
;
;
;
;
function mapEasingToNativeEasing(easing, duration) {
    if (!easing) {
        return undefined;
    } else if (typeof easing === "function") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsLinearEasing"])() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateLinearEasing"])(easing, duration) : "ease-out";
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBezierDefinition"])(easing)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])(easing);
    } else if (Array.isArray(easing)) {
        return easing.map((segmentEasing)=>mapEasingToNativeEasing(segmentEasing, duration) || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$supported$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportedWaapiEasing"].easeOut);
    } else {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$supported$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportedWaapiEasing"][easing];
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supportedWaapiEasing",
    ()=>supportedWaapiEasing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs [app-client] (ecmascript)");
;
const supportedWaapiEasing = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])([
        0,
        0.65,
        0.55,
        1
    ]),
    circOut: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])([
        0.55,
        0,
        1,
        0.45
    ]),
    backIn: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])([
        0.31,
        0.01,
        0.66,
        -0.59
    ]),
    backOut: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])([
        0.33,
        1.53,
        0.69,
        0.99
    ])
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAccelerateOptions",
    ()=>canAccelerateOptions,
    "colorProperties",
    ()=>colorProperties,
    "supportsBrowserAnimation",
    ()=>supportsBrowserAnimation,
    "supportsWaapi",
    ()=>supportsWaapi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$is$2d$browser$2d$color$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$needs$2d$mixer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs [app-client] (ecmascript)");
;
;
;
;
const colorProperties = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor"
]);
/**
 * WAAPI runs on the browser's clock, so on a manual clock every animation
 * runs in JS where processFrame can drive it. Set the flag before starting
 * animations: running WAAPI animations stay on the browser's clock.
 */ const supportsWaapi = ()=>!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function canAccelerateOptions(options, checkTransformTemplate) {
    const { onUpdate, transformTemplate } = options.motionValue.owner.getProps();
    return !onUpdate && !options.hasOnUpdate && (!checkTransformTemplate || !transformTemplate) && options.type !== "inertia" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$needs$2d$mixer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["needsMixer"])(options);
}
function supportsBrowserAnimation(options) {
    const { motionValue, name, repeatDelay, repeatType, damping, keyframes } = options;
    const isAccelerated = Boolean(name && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acceleratedValues"].has(name));
    /**
     * Most values can't be accelerated at all, so check the name before
     * looking at the element or its props.
     */ if (!isAccelerated && !(name && colorProperties.has(name))) {
        return false;
    }
    const subject = motionValue?.owner?.current;
    /**
     * We use instanceof checks instead of isHTMLElement()/isSVGElement()
     * because we explicitly **don't** want elements in different timing
     * contexts (i.e. popups) to be accelerated, as it's not possible to sync
     * these animations properly with those driven from the main window
     * frameloop.
     */ if (!(subject instanceof HTMLElement) && !(subject instanceof SVGElement)) {
        return false;
    }
    return supportsWaapi() && /**
         * Force WAAPI for color properties with browser-only color formats
         * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
         */ (isAccelerated || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$is$2d$browser$2d$color$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasBrowserOnlyColors"])(keyframes)) && !repeatDelay && repeatType !== "mirror" && damping !== 0 && canAccelerateOptions(options, name === "transform");
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAccelerateTransform",
    ()=>canAccelerateTransform,
    "canGroupValue",
    ()=>canGroupValue,
    "groupSupport",
    ()=>groupSupport,
    "isHeld",
    ()=>isHeld,
    "joinGroup",
    ()=>joinGroup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/easing/utils/map.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$default$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/sample-delta.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$supported$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$supports$2f$waapi$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/output.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Does to a group's WAAPI animation what was done to its animations:
 * a pause, a seek, a change of speed. Only an animation with controls
 * can be, so `supportPlayback()` sets it, and a group rebuilds its WAAPI
 * animation where it's not set.
 */ const groupSupport = {};
/**
 * Sample at the interruption sampling rate, up to a cap for long
 * animations.
 */ const maxSamples = 50;
/**
 * The gap between samples: a frame, so no two are needed in one.
 */ const sampleStep = 16;
/**
 * If an outside write, or a seek the WAAPI animation can't follow,
 * happens again within this window, the group is being driven every
 * frame (scrubbing, drag), which is cheaper on the main thread than
 * rebuilding the WAAPI animation every frame.
 */ const churnWindow = 100;
/**
 * The last trace of each easing WAAPI can't run into linear(), with its
 * number of samples, so the elements that share an easing and duration
 * trace it once.
 */ const traced = new WeakMap();
const trace = (ease, samples)=>{
    let last = traced.get(ease);
    if (last?.[0] !== samples) {
        traced.set(ease, last = [
            samples,
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateLinearEasing"])(ease, samples + 1, 1)
        ]);
    }
    return last[1];
};
/**
 * An easing as WAAPI runs it: a native one by name (excluding CSS
 * cubic-bezier approximations of JS math easings), a bezier by its
 * values, and anything else traced into linear().
 */ const easingAsString = (ease, samples)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBezierDefinition"])(ease)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezierAsString"])(ease);
    const native = typeof ease === "string" && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$easing$2f$supported$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportedWaapiEasing"][ease];
    return native && native[0] !== "c" ? native : trace((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$map$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easingDefinitionToFunction"])(ease), samples);
};
const byTime = (a, b)=>a - b;
const getOwner = (options)=>options.motionValue.owner;
const getGroup = (element)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformGroups"].get(element);
/**
 * Whether an animation has ended, so can leave its group.
 */ const hasEnded = ({ state })=>state === "idle" || state === "finished";
/**
 * Whether a track is held (paused or speed 0) and not on a native scroll
 * timeline.
 */ const isHeld = (track)=>!track.scrollTimeline && (track.parent.holdTime !== null || !track.speed);
/**
 * When a track stops moving, in document time (Infinity if it repeats forever).
 */ const endTime = (track)=>track.startTime + ((track.options.delay || 0) + track.totalDuration) / track.speed;
/**
 * A motion value holds where an animation left it. A value that starts
 * where the element already is isn't written, so the owner's latest
 * values don't have it. Those hold the keys that have no motion value.
 */ const read = (owner, key)=>{
    const value = owner.getValue(key);
    return value ? value.get() : owner.latestValues?.[key];
};
/**
 * Build a transform keyframe string from values in transformPropOrder.
 * Every key is written, even at its default, so each keyframe has the
 * same list of functions and the browser interpolates them one by one.
 */ const toTransform = (values)=>{
    let transform = "";
    for(const key in values){
        transform += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformFunction"])(key, values[key]) + " ";
    }
    return transform || "none";
};
/**
 * Whether a value of an animate() call joins its element's group: its
 * transforms, and, if the call animates one of those, its other
 * compositor values, like opacity, which then share one WAAPI animation.
 * Alone, opacity is quicker to start on an animation of its own.
 */ const canGroupValue = (name, motionValue, composes)=>Boolean((name !== "pathRotation" && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(name) || composes && name !== "transform" && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acceleratedValues"].has(name)) && motionValue?.owner?.current instanceof HTMLElement && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$supports$2f$waapi$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsWaapi"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$linear$2d$easing$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsLinearEasing"])());
function canAccelerateTransform(options) {
    const owner = getOwner(options);
    return(/**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */ (read(owner, "transform") || "none") === "none" && !read(owner, "pathRotation") && /**
         * Layout animations write transform every frame.
         */ !owner.projection?.isProjecting() && /**
         * onUpdate, transformTemplate, inertia and custom mixers stay on
         * the main thread. Mixer is asked last, as it's user code.
         */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$supports$2f$waapi$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canAccelerateOptions"])(options, true));
}
/**
 * This animation as WAAPI keyframes, if WAAPI can run it: keyframes
 * with easings it has or can trace, that repeat as it does. Over a
 * scroll timeline, the keyframes span the timeline, delay included.
 * Undefined if it can't, so the group runs on the main thread.
 */ function nativeOf(track, isScroll) {
    const { startTime, calculatedDuration, resolvedDuration, totalDuration, options } = track;
    let { speed } = track;
    const { keyframes: keyframes$1, repeat, repeatType, repeatDelay, type, delay } = options;
    const samples = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(2, maxSamples, Math.ceil(calculatedDuration / __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$sample$2d$delta$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sampleDelta"]));
    let { ease, times } = options;
    let offsets = times || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$offsets$2f$default$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultOffset"])(keyframes$1);
    let easings;
    if (!(resolvedDuration < Infinity) || !speed || repeatType === "mirror" || isScroll && repeat || offsets.length !== keyframes$1.length || offsets[0] || offsets[offsets.length - 1] !== 1 || offsets.some((o, i)=>i && o <= offsets[i - 1])) {
        return;
    }
    if (type === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$generators$2f$keyframes$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyframes"]) {
        ease ?? (ease = "easeInOut");
        easings = offsets.slice(1).map((_, i)=>easingAsString((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$easing$2d$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isEasingArray"])(ease) ? ease[i] || "linear" : ease, samples));
    } else {
        /**
         * A spring moves between two keyframes along its own curve,
         * which is traced from its values. One that starts and ends
         * at the same value, which only its velocity moves, or that
         * moves between values that aren't numbers, is sampled.
         */ const from = parseFloat(keyframes$1[0]);
        const range = parseFloat(keyframes$1[1]) - from;
        if (!(Math.abs(range) > 0)) return;
        offsets = [
            0,
            1
        ];
        easings = [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$linear$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateLinearEasing"])((p)=>(parseFloat(track.sampleTime(delay + p * calculatedDuration, true)) - from) / range, samples + 1, 1)
        ];
    }
    /**
     * A repeat delay holds the last keyframe for its share of each
     * iteration, and the animation ends with its last iteration, before
     * that one's delay. A reversed iteration starts back straight after
     * the hold, and then holds the first keyframe. WAAPI reverses a whole
     * iteration, hold included, so half the hold goes at each end of it,
     * and the animation starts half a hold in.
     */ let values = keyframes$1;
    let start = startTime + delay / speed;
    let duration = repeat ? resolvedDuration : totalDuration;
    let iterations = repeat + 1;
    const isReversed = repeatType === "reverse";
    const prepend = ()=>{
        offsets.unshift(0);
        values = [
            values[0],
            ...values
        ];
        easings.unshift("linear");
    };
    if (isScroll) {
        /**
         * Over a scroll timeline, the delay holds the first keyframe for its
         * share of the timeline.
         */ if (delay) {
            const share = totalDuration / (delay + totalDuration);
            offsets = offsets.map((o)=>1 - share + o * share);
            prepend();
        }
        start = duration = 0;
        iterations = speed = 1;
    } else if (repeat && repeatDelay) {
        const share = calculatedDuration / resolvedDuration;
        const lead = isReversed ? (1 - share) / 2 : 0;
        offsets = [
            ...offsets.map((o)=>lead + o * share),
            1
        ];
        values = [
            ...values,
            values[values.length - 1]
        ];
        easings.push("linear");
        if (isReversed) {
            prepend();
            start -= lead * resolvedDuration / speed;
        }
        iterations -= 1 - share - lead;
    }
    return [
        start,
        duration,
        iterations,
        /**
         * Over a scroll timeline nothing repeats, as checked above.
         */ repeat && isReversed ? "alternate" : "normal",
        speed,
        offsets,
        values,
        easings
    ];
}
/**
 * Groups that build straight after the current task build in one
 * microtask, rather than one each.
 */ let builds;
/**
 * How long before it starts a WAAPI animation is built.
 */ const buildAhead = 100;
const buildSoon = (build)=>{
    builds || queueMicrotask(()=>{
        const queue = builds;
        builds = undefined;
        queue.forEach((build)=>build());
    });
    (builds || (builds = [])).push(build);
};
/**
 * Add an animation to its element's group, made if there isn't one.
 */ function joinGroup(track) {
    const owner = getOwner(track.options);
    const group = getGroup(owner.current) || createGroup(owner);
    group.tracks.add(track);
    return group;
}
function createGroup(owner) {
    const element = owner.current;
    const tracks = new Set();
    /**
     * Transforms that aren't animating, as built into the WAAPI animation.
     */ let statics = {};
    /**
     * The transforms in the WAAPI animation, in order.
     */ let keys = [];
    /**
     * Its other compositor values, like opacity, which share its WAAPI
     * animation rather than having one each.
     */ let extras = [];
    /**
     * Every value it has composed, which it writes back as inline styles
     * when the WAAPI animation stops.
     */ const committed = new Set();
    const built = new Map();
    /**
     * Builds the WAAPI animation shortly before it starts.
     */ let wakeTimer;
    const wake = ()=>schedule(true);
    /**
     * Each group waiting to build has a timer of its own. Waking several
     * at once, or from one queue of them all, costs more per frame.
     */ const sleep = (delay)=>{
        clearTimeout(wakeTimer);
        delay === undefined || (wakeTimer = setTimeout(wake, delay));
    };
    /**
     * How long after it was last built to build it, while waiting.
     */ let buildAt;
    /**
     * The WAAPI animation, when it starts relative to when the group was
     * built and how long it runs.
     */ let native;
    let scrollAnimation;
    let nativeStart = 0;
    let nativeLength = 0;
    let needsBuild = false;
    let isScheduled = false;
    let isEnded = false;
    let hasChurned = false;
    let lastChurn = -Infinity;
    const has = (key)=>{
        for (const track of tracks)if (track.name === key) return true;
    };
    /**
     * Write the transform as an inline style, from the motion values, as
     * the renderer would.
     */ const commit = ()=>{
        const values = {};
        let hasTransform;
        for (const key of __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"]){
            const value = read(owner, key);
            if (value !== undefined) hasTransform = values[key] = value;
        }
        committed.forEach((key)=>{
            const value = read(owner, key);
            if (value !== undefined) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStyle"])(element, key, value);
        });
        /**
         * Without transform motion values, the element's own transform,
         * as from a stylesheet, is left alone.
         */ hasTransform !== undefined && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStyle"])(element, "transform", (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTransform"])(values, {}));
    };
    /**
     * Cancel the WAAPI animation and remove its handlers, as WebKit never
     * collects an animation once it has run, nor anything its handlers
     * reference (#4034). By default the transform is committed first. The
     * renderer writes its own version on its next render.
     */ const stop = (shouldCommit = true)=>{
        shouldCommit && commit();
        clearTimeout(wakeTimer);
        buildAt = undefined;
        if (native) {
            native.onfinish = native.oncancel = null;
            native.cancel();
            native = scrollAnimation = undefined;
            group.isScrolling = false;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCompositorLayer"])(group, false);
        }
    };
    /**
     * The transforms that aren't animating, and those held, as statics.
     * Those at their default are left out. Returns the animating ones.
     */ const readStatics = (now)=>{
        const byKey = {};
        statics = {};
        extras = [];
        for (const track of tracks){
            const { name } = track;
            byKey[name] = track;
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(name)) {
                extras.push(name);
                committed.add(name);
                isHeld(track) && (statics[name] = track.sampleAt(now));
            }
        }
        keys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"].filter((key)=>{
            const track = byKey[key];
            if (track && !isHeld(track)) return true;
            const value = statics[key] = track ? track.sampleAt(now) : read(owner, key);
            return value !== undefined && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDefaultTransform"])(key, value);
        });
        return byKey;
    };
    /**
     * Empty keyframe lists for the transform, if there are transforms,
     * and each other value.
     */ const listsFor = ()=>{
        const props = keys.length ? {
            transform: []
        } : {};
        for (const key of extras)props[key] = [];
        return props;
    };
    /**
     * A WAAPI animation that starts by setting its startTime.
     */ const create = (keyframes, options)=>{
        const animation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStyleAnimation"])(element, keyframes, options);
        /**
         * Something else cancelled it, so carry on on the main thread.
         */ animation.oncancel = ()=>native === animation && demote();
        native || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCompositorLayer"])(group, true);
        return native = animation;
    };
    /**
     * The keyframes of the composed transform, if every moving animation
     * shares its timing: when it starts, its duration, speed and repeats.
     * Each keyframe is at an offset one of them has, where the others
     * either have one too, or hold, and each span between keyframes has
     * the easing of the animations that move over it. Returns undefined
     * if they can't be composed.
     */ const compose = (byKey, isScroll)=>{
        const natives = {};
        let shared;
        const offsets = [];
        const all = keys.concat(extras);
        /**
         * The longest of the values on each spring's curve. Springs from
         * rest follow one curve however far they move, and the one that
         * comes to rest last has the others follow its easing, and end
         * with it.
         */ const curves = {};
        for (const key of all){
            const track = byKey[key];
            if (!track || isHeld(track)) continue;
            const keyframes = nativeOf(track, isScroll);
            if (!keyframes) return;
            natives[key] = keyframes;
            const { curve } = track.options;
            if (curve && !(curves[curve]?.[1] >= keyframes[1])) {
                curves[curve] = keyframes;
            }
        }
        for(const key in natives){
            const keyframes = natives[key];
            const longest = curves[byKey[key].options.curve];
            if (longest) {
                keyframes[1] = longest[1];
                keyframes[7] = longest[7];
            }
            if (shared && (Math.abs(keyframes[0] - shared[0]) > 1 || Math.abs(keyframes[1] - shared[1]) > 1 || keyframes[2] !== shared[2] || keyframes[3] !== shared[3] || keyframes[4] !== shared[4])) {
                return;
            }
            shared || (shared = keyframes);
            for (const offset of keyframes[5]){
                offsets.includes(offset) || offsets.push(offset);
            }
        }
        /**
         * Nothing moves.
         */ if (!shared) return null;
        offsets.sort(byTime);
        const easing = [];
        const props = listsFor();
        for(let i = 0; i < offsets.length; i++){
            const values = {};
            let spanEasing;
            for (const key of all){
                const keyframes = natives[key];
                let value = statics[key];
                if (keyframes) {
                    const kfOffsets = keyframes[5];
                    const kfValues = keyframes[6];
                    /**
                     * Its keyframe at this offset or, if it has none, the
                     * value it holds across it.
                     */ let index = kfOffsets.indexOf(offsets[i]);
                    const isOwn = index >= 0;
                    if (!isOwn) {
                        index = kfOffsets.findIndex((o)=>o > offsets[i]) - 1;
                    }
                    value = kfValues[index];
                    const isMoving = value !== kfValues[index + 1];
                    if (!isOwn && isMoving) return;
                    /**
                     * The span from this keyframe to the next has the easing
                     * of every animation that moves over it, which must agree.
                     */ if (isOwn && isMoving && i < offsets.length - 1 && kfOffsets[index + 1] === offsets[i + 1]) {
                        const ease = keyframes[7][index];
                        if (spanEasing && spanEasing !== ease) return;
                        spanEasing = ease;
                    }
                }
                props[key] ? props[key].push(value) : values[key] = value;
            }
            props.transform?.push(toTransform(values));
            i < offsets.length - 1 && easing.push(spanEasing || "linear");
        }
        return [
            shared[0],
            shared[1],
            shared[2],
            shared[3],
            shared[4],
            offsets,
            props,
            easing
        ];
    };
    /**
     * Animations whose timing isn't shared, as when one interrupts
     * another part way through, are sampled together from now until the
     * first of them ends, as keyframes the browser runs linearly between.
     * The rest are rebuilt then, from where they are. A loop that starts
     * again in that time is sampled either side of the jump (an iteration
     * ends at, not before, its boundary), so it doesn't play as a quick
     * sweep. Returns undefined if nothing finite
     * moves.
     */ const sample = (byKey, now)=>{
        let end = Infinity;
        const times = [];
        const moving = [];
        for (const track of tracks){
            if (track.speed < 0) return;
            if (isHeld(track)) continue;
            moving.push(track);
            end = Math.min(end, endTime(track));
        }
        if (!(end < Infinity)) return;
        const duration = end - now;
        const step = Math.max(sampleStep, duration / maxSamples);
        for(let t = now; t < end; t += step)times.push(t);
        times.push(end);
        for (const track of moving){
            const { startTime, speed, resolvedDuration, options } = track;
            const { delay, repeat, repeatType } = options;
            if (!repeat || repeatType !== "loop") continue;
            const start = startTime + delay / speed;
            const cycle = resolvedDuration / speed;
            for(let t = start + cycle * Math.ceil((now - start) / cycle); t < end; t += cycle){
                t > now && times.push(t, t + 0.01);
            }
        }
        times.sort(byTime);
        const at = (key, t)=>{
            const track = byKey[key];
            return track && !isHeld(track) ? track.sampleAt(t) : statics[key];
        };
        const props = listsFor();
        for (const t of times){
            const values = {};
            for (const key of keys)values[key] = at(key, t);
            props.transform?.push(toTransform(values));
            for (const key of extras)props[key].push(at(key, t));
        }
        return [
            now,
            duration,
            1,
            "normal",
            1,
            times.map((t)=>(t - now) / duration),
            props
        ];
    };
    /**
     * Replace the WAAPI animation with one built from now. Returns
     * undefined if the animations can't be composed.
     */ const animate = (now)=>{
        built.clear();
        for (const track of tracks){
            built.set(track, [
                track.at(now),
                track.speed,
                isHeld(track)
            ]);
        }
        const byKey = readStatics(now);
        let composed = compose(byKey);
        composed === undefined && (composed = sample(byKey, now));
        stop(false);
        /**
         * Everything is held, so hold it with an inline style instead.
         */ if (composed === null) {
            commit();
            return true;
        }
        if (!composed) return;
        let [start, duration, iterations, direction, speed, offsets, props, easing] = composed;
        let endDelay = 0;
        /**
         * Played once, it's built from when it starts to move until it
         * stops, as a sequence segment, holding its last keyframe until
         * the animations end.
         */ if (iterations === 1 && speed > 0) {
            const lists = Object.values(props);
            const row = (i)=>lists.map((list)=>list[i]) + "";
            let first = 0;
            let last = offsets.length - 1;
            while(first < last && row(first + 1) === row(first))first++;
            while(last > first && row(last - 1) === row(last))last--;
            if (first < last) {
                const from = offsets[first];
                const span = offsets[last] - from;
                start += from * duration / speed;
                endDelay = (1 - offsets[last]) * duration;
                duration *= span;
                offsets = offsets.slice(first, last + 1).map((offset)=>(offset - from) / span);
                for(const key in props){
                    props[key] = props[key].slice(first, last + 1);
                }
                easing && (easing = easing.slice(first, last));
                /**
                 * Until shortly before then, it isn't built, so a stagger or
                 * sequence doesn't make every element a compositor layer at
                 * once. Its motion values hold where it starts, for the
                 * renderer to write. Builds due in the same window run
                 * together, 100-200ms early, so a stagger changes layout
                 * once per batch rather than once per frame.
                 */ const wait = Math.floor((start - buildAhead) / buildAhead) * buildAhead - now;
                if (wait > 0) {
                    tracks.forEach((track)=>track.sync());
                    sleep(buildAt = wait);
                    return true;
                }
            }
        }
        /**
         * Only what moves is animated, and what doesn't is held with an
         * inline style. A transform that doesn't move, even at its
         * default, would make the element a containing block. If nothing
         * moves, the empty animation still finishes the animations.
         */ let keyframes = null;
        let hasHeld = false;
        for(const key in props){
            const values = props[key];
            values.some((v)=>v !== values[0]) ? (keyframes || (keyframes = {}))[key] = values : hasHeld = true;
        }
        hasHeld && commit();
        if (keyframes && offsets.length > 2) {
            keyframes.offset = offsets;
            easing?.some((e)=>e !== "linear") && (keyframes.easing = easing);
        }
        nativeStart = start - now;
        nativeLength = duration * iterations + endDelay;
        const animation = create(keyframes, {
            duration,
            iterations,
            direction,
            endDelay,
            easing: offsets.length > 2 ? "linear" : easing?.[0] || "linear",
            fill: "both"
        });
        speed !== 1 && (animation.playbackRate = speed);
        animation.startTime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now() + nativeStart;
        /**
         * Rebuild anything that carries on past its end.
         */ if (iterations < Infinity) animation.onfinish = wake;
        return true;
    };
    /**
     * Build one WAAPI animation on a native scroll timeline every
     * animation follows. Each animation runs from its start to its end
     * over the timeline, as one followed from JS does.
     */ const buildScroll = (timeline)=>{
        built.clear();
        const composed = compose(readStatics(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now()), true);
        stop(false);
        if (!composed) return composed === null ? commit() : demote(true);
        const props = composed[6];
        props.offset = composed[5];
        props.easing = composed[7];
        const animation = create(props, {
            duration: 1000,
            fill: "both"
        });
        animation.timeline = timeline.timeline;
        timeline.onAttach ? timeline.onAttach(animation) : animation.play();
        scrollAnimation = animation;
        group.isScrolling = true;
        /**
         * If it was held before it joined its timeline, the end of that
         * hold has nothing to return.
         */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forgetLayer"])(group);
    };
    /**
     * If no animations are left, write where they got to and cancel the
     * WAAPI animation. Returns whether the group ended.
     */ const end = ()=>{
        if (tracks.size) return false;
        isEnded = true;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forgetLayer"])(group);
        /**
         * The element may have a newer group if this one was detached
         * (see handOffElementState).
         */ getGroup(element) === group && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformGroups"].delete(element);
        group.isJS || stop();
        return true;
    };
    const build = ()=>{
        const now = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        /**
         * Finish the animations that have reached their end, which the
         * WAAPI animation has already rendered.
         */ if (!group.isJS) {
            group.isFinishing = true;
            tracks.forEach((track)=>{
                if (track.state !== "running" || track.scrollTimeline) return;
                const { speed } = track;
                /**
                 * Played backwards, it finishes at its start.
                 */ if (!(speed > 0 ? endTime(track) <= now + 1 : speed < 0 && track.at(now) <= 1)) {
                    return;
                }
                track.complete();
                /**
                 * From now it's checked for outside writes like any other
                 * static transform. If the WAAPI animation never rendered
                 * it (it was instant), rebuild with its value.
                 */ statics[track.name] = read(owner, track.name);
                built.has(track) || (needsBuild = true);
            });
            group.isFinishing = false;
        }
        isScheduled = false;
        if (isEnded) return;
        tracks.forEach((track)=>hasEnded(track) && tracks.delete(track));
        if (end()) return;
        let timeline = false;
        for (const track of tracks){
            const { scrollTimeline } = track;
            if (!track.canAccelerate || timeline !== false && scrollTimeline !== timeline) {
                return demote(true);
            }
            timeline = scrollTimeline;
        }
        /**
         * While too many elements repaint every frame, it stays on the
         * main thread, unless it's on a scroll timeline.
         */ if (!timeline && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["holdTransforms"])(group)) return demote(true);
        /**
         * Everything that kept the group on the main thread has finished,
         * so move the remaining animations back to the compositor.
         */ if (group.isJS) {
            group.isJS = false;
            needsBuild = true;
        }
        const shouldBuild = needsBuild;
        const churned = hasChurned;
        needsBuild = hasChurned = false;
        if (timeline) return buildScroll(timeline);
        if (shouldBuild || !groupSupport.retime?.(tracks, built, native, buildAt, nativeStart, nativeLength, sleep, now, churned)) {
            if (churned) {
                if (now - lastChurn < churnWindow) return demote();
                lastChurn = now;
            }
            /**
             * Timing that isn't shared runs on the main thread until it
             * is again, as when a value joining a loop ends.
             */ if (!animate(now)) return demote(true);
        } else if (buildAt !== undefined && !churned) {
            /**
             * Still waiting to build, so the values still hold where
             * they start.
             */ return;
        }
        /**
         * Held animations don't move, so set their motion values to where
         * they're held, as a JSAnimation would on its next tick. Pausing
         * and seeking schedule this, so it's once however many there are.
         */ tracks.forEach((track)=>isHeld(track) && track.sync());
    };
    const schedule = (build_, isChurn)=>{
        if (isEnded) return;
        needsBuild || (needsBuild = build_);
        hasChurned || (hasChurned = !!isChurn);
        /**
         * Build in this frame's render step, so it's in place before
         * anything reads the DOM in postRender, or straight after the
         * current task outside of a frame.
         */ if (!isScheduled) {
            isScheduled = true;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].isProcessing ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].render(build, false, true) : buildSoon(build);
        }
    };
    const demote = (canReturn)=>{
        if (group.isJS || isEnded) return;
        /**
         * Unless only another animation is holding the group on the
         * main thread, these animations stay there until they end.
         */ tracks.forEach((track)=>{
            track.isAccelerated() && track.sync();
            canReturn || (track.canAccelerate = false);
        });
        group.isJS = true;
        built.clear();
        stop();
        /**
         * Paused animations tick too, as a JSAnimation does, so one
         * paused before its first frame still renders it.
         */ tracks.forEach((track)=>hasEnded(track) || track.parent.js?.start());
        /**
         * Values on a native scroll timeline follow it from JS instead.
         */ tracks.forEach((track)=>track.scrollTimeline && track.observe());
        return true;
    };
    const group = {
        tracks,
        isJS: false,
        isFinishing: false,
        schedule,
        demote,
        scrollTime (track) {
            const progress = !group.isJS && scrollAnimation?.effect?.getComputedTiming().progress;
            return typeof progress === "number" ? progress * track.iterationDuration * 1000 : undefined;
        },
        /**
         * End the group now, rather than when it next builds, so the
         * element's transform is the caller's again as soon as its last
         * animation is stopped.
         */ release (track) {
            /**
             * Only drop the stopped animation. Others can be idle because
             * they're part way through play(), and are about to run.
             */ hasEnded(track) && tracks.delete(track);
            end() || schedule(true);
        },
        /**
         * An outside write. Rebuild once, but if it keeps happening, move
         * to the main thread.
         */ check () {
            if (group.isJS) return;
            for(const key in statics){
                if (read(owner, key) !== statics[key] && !has(key)) {
                    return schedule(true, true);
                }
            }
        }
    };
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformGroups"].set(element, group);
    return group;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "compositorLayers",
    ()=>compositorLayers,
    "forgetLayer",
    ()=>forgetLayer,
    "holdTransforms",
    ()=>holdTransforms,
    "isRepainting",
    ()=>isRepainting,
    "layerLimits",
    ()=>layerLimits,
    "markRepaint",
    ()=>markRepaint,
    "repaintHook",
    ()=>repaintHook,
    "repaintLimit",
    ()=>repaintLimit,
    "setCompositorLayer",
    ()=>setCompositorLayer,
    "transformGroups",
    ()=>transformGroups
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
;
;
const transformGroups = new WeakMap();
/**
 * Set to markRepaint when the first transform could be held, so a
 * renderer can count repaints without importing the frame loop.
 */ const repaintHook = {};
/**
 * Those running on the compositor now, and how many. Layout animations
 * share their layer budget with these.
 */ const accelerated = new Set();
let compositorLayers = 0;
const setCompositorLayer = (layer, isLayer)=>{
    isLayer ? accelerated.add(layer) : accelerated.delete(layer);
    compositorLayers = accelerated.size;
};
/**
 * An element repainted every frame by a style animating on the main thread
 * is rastered again every frame. With a compositor layer for its
 * transforms, each element is rastered on its own; without, they're
 * rastered together. From this many, a layout animation gives one that
 * repaints no layer of its own.
 */ const repaintLimit = 6;
let repainted = new Map();
let repainting = new Map();
const isMany = (elements)=>elements.size >= repaintLimit;
const isHeavy = ()=>isMany(repainting) || isMany(repainted);
/**
 * Whether an element is one of too many repainting elements.
 */ const isRepainting = (element)=>isMany(repainting) && repainting.has(element) || isMany(repainted) && repainted.has(element);
/**
 * The transforms held on the main thread while too many elements repaint.
 */ const held = new Set();
/**
 * Held transforms are only smoother than the compositor's while the main
 * thread gets to render them. So while too many elements repaint, the
 * time between frames is compared with the shortest it has been, which is
 * about a frame of the display, and the time the main thread was busy
 * between frames is split in three: Motion's frame, the browser rendering
 * it (a message posted from a frame is read once it has rendered), and
 * the rest, which is other scripts. A timer that keeps being set finds
 * the total, from how late it runs.
 *
 * If frames are long and other scripts are part of why, transforms are
 * smoother on the compositor. If only rendering is slow, they stay: the
 * main thread still renders elements that repaint together faster than
 * the compositor does apart.
 */ let interval = 1000 / 60;
let average = interval;
let others = 0;
let work = 0;
let lastTime = 0;
let frameEnd = 0;
let workTime = 0;
let busyTime = 0;
let probeTime = 0;
let port;
/**
 * Requested after a frame, so it's the last callback of the next: any
 * that run after Motion's are other scripts, not rendering.
 */ const endFrame = ()=>frameEnd = performance.now();
const probeDelay = 4;
const probe = ()=>{
    const now = performance.now();
    /**
     * Frames stop in a hidden tab, and timers run late there whatever
     * the main thread does.
     */ if (!lastTime || now - frameEnd > 500) return probeTime = 0;
    busyTime += Math.max(now - probeTime - probeDelay - 1, 0);
    probeTime = now;
    setTimeout(probe, probeDelay);
};
/**
 * With up to this many elements repainting, a compositor keeps transforms
 * at the display's rate, and no script can block it. So only more than
 * this holds transforms on the main thread. A phone's compositor draws
 * fewer than a computer's, and past `max` not at the display's rate at
 * all.
 *
 * That's every transform, not only those of the elements that repaint. A
 * layer that moves over an element makes the browser give that element a
 * layer too, so one that repaints is rastered on its own again.
 */ const layerLimits = {
    computer: 2000,
    touch: 100,
    max: 500
};
let touch;
const isTouch = ()=>typeof matchMedia !== "undefined" && (touch || (touch = matchMedia("(pointer:coarse)"))).matches;
const isOver = (limit)=>Math.max(repainting.size, repainted.size) > limit;
const isOverLimit = ()=>isOver(isTouch() ? layerLimits.touch : layerLimits.computer);
/**
 * The more of them a phone's compositor has to draw, the longer other
 * scripts have to block the main thread before it's the faster of the
 * two: past `max` more than a frame, and past twice that it never is.
 */ const isBlocked = (by)=>average > interval * by && others > (isOver(layerLimits.max) && isTouch() ? isOver(layerLimits.max * 2) ? Infinity : interval : Math.max(interval, work) / 4);
/**
 * Whether transforms are on the compositor because the main thread is
 * blocked, and how many frames it has to be free for before they return
 * to it. That doubles each time they do, so work that comes and goes
 * can't move them back and forth every second.
 */ let isAway = false;
let wait = 0;
let calm = 0;
let calmFrames = 30;
const release = (layer)=>layer.schedule(true);
const move = (away)=>{
    isAway = away;
    wait = 12;
    calm = 0;
    if (away) {
        held.forEach(release);
        held.clear();
    } else {
        accelerated.forEach(holdLayer);
    }
};
const judge = ()=>{
    const { timestamp } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"];
    /**
     * A frame long after the last is the first since the tab was hidden.
     */ if (lastTime && timestamp - lastTime < 500) {
        average += (Math.min(timestamp - lastTime, 100) - average) * 0.1;
        others += (Math.max(busyTime - workTime, 0) - others) * 0.1;
        work += (workTime - work) * 0.1;
        interval = Math.max(4, Math.min(interval, average));
    }
    lastTime = timestamp;
    busyTime = 0;
    /**
     * Until the message is read, the frame's work is only Motion's.
     */ workTime = (frameEnd = performance.now()) - timestamp;
    if (!port && typeof MessageChannel !== "undefined" && typeof requestAnimationFrame !== "undefined") {
        const channel = new MessageChannel();
        port = channel.port2;
        channel.port1.onmessage = ()=>{
            workTime += performance.now() - frameEnd;
            requestAnimationFrame(endFrame);
        };
    }
    if (!probeTime) {
        probeTime = frameEnd;
        setTimeout(probe, probeDelay);
    }
    port?.postMessage(0);
    if (wait && --wait) return;
    if (!isAway) {
        isBlocked(1.25) ? move(true) : accelerated.forEach(holdLayer);
    } else if (isBlocked(1.1)) {
        calm = 0;
    } else if (++calm >= calmFrames) {
        calmFrames *= 2;
        move(false);
    }
};
/**
 * Whether a transform should stay on the main thread because too many
 * elements repaint. It's told when they stop.
 */ const holdTransforms = (layer)=>!!(repaintHook.mark = markRepaint) && isHeavy() && !isAway && isOverLimit() && !!held.add(layer);
const holdLayer = (layer)=>layer.isScrolling || holdTransforms(layer) && layer.demote(true);
/**
 * A transform that ended while it was held has nothing to return to the
 * compositor. Forgotten, it doesn't keep its element for as long as the
 * others repaint.
 */ const forgetLayer = (layer)=>held.delete(layer);
const nextFrame = ()=>{
    repainted = repainting;
    repainting = new Map();
    /**
     * A value that's still animating repaints its element again, if not
     * on this frame: a colour near its target is a new value only every
     * few frames. So its element still counts, rather than transforms
     * moving to the compositor and back between changes.
     */ repainted.forEach((value, element)=>value?.animation?.state === "running" && repainting.set(element, value));
    /**
     * Transforms held on the main thread move back to the compositor when
     * the elements no longer repaint, or are no longer too many. Nothing
     * is measured until they are again.
     */ if (isHeavy() && isOverLimit()) {
        judge();
    } else {
        move(true);
        isAway = false;
        wait = lastTime = others = work = 0;
        average = interval = 1000 / 60;
        calmFrames = 30;
    }
    repainted.size ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].postRender(nextFrame) : lastTime = 0;
};
/**
 * Note that an element repaints this frame, for a value if it's given.
 */ const markRepaint = (element, value)=>{
    if (repainting.has(element)) {
        value && repainting.set(element, value);
        return;
    }
    repainting.size || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].postRender(nextFrame);
    repainting.set(element, value);
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "retime",
    ()=>retime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)");
;
/**
 * If every animation of a transform group has been paused, played,
 * seeked or sped up together since its WAAPI animation was built, do
 * the same to it. Returns false if it needs rebuilding instead.
 */ const retime = (tracks, built, native, /**
 * How long after it was last built to build it, while waiting.
 */ buildAt, /**
 * When the WAAPI animation starts, relative to when the group was
 * built, and how long it runs.
 */ nativeStart, nativeLength, /**
 * Build after a delay, or with none, only cancel the build that's
 * waiting.
 */ sleep, now, isSeek)=>{
    let elapsed;
    let rate = 0;
    let last;
    for (const track of tracks){
        last = track;
        const state = built.get(track);
        if (!state) return false;
        const [builtTime, builtSpeed, wasHeld] = state;
        const trackTime = track.at(now);
        const trackHeld = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$TransformAnimation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHeld"])(track);
        /**
         * With nothing on the compositor, a held animation is set
         * where it's held, so it can be seeked as often as needed.
         */ if (wasHeld) {
            if (trackHeld && (trackTime === builtTime || !native)) continue;
            return false;
        }
        const trackElapsed = (trackTime - builtTime) / builtSpeed;
        const trackRate = trackHeld ? 0 : track.speed / builtSpeed;
        if (elapsed === undefined) {
            elapsed = trackElapsed;
            rate = trackRate;
        } else if (Math.abs(trackElapsed - elapsed) > 1 || trackRate !== rate) {
            return false;
        }
    }
    /**
     * Waiting to build, the values hold where they start, so only
     * when to build changes. Held, there's nothing to build yet.
     */ if (buildAt !== undefined) {
        if (elapsed === undefined || isSeek && rate) return false;
        sleep();
        if (rate < 0) {
            /**
             * Played backwards from before it moves, it never does,
             * so it only finishes, once back at its start.
             */ sleep(last.at(now) / -last.speed + 16);
        } else if (rate) {
            const delay = (buildAt - elapsed) / rate;
            if (delay < 1) return false;
            sleep(delay);
        }
        return true;
    }
    if (elapsed === undefined || !native) return true;
    /**
     * Seeking to before it starts, or past its end, rebuilds. A seek
     * every frame then moves the group to the main thread.
     */ const local = elapsed - nativeStart;
    if (local < 0 && (isSeek || nativeStart <= 0) || local >= nativeLength) {
        return false;
    }
    if (rate) {
        if (native.updatePlaybackRate && native.playState === "running" && Math.abs(Number(native.currentTime) - local) < 20) {
            /**
             * Only the speed changed. Setting playbackRate and
             * startTime restarts a running compositor animation, which
             * can render the underlying value for a frame.
             */ native.playbackRate !== rate && native.updatePlaybackRate(rate);
        } else {
            native.playbackRate !== rate && (native.playbackRate = rate);
            native.startTime = now - local / rate;
        }
    } else {
        /**
         * Hold it without pause(), whose pending pause setting
         * currentTime would end at once, leaving WebKit holding its
         * ready time (see create()).
         */ native.startTime = null;
        native.currentTime = local;
    }
    return true;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "acceleratedValues",
    ()=>acceleratedValues
]);
/**
 * A list of values that can be hardware-accelerated.
 *
 * Colors aren't included: WAAPI mixes them in sRGB, but JS animations
 * (and the sampler that estimates a WAAPI value on interrupt) mix them
 * in linear color space, so interrupting one would visibly jump.
 */ const acceleratedValues = new Set([
    "opacity",
    "clipPath",
    "filter",
    "transform"
]);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasBrowserOnlyColors",
    ()=>hasBrowserOnlyColors
]);
const browserColorFunctions = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
const hasBrowserOnlyColors = (keyframes)=>keyframes.some((keyframe)=>typeof keyframe === "string" && browserColorFunctions.test(keyframe));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateLinearEasing",
    ()=>generateLinearEasing
]);
const generateLinearEasing = (easing, duration, resolution = 10 // as milliseconds
)=>{
    let points = "";
    const numPoints = Math.max(Math.round(duration / resolution), 2);
    for(let i = 0; i < numPoints; i++){
        points += Math.round(easing(i / (numPoints - 1)) * 10000) / 10000 + ", ";
    }
    return `linear(${points.substring(0, points.length - 2)})`;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "needsMixer",
    ()=>needsMixer
]);
/**
 * Whether an animation needs its mixer, which WAAPI can't call. Numbers
 * blend as usual, and an animation whose mixer declines every pair runs
 * as it would without one.
 */ const needsMixer = ({ mixer, keyframes })=>mixer && typeof keyframes[0] !== "number" && keyframes.some((keyframe, i)=>i && mixer(keyframes[i - 1], keyframe));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/attr/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addAttrValue",
    ()=>addAttrValue,
    "attrEffect",
    ()=>attrEffect,
    "getAttrRender",
    ()=>getAttrRender
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$utils$2f$camel$2d$to$2d$dash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-dom-effect.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs [app-client] (ecmascript)");
;
;
;
;
;
function canSetAsProperty(element, name) {
    if (!(name in element)) return false;
    const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), name) || Object.getOwnPropertyDescriptor(element, name);
    // Check if it has a setter
    return descriptor && typeof descriptor.set === "function";
}
/**
 * The function that writes `key` as an attribute.
 *
 * `name` is the attribute written when it differs from the key the value
 * is stored under, e.g. `attrX` -> `x`. Numbers take the attribute's
 * default unit (`x: 100` -> `"100px"`), as they do when key and name match.
 */ const getAttrRender = (element, { latestValues }, key, name = key)=>{
    const isProp = canSetAsProperty(element, name);
    if (!isProp && (name.startsWith("data") || name.startsWith("aria"))) {
        name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$utils$2f$camel$2d$to$2d$dash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["camelToDash"])(name);
    }
    const type = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][name];
    /**
     * Set attribute directly via property if available
     */ return isProp ? ()=>{
        element[name] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(latestValues[key], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key]);
    } : ()=>{
        const v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(latestValues[key], type);
        if (v === null || v === undefined) {
            element.removeAttribute(name);
        } else {
            element.setAttribute(name, String(v));
        }
    };
};
const addAttrValue = (element, state, key, value, name)=>state.set(key, value, getAttrRender(element, state, key, name));
const attrEffect = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelectorEffect"])(/*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createEffect"])(addAttrValue));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addStyleValue",
    ()=>addStyleValue,
    "getStyleRender",
    ()=>getStyleRender,
    "getTransformRender",
    ()=>getTransformRender,
    "isStyleSubject",
    ()=>isStyleSubject,
    "readStyleValue",
    ()=>readStyleValue,
    "sharedRender",
    ()=>sharedRender,
    "styleEffect",
    ()=>styleEffect,
    "styleSubjectEffect",
    ()=>styleSubjectEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/store.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$html$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/is-html-element.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$svg$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/is-svg-element.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-dom-effect.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/output.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * A write function every key of a kind shares, e.g. each independent
 * transform writes `transform`. Made once per node.
 */ const sharedRender = (node, name, create)=>{
    const shared = node.shared || (node.shared = {});
    return shared[name] || (shared[name] = Object.assign(create(), {
        shared: true
    }));
};
/**
 * A latest value in its default unit, e.g. `originX: 50` -> `"50%"`.
 */ const styleValue = (node, key)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(node.latestValues[key], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key]);
/**
 * The transforms record a transformTemplate is given. Without a
 * template nothing is written to it.
 */ const noTemplateTransforms = {};
/**
 * The function that writes `transform` from the node's independent
 * transforms (`x`, `scale` etc).
 */ const getTransformRender = (element, node, key)=>{
    const render = sharedRender(node, "transform", ()=>{
        /**
         * The transforms bound to this node, in the order they're
         * written, so each write visits these rather than every
         * transform there is. A component can also set a latest value
         * without binding it, so it visits them all.
         */ const keys = [];
        const isAnimating = (key)=>node.values?.get(key)?.isAnimating();
        const order = node.scheduleRender ? undefined : keys;
        const { style } = element;
        /**
         * An SVG element's transforms are relative to its own box, with
         * the origin at its centre, as an HTML element's are.
         */ const isSVG = element.ownerSVGElement !== undefined && element.tagName !== "svg";
        const render = ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformGroups"].get(element)?.check();
            const { latestValues } = node;
            /**
             * A `transform` value is written as any other style, and
             * takes the place of one built from independent
             * transforms.
             */ if (latestValues.transform) return;
            const { transformTemplate } = node.getProps();
            const transform = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTransform"])(latestValues, transformTemplate ? {} : noTemplateTransforms, transformTemplate, order);
            /**
             * Passing through its defaults mid-animation, a transform
             * is kept, as none would stop the element being a
             * containing block, and starting again changes layout
             * each time. Once it ends, none is written.
             */ const isHeld = transform === "none" && style.transform && style.transform !== "none" && keys.some(isAnimating);
            style.transform = isHeld ? "translateX(0px)" : transform;
            /**
             * An animation can end without writing again, e.g. a
             * WAAPI one that sets its final value before it completes.
             * Check again next frame, so none is written once it ends.
             */ isHeld && node.schedule?.(render);
            if (isSVG) {
                style.transformOrigin || (style.transformOrigin = "50% 50%");
                style.transformBox || (style.transformBox = latestValues.transformBox || node.getProps().style?.transformBox || "fill-box");
            }
        };
        return Object.assign(render, {
            keys
        });
    });
    /**
     * Keep the bound transforms in the order they're written.
     */ const { keys } = render;
    key && !keys.includes(key) && keys.splice(0, keys.length, ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"].filter((k)=>k === key || keys.includes(k)));
    return render;
};
/**
 * The function that writes `key` to an element's style.
 */ const getStyleRender = (element, node, key)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key) ? getTransformRender(element, node, key) : key.startsWith("origin") ? sharedRender(node, "origin", ()=>()=>{
            element.style.transformOrigin = `${styleValue(node, "originX") ?? "50%"} ${styleValue(node, "originY") ?? "50%"} ${styleValue(node, "originZ") ?? 0}`;
        }) : getValueRender(element, node, key);
/**
 * The function that writes a style or a CSS variable.
 */ const getValueRender = (element, node, key)=>{
    /**
     * A style animating on the main thread repaints the element every
     * frame. Count it, as with too many such elements, transforms cost
     * less on the main thread than on the compositor. A CSS variable is
     * never composited.
     */ const isComposited = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acceleratedValues"].has(key);
    return ()=>{
        if (!isComposited) {
            const value = node.values?.get(key);
            value?.isAnimating() && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["repaintHook"].mark?.(element, value);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$output$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStyle"])(element, key, styleValue(node, key));
    };
};
const addStyleValue = (element, node, key, value)=>node.set(key, value, getStyleRender(element, node, key));
const isStyleSubject = (subject)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$html$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHTMLElement"])(subject) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$svg$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSVGElement"])(subject);
/**
 * Reads the current value of a style from the element, as the initial
 * keyframe when `animate()` targets an element via this effect. Transforms
 * are parsed out of the computed matrix; everything else is the computed
 * style. Units aren't converted to match the target keyframes. A style
 * the browser can't report is 0, as a VisualElement reports it.
 */ const readStyleValue = (element, key)=>{
    if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readTransformValue"])(element, key);
    }
    const computedStyle = getComputedStyle(element);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVar"])(key) ? computedStyle.getPropertyValue(key) : computedStyle[key];
    return typeof value === "string" && value.trim() || 0;
};
/**
 * The per-element effect `animate()` binds through, so HTML values share
 * a node with a direct `styleEffect()` call and with the element's motion
 * component, if it has one. The exported `styleEffect` is this wrapped to
 * also accept selectors. `animate()` attaches the `test` and `read` hooks
 * (see animation/animate/element.ts), so a `styleEffect()` import alone
 * doesn't bundle the computed-style readers.
 */ const styleSubjectEffect = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createEffect"])(addStyleValue, {
    nodes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nodeStore"]
});
const styleEffect = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelectorEffect"])(styleSubjectEffect);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/output.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "animateStyle",
    ()=>animateStyle,
    "createStyleAnimation",
    ()=>createStyleAnimation,
    "setStyle",
    ()=>setStyle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs [app-client] (ecmascript)");
;
/**
 * The style effect's output to an element. Animations hand their values to
 * these rather than writing styles or starting WAAPI animations themselves.
 */ /**
 * Write a style, or a CSS variable, as an inline style.
 */ function setStyle(element, name, value) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVar"])(name) ? element.style.setProperty(name, value) : element.style[name] = value;
}
/**
 * Start a WAAPI animation of an element's styles.
 */ const animateStyle = (element, keyframes, options)=>element.animate(keyframes, options);
/**
 * Make a WAAPI animation of an element's styles that starts when its
 * startTime is set. Playing it first, as element.animate() does, would
 * leave WebKit holding that play's ready time once startTime ends the
 * play, and it uses that for the next updatePlaybackRate(), so the
 * animation would jump.
 */ const createStyleAnimation = (element, keyframes, options)=>new Animation(new KeyframeEffect(element, keyframes, options));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/svg/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addSVGValue",
    ()=>addSVGValue,
    "getSVGValueRender",
    ()=>getSVGValueRender,
    "isSVGStyle",
    ()=>isSVGStyle,
    "readSVGValue",
    ()=>readSVGValue,
    "svgEffect",
    ()=>svgEffect,
    "svgSubjectEffect",
    ()=>svgSubjectEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$utils$2f$camel$2d$to$2d$dash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/store.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$build$2d$attrs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$attr$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/attr/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-dom-effect.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
/**
 * Whether `key` is written to an SVG element's style whatever the
 * browser supports as a CSS property.
 */ const isSVGStyle = (key)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key) || key.startsWith("origin") || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVar"])(key);
/**
 * The function that writes `key` to an SVG element. It's a style if the
 * browser has it as a CSS property, and an attribute otherwise.
 */ const getSVGValueRender = (element, node, key)=>{
    const { latestValues } = node;
    /**
     * pathLength, pathSpacing and pathOffset are a dash pattern on a
     * path normalised to a length of 1. Unitless, as Safari scales px
     * values when the page is zoomed.
     */ if (key.startsWith("path") && !__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
        return key === "pathOffset" ? ()=>{
            element.setAttribute("pathLength", "1");
            element.setAttribute("stroke-dashoffset", `${-latestValues.pathOffset}`);
        } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedRender"])(node, "dash", ()=>()=>{
                const { pathLength = 1, pathSpacing } = latestValues;
                element.setAttribute("pathLength", "1");
                element.setAttribute("stroke-dasharray", `${pathLength} ${pathSpacing ?? 1 - Number(pathLength)}`);
            });
    }
    if (key.startsWith("attr")) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$attr$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAttrRender"])(element, node, key, convertAttrKey(key));
    }
    if (key === "d") {
        /**
         * `d` is a CSS property in Chrome and Firefox, but only as
         * `path(...)`, so path data goes to the attribute, taken out of
         * `path(...)` if it's written that way. Path data itself has no
         * quotes or brackets.
         */ return ()=>{
            const d = latestValues.d?.replace(/path\(|["')]/g, "");
            d === undefined ? element.removeAttribute(key) : element.setAttribute(key, d);
        };
    }
    /**
     * Transforms and origins aren't CSS properties (bar `x`/`y` in some
     * browsers), so check them by name rather than `key in element.style`.
     * `offset` is a CSS property for motion paths, but on a gradient
     * stop it's the attribute.
     */ return (isSVGStyle(key) || key in element.style && !(key === "offset" && element.tagName === "stop") ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStyleRender"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$attr$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAttrRender"])(element, node, key);
};
const addSVGValue = (element, node, key, value)=>node.set(key, value, getSVGValueRender(element, node, key));
/**
 * Reads the current value of `key` from an SVG element as the origin of
 * an animation: transforms start from their defaults, CSS variables and
 * the few CSS-only properties come from computed style, falling back to
 * the attribute when that's empty (e.g. the element isn't rendered), and
 * everything else is read from the attribute, dash-cased (`strokeWidth`
 * -> `stroke-width`) or, failing that, as written (`baseFrequency`).
 */ const readSVGValue = (element, key)=>{
    if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key]?.default || 0;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$is$2d$css$2d$var$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVar"])(key) || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$build$2d$attrs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cssStyleProperties"].includes(key)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readStyleValue"])(element, key) || element.getAttribute((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$utils$2f$camel$2d$to$2d$dash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["camelToDash"])(key)) || 0;
    }
    key = convertAttrKey(key);
    return element.getAttribute((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$utils$2f$camel$2d$to$2d$dash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["camelToDash"])(key)) ?? element.getAttribute(key) ?? undefined;
};
/**
 * The per-element effect `animate()` binds through, so SVG values share
 * a node with a direct `svgEffect()` call. `animate()` attaches the `test`
 * and `read` hooks, as for the style effect.
 */ const svgSubjectEffect = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createEffect"])(addSVGValue, {
    nodes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nodeStore"]
});
const svgEffect = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$utils$2f$create$2d$dom$2d$effect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelectorEffect"])(svgSubjectEffect);
function convertAttrKey(key) {
    return key.replace(/^attr([A-Z])/, (_, firstChar)=>firstChar.toLowerCase());
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-dom-effect.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSelectorEffect",
    ()=>createSelectorEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs [app-client] (ecmascript)");
;
function createSelectorEffect(subjectEffect) {
    const effect = (subject, values)=>{
        const elements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElements"])(subject);
        const subscriptions = [];
        for (const element of elements){
            const remove = subjectEffect(element, values);
            subscriptions.push(remove);
        }
        return ()=>{
            for (const remove of subscriptions)remove();
        };
    };
    const { get, flush, state } = subjectEffect;
    return Object.assign(effect, {
        /**
         * Forwarded rather than copied, as `animate()` attaches these to
         * the per-element effect after it's made.
         */ test: (subject)=>subjectEffect.test(subject),
        read: (subject, key, keyframes)=>subjectEffect.read(subject, key, keyframes),
        get: get,
        flush,
        state
    });
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createEffect",
    ()=>createEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$node$2f$MotionNode$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/node/MotionNode.mjs [app-client] (ecmascript)");
;
function createEffect(addValue, { step, sync, nodes, ...options } = {}) {
    const own = new WeakMap();
    /**
     * A subject in a shared store can be owned by another effect's
     * node, which writes its keys differently. This effect then keeps
     * its own.
     */ const state = (subject)=>{
        const node = nodes?.get(subject);
        return node?.bind === addValue ? node : own.get(subject);
    };
    const getNode = (subject)=>{
        let node = state(subject);
        if (!node) {
            node = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$node$2f$MotionNode$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionNode"](step, sync);
            node.current = subject;
            node.bind = addValue;
            node.read = options.read;
            (nodes && !nodes.has(subject) ? nodes : own).set(subject, node);
        }
        return node;
    };
    const effect = (subject, values)=>{
        const node = getNode(subject);
        const subscriptions = [];
        for(const key in values){
            subscriptions.push(addValue(subject, node, key, values[key]));
        }
        return ()=>{
            for (const cancel of subscriptions)cancel();
        };
    };
    return Object.assign(effect, options, {
        get: (subject, key)=>state(subject)?.getValue(key),
        flush: (subject)=>state(subject)?.flush(),
        state,
        node: getNode
    });
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/events/add-dom-event.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addDomEvent",
    ()=>addDomEvent
]);
function addDomEvent(target, eventName, handler, options = {
    passive: true
}) {
    target.addEventListener(eventName, handler, options);
    return ()=>target.removeEventListener(eventName, handler, options);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/events/event-info.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addPointerInfo",
    ()=>addPointerInfo,
    "extractEventInfo",
    ()=>extractEventInfo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs [app-client] (ecmascript)");
;
function extractEventInfo(event) {
    return {
        point: {
            x: event.pageX,
            y: event.pageY
        }
    };
}
const addPointerInfo = (handler)=>(event)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimaryPointer"])(event) && handler(event, extractEventInfo(event));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/batcher.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRenderBatcher",
    ()=>createRenderBatcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$order$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/order.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$render$2d$step$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/render-step.mjs [app-client] (ecmascript)");
;
;
;
const maxElapsed = 40;
function createRenderBatcher(scheduleNextBatch, allowKeepAlive, state = {
    delta: 0.0,
    timestamp: 0.0,
    isProcessing: false
}) {
    let runNextFrame = false;
    let useDefaultElapsed = true;
    const flagRunNextFrame = ()=>runNextFrame = true;
    const steps = {};
    const schedule = {};
    for (const key of __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$order$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stepsOrder"]){
        const step = steps[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$render$2d$step$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRenderStep"])(flagRunNextFrame);
        schedule[key] = (process, keepAlive = false, immediate = false)=>{
            if (!runNextFrame) wake();
            return step.schedule(process, keepAlive, immediate);
        };
    }
    const { setup, read, resolveKeyframes, preUpdate, update, preRender, render, postRender } = steps;
    const processBatch = ()=>{
        const useManualTiming = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].useManualTiming;
        const timestamp = useManualTiming ? state.timestamp : performance.now();
        runNextFrame = false;
        if (!useManualTiming) {
            state.delta = useDefaultElapsed ? 1000 / 60 : Math.max(Math.min(timestamp - state.timestamp, maxElapsed), 1);
        }
        state.timestamp = timestamp;
        state.isProcessing = true;
        // Unrolled render loop for better per-frame performance
        setup.process(state);
        read.process(state);
        resolveKeyframes.process(state);
        preUpdate.process(state);
        update.process(state);
        preRender.process(state);
        render.process(state);
        postRender.process(state);
        state.isProcessing = false;
        if (runNextFrame && allowKeepAlive) {
            useDefaultElapsed = false;
            scheduleNextBatch(processBatch);
        }
    };
    const wake = ()=>{
        runNextFrame = true;
        useDefaultElapsed = true;
        if (!state.isProcessing) {
            scheduleNextBatch(processBatch);
        }
    };
    const cancel = (process)=>{
        for(let i = 0; i < __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$order$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stepsOrder"].length; i++){
            steps[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$order$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stepsOrder"][i]].cancel(process);
        }
    };
    return {
        schedule,
        cancel,
        state,
        steps
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "frameData",
    ()=>frameData
]);
/**
 * The frameloop's state, kept apart from the frameloop itself so that
 * reading it doesn't bundle the scheduler.
 */ const frameData = {
    delta: 0.0,
    timestamp: 0.0,
    isProcessing: false
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cancelFrame",
    ()=>cancelFrame,
    "frame",
    ()=>frame,
    "frameSteps",
    ()=>frameSteps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/noop.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$batcher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/batcher.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
;
;
;
const frameBatcher = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$batcher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRenderBatcher"])(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"], true, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"]);
const frame = /* @__PURE__ */ (()=>frameBatcher.schedule)();
const cancelFrame = /* @__PURE__ */ (()=>frameBatcher.cancel)();
const frameSteps = /* @__PURE__ */ (()=>frameBatcher.steps)();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/microtask.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cancelMicrotask",
    ()=>cancelMicrotask,
    "microtask",
    ()=>microtask
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$batcher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/batcher.mjs [app-client] (ecmascript)");
;
const microtaskBatcher = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$batcher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRenderBatcher"])(queueMicrotask, false);
const microtask = /* @__PURE__ */ (()=>microtaskBatcher.schedule)();
const cancelMicrotask = /* @__PURE__ */ (()=>microtaskBatcher.cancel)();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/order.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "stepsOrder",
    ()=>stepsOrder
]);
const stepsOrder = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender"
];
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/render-step.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRenderStep",
    ()=>createRenderStep
]);
function createRenderStep(runNextFrame) {
    /**
     * We create and reuse two queues, one to queue jobs for the current frame
     * and one for the next. We reuse to avoid triggering GC after x frames.
     */ let thisFrame = new Set();
    let nextFrame = new Set();
    /**
     * Track whether we're currently processing jobs in this step. This way
     * we can decide whether to schedule new jobs for this frame or next.
     */ let isProcessing = false;
    let flushNextFrame = false;
    /**
     * The callback currently running. If it schedules itself with `immediate`
     * it's left in place, so as before it doesn't run again this step.
     */ let running;
    /**
     * A set of processes which were marked keepAlive when scheduled.
     * A keepAlive process is always also held by a frame queue until
     * it's cancelled, so a Set has the same lifetime semantics as a
     * WeakSet here while being considerably faster to query every frame.
     */ const toKeepAlive = new Set();
    /**
     * Set by process() before any callback runs.
     */ let latestFrameData;
    function triggerCallback(callback) {
        if (toKeepAlive.has(callback)) {
            nextFrame.add(callback);
            runNextFrame();
        }
        (running = callback)(latestFrameData);
    }
    const step = {
        /**
         * Schedule a process to run on the next frame.
         */ schedule: (callback, keepAlive = false, immediate = false)=>{
            const addToCurrentFrame = immediate && isProcessing;
            const queue = addToCurrentFrame ? thisFrame : nextFrame;
            if (keepAlive) toKeepAlive.add(callback);
            /**
             * A callback scheduled with `immediate` during processing may
             * already have run this step (for instance, a value it reads was
             * changed by a later callback). Re-adding moves it to the end of
             * the queue, so it runs again. The running callback is excluded,
             * so one that re-schedules itself can't loop forever.
             */ addToCurrentFrame && callback !== running && queue.delete(callback);
            queue.add(callback);
            return callback;
        },
        /**
         * Cancel the provided callback from running on the next frame.
         */ cancel: (callback)=>{
            nextFrame.delete(callback);
            toKeepAlive.delete(callback);
        },
        /**
         * Execute all schedule callbacks.
         */ process: (frameData)=>{
            latestFrameData = frameData;
            /**
             * If we're already processing we've probably been triggered by a flushSync
             * inside an existing process. Instead of executing, mark flushNextFrame
             * as true and ensure we flush the following frame at the end of this one.
             */ if (isProcessing) {
                flushNextFrame = true;
                return;
            }
            isProcessing = true;
            // Swap this frame and the next to avoid GC
            const prevFrame = thisFrame;
            thisFrame = nextFrame;
            nextFrame = prevFrame;
            // Execute this frame
            thisFrame.forEach(triggerCallback);
            // Clear the frame so no callbacks remain. This is to avoid
            // memory leaks should this render step not run for a while.
            thisFrame.clear();
            running = undefined;
            isProcessing = false;
            if (flushNextFrame) {
                flushNextFrame = false;
                step.process(frameData);
            }
        }
    };
    return step;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "time",
    ()=>time
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
;
;
let now;
function clearTime() {
    now = undefined;
}
/**
 * An eventloop-synchronous alternative to performance.now().
 *
 * Ensures that time measurements remain consistent within a synchronous context.
 * Usually calling performance.now() twice within the same synchronous context
 * will return different values which isn't useful for animations when we're usually
 * trying to sync animations to the same frame.
 */ const time = {
    now: ()=>{
        if (now === undefined) {
            time.set(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].isProcessing || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].useManualTiming ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].timestamp : performance.now());
        }
        return now;
    },
    set: (newTime)=>{
        now = newTime;
        queueMicrotask(clearTime);
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isDragActive",
    ()=>isDragActive,
    "isDragging",
    ()=>isDragging
]);
const isDragging = {
    x: false,
    y: false
};
function isDragActive() {
    return isDragging.x || isDragging.y;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/hover.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hover",
    ()=>hover
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$setup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs [app-client] (ecmascript)");
;
;
;
function isValidHover(event) {
    return !(event.pointerType === "touch" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDragActive"])());
}
/**
 * Create a hover gesture. hover() is different to .addEventListener("pointerenter")
 * in that it has an easier syntax, filters out polyfilled touch events, interoperates
 * with drag gestures, and automatically removes the "pointerleave" event listener when the hover ends.
 *
 * @public
 */ function hover(elementOrSelector, onHoverStart, options = {}) {
    onHoverStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bindToScope"])(onHoverStart);
    const [elements, eventOptions, cancel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$setup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setupGesture"])(elementOrSelector, options);
    elements.forEach((element)=>{
        let isPressed = false;
        let deferredHoverEnd = false;
        let hoverEndCallback;
        const removePointerLeave = ()=>{
            element.removeEventListener("pointerleave", onPointerLeave);
        };
        const endHover = (event)=>{
            if (hoverEndCallback) {
                hoverEndCallback(event);
                hoverEndCallback = undefined;
            }
            removePointerLeave();
        };
        const onPointerUp = (event)=>{
            isPressed = false;
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("pointercancel", onPointerUp);
            if (deferredHoverEnd) {
                deferredHoverEnd = false;
                endHover(event);
            }
        };
        const onPointerDown = ()=>{
            isPressed = true;
            window.addEventListener("pointerup", onPointerUp, eventOptions);
            window.addEventListener("pointercancel", onPointerUp, eventOptions);
        };
        const onPointerLeave = (leaveEvent)=>{
            if (leaveEvent.pointerType === "touch") return;
            if (isPressed) {
                deferredHoverEnd = true;
                return;
            }
            endHover(leaveEvent);
        };
        const onPointerEnter = (enterEvent)=>{
            if (!isValidHover(enterEvent)) return;
            deferredHoverEnd = false;
            const onHoverEnd = onHoverStart(element, enterEvent);
            if (typeof onHoverEnd !== "function") return;
            hoverEndCallback = onHoverEnd;
            element.addEventListener("pointerleave", onPointerLeave, eventOptions);
        };
        element.addEventListener("pointerenter", onPointerEnter, eventOptions);
        element.addEventListener("pointerdown", onPointerDown, eventOptions);
    });
    return cancel;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "press",
    ()=>press
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$html$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/is-html-element.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$node$2d$or$2d$child$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$setup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$is$2d$keyboard$2d$accessible$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$keyboard$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Filter out events that are not primary pointer events, or are triggering
 * while a Motion gesture is active.
 */ function isValidPressEvent(event) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimaryPointer"])(event) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDragActive"])();
}
const claimedPointerDownEvents = new WeakSet();
/**
 * Max distance in px between consecutive presses of a `count` sequence.
 * Android's `ViewConfiguration` double tap slop is 100dp.
 */ const sequenceSlop = 100;
/**
 * Max distance in px a pointer can move during a held press (`hold`
 * pending, or `repeat`). Android's `ViewConfiguration` touch slop is 8dp.
 */ const holdSlop = 8;
const exceeds = (a, b, max)=>Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) > max;
const preventDefault = (event)=>event.preventDefault();
/**
 * Create a press gesture.
 *
 * Press is different to `"pointerdown"`, `"pointerup"` in that it
 * automatically filters out secondary pointer events like right
 * click and multitouch.
 *
 * It also adds accessibility support for keyboards, where
 * an element with a press gesture will receive focus and
 *  trigger on Enter `"keydown"` and `"keyup"` events.
 *
 * This is different to a browser's `"click"` event, which does
 * respond to keyboards but only for the `"click"` itself, rather
 * than the press start and end/cancel. The element also needs
 * to be focusable for this to work, whereas a press gesture will
 * make an element focusable by default.
 *
 * `onPressStart` fires on the first pointer or key down, and can return
 * a function to call when the press ends, or an object of handlers for
 * this press:
 *
 * ```js
 * press(button, () => ({
 *   onHold: (progress) => {},
 *   onComplete: (event, { success }) => {},
 * }), { hold: 0.5 })
 * ```
 *
 * @public
 */ function press(targetOrSelector, onPressStart, options = {}) {
    onPressStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bindToScope"])(onPressStart);
    const [targets, eventOptions, cancelEvents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$setup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setupGesture"])(targetOrSelector, options);
    const sequences = new WeakMap();
    const startPress = (startEvent)=>{
        const target = startEvent.currentTarget;
        if (!isValidPressEvent(startEvent)) return;
        if (claimedPointerDownEvents.has(startEvent)) return;
        if (options.stopPropagation) {
            claimedPointerDownEvents.add(startEvent);
        }
        /**
         * Options are read per press so they can be updated between presses.
         */ const { count: presses = 1, countTimeout = 0.3, hold = 0, repeat } = options;
        const downTime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        const holdTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(hold);
        const timeout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(countTimeout);
        let previous = sequences.get(target);
        /**
         * A press during a `count` sequence continues it. If it's too late
         * or too far away, the sequence is cancelled and this press starts
         * a new one.
         */ if (previous?.expire(exceeds(previous.event, startEvent, sequenceSlop))) {
            previous = undefined;
        } else if (previous) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(previous.expire);
            sequences.delete(target);
        }
        const count = previous ? previous.count + 1 : 1;
        const isFinal = count >= presses;
        const isHeld = isFinal && (hold || repeat);
        let isActive = !hold;
        let repeats = 0;
        let handlers;
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPressing"].add(target);
        if (previous) {
            handlers = previous.handlers;
        } else {
            const result = onPressStart(target, startEvent);
            handlers = typeof result === "function" ? {
                onComplete: result
            } : result || {};
        }
        isFinal && isActive && handlers.onActive?.();
        /**
         * While held, `onHold` reports progress from 0 to 1 over `hold`,
         * then over each `repeat`. Each cycle reports exactly 1 at its end,
         * then 0 on the next frame.
         */ const repeatTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$time$2d$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["secondsToMilliseconds"])(repeat);
        let length = holdTime || repeatTime;
        let cycleEnd = downTime + length;
        let isCycleStart = true;
        const tick = ()=>{
            if (eventOptions.signal.aborted) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(tick);
            let progress = Math.min(1 - (cycleEnd - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now()) / length, 1);
            /**
             * The frame after a boundary reports 0, so each cycle visibly
             * restarts. Boundaries are timed from `downTime`, so this
             * doesn't delay the next one. If a long frame has already
             * passed the next boundary, it reports 1 instead.
             */ if (isCycleStart && progress < 1) progress = 0;
            isCycleStart = false;
            handlers.onHold?.(progress);
            if (progress < 1) return;
            if (isActive) {
                handlers.onRepeat?.(++repeats);
            } else {
                isActive = true;
                handlers.onActive?.();
            }
            if (repeat) {
                isCycleStart = true;
                cycleEnd += length = repeatTime;
            } else {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(tick);
            }
        };
        /**
         * End listeners run in the capture phase so a descendant calling
         * stopPropagation() in its own pointerup handler can't prevent the
         * press gesture from ending. This also keeps the gesture-end
         * ordering consistent with the drag gesture. See #2794.
         */ const endEventOptions = {
            ...eventOptions,
            capture: true
        };
        const onPointerEnd = (endEvent, success)=>{
            /**
             * Another touch lifting (for instance after a pinch) doesn't
             * end the press.
             */ if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimaryPointer"])(endEvent)) return;
            window.removeEventListener("pointerup", onPointerUp, endEventOptions);
            window.removeEventListener("pointercancel", onPointerCancel, endEventOptions);
            window.removeEventListener("pointermove", onPointerMove, endEventOptions);
            target.removeEventListener("contextmenu", preventDefault);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(tick);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPressing"].delete(target);
            /**
             * A press that ends while a drag is active is a cancel.
             */ if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDragActive"])()) success = false;
            if (success && !isFinal) {
                /**
                 * Wait for the next press of the sequence, and cancel the
                 * gesture if it doesn't arrive in time.
                 */ const end = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
                /**
                 * Cancels the sequence if it's `force`d, or the interval
                 * has passed. Runs every frame, where `force` is frame
                 * data, so it's checked with `=== true`.
                 */ const expire = (force)=>{
                    const isAborted = eventOptions.signal.aborted;
                    if (isAborted || force === true || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now() - end > timeout) {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(expire);
                        sequences.delete(target);
                        isAborted || handlers.onComplete?.(endEvent, {
                            success: false
                        });
                        return true;
                    }
                };
                sequences.set(target, {
                    count,
                    event: startEvent,
                    handlers,
                    expire
                });
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(expire, true);
            } else {
                /**
                 * Releasing before `hold` is reached is a cancel.
                 */ handlers.onComplete?.(endEvent, {
                    success: success && isActive
                });
            }
        };
        const onPointerUp = (upEvent)=>{
            onPointerEnd(upEvent, target === window || target === document || options.useGlobalTarget || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$node$2d$or$2d$child$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNodeOrChild"])(target, upEvent.target));
        };
        const onPointerCancel = (cancelEvent)=>{
            onPointerEnd(cancelEvent, false);
        };
        /**
         * Moving during a pending long press, or a repeating press, cancels
         * it, so scrolling on touch devices doesn't trigger it. A drag
         * starting during a `count` sequence cancels it.
         */ const onPointerMove = (moveEvent)=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$utils$2f$is$2d$primary$2d$pointer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimaryPointer"])(moveEvent) && ((repeat || !isActive) && exceeds(startEvent, moveEvent, holdSlop) || presses > 1 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$drag$2f$state$2f$is$2d$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDragActive"])())) {
                onPointerCancel(moveEvent);
            }
        };
        window.addEventListener("pointerup", onPointerUp, endEventOptions);
        window.addEventListener("pointercancel", onPointerCancel, endEventOptions);
        if (isHeld || presses > 1) {
            window.addEventListener("pointermove", onPointerMove, endEventOptions);
        }
        if (isHeld) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].update(tick, true);
            /**
             * Touch devices open a context menu or callout on long press,
             * which would cancel the gesture.
             */ target.addEventListener("contextmenu", preventDefault, {
                ...eventOptions,
                passive: false
            });
        }
    };
    targets.forEach((target)=>{
        const pointerDownTarget = options.useGlobalTarget ? window : target;
        pointerDownTarget.addEventListener("pointerdown", startPress, eventOptions);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$is$2d$html$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHTMLElement"])(target)) {
            target.addEventListener("focus", ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$keyboard$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["enableKeyboardPress"])(target, eventOptions), eventOptions);
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$is$2d$keyboard$2d$accessible$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isElementKeyboardAccessible"])(target) && !target.hasAttribute("tabindex")) {
                target.tabIndex = 0;
            }
        }
    });
    return cancelEvents;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isElementKeyboardAccessible",
    ()=>isElementKeyboardAccessible
]);
const keyboardAccessibleElements = new Set([
    "BUTTON",
    "INPUT",
    "SELECT",
    "TEXTAREA",
    "A"
]);
/**
 * Checks if an element is natively keyboard accessible (focusable).
 * Used by the press gesture to determine if we need to add tabIndex.
 */ function isElementKeyboardAccessible(element) {
    return keyboardAccessibleElements.has(element.tagName) || element.isContentEditable === true;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "enableKeyboardPress",
    ()=>enableKeyboardPress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs [app-client] (ecmascript)");
;
/**
 * Filter out events that are not "Enter" keys.
 */ function filterEvents(callback) {
    return (event)=>{
        if (event.key !== "Enter") return;
        callback(event);
    };
}
function firePointerEvent(target, type) {
    target.dispatchEvent(new PointerEvent("pointer" + type, {
        isPrimary: true,
        bubbles: true
    }));
}
const enableKeyboardPress = (element, eventOptions)=>{
    /**
     * Listeners are scoped to this focus and all released on blur, rather
     * than added per Enter press, so they can't accumulate and fire
     * duplicate pointerup/pointercancel events. See #3935.
     */ let isKeyPressing = false;
    const handleKeydown = filterEvents(()=>{
        if (isKeyPressing || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$gestures$2f$press$2f$utils$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPressing"].has(element)) return;
        isKeyPressing = true;
        firePointerEvent(element, "down");
    });
    const handleKeyup = filterEvents(()=>{
        if (!isKeyPressing) return;
        isKeyPressing = false;
        firePointerEvent(element, "up");
    });
    element.addEventListener("keydown", handleKeydown, eventOptions);
    element.addEventListener("keyup", handleKeyup, eventOptions);
    /**
     * On blur, remove the key listeners and cancel any keyboard press.
     */ element.addEventListener("blur", ()=>{
        element.removeEventListener("keydown", handleKeydown);
        element.removeEventListener("keyup", handleKeyup);
        if (isKeyPressing) firePointerEvent(element, "cancel");
    }, {
        ...eventOptions,
        once: true
    });
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isPressing",
    ()=>isPressing
]);
const isPressing = new WeakSet();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isNodeOrChild",
    ()=>isNodeOrChild
]);
/**
 * Recursively traverse up the tree to check whether the provided child node
 * is the parent or a descendant of it.
 *
 * @param parent - Element to find
 * @param child - Element to test against parent
 */ const isNodeOrChild = (parent, child)=>{
    if (!child) {
        return false;
    } else if (parent === child) {
        return true;
    } else {
        return isNodeOrChild(parent, child.parentElement);
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isPrimaryPointer",
    ()=>isPrimaryPointer
]);
const isPrimaryPointer = (event)=>{
    if (event.pointerType === "mouse") {
        return typeof event.button !== "number" || event.button <= 0;
    } else {
        /**
         * isPrimary is true for all mice buttons, whereas every touch point
         * is regarded as its own input. So subsequent concurrent touch points
         * will be false.
         *
         * Specifically match against false here as incomplete versions of
         * PointerEvents in very old browser might have it set as undefined.
         */ return event.isPrimary !== false;
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "setupGesture",
    ()=>setupGesture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)");
;
;
function setupGesture(elementOrSelector, options) {
    const elements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElements"])(elementOrSelector);
    const gestureAbortController = new AbortController();
    const eventOptions = {
        passive: true,
        ...options,
        signal: gestureAbortController.signal
    };
    const cancel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToScope"])(()=>gestureAbortController.abort());
    return [
        elements,
        eventOptions,
        cancel
    ];
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/node/MotionNode.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MotionNode",
    ()=>MotionNode,
    "releaseNode",
    ()=>releaseNode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/models.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/index.mjs [app-client] (ecmascript)");
;
;
;
;
const noProps = {};
const batches = new Map();
function getBatch(step) {
    let batch = batches.get(step);
    if (!batch) {
        const created = {
            nodes: [],
            flush: ()=>{
                const { nodes } = created;
                created.nodes = [];
                for(let i = 0; i < nodes.length; i++)nodes[i].flush();
                /**
                 * Nodes scheduled while flushing are the next batch,
                 * which runs in the next frame.
                 */ created.nodes.length && step(created.flush);
            }
        };
        batches.set(step, batch = created);
    }
    return batch;
}
/**
 * The motion values of one subject (an element, a Three.js object, any
 * object) and the functions that write them to it.
 *
 * Renders are atomic: each key has a function that writes it, and a
 * change to a value schedules only that function. Keys that write the
 * same thing (`x` and `scale` both write `transform`) share a function,
 * which runs once per frame.
 *
 * Every write reads from `latestValues`, so a key can be given a value
 * without a motion value and rendered with `render()`.
 */ class MotionNode {
    /**
     * @param step - The frameloop step writes are scheduled in. Defaults
     * to `frame.render`. Nodes that feed a render loop running in
     * `frame.render` (GPU scenes) should write in `frame.preRender`.
     * @param isSync - During a frame, write each change as it's made
     * rather than in `step`, for subjects a write can't make the browser
     * lay out, like plain objects and 3D scenes. Outside a frame, changes
     * still wait for `step`.
     */ constructor(step = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].render, isSync){
        this.step = step;
        this.isSync = isSync;
        /**
         * The subject, or null if the node isn't mounted to one yet.
         */ this.current = null;
        /**
         * The latest value of each key. This is what gets written.
         */ this.latestValues = {};
        /**
         * The motion values bound to this node.
         */ this.values = new Map();
        this.bindings = {};
        /**
         * Writes scheduled for the next flush, usually one or two. Tracked
         * with a count rather than truncating the array so no backing store
         * is reallocated every frame.
         */ this.pending = [];
        /**
         * @internal
         */ this.numPending = 0;
        this.batch = getBatch(step);
    }
    /**
     * Bind `value` to `name`, writing it with `render` whenever it changes.
     *
     * @param render - Writes to the subject. Reads `latestValues`, or the
     * motion value itself. Keys that write the same thing pass the same
     * function, marked `shared`.
     */ set(name, value, render) {
        this.unbind(name);
        /**
         * Declared here, not beside the listener that uses them, as a
         * block with captured variables is allocated per call.
         */ const { latestValues, isSync, onChange: notify } = this;
        /**
         * The listener is in the literal so bindings share one shape.
         */ const binding = {
            render,
            value,
            onChange: undefined
        };
        this.bindings[name] = binding;
        if (value) {
            this.values.set(name, value);
            /**
             * Values created ahead of a DOM read start out undefined
             * and have nothing to render until they're set.
             */ const latest = value.get();
            if (latest !== undefined) {
                latestValues[name] = latest;
                render && !this.isSilent && this.schedule(render);
            }
            value.addChangeSubscriber(binding.onChange = (v)=>{
                /**
                 * A write made as the value changes is given the
                 * value, so it isn't kept in latestValues: with
                 * many subjects, that is one more object to touch
                 * for each change.
                 */ if (isSync && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2d$data$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameData"].isProcessing) {
                    render?.(v);
                } else {
                    latestValues[name] = v;
                    notify?.call(this, name);
                    render && this.schedule(render);
                }
            });
        } else if (render) {
            this.schedule(render);
        }
        /**
         * Stops writing the key. Its latest value stays, as what was
         * last written to the subject does. A later set() of the same
         * name has already removed this binding, so leave the one that
         * replaced it.
         */ return ()=>{
            if (this.bindings[name] === binding) {
                this.unbind(name);
                this.values.delete(name);
            }
        };
    }
    unbind(name) {
        const binding = this.bindings[name];
        if (!binding) return;
        const { render } = binding;
        this.stop(binding);
        /**
         * A write shared with other keys runs again without this one,
         * e.g. `transform` is written without `x`. Any other write is
         * cancelled.
         */ if (render) {
            if (render.shared) {
                this.schedule(render);
            } else {
                const { pending } = this;
                for(let i = 0; i < this.numPending; i++){
                    if (pending[i] === render) {
                        pending[i] = pending[--this.numPending];
                    }
                }
            }
        }
        this.bindings[name] = undefined;
    }
    /**
     * Stop a binding listening to its value.
     */ stop({ value, onChange, stop }) {
        onChange && value.removeChangeSubscriber(onChange);
        stop?.();
    }
    /**
     * Bind a key to the subject, with the motion value it has, if any.
     */ bindValue(name, value) {
        this.bind ? this.bind(this.current, this, name, value) : this.set(name, value);
    }
    /**
     * Add a motion value and bind it to the subject, if there is one.
     * A value that starts undefined (it's read from the subject when it
     * animates) leaves the key's latest value in place.
     */ addValue(name, value) {
        if (value === this.values.get(name)) return;
        /**
         * Binding a value also keeps it and its latest value, so
         * that's only done here when there's no subject to bind to.
         */ if (this.current) return this.bindValue(name, value);
        this.unbind(name);
        this.values.set(name, value);
        const latest = value.get();
        if (latest !== undefined) this.latestValues[name] = latest;
    }
    /**
     * Remove a motion value and what binds it to the subject.
     */ removeValue(name) {
        this.unbind(name);
        this.values.delete(name);
        delete this.latestValues[name];
    }
    getValue(name, defaultValue) {
        let value = this.values.get(name);
        if (!value && defaultValue !== undefined) {
            value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motionValue"])(defaultValue ?? this.getDefaultValue?.(name), {
                owner: this
            });
            this.addValue(name, value);
        }
        return value;
    }
    /**
     * The current value of a key, read from the subject if the node has
     * never been given one.
     */ readValue(name, target) {
        return this.latestValues[name] ?? (this.current && this.read?.(this.current, name, target));
    }
    queue(render) {
        const { pending, numPending } = this;
        for(let i = 0; i < numPending; i++){
            if (pending[i] === render) return;
        }
        pending[this.numPending++] = render;
    }
    /**
     * Have the node flushed in its step. `immediate`, so a flush asked
     * for by something else in the same step runs in this frame.
     */ requestFlush() {
        if (this.isScheduled) return;
        this.isScheduled = true;
        const { batch } = this;
        batch.nodes.length || this.step(batch.flush, false, true);
        batch.nodes.push(this);
    }
    schedule(render) {
        this.requestFlush();
        this.queue(render);
    }
    /**
     * Run the pending writes. Resetting the count first means a write
     * scheduled while flushing lands in the next frame, as with the
     * frameloop itself.
     */ flush() {
        this.isScheduled = false;
        if (this.isAllPending) {
            this.isAllPending = false;
            this.queueAll();
        }
        const { pending, numPending } = this;
        this.numPending = 0;
        for(let i = 0; i < numPending; i++)pending[i]();
    }
    /**
     * Queue every key that has a value, or with `test`, those it passes.
     * One that hasn't been read from the subject yet has nothing to
     * write, and writing first could change what is read.
     */ queueAll(test) {
        const { bindings, latestValues } = this;
        for(const name in bindings){
            const render = bindings[name]?.render;
            render && latestValues[name] !== undefined && (!test || test(name)) && this.queue(render);
        }
    }
    /**
     * Write every key now, e.g. so the subject can be measured.
     */ render() {
        if (!this.current) return;
        this.isAllPending = true;
        this.flush();
    }
    measureViewportBox() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBox"])();
    }
    getProps() {
        return noProps;
    }
}
/**
 * Detach every value from a node and return them, so another node can
 * take them over.
 */ function releaseNode(node) {
    const values = new Map(node.values);
    values.forEach((_, name)=>node.removeValue(name));
    node.shared = undefined;
    node.numPending = 0;
    node.isAllPending = false;
    return values;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertBoundingBoxToBox",
    ()=>convertBoundingBoxToBox,
    "convertBoxToBoundingBox",
    ()=>convertBoxToBoundingBox,
    "transformBoxPoints",
    ()=>transformBoxPoints
]);
/**
 * Bounding boxes tend to be defined as top, left, right, bottom. For various operations
 * it's easier to consider each axis individually. This function returns a bounding box
 * as a map of single-axis min/max values.
 */ function convertBoundingBoxToBox({ top, left, right, bottom }) {
    return {
        x: {
            min: left,
            max: right
        },
        y: {
            min: top,
            max: bottom
        }
    };
}
function convertBoxToBoundingBox({ x, y }) {
    return {
        top: y.min,
        right: x.max,
        bottom: y.max,
        left: x.min
    };
}
/**
 * Applies a TransformPoint function to a bounding box. TransformPoint is usually a function
 * provided by Framer to allow measured points to be corrected for device scaling. This is used
 * when measuring DOM elements and DOM event points.
 */ function transformBoxPoints(point, transformPoint) {
    if (!transformPoint) return point;
    const topLeft = transformPoint({
        x: point.left,
        y: point.top
    });
    const bottomRight = transformPoint({
        x: point.right,
        y: point.bottom
    });
    return {
        top: topLeft.y,
        left: topLeft.x,
        bottom: bottomRight.y,
        right: bottomRight.x
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/models.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createAxis",
    ()=>createAxis,
    "createAxisDelta",
    ()=>createAxisDelta,
    "createBox",
    ()=>createBox,
    "createDelta",
    ()=>createDelta
]);
const createAxisDelta = ()=>({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    });
const createDelta = ()=>({
        x: createAxisDelta(),
        y: createAxisDelta()
    });
const createAxis = ()=>({
        min: 0,
        max: 0
    });
const createBox = ()=>({
        x: createAxis(),
        y: createAxis()
    });
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/node/root.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "rootProjectionNode",
    ()=>rootProjectionNode
]);
const rootProjectionNode = {
    current: undefined
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addScaleCorrector",
    ()=>addScaleCorrector,
    "scaleCorrectors",
    ()=>scaleCorrectors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
;
const scaleCorrectors = {};
function addScaleCorrector(correctors) {
    for(const key in correctors){
        scaleCorrectors[key] = correctors[key];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableName"])(key)) {
            scaleCorrectors[key].isCSSVariable = true;
        }
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "measureViewportBox",
    ()=>measureViewportBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs [app-client] (ecmascript)");
;
/**
 * In its own file so that code without layout animations doesn't share a
 * module, and so a chunk, with the projection geometry.
 */ function measureViewportBox(instance, transformPoint) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["convertBoundingBoxToBox"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$conversion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformBoxPoints"])(instance.getBoundingClientRect(), transformPoint));
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/Feature.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Feature",
    ()=>Feature
]);
/**
 * Feature base class for extending VisualElement functionality.
 * Features are plugins that can be mounted/unmounted to add behavior
 * like gestures, animations, or layout tracking.
 */ class Feature {
    constructor(node){
        this.isMounted = false;
        this.node = node;
    }
    update() {}
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/VisualElement.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VisualElement",
    ()=>VisualElement,
    "getFeatureDefinitions",
    ()=>getFeatureDefinitions,
    "setFeatureDefinitions",
    ()=>setFeatureDefinitions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$warn$2d$once$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/warn-once.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-numerical-string.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-zero-value-string.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$subscription$2d$manager$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/subscription-manager.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$node$2f$MotionNode$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/node/MotionNode.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$microtask$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/microtask.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/models.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/store.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$controlling$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const propEventHandlers = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete"
];
/**
 * Static feature definitions - can be injected by framework layer
 */ let featureDefinitions = {};
/**
 * Set feature definitions for all VisualElements.
 * This should be called by the framework layer (e.g., framer-motion) during initialization.
 */ function setFeatureDefinitions(definitions) {
    featureDefinitions = definitions;
}
/**
 * Get the current feature definitions
 */ function getFeatureDefinitions() {
    return featureDefinitions;
}
/**
 * A VisualElement is the MotionNode of a component: it adds the props,
 * variants, features and presence that a framework drives a subject
 * with. Its values are stored and written by MotionNode.
 */ class VisualElement extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$node$2f$MotionNode$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionNode"] {
    /**
     * This method takes React props and returns found MotionValues. For example, HTML
     * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
     *
     * This isn't an abstract method as it needs calling in the constructor, but it is
     * intended to be one.
     */ scrapeMotionValuesFromProps(_props, _prevProps, _visualElement) {
        return {};
    }
    constructor({ parent, props, presenceContext, reducedMotionConfig, skipAnimations, blockInitialAnimation, visualState }, options = {}){
        super();
        /**
         * A set containing references to this VisualElement's children.
         */ this.children = new Set();
        /**
         * Decides whether this VisualElement should animate in reduced motion
         * mode.
         *
         * TODO: This is currently set on every individual VisualElement but feels
         * like it could be set globally.
         */ this.shouldReduceMotion = null;
        /**
         * Decides whether animations should be skipped for this VisualElement.
         * Useful for E2E tests and visual regression testing.
         */ this.shouldSkipAnimations = false;
        /**
         * Cleanup functions for active features (hover/tap/exit etc)
         */ this.features = {};
        /**
         * A reference to the previously-provided motion values as returned
         * from scrapeMotionValuesFromProps. We use the keys in here to determine
         * if any motion values need to be removed after props are updated.
         */ this.prevMotionValues = {};
        /**
         * An object containing a SubscriptionManager for each active event.
         */ this.events = {};
        /**
         * An object containing an unsubscribe function for each prop event subscription.
         * For example, every "Update" event can have multiple subscribers via
         * VisualElement.on(), but only one of those can be defined via the onUpdate prop.
         */ this.propEventSubscriptions = {};
        /**
         * Schedule every key to be written in the next frame. Before mount
         * there's nothing to write to, and the component's first styles
         * are rendered from its latest values.
         */ this.scheduleRender = ()=>{
            if (!this.current) return;
            this.requestFlush();
            this.isAllPending = true;
        };
        this.notifyUpdate = ()=>this.notify("Update", this.latestValues);
        this.renderNow = ()=>this.render();
        const { latestValues } = visualState;
        this.latestValues = latestValues;
        this.baseTarget = {
            ...latestValues
        };
        this.initialValues = props.initial ? {
            ...latestValues
        } : {};
        this.parent = parent;
        this.props = props;
        this.presenceContext = presenceContext;
        this.depth = parent ? parent.depth + 1 : 0;
        this.reducedMotionConfig = reducedMotionConfig;
        this.skipAnimationsConfig = skipAnimations;
        this.options = options;
        this.blockInitialAnimation = Boolean(blockInitialAnimation);
        this.isControllingVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$controlling$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isControllingVariants"])(props);
        this.isVariantNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$controlling$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isVariantNode"])(props);
        if (this.isVariantNode) {
            this.variantChildren = new Set();
        }
        this.manuallyAnimateOnMount = Boolean(parent && parent.current);
        /**
         * Any motion values that are provided to the element when created
         * aren't yet bound to the element, as this would technically be impure.
         * However, we iterate through the motion values and set them to the
         * initial values for this component.
         *
         * TODO: This is impure and we should look at changing this to run on mount.
         * Doing so will break some tests but this isn't necessarily a breaking change,
         * more a reflection of the test.
         */ const initialMotionValues = this.scrapeMotionValuesFromProps(props, {}, this);
        for(const key in initialMotionValues){
            const value = initialMotionValues[key];
            if (key !== "willChange" && latestValues[key] !== undefined && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(value)) {
                value.set(latestValues[key]);
            }
        }
    }
    mount(instance) {
        /**
         * If this element has been mounted before (e.g. after a Suspense
         * unmount/remount), reset motion values to their initial state
         * so animations replay correctly from initial → animate, unless
         * the presence asks to keep them or the element is only shown
         * again to exit (#4049).
         */ const presence = this.presenceContext;
        if (this.hasBeenMounted && presence?.isPresent !== false && !presence?.keepValuesOnRemount) {
            for(const key in this.initialValues){
                this.values.get(key)?.jump(this.initialValues[key]);
                this.latestValues[key] = this.initialValues[key];
            }
        }
        this.current = instance;
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$store$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nodeStore"].set(instance, this);
        this.projection?.instance || this.projection?.mount(instance);
        /**
         * Join the closest variant node above, so its variant changes
         * propagate here, unless inherit={false} cuts the chain.
         */ if (this.isVariantNode && !this.isControllingVariants) {
            let node = this;
            do node = node.props.inherit !== false && node.parent;
            while (node && !node.isVariantNode)
            if (node) {
                const { variantChildren } = node;
                variantChildren.add(this);
                this.removeFromVariantTree = ()=>variantChildren.delete(this);
            }
        }
        this.values.forEach((value, key)=>this.bindValue(key, value));
        /**
         * A subject that's shown again can be showing anything.
         */ this.hasBeenMounted && this.scheduleRender();
        /**
         * Determine reduced motion preference. Only initialize the matchMedia
         * listener if we actually need the dynamic value (i.e., when config
         * is neither "never" nor "always").
         */ const { reducedMotionConfig } = this;
        this.shouldReduceMotion = reducedMotionConfig !== "never" && (reducedMotionConfig === "always" || (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasReducedMotionListener"].current || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["initPrefersReducedMotion"])(), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"].current));
        if ("TURBOPACK compile-time truthy", 1) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$warn$2d$once$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warnOnce"])(this.shouldReduceMotion !== true, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled");
        }
        /**
         * Set whether animations should be skipped based on the config.
         */ this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
        this.parent?.addChild(this);
        this.update(this.props, this.presenceContext);
        this.hasBeenMounted = true;
    }
    unmount() {
        this.projection?.unmount();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelFrame"])(this.notifyUpdate);
        /**
         * Stop listening to every value, keeping the values themselves,
         * as the subject may come back.
         */ for(const key in this.bindings){
            const binding = this.bindings[key];
            binding && this.stop(binding);
        }
        this.bindings = {};
        this.shared = undefined;
        this.numPending = 0;
        this.isAllPending = false;
        this.removeFromVariantTree?.();
        this.parent?.removeChild(this);
        for(const key in this.events){
            this.events[key].clear();
        }
        for(const key in this.features){
            const feature = this.features[key];
            if (feature) {
                feature.unmount();
                feature.isMounted = false;
            }
        }
        this.current = null;
    }
    addChild(child) {
        this.children.add(child);
        (this.enteringChildren || (this.enteringChildren = new Set())).add(child);
    }
    removeChild(child) {
        this.children.delete(child);
        this.enteringChildren?.delete(child);
    }
    bindValue(key, value) {
        const accelerate = value?.accelerate;
        if (accelerate?.bind && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$utils$2f$accelerated$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acceleratedValues"].has(key) && this.current instanceof HTMLElement) {
            this.unbind(key);
            this.values.set(key, value);
            const latest = value.get();
            if (latest !== undefined) this.latestValues[key] = latest;
            this.bindings[key] = {
                stop: accelerate.bind(this.current, key, accelerate)
            };
            return;
        }
        /**
         * The framework renders a value it binds, and one made to
         * animate starts from what the subject shows.
         */ this.isSilent = true;
        super.bindValue(key, value);
        this.isSilent = false;
        if (value && typeof window !== "undefined" && window.MotionCheckAppearSync) {
            const binding = this.bindings[key];
            if (binding) {
                const { stop } = binding;
                const removeSyncCheck = window.MotionCheckAppearSync(this, key, value);
                binding.stop = ()=>{
                    stop?.();
                    removeSyncCheck?.();
                };
            }
        }
    }
    hasValue(key) {
        return this.values.has(key);
    }
    getStaticValue(key) {
        return this.latestValues[key];
    }
    /**
     * Set the latest value of a key without a motion value. It's written
     * by the next render.
     */ setStaticValue(key, value) {
        this.latestValues[key] = value;
    }
    /**
     * Keys that have a latest value but no motion value are bound when
     * they're first rendered.
     */ queueAll(test) {
        if (!test) {
            for(const key in this.latestValues){
                this.bindings[key] || this.bindValue(key);
            }
        }
        super.queueAll(test);
    }
    onChange(key) {
        this.props.onUpdate && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].preRender(this.notifyUpdate);
        if (this.projection && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
            this.projection.isTransformDirty = true;
        }
    }
    sortNodePosition(other) {
        /**
         * If either node isn't mounted, or they aren't even of the same type,
         * we can't compare their document order.
         */ if (!this.current || !other.current || !this.sortInstanceNodePosition || this.type !== other.type) {
            return 0;
        }
        return this.sortInstanceNodePosition(this.current, other.current);
    }
    updateFeatures() {
        let key = "animation";
        for(key in featureDefinitions){
            const featureDefinition = featureDefinitions[key];
            if (!featureDefinition) continue;
            const { isEnabled, Feature: FeatureConstructor } = featureDefinition;
            /**
             * If this feature is enabled but not active, make a new instance.
             */ if (!this.features[key] && FeatureConstructor && isEnabled(this.props)) {
                this.features[key] = new FeatureConstructor(this);
            }
            /**
             * If we have a feature, mount or update it.
             */ if (this.features[key]) {
                const feature = this.features[key];
                if (feature.isMounted) {
                    feature.update();
                } else {
                    feature.mount();
                    feature.isMounted = true;
                }
            }
        }
    }
    /**
     * Measure the current viewport box with or without transforms.
     * Only measures axis-aligned boxes, rotate and skew must be manually
     * removed with a re-render to work.
     */ measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBox"])();
    }
    /**
     * Update the provided props. Ensure any newly-added motion values are
     * added to our map, old ones removed, and listeners updated.
     */ update(props, presenceContext) {
        const { transformTemplate, onUpdate } = this.props;
        /**
         * Queued now, while the node still has the old props, so a
         * transformTemplate that is removed is written over.
         */ if ((props.transformTemplate || transformTemplate) && this.current) {
            this.requestFlush();
            this.queueAll();
        }
        /**
         * Transforms on the compositor can't use a new transformTemplate
         * or onUpdate, so move them to the main thread.
         */ if (props.transformTemplate && !transformTemplate || props.onUpdate && !onUpdate) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$waapi$2f$transforms$2f$groups$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformGroups"].get(this.current)?.demote();
        }
        this.prevProps = this.props;
        this.props = props;
        this.prevPresenceContext = this.presenceContext;
        this.presenceContext = presenceContext;
        /**
         * Update prop event handlers ie onAnimationStart, onAnimationComplete
         */ for(let i = 0; i < propEventHandlers.length; i++){
            const key = propEventHandlers[i];
            const listener = props["on" + key];
            /**
             * Replaced rather than deleted, as delete is slow even when
             * there's nothing to remove.
             */ this.propEventSubscriptions[key]?.();
            this.propEventSubscriptions[key] = listener ? this.on(key, listener) : undefined;
        }
        this.prevMotionValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateMotionValuesFromProps"])(this, this.scrapeMotionValuesFromProps(props, this.prevProps || {}, this), this.prevMotionValues);
        this.handleChildMotionValue?.();
    }
    getProps() {
        return this.props;
    }
    /**
     * Returns the variant definition with a given name.
     */ getVariant(name) {
        return this.props.variants?.[name];
    }
    /**
     * Returns the defined default transition on this component.
     */ getDefaultTransition() {
        return this.props.transition;
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint;
    }
    getValue(key, defaultValue) {
        return this.props.values?.[key] || super.getValue(key, defaultValue);
    }
    /**
     * If we're trying to animate to a previously unencountered value,
     * we need to check for it in our state and as a last resort read it
     * directly from the instance (which might have performance implications).
     */ readValue(key, target) {
        let value = this.latestValues[key] !== undefined || !this.current ? this.latestValues[key] : this.getBaseTargetFromProps(this.props, key) ?? this.readValueFromInstance(this.current, key, this.options);
        if (value !== undefined && value !== null) {
            if (typeof value === "string" && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$numerical$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNumericalString"])(value) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$zero$2d$value$2d$string$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isZeroValueString"])(value))) {
                // If this is a number read as a string, ie "0" or "200", convert it to a number
                value = parseFloat(value);
            } else if (/**
             * If the value as read isn't animatable (e.g. "none") but
             * the target is, derive an animatable none from the target.
             * A value is animatable if it's a number or contains a
             * number or color, which is cheaper to check than trying
             * every value type in turn.
             */ typeof value !== "number" && !__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].test(value) && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].test(target)) {
                value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$animatable$2d$none$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAnimatableNone"])(key, target);
            }
            this.setBaseTarget(key, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(value) ? value.get() : value);
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(value) ? value.get() : value;
    }
    /**
     * Set the base target to later animate back to. This is currently
     * only hydrated on creation and when we first read a value.
     */ setBaseTarget(key, value) {
        this.baseTarget[key] = value;
    }
    on(eventName, callback) {
        return (this.events[eventName] || (this.events[eventName] = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$subscription$2d$manager$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionManager"]())).add(callback);
    }
    notify(eventName, ...args) {
        this.events[eventName]?.notify(...args);
    }
    scheduleRenderMicrotask() {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$microtask$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["microtask"].render(this.renderNow);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DOMVisualElement",
    ()=>DOMVisualElement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$DOMKeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$VisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/VisualElement.mjs [app-client] (ecmascript)");
;
;
;
;
class DOMVisualElement extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$VisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VisualElement"] {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.KeyframeResolver = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$keyframes$2f$DOMKeyframesResolver$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DOMKeyframesResolver"];
    }
    sortInstanceNodePosition(a, b) {
        /**
         * compareDocumentPosition returns a bitmask, by using the bitwise &
         * we're returning true if 2 in that bitmask is set to true. 2 is set
         * to true if b precedes a.
         */ return a.compareDocumentPosition(b) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(props, key) {
        const style = props.style;
        return style ? style[key] : undefined;
    }
    /**
     * A transformTemplate is called even when no transform is set.
     */ queueAll(test) {
        super.queueAll(test);
        this.props.transformTemplate && this.queue((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformRender"])(this.current, this));
    }
    /**
     * Projection styles are written over the values, after any of them
     * is written.
     */ flush() {
        this.projection?.prepareFlush(this);
        super.flush();
        this.current && this.projection?.applyProjectionStyles(this.current.style, this.props.style);
    }
    handleChildMotionValue() {
        if (this.childSubscription) {
            this.childSubscription();
            delete this.childSubscription;
        }
        const { children } = this.props;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(children)) {
            this.childSubscription = children.on("change", (latest)=>{
                if (this.current) {
                    this.current.textContent = `${latest}`;
                }
            });
        }
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isCSSVar",
    ()=>isCSSVar
]);
const isCSSVar = (name)=>name.startsWith("--");
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "batchTransformReads",
    ()=>batchTransformReads,
    "defaultTransformValue",
    ()=>defaultTransformValue,
    "parseValueFromTransform",
    ()=>parseValueFromTransform,
    "readTransformValue",
    ()=>readTransformValue
]);
const radToDeg = (rad)=>rad * 180 / Math.PI;
const rotate = (v)=>{
    const angle = radToDeg(Math.atan2(v[1], v[0]));
    return rebaseAngle(angle);
};
const matrix2dParsers = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scaleZ: ()=>1,
    scale: (v)=>(Math.abs(v[0]) + Math.abs(v[3])) / 2,
    rotate,
    rotateZ: rotate,
    skewX: (v)=>radToDeg(Math.atan(v[1])),
    skewY: (v)=>radToDeg(Math.atan(v[2])),
    skew: (v)=>(Math.abs(v[1]) + Math.abs(v[2])) / 2
};
const rebaseAngle = (angle)=>{
    angle = angle % 360;
    if (angle < 0) angle += 360;
    return angle;
};
const rotateZ = rotate;
const scaleX = (v)=>Math.hypot(v[0], v[1]);
const scaleY = (v)=>Math.hypot(v[4], v[5]);
const matrix3dParsers = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX,
    scaleY,
    scaleZ: (v)=>Math.hypot(v[8], v[9], v[10]),
    scale: (v)=>(scaleX(v) + scaleY(v)) / 2,
    rotateX: (v)=>rebaseAngle(radToDeg(Math.atan2(v[6], v[5]))),
    rotateY: (v)=>rebaseAngle(radToDeg(Math.atan2(-v[2], v[0]))),
    rotateZ,
    rotate: rotateZ,
    skewX: (v)=>radToDeg(Math.atan(v[4])),
    skewY: (v)=>radToDeg(Math.atan(v[1])),
    skew: (v)=>(Math.abs(v[1]) + Math.abs(v[4])) / 2
};
function defaultTransformValue(name) {
    return name.includes("scale") ? 1 : 0;
}
function parseValueFromTransform(transform, name) {
    if (!transform || transform === "none") {
        return defaultTransformValue(name);
    }
    const match = transform.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
    if (!match) {
        return defaultTransformValue(name);
    }
    const valueParser = (match[1] ? matrix3dParsers : matrix2dParsers)[name];
    /**
     * parseFloat skips leading whitespace and stops at trailing whitespace.
     */ const values = match[2].split(",").map((v)=>parseFloat(v));
    return typeof valueParser === "function" ? valueParser(values) : values[valueParser];
}
/**
 * While keyframes are read as one batch, nothing writes styles, so an
 * element's computed transform is read once for all of its values, rather
 * than once for each.
 */ let isBatching = false;
let lastInstance;
let lastTransform;
function batchTransformReads(read) {
    isBatching = true;
    try {
        read();
    } finally{
        isBatching = false;
        lastInstance = lastTransform = undefined;
    }
}
const readTransformValue = (instance, name)=>{
    if (!isBatching || instance !== lastInstance) {
        lastInstance = instance;
        lastTransform = getComputedStyle(instance).transform || "none";
    }
    return parseValueFromTransform(lastTransform, name);
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "camelToDash",
    ()=>camelToDash
]);
function camelToDash(str) {
    return str.replace(/([A-Z])/g, (match)=>`-${match.toLowerCase()}`);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HTMLVisualElement",
    ()=>HTMLVisualElement,
    "getComputedStyle",
    ()=>getComputedStyle
]);
/**
         * If a custom component forwards its ref to something other than a
         * HTML/SVG element (a class instance, an imperative handle) there's
         * nothing for Motion to style, measure or attach gestures to. #2777
         */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$utils$2f$measure$2d$viewport$2d$box$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$DOMVisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
function getComputedStyle(element) {
    return window.getComputedStyle(element);
}
class HTMLVisualElement extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$DOMVisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DOMVisualElement"] {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.type = "html";
        this.bind = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addStyleValue"];
    }
    mount(instance) {
        ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(Boolean(instance.style), "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref");
        super.mount(instance);
    }
    readValueFromInstance(instance, key) {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
            return this.projection?.isProjecting ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultTransformValue"])(key) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readTransformValue"])(instance, key);
        } else {
            const computedStyle = getComputedStyle(instance);
            const value = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableName"])(key) ? computedStyle.getPropertyValue(key) : computedStyle[key]) || 0;
            return typeof value === "string" ? value.trim() : value;
        }
    }
    measureInstanceViewportBox(instance, { transformPagePoint }) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$utils$2f$measure$2d$viewport$2d$box$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["measureViewportBox"])(instance, transformPagePoint);
    }
    scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrapeMotionValuesFromProps"])(props, prevProps, visualElement);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildHTMLStyles",
    ()=>buildHTMLStyles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs [app-client] (ecmascript)");
;
;
;
;
;
function buildHTMLStyles(state, latestValues, transformTemplate) {
    const { style, vars, transformOrigin } = state;
    // Track whether we encounter any transform or transformOrigin values.
    let hasTransform = false;
    let hasTransformOrigin = false;
    /**
     * Loop over all our latest animated values and decide whether to handle them
     * as a style or CSS variable.
     *
     * Transforms and transform origins are kept separately for further processing.
     */ for(const key in latestValues){
        const value = latestValues[key];
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key)) {
            // If this is a transform, flag to enable further transform processing
            hasTransform = true;
            continue;
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableName"])(key)) {
            vars[key] = value;
            continue;
        } else {
            // Convert the value to its default value type, ie 0 -> "0px"
            const valueAsType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key]);
            if (key.startsWith("origin")) {
                // If this is a transform origin, flag and enable further transform-origin processing
                hasTransformOrigin = true;
                transformOrigin[key] = valueAsType;
            } else {
                style[key] = valueAsType;
            }
        }
    }
    if (!latestValues.transform) {
        if (hasTransform || transformTemplate) {
            style.transform = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTransform"])(latestValues, state.transform, transformTemplate);
        } else if (style.transform) {
            /**
             * If we have previously created a transform but currently don't have any,
             * reset transform style to none.
             */ style.transform = "none";
        }
    }
    /**
     * Build a transformOrigin style. Uses the same defaults as the browser for
     * undefined origins.
     */ if (hasTransformOrigin) {
        const { originX = "50%", originY = "50%", originZ = 0 } = transformOrigin;
        style.transformOrigin = `${originX} ${originY} ${originZ}`;
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildTransform",
    ()=>buildTransform,
    "isDefaultTransform",
    ()=>isDefaultTransform,
    "transformFunction",
    ()=>transformFunction,
    "translateAlias",
    ()=>translateAlias
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
;
;
;
;
const translateAlias = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
};
/**
 * Cache of `translateX(`-style openers so each transform function is a few
 * string concatenations rather than a template.
 */ const openers = {};
/**
 * A transform function, e.g. `translateX(10px)` for `x: 10`.
 */ const transformFunction = (key, value, valueAsType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformValueTypes"][key]))=>(openers[key] || (openers[key] = (translateAlias[key] || key) + "(")) + valueAsType + ")";
/**
 * Whether a transform value is at its default, so can be left out.
 */ const isDefaultTransform = (key, value)=>(typeof value === "number" ? value : parseFloat(value)) === (key.startsWith("scale") ? 1 : 0);
/**
 * Build a CSS transform style from individual x/y/scale etc properties.
 *
 * This outputs with a default order of transforms/scales/rotations, this can be customised by
 * providing a transformTemplate function.
 */ function buildTransform(latestValues, transform, transformTemplate, keys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"]) {
    // The transform string we're going to build into.
    let transformString = "";
    /**
     * Loop over all possible transforms in order, adding the ones that
     * are present to the transform string.
     */ for(let i = 0; i < keys.length; i++){
        const key = keys[i];
        const value = latestValues[key];
        if (value === undefined) continue;
        const valueAsType = transformTemplate && (transform[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$get$2d$as$2d$type$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getValueAsType"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberValueTypes"][key]));
        if (!isDefaultTransform(key, value)) {
            transformString += (transformString && " ") + transformFunction(key, value, valueAsType || undefined);
        }
    }
    // `pathRotation` composes onto `rotate` as a separate additive term so
    // the user's `rotate` is never clobbered. Deliberately not a slot in
    // `transformPropOrder`.
    const pathRotation = latestValues.pathRotation;
    if (pathRotation) {
        transformString += (transformString && " ") + transformFunction("rotate", pathRotation);
    }
    // If we have a custom `transform` template, pass our transform values and
    // generated transformString to that before returning
    return transformTemplate ? transformTemplate(transform, transformString) : transformString || "none";
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scrapeMotionValuesFromProps",
    ()=>scrapeMotionValuesFromProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$forced$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs [app-client] (ecmascript) <locals>");
;
;
function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
    const style = props.style;
    const prevStyle = prevProps?.style;
    const newValues = {};
    if (!style) return newValues;
    for(const key in style){
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(style[key]) || prevStyle && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(prevStyle[key]) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$forced$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isForcedMotionValue"])(key, props) || visualElement?.getValue(key)?.liveStyle !== undefined) {
            newValues[key] = style[key];
        }
    }
    return newValues;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript) <export scrapeMotionValuesFromProps as scrapeHTMLMotionValuesFromProps>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scrapeHTMLMotionValuesFromProps",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrapeMotionValuesFromProps"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/store.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "nodeStore",
    ()=>nodeStore,
    "visualElementStore",
    ()=>visualElementStore
]);
/**
 * The node that owns each DOM element: the VisualElement of a motion
 * component, or the node `animate()`, `styleEffect()` and gestures made
 * for it. There's one per element, so they all share its values.
 */ const nodeStore = new WeakMap();
/**
 * The store under its original name. It holds any MotionNode: check
 * for what you need on it rather than assuming a VisualElement.
 */ const visualElementStore = nodeStore;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SVGVisualElement",
    ()=>SVGVisualElement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/geometry/models.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$svg$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/svg/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$DOMVisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
class SVGVisualElement extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$DOMVisualElement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DOMVisualElement"] {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.type = "svg";
        this.measureInstanceViewportBox = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$geometry$2f$models$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBox"];
        /**
         * Bound as svgEffect binds, so the two share this node.
         */ this.bind = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$svg$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addSVGValue"];
    }
    getBaseTargetFromProps(props, key) {
        /**
         * An independent transform's base is never an attribute of the same
         * name, e.g. <rect x> is a position, not a translate. Like HTML it
         * comes from style, falling back to the transform's default.
         */ return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key) ? super.getBaseTargetFromProps(props, key) ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultTransformValue"])(key) : props[key];
    }
    /**
     * An independent transform's origin is never read from the DOM, so it
     * starts from its latest or default value and renders on mount.
     */ getDefaultValue(key) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key) ? this.latestValues[key] ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$dom$2f$parse$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultTransformValue"])(key) : undefined;
    }
    readValueFromInstance(instance, key) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$svg$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readSVGValue"])(instance, key);
    }
    scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrapeMotionValuesFromProps"])(props, prevProps, visualElement);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildSVGAttrs",
    ()=>buildSVGAttrs,
    "cssStyleProperties",
    ()=>cssStyleProperties
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$styles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$path$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs [app-client] (ecmascript)");
;
;
/**
 * Values rendered via style rather than as attributes. This must include
 * every value WAAPI can accelerate, as WAAPI writes its final value to
 * style, which would otherwise override later attribute writes.
 */ const cssStyleProperties = [
    "transform",
    "opacity",
    "clipPath",
    "filter",
    "offsetDistance",
    "offsetPath",
    "offsetRotate",
    "offsetAnchor"
];
/**
 * Build SVG visual attributes, like cx and style.transform
 */ function buildSVGAttrs(state, { attrX, attrY, attrScale, pathLength, pathSpacing = 1, pathOffset = 0, // This is object creation, which we try to avoid per-frame.
...latest }, isSVGTag, transformTemplate, styleProp) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$build$2d$styles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHTMLStyles"])(state, latest, transformTemplate);
    /**
     * For svg tags we just want to make sure viewBox is animatable and treat all the styles
     * as normal HTML tags.
     */ if (isSVGTag) {
        if (state.style.viewBox) {
            state.attrs.viewBox = state.style.viewBox;
        }
        return;
    }
    state.attrs = state.style;
    state.style = {};
    const { attrs, style } = state;
    for (const key of cssStyleProperties){
        if (attrs[key] !== undefined) {
            style[key] = attrs[key];
            delete attrs[key];
        }
    }
    if (style.transform || attrs.transformOrigin) {
        style.transformOrigin = attrs.transformOrigin ?? "50% 50%";
        delete attrs.transformOrigin;
    }
    if (style.transform) {
        /**
         * SVG's element transform-origin uses its own median as a reference.
         * Therefore, transformBox becomes a fill-box
         */ style.transformBox = styleProp?.transformBox ?? "fill-box";
        delete attrs.transformBox;
    }
    // Render attrX/attrY/attrScale as attributes
    if (attrX !== undefined) attrs.x = attrX;
    if (attrY !== undefined) attrs.y = attrY;
    if (attrScale !== undefined) attrs.scale = attrScale;
    // Build SVG path if one has been defined
    if (pathLength !== undefined) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$path$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildSVGPath"])(attrs, pathLength, pathSpacing, pathOffset, false);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/get-render.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSVGRender",
    ()=>getSVGRender
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$svg$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/svg/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$build$2d$attrs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs [app-client] (ecmascript)");
;
;
;
/**
 * The function that writes `key` of a motion SVG component before it
 * has an element, where there is no browser to say which values are
 * CSS properties. The <svg> tag takes styles, bar `viewBox`. Any other
 * tag takes attributes, bar the values that only work as styles.
 */ const getSVGRender = (element, node, key)=>(element.tagName === "svg" ? key !== "viewBox" : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$build$2d$attrs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cssStyleProperties"].includes(key)) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStyleRender"])(element, node, key) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$svg$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSVGValueRender"])(element, node, key);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildSVGPath",
    ()=>buildSVGPath
]);
const dashKeys = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
};
const camelKeys = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
/**
 * Build SVG path properties. Uses the path's measured length to convert
 * our custom pathLength, pathSpacing and pathOffset into stroke-dashoffset
 * and stroke-dasharray attributes.
 *
 * This function is mutative to reduce per-frame GC.
 *
 * Note: We use unitless values for stroke-dasharray and stroke-dashoffset
 * because Safari incorrectly scales px values when the page is zoomed.
 */ function buildSVGPath(attrs, length, spacing = 1, offset = 0, useDashCase = true) {
    // Normalise path length by setting SVG attribute pathLength to 1
    attrs.pathLength = 1;
    // We use dash case when setting attributes directly to the DOM node and camel case
    // when defining props on a React component.
    const keys = useDashCase ? dashKeys : camelKeys;
    // Build the dash offset (unitless to avoid Safari zoom bug)
    attrs[keys.offset] = `${-offset}`;
    // Build the dash array (unitless to avoid Safari zoom bug)
    attrs[keys.array] = `${length} ${spacing}`;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scrapeMotionValuesFromProps",
    ()=>scrapeMotionValuesFromProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript)");
;
;
;
function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
    const newValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$html$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrapeMotionValuesFromProps"])(props, prevProps, visualElement);
    for(const key in props){
        /**
         * A MotionValue child is rendered as text content by
         * DOMVisualElement, so it mustn't also be written as an attribute.
         */ if (key !== "children" && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(props[key]) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(prevProps[key]))) {
            const targetKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"].indexOf(key) !== -1 ? "attr" + key.charAt(0).toUpperCase() + key.substring(1) : key;
            newValues[targetKey] = props[key];
        }
    }
    return newValues;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript) <export scrapeMotionValuesFromProps as scrapeSVGMotionValuesFromProps>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scrapeSVGMotionValuesFromProps",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrapeMotionValuesFromProps"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$svg$2f$utils$2f$scrape$2d$motion$2d$values$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/animation-state.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkVariantsDidChange",
    ()=>checkVariantsDidChange,
    "createAnimationState",
    ()=>createAnimationState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$calc$2d$child$2d$stagger$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$animation$2d$controls$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$variant$2d$label$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$shallow$2d$compare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const reversePriorityOrder = /* @__PURE__ */ (()=>[
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["variantPriorityOrder"]
    ].reverse())();
/**
 * protectedKeys and prevResolvedValues are replaced, never changed, so
 * they can start as, and reset to, this one empty object.
 */ const empty = {};
/**
 * The transition a value uses when it leaves a state (#1725): the state's
 * own transition when `out: true`, or the `out` transition itself.
 * Value-specific keys are resolved by animateTarget.
 */ const getOutTransition = (transition)=>transition?.out === true ? transition : transition?.out;
/**
 * Diffs the element's animation props (one layer per AnimationType, highest
 * priority wins each value) against the previous call and starts animations
 * for what changed.
 *
 * Uses `any` type for visualElement to avoid circular dependencies. It reads
 * props, parent, presenceContext, variantChildren, enteringChildren,
 * manuallyAnimateOnMount, blockInitialAnimation, getValue(),
 * getBaseTargetFromProps(), baseTarget and initialValues.
 */ function createAnimationState(visualElement) {
    let animate = (animations)=>Promise.all(animations.map(({ animation, options })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$interfaces$2f$visual$2d$element$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animateVisualElement"])(visualElement, animation, options)));
    let state = createState();
    let isInitialRender = true;
    /**
     * After a reset (StrictMode, Suspense, AnimatePresence re-entry) the next
     * animateChanges() mounts again, but initial={false} no longer applies.
     */ let wasReset = false;
    function animateChanges(changedActiveType) {
        const { props, parent, manuallyAnimateOnMount } = visualElement;
        const { initial } = props;
        const isMounting = isInitialRender || wasReset;
        const animations = [];
        const resolveInitial = (definition = initial)=>typeof definition !== "boolean" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(visualElement, Array.isArray(definition) ? definition[0] : definition, visualElement.presenceContext?.custom) || undefined;
        /**
         * Values removed from a type, mapped to the out transition of the
         * state they're leaving. A lower-priority type that defines them
         * animates them back, otherwise they fall back to a base target.
         * Created when a value is first removed, which most calls don't do.
         */ let removedKeys;
        /**
         * Values claimed by active, higher-priority types.
         */ let encounteredKeys = {};
        /**
         * Once a type has been deactivated, lower-priority variant labels
         * re-animate so variant children animate back too.
         */ let removedVariantIndex = Infinity;
        /**
         * Variant labels are inherited from the closest variant-controlling
         * ancestor, unless an element on the way has inherit={false}.
         */ let source = visualElement;
        do source = source.props.inherit !== false && source.parent;
        while (source && !source.isControllingVariants)
        /**
         * Mounting leaves initial, so values use its out transition. Like the
         * other types, variant children inherit initial's label.
         */ const initialOut = isMounting && getOutTransition(resolveInitial(initial ?? (source && source.props.initial))?.transition);
        reversePriorityOrder.forEach((type, i)=>{
            const typeState = state[type];
            const ownProp = props[type];
            const inheritedProp = source && source.props[type];
            const prop = ownProp !== undefined ? ownProp : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$variant$2d$label$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isVariantLabel"])(inheritedProp) || inheritedProp === false ? inheritedProp : undefined;
            const propIsVariant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$variant$2d$label$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isVariantLabel"])(prop);
            const activeDelta = type === changedActiveType ? typeState.isActive : null;
            /**
             * Inherited labels are animated by the parent through
             * variantChildren, unless this element mounted after its parent.
             */ const isInherited = propIsVariant && ownProp === undefined && !(isMounting && manuallyAnimateOnMount);
            /**
             * encounteredKeys is replaced rather than changed, so a type
             * that's skipped can share it. A type that's animated gets its
             * own copy below, as it adds its own keys.
             */ typeState.protectedKeys = encounteredKeys;
            if (!typeState.isActive && activeDelta === null || !prop && !typeState.prevProp || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$animation$2d$controls$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnimationControls"])(prop) || typeof prop === "boolean") {
                return;
            }
            /**
             * Set after the skip above, so deactivating a type that has nothing
             * to animate (e.g. whileTap with no prop) doesn't re-run the variants
             * below it.
             */ if (activeDelta === false) removedVariantIndex = i;
            /**
             * Don't re-resolve a running exit: a changed custom would start
             * new value animations that stop the originals, leaving the exit
             * promise unresolved and the element stuck in the DOM.
             */ if (type === "exit" && typeState.isActive && activeDelta !== true) {
                encounteredKeys = {
                    ...encounteredKeys,
                    ...typeState.prevResolvedValues
                };
                return;
            }
            const variantDidChange = checkVariantsDidChange(typeState.prevProp, prop);
            let shouldAnimateType = variantDidChange || propIsVariant && (activeDelta && !isInherited || i > removedVariantIndex);
            let handledRemovedValues = false;
            const definitionList = Array.isArray(prop) ? prop : [
                prop
            ];
            const resolvedValues = {};
            let out;
            if (activeDelta !== false) {
                for (const definition of definitionList){
                    const { transition, transitionEnd, ...target } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(visualElement, definition, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTypeCustom"])(visualElement, type)) || {};
                    Object.assign(resolvedValues, target, transitionEnd);
                    /**
                     * One out transition per type. With a list of labels,
                     * the last one that sets out applies to all its values.
                     */ out = getOutTransition(transition) || out;
                }
            }
            const { prevResolvedValues } = typeState;
            typeState.protectedKeys = {
                ...encounteredKeys
            };
            for(const key in {
                ...prevResolvedValues,
                ...resolvedValues
            }){
                if (key in encounteredKeys) continue;
                const next = resolvedValues[key];
                const prev = prevResolvedValues[key];
                /**
                 * Keyframes compare by value, but replay whenever the
                 * variant label changed.
                 */ const valueHasChanged = Array.isArray(next) && Array.isArray(prev) ? !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$shallow$2d$compare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallowCompare"])(next, prev) || variantDidChange : next !== prev;
                let outTransition;
                if (valueHasChanged && (next === undefined || next === null)) {
                    /**
                     * The highest-priority state a value leaves wins.
                     */ removedKeys || (removedKeys = new Map());
                    removedKeys.has(key) || removedKeys.set(key, typeState.prevOut);
                } else if (valueHasChanged || next !== undefined && removedKeys?.has(key)) {
                    shouldAnimateType = true;
                    outTransition = removedKeys?.get(key) || initialOut;
                    if (removedKeys?.delete(key)) handledRemovedValues = true;
                    typeState.needsAnimating[key] = true;
                    const motionValue = visualElement.getValue(key);
                    if (motionValue) motionValue.liveStyle = false;
                } else {
                    typeState.protectedKeys[key] = true;
                }
                typeState.out[key] = outTransition;
            }
            typeState.prevProp = prop;
            typeState.prevResolvedValues = resolvedValues;
            typeState.prevOut = out;
            if (typeState.isActive) {
                encounteredKeys = {
                    ...encounteredKeys,
                    ...resolvedValues
                };
            }
            if (shouldAnimateType && (!(isInherited && variantDidChange) || handledRemovedValues)) {
                for (const animation of definitionList){
                    const options = {
                        type
                    };
                    /**
                     * Elements that mount into an already-mounted parent
                     * animate themselves, staggered by the parent variant's
                     * delayChildren.
                     */ if (typeof animation === "string" && isMounting && manuallyAnimateOnMount && parent?.enteringChildren) {
                        const delayChildren = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(parent, animation)?.transition?.delayChildren;
                        options.delay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$calc$2d$child$2d$stagger$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcChildStagger"])(parent.enteringChildren, visualElement, delayChildren);
                    }
                    animations.push({
                        animation,
                        options
                    });
                }
            }
        });
        /**
         * Removed values that no lower-priority type defines animate back to
         * initial, then style, then the value as first read. If initial no
         * longer defines a value it once did, it stays where it is.
         */ if (removedKeys?.size) {
            const fallbackAnimation = {};
            const resolvedInitial = resolveInitial();
            let fallbackTransition = resolvedInitial?.transition;
            removedKeys.forEach((outTransition, key)=>{
                if (outTransition) {
                    fallbackTransition = {
                        ...fallbackTransition || visualElement.getDefaultTransition(),
                        [key]: outTransition
                    };
                }
                const motionValue = visualElement.getValue(key);
                if (motionValue) motionValue.liveStyle = true;
                const fromInitial = resolvedInitial && !Array.isArray(initial) ? resolvedInitial[key] : undefined;
                const fromProps = visualElement.getBaseTargetFromProps(props, key);
                fallbackAnimation[key] = (fromInitial !== undefined ? fromInitial : fromProps !== undefined && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(fromProps) ? fromProps : visualElement.initialValues[key] === undefined ? visualElement.baseTarget[key] : undefined) ?? null;
                /**
                 * If it stays where it is, that's now its base. Otherwise a
                 * later removal (like a gesture ending) would also stay,
                 * leaving the value stuck. Stop first so accelerated
                 * animations sync the value they reached. In practice initial
                 * only changes like this with Fast Refresh, so this is
                 * dev-only (#3787).
                 */ if (("TURBOPACK compile-time value", "development") !== "production" && fallbackAnimation[key] === null && visualElement.initialValues[key] !== undefined) {
                    delete visualElement.initialValues[key];
                    motionValue?.stop();
                    visualElement.baseTarget[key] = motionValue?.get();
                }
            });
            if (fallbackTransition) {
                fallbackAnimation.transition = fallbackTransition;
            }
            animations.push({
                animation: fallbackAnimation
            });
        }
        const blockAnimation = isMounting && visualElement.blockInitialAnimation || isInitialRender && !manuallyAnimateOnMount && (props.initial === false || props.initial === props.animate);
        isInitialRender = wasReset = false;
        return !blockAnimation && animations.length ? animate(animations) : Promise.resolve();
    }
    /**
     * Change whether a certain animation type is active.
     */ function setActive(type, isActive) {
        if (state[type].isActive === isActive) return Promise.resolve();
        visualElement.variantChildren?.forEach((child)=>child.animationState?.setActive(type, isActive));
        state[type].isActive = isActive;
        const animations = animateChanges(type);
        for(const key in state){
            state[key].protectedKeys = empty;
        }
        return animations;
    }
    return {
        animateChanges,
        setActive,
        /**
         * Allows tests to inject a mocked animate function.
         * @internal
         */ setAnimateFunction: (makeAnimator)=>{
            animate = makeAnimator(visualElement);
        },
        getState: ()=>state,
        reset: ()=>{
            state = createState();
            wasReset = true;
        }
    };
}
function checkVariantsDidChange(prev, next) {
    if (typeof next === "string") {
        return next !== prev;
    } else if (Array.isArray(next)) {
        return !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$shallow$2d$compare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallowCompare"])(next, prev);
    }
    return false;
}
function createState() {
    const state = {};
    for (const type of __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["variantPriorityOrder"]){
        state[type] = {
            isActive: type === "animate",
            protectedKeys: empty,
            needsAnimating: {},
            prevResolvedValues: empty,
            out: {}
        };
    }
    return state;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/build-props.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildVisualProps",
    ()=>buildVisualProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)");
;
/**
 * A style that takes CSS variables as a CSSStyleDeclaration does.
 */ const styleTarget = {
    setProperty (name, value) {
        this[name] = value;
    }
};
/**
 * The styles (and for SVG, attributes) a component renders its latest
 * values as, before it has an element. They're written by the same
 * functions that write them to the element once it has one.
 *
 * @param tagName - The tag of an SVG component. Leave out for HTML.
 */ function buildVisualProps(getRender, latestValues, props, tagName) {
    const attrs = {};
    /**
     * What the write functions use of an element. An SVG element is
     * told from an HTML one by having an `ownerSVGElement`.
     */ const element = {
        style: Object.create(styleTarget),
        attrs,
        tagName,
        ownerSVGElement: tagName && null,
        /**
         * A framework takes the dash attributes by their camel case
         * names.
         */ setAttribute: (name, value)=>attrs[name.replace(/^stroke-d/, "strokeD")] = value,
        removeAttribute: (name)=>delete attrs[name]
    };
    const node = {
        latestValues,
        getProps: ()=>props
    };
    for(const key in latestValues){
        const render = getRender(element, node, key);
        render.shared || render();
    }
    // A transformTemplate is called even when no transform is set
    props.transformTemplate && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$effects$2f$style$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformRender"])(element, node);
    for(const name in node.shared)node.shared[name]();
    return element;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isAnimationControls",
    ()=>isAnimationControls
]);
function isAnimationControls(v) {
    return v !== null && typeof v === "object" && typeof v.start === "function";
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isControllingVariants",
    ()=>isControllingVariants,
    "isVariantNode",
    ()=>isVariantNode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$animation$2d$controls$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$variant$2d$label$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs [app-client] (ecmascript)");
;
;
;
function isControllingVariants(props) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$animation$2d$controls$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnimationControls"])(props.animate)) return true;
    for(let i = 0; i < __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["variantProps"].length; i++){
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$variant$2d$label$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isVariantLabel"])(props[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$variant$2d$props$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["variantProps"][i]])) {
            return true;
        }
    }
    return false;
}
function isVariantNode(props) {
    return Boolean(isControllingVariants(props) || props.variants);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isForcedMotionValue",
    ()=>isForcedMotionValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$styles$2f$scale$2d$correction$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs [app-client] (ecmascript)");
;
;
;
function isForcedMotionValue(key, { layout, layoutId }) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformProps"].has(key) || key.startsWith("origin") || (layout || layoutId !== undefined) && (!!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$projection$2f$styles$2f$scale$2d$correction$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scaleCorrectors"][key] || key === "opacity");
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isKeyframesTarget",
    ()=>isKeyframesTarget
]);
const isKeyframesTarget = (v)=>{
    return Array.isArray(v);
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isVariantLabel",
    ()=>isVariantLabel
]);
/**
 * Decides if the supplied variable is variant label
 */ function isVariantLabel(v) {
    return typeof v === "string" || Array.isArray(v);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-position.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "positionalKeys",
    ()=>positionalKeys
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)");
;
const positionalKeys = /* @__PURE__ */ (()=>new Set([
        "width",
        "height",
        "top",
        "left",
        "right",
        "bottom",
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$keys$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformPropOrder"]
    ]))();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "transformPropOrder",
    ()=>transformPropOrder,
    "transformProps",
    ()=>transformProps
]);
/**
 * Generate a list of every possible transform key.
 */ const transformPropOrder = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "scaleZ",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY"
];
/**
 * A quick lookup for transform props.
 *
 * `pathRotation` is a transform for routing purposes (skipped from raw
 * style application, wired to the transform composite, flags transform
 * dirty) but is intentionally NOT in `transformPropOrder` — it is
 * composed onto `rotate` at the build sites, not serialized in its own
 * slot, and must stay out of the order-array consumers (parse-transform,
 * unit-conversion, keys-position).
 */ const transformProps = /*@__PURE__*/ (()=>new Set([
        ...transformPropOrder,
        "pathRotation"
    ]))();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "updateMotionValuesFromProps",
    ()=>updateMotionValuesFromProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
;
;
/**
 * Updates motion values from props changes.
 * Uses `any` type for element to avoid circular dependencies with VisualElement.
 */ function updateMotionValuesFromProps(element, next, prev) {
    for(const key in next){
        const nextValue = next[key];
        const prevValue = prev[key];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(nextValue)) {
            /**
             * If this is a motion value found in props or style, we want to add it
             * to our visual element's motion value map.
             */ element.addValue(key, nextValue);
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(prevValue)) {
            /**
             * If we're swapping from a motion value to a static value,
             * create a new motion value from that
             */ element.addValue(key, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motionValue"])(nextValue, {
                owner: element
            }));
        } else if (prevValue !== nextValue) {
            /**
             * If this is a flat value that has changed, update the motion value
             * or create one if it doesn't exist. We only want to do this if we're
             * not handling the value with our animation state.
             */ if (element.hasValue(key)) {
                const existingValue = element.getValue(key);
                if (existingValue.liveStyle === true) {
                    existingValue.jump(nextValue);
                } else if (!existingValue.hasAnimated) {
                    existingValue.set(nextValue);
                }
            } else {
                const latestValue = element.getStaticValue(key);
                element.addValue(key, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motionValue"])(latestValue !== undefined ? latestValue : nextValue, {
                    owner: element
                }));
            }
        }
    }
    // Handle removed values
    for(const key in prev){
        if (next[key] === undefined) element.removeValue(key);
    }
    return next;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initPrefersReducedMotion",
    ()=>initPrefersReducedMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs [app-client] (ecmascript)");
;
const isBrowser = typeof window !== "undefined";
function initPrefersReducedMotion() {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasReducedMotionListener"].current = true;
    if (!isBrowser) return;
    if (window.matchMedia) {
        const motionMediaQuery = window.matchMedia("(prefers-reduced-motion)");
        const setReducedMotionPreferences = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"].current = motionMediaQuery.matches;
        motionMediaQuery.addEventListener("change", setReducedMotionPreferences);
        setReducedMotionPreferences();
    } else {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$reduced$2d$motion$2f$state$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"].current = false;
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasReducedMotionListener",
    ()=>hasReducedMotionListener,
    "prefersReducedMotion",
    ()=>prefersReducedMotion
]);
// Does this device prefer reduced motion? Returns `null` server-side.
const prefersReducedMotion = {
    current: null
};
const hasReducedMotionListener = {
    current: false
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTypeCustom",
    ()=>getTypeCustom,
    "resolveVariant",
    ()=>resolveVariant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs [app-client] (ecmascript)");
;
function resolveVariant(visualElement, definition, custom) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariantFromProps"])(visualElement.getProps(), definition, custom, visualElement);
}
/**
 * Exit variants resolve with AnimatePresence's custom, every other type
 * with the element's own.
 */ const getTypeCustom = (visualElement, type)=>type === "exit" ? visualElement.presenceContext?.custom : undefined;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resolveVariantFromProps",
    ()=>resolveVariantFromProps
]);
function getValueState(visualElement) {
    const state = [
        {},
        {}
    ];
    visualElement?.values.forEach((value, key)=>{
        state[0][key] = value.get();
        state[1][key] = value.getVelocity();
    });
    return state;
}
function resolveVariantFromProps(props, definition, custom, visualElement) {
    const resolveFunction = (def)=>typeof def === "function" ? def(custom !== undefined ? custom : props.custom, ...getValueState(visualElement)) : def;
    /**
     * Resolve a function, then a variant label (which the function may have
     * returned), then a function again as the label may point to one. The
     * final function can only return a target object.
     */ definition = resolveFunction(definition);
    if (typeof definition === "string") {
        definition = props.variants && props.variants[definition];
    }
    return resolveFunction(definition);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/setters.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "setTarget",
    ()=>setTarget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$keyframes$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs [app-client] (ecmascript)");
;
;
;
/**
 * Set VisualElement's MotionValue, creating a new MotionValue for it if
 * it doesn't exist.
 */ function setMotionValue(visualElement, key, value) {
    if (visualElement.hasValue(key)) {
        visualElement.getValue(key).set(value);
    } else {
        visualElement.addValue(key, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motionValue"])(value));
    }
}
function resolveFinalValueInKeyframes(v) {
    // TODO maybe throw if v.length - 1 is placeholder token?
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$is$2d$keyframes$2d$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isKeyframesTarget"])(v) ? v[v.length - 1] || 0 : v;
}
function setTarget(visualElement, definition) {
    const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$render$2f$utils$2f$resolve$2d$dynamic$2d$variants$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVariant"])(visualElement, definition);
    let { transitionEnd = {}, transition = {}, ...target } = resolved || {};
    target = {
        ...target,
        ...transitionEnd
    };
    for(const key in target){
        const value = resolveFinalValueInKeyframes(target[key]);
        setMotionValue(visualElement, key, value);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "shallowCompare",
    ()=>shallowCompare
]);
function shallowCompare(next, prev) {
    if (!Array.isArray(prev)) return false;
    const prevLength = prev.length;
    if (prevLength !== next.length) return false;
    for(let i = 0; i < prevLength; i++){
        if (prev[i] !== next[i]) return false;
    }
    return true;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "variantPriorityOrder",
    ()=>variantPriorityOrder,
    "variantProps",
    ()=>variantProps
]);
const variantPriorityOrder = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "whilePinch",
    "exit"
];
const variantProps = /* @__PURE__ */ [
    "initial"
].concat(variantPriorityOrder);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "activeScope",
    ()=>activeScope,
    "addBuilderToScope",
    ()=>addBuilderToScope,
    "addToScope",
    ()=>addToScope,
    "bindToScope",
    ()=>bindToScope
]);
const activeScope = {};
/**
 * Register `cleanup` with the active scope, if there is one, so stopping
 * the scope also runs it.
 */ function addToScope(cleanup) {
    activeScope.current?.add(cleanup);
    return cleanup;
}
/**
 * Collect the animation a builder like `animateLayout()` or
 * `animateView()` resolves with. If the scope stops first, the animation
 * is stopped as soon as it starts.
 */ function addBuilderToScope(builder) {
    const scope = activeScope.current;
    if (!scope) return;
    let isStopped = false;
    let stop;
    const remove = scope.add(()=>{
        isStopped = true;
        stop?.();
    });
    builder.then((animation)=>{
        if (!animation) return;
        stop = ()=>animation.stop();
        isStopped ? stop() : animation.finished.then(remove);
    }, remove);
}
/**
 * Bind `callback` to the active scope, so anything it starts later (for
 * instance an animation in an `inView()` callback) is collected too.
 */ const bindToScope = (callback)=>activeScope.current ? activeScope.current.bind(callback) : callback;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/interpolate.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "interpolate",
    ()=>interpolate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/noop.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$pipe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/pipe.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$progress$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/progress.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/index.mjs [app-client] (ecmascript)");
;
;
function createMixers(output, ease, customMixer) {
    const mixers = [];
    const mixerFactory = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].mix || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"];
    const numMixers = output.length - 1;
    for(let i = 0; i < numMixers; i++){
        let mixer = customMixer?.(output[i], output[i + 1]) || mixerFactory(output[i], output[i + 1]);
        if (ease) {
            const easingFunction = Array.isArray(ease) ? ease[i] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"] : ease;
            mixer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$pipe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pipe"])(easingFunction, mixer);
        }
        mixers.push(mixer);
    }
    return mixers;
}
/**
 * Create a function that maps from a numerical input array to a generic output array.
 *
 * Accepts:
 *   - Numbers
 *   - Colors (hex, hsl, hsla, rgb, rgba)
 *   - Complex (combinations of one or more numbers or strings)
 *
 * ```jsx
 * const mixColor = interpolate([0, 1], ['#fff', '#000'])
 *
 * mixColor(0.5) // 'rgba(128, 128, 128, 1)'
 * ```
 *
 * TODO Revisit this approach once we've moved to data models for values,
 * probably not needed to pregenerate mixer functions.
 *
 * @public
 */ function interpolate(input, output, { clamp: isClamp = true, ease, mixer } = {}) {
    const inputLength = input.length;
    ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(inputLength === output.length, "Both input and output ranges must be the same length", "range-length");
    /**
     * If we're only provided a single input, we can just make a function
     * that returns the output.
     */ if (inputLength === 1) return ()=>output[0];
    if (inputLength === 2 && output[0] === output[1]) return ()=>output[1];
    const isZeroDeltaRange = input[0] === input[1];
    // If input runs highest -> lowest, reverse both arrays
    if (input[0] > input[inputLength - 1]) {
        input = [
            ...input
        ].reverse();
        output = [
            ...output
        ].reverse();
    }
    const mixers = createMixers(output, ease, mixer);
    const numMixers = mixers.length;
    const interpolator = (v)=>{
        if (isZeroDeltaRange && v < input[0]) return output[0];
        let i = 0;
        if (numMixers > 1) {
            for(; i < input.length - 2; i++){
                if (v < input[i + 1]) break;
            }
        }
        const progressInRange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$progress$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["progress"])(input[i], input[i + 1], v);
        return mixers[i](progressInRange);
    };
    return isClamp ? (v)=>interpolator((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(input[0], input[inputLength - 1], v)) : interpolator;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/is-html-element.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isHTMLElement",
    ()=>isHTMLElement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$object$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-object.mjs [app-client] (ecmascript)");
;
/**
 * Checks if an element is an HTML element in a way
 * that works across iframes
 */ function isHTMLElement(element) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$object$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isObject"])(element) && "offsetHeight" in element && !("ownerSVGElement" in element);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/is-svg-element.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isSVGElement",
    ()=>isSVGElement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$object$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/is-object.mjs [app-client] (ecmascript)");
;
/**
 * Checks if an element is an SVG element in a way
 * that works across iframes
 */ function isSVGElement(element) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$is$2d$object$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isObject"])(element) && "ownerSVGElement" in element;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/color.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mixColor",
    ()=>mixColor,
    "mixLinearColor",
    ()=>mixLinearColor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hex.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hsla.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2d$to$2d$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/number.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
// Linear color space blending
// Explained https://www.youtube.com/watch?v=LKnqECcg6Gw
// Demonstrated http://codepen.io/osublake/pen/xGVVaN
const mixLinearColor = (from, to, v)=>{
    const fromExpo = from * from;
    const expo = v * (to * to - fromExpo) + fromExpo;
    return expo < 0 ? 0 : Math.sqrt(expo);
};
const colorTypes = [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hex"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"]
];
const getColorType = (v)=>colorTypes.find((type)=>type.test(v));
function asRGBA(color) {
    const type = getColorType(color);
    if (!type) {
        ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warning"])(false, `'${color}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable");
        return false;
    }
    let model = type.parse(color);
    if (type === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"]) {
        // TODO Remove this cast - needed since Motion's stricter typing
        model = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2d$to$2d$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hslaToRgba"])(model);
    }
    return model;
}
const mixColor = (from, to)=>{
    const fromRGBA = asRGBA(from);
    const toRGBA = asRGBA(to);
    if (!fromRGBA || !toRGBA) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixImmediate"])(from, to);
    }
    const blended = {
        ...fromRGBA
    };
    return (v)=>{
        blended.red = mixLinearColor(fromRGBA.red, toRGBA.red, v);
        blended.green = mixLinearColor(fromRGBA.green, toRGBA.green, v);
        blended.blue = mixLinearColor(fromRGBA.blue, toRGBA.blue, v);
        blended.alpha = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixNumber"])(fromRGBA.alpha, toRGBA.alpha, v);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"].transform(blended);
    };
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/complex.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMixer",
    ()=>getMixer,
    "mixArray",
    ()=>mixArray,
    "mixComplex",
    ()=>mixComplex,
    "mixObject",
    ()=>mixObject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$pipe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/pipe.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$color$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/color.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/number.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$visibility$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/visibility.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
function mixNumber(a, b) {
    return (p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixNumber"])(a, b, p);
}
function getMixer(a) {
    if (typeof a === "number") {
        return mixNumber;
    } else if (typeof a === "string") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$animation$2f$utils$2f$is$2d$css$2d$variable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCSSVariableToken"])(a) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixImmediate"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].test(a) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$color$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixColor"] : mixComplex;
    } else if (Array.isArray(a)) {
        return mixArray;
    } else if (typeof a === "object") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].test(a) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$color$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixColor"] : mixObject;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixImmediate"];
}
function mixArray(a, b) {
    const output = [
        ...a
    ];
    const numValues = output.length;
    const blendValue = a.map((v, i)=>getMixer(v)(v, b[i]));
    return (p)=>{
        for(let i = 0; i < numValues; i++){
            output[i] = blendValue[i](p);
        }
        return output;
    };
}
function mixObject(a, b) {
    const output = {
        ...a,
        ...b
    };
    const blendValue = {};
    for(const key in output){
        if (a[key] !== undefined && b[key] !== undefined) {
            blendValue[key] = getMixer(a[key])(a[key], b[key]);
        }
    }
    return (v)=>{
        for(const key in blendValue){
            output[key] = blendValue[key](v);
        }
        return output;
    };
}
function matchOrder(origin, target) {
    const orderedOrigin = [];
    const pointers = {
        color: 0,
        var: 0,
        number: 0
    };
    for(let i = 0; i < target.values.length; i++){
        const type = target.types[i];
        const originIndex = origin.indexes[type][pointers[type]];
        const originValue = origin.values[originIndex] ?? 0;
        orderedOrigin[i] = originValue;
        pointers[type]++;
    }
    return orderedOrigin;
}
const mixComplex = (origin, target)=>{
    const originStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["analyseComplexValue"])(origin);
    const targetStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["analyseComplexValue"])(target);
    const canInterpolate = originStats.indexes.var.length === targetStats.indexes.var.length && originStats.indexes.color.length === targetStats.indexes.color.length && originStats.indexes.number.length >= targetStats.indexes.number.length;
    if (canInterpolate) {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$visibility$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invisibleValues"].has(origin) && !targetStats.values.length || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$visibility$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invisibleValues"].has(target) && !originStats.values.length) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$visibility$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixVisibility"])(origin, target);
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$pipe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pipe"])(mixArray(matchOrder(originStats, targetStats), targetStats.values), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTransformer"])(targetStats));
    } else {
        ("TURBOPACK compile-time value", "development") !== "production" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warning"])(true, `Complex values '${origin}' and '${target}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different");
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$immediate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixImmediate"])(origin, target);
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mixImmediate",
    ()=>mixImmediate
]);
function mixImmediate(a, b) {
    return (p)=>p > 0 ? b : a;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mix",
    ()=>mix
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$complex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/complex.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/number.mjs [app-client] (ecmascript)");
;
;
;
/**
 * A single number with an optional unit, e.g. "50%", "-10px", ".5em".
 * Exponents don't match, so they fall through to the complex mixer.
 */ const unitValue = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
/**
 * Most CSS values Motion mixes are a single number with a unit. Mixing
 * these directly produces the same output as the complex mixer
 * ("25%", "0.33333px") without tokenising both strings.
 */ function mixUnit(from, to) {
    const a = unitValue.exec(from);
    if (!a) return;
    const b = unitValue.exec(to);
    if (!b || a[2] !== b[2]) return;
    const unit = a[2];
    const origin = parseFloat(a[1]);
    const target = parseFloat(b[1]);
    return (p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixNumber"])(origin, target, p)) + unit;
}
function mix(from, to, p) {
    if (typeof from === "number" && typeof to === "number" && typeof p === "number") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$number$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mixNumber"])(from, to, p);
    }
    if (typeof from === "string" && typeof to === "string") {
        const mixer = mixUnit(from, to);
        if (mixer) return mixer;
    }
    const mixer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$mix$2f$complex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMixer"])(from);
    return mixer(from, to);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/number.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mixNumber",
    ()=>mixNumber
]);
/*
  Value in range from progress

  Given a lower limit and an upper limit, we return the value within
  that range as expressed by progress (usually a number from 0 to 1)

  So progress = 0.5 would change

  from -------- to

  to

  from ---- to

  E.g. from = 10, to = 20, progress = 0.5 => 15

  @param [number]: Lower limit of range
  @param [number]: Upper limit of range
  @param [number]: The progress between lower and upper limits expressed 0-1
  @return [number]: Value as calculated from progress within range (not limited within range)
*/ const mixNumber = (from, to, progress)=>{
    return from + (to - from) * progress;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/mix/visibility.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "invisibleValues",
    ()=>invisibleValues,
    "mixVisibility",
    ()=>mixVisibility
]);
const invisibleValues = new Set([
    "none",
    "hidden"
]);
/**
 * Returns a function that, when provided a progress value between 0 and 1,
 * will return the "none" or "hidden" string only when the progress is that of
 * the origin or target.
 */ function mixVisibility(origin, target) {
    if (invisibleValues.has(origin)) {
        return (p)=>p <= 0 ? origin : target;
    } else {
        return (p)=>p >= 1 ? target : origin;
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resolveElements",
    ()=>resolveElements
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)");
;
function resolveElements(elementOrSelector, scope, selectorCache) {
    if (elementOrSelector == null) {
        return [];
    }
    if (elementOrSelector instanceof EventTarget) {
        return [
            elementOrSelector
        ];
    } else if (typeof elementOrSelector === "string") {
        const root = scope ? scope.current : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["activeScope"].current?.root || document;
        const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
        return elements ? Array.from(elements) : [];
    }
    return Array.from(elementOrSelector).filter((element)=>element != null);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/flags.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supportsFlags",
    ()=>supportsFlags
]);
/**
 * Add the ability for test suites to manually set support flags
 * to better test more environments.
 */ const supportsFlags = {};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supportsLinearEasing",
    ()=>supportsLinearEasing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$memo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/memo.mjs [app-client] (ecmascript)");
;
const supportsLinearEasing = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$memo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memoSupports"])(()=>{
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        });
    } catch (e) {
        return false;
    }
    return true;
}, "linearEasing");
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/memo.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "memoSupports",
    ()=>memoSupports
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$memo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/memo.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$flags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/utils/supports/flags.mjs [app-client] (ecmascript)");
;
;
function memoSupports(callback, supportsFlag) {
    const memoized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$memo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(callback);
    return ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$supports$2f$flags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportsFlags"][supportsFlag] ?? memoized();
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MotionValue",
    ()=>MotionValue,
    "collectMotionValues",
    ()=>collectMotionValues,
    "motionValue",
    ()=>motionValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$warn$2d$once$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/warn-once.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$subscription$2d$manager$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/subscription-manager.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$velocity$2d$per$2d$second$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/velocity-per-second.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)");
;
;
;
/**
 * Maximum time between the value of two frames, beyond which we
 * assume the velocity has since been 0.
 */ const MAX_VELOCITY_DELTA = 30;
const isFloat = (value)=>{
    return !isNaN(parseFloat(value));
};
const collectMotionValues = {
    current: undefined
};
/**
 * `MotionValue` is used to track the state and velocity of motion values.
 *
 * @public
 */ class MotionValue {
    /**
     * @param init - The initiating value
     * @param config - Optional configuration options
     *
     * -  `transformer`: A function to transform incoming values with.
     */ constructor(init, options = {}){
        /**
         * Tracks whether this value can output a velocity. Currently this is only true
         * if the value is numerical, but we might be able to widen the scope here and support
         * other value types.
         *
         * @internal
         */ this.canTrackVelocity = null;
        this.hasAnimated = false;
        this.setCurrent(init);
        this.owner = options.owner;
    }
    setCurrent(current) {
        this.current = current;
        this.updatedAt = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        if (this.canTrackVelocity === null && current !== undefined) {
            this.canTrackVelocity = isFloat(this.current);
        }
    }
    setPrevFrameValue(prevFrameValue = this.current) {
        this.prevFrameValue = prevFrameValue;
        this.prevUpdatedAt = this.updatedAt;
    }
    /**
     * Adds a function that will be notified when the `MotionValue` is updated.
     *
     * It returns a function that, when called, will cancel the subscription.
     *
     * When calling `onChange` inside a React component, it should be wrapped with the
     * `useEffect` hook. As it returns an unsubscribe function, this should be returned
     * from the `useEffect` function to ensure you don't add duplicate subscribers..
     *
     * ```jsx
     * export const MyComponent = () => {
     *   const x = useMotionValue(0)
     *   const y = useMotionValue(0)
     *   const opacity = useMotionValue(1)
     *
     *   useEffect(() => {
     *     function updateOpacity() {
     *       const maxXY = Math.max(x.get(), y.get())
     *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
     *       opacity.set(newOpacity)
     *     }
     *
     *     const unsubscribeX = x.on("change", updateOpacity)
     *     const unsubscribeY = y.on("change", updateOpacity)
     *
     *     return () => {
     *       unsubscribeX()
     *       unsubscribeY()
     *     }
     *   }, [])
     *
     *   return <motion.div style={{ x }} />
     * }
     * ```
     *
     * @param subscriber - A function that receives the latest value.
     * @returns A function that, when called, will cancel this subscription.
     *
     * @deprecated
     */ onChange(subscription) {
        if ("TURBOPACK compile-time truthy", 1) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$warn$2d$once$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["warnOnce"])(false, `value.onChange(callback) is deprecated. Switch to value.on("change", callback).`);
        }
        return this.on("change", subscription);
    }
    on(eventName, callback) {
        var _a;
        if (eventName === "change") {
            this.addChangeSubscriber(callback);
            return ()=>this.removeChangeSubscriber(callback);
        }
        return ((_a = this.events || (this.events = {}))[eventName] || (_a[eventName] = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$subscription$2d$manager$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionManager"]())).add(callback);
    }
    /**
     * on("change"), without making a function to unsubscribe, for
     * subscribers that unsubscribe with removeChangeSubscriber().
     */ addChangeSubscriber(callback) {
        var _a;
        const events = this.events;
        if (!events?.change && !this.changeSubscriber) {
            this.changeSubscriber = callback;
        } else {
            const change = (_a = this.events || (this.events = {})).change || (_a.change = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$subscription$2d$manager$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionManager"]());
            if (this.changeSubscriber) {
                change.add(this.changeSubscriber);
                this.changeSubscriber = undefined;
            }
            change.add(callback);
        }
    }
    removeChangeSubscriber(callback) {
        if (this.changeSubscriber === callback) {
            this.changeSubscriber = undefined;
        } else {
            this.events?.change?.remove(callback);
        }
        this.stopIfUnobserved();
    }
    /**
     * If we have no more change listeners by the start
     * of the next frame, stop active animations.
     */ stopIfUnobserved() {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$frame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frame"].read(()=>{
            if (!this.changeSubscriber && !this.events?.change?.getSize()) {
                this.stop();
            }
        });
    }
    clearListeners() {
        this.changeSubscriber = undefined;
        for(const eventManagers in this.events){
            this.events[eventManagers].clear();
        }
    }
    /**
     * Attaches a passive effect to the `MotionValue`.
     */ attach(passiveEffect, stopPassiveEffect) {
        this.passiveEffect = passiveEffect;
        this.stopPassiveEffect = stopPassiveEffect;
    }
    /**
     * Sets the state of the `MotionValue`.
     *
     * @remarks
     *
     * ```jsx
     * const x = useMotionValue(0)
     * x.set(10)
     * ```
     *
     * @param latest - Latest value to set.
     * @param render - Whether to notify render subscribers. Defaults to `true`
     *
     * @public
     */ set(v) {
        this.passiveEffect ? this.passiveEffect(v, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (v)=>this.updateAndNotify(v))) : this.updateAndNotify(v);
    }
    setWithVelocity(prev, current, delta) {
        this.set(current);
        this.prev = undefined;
        this.prevFrameValue = prev;
        this.prevUpdatedAt = this.updatedAt - delta;
    }
    /**
     * Set the state of the `MotionValue`, stopping any active animations,
     * effects, and resets velocity to `0`.
     */ jump(v, endAnimation = true) {
        if (endAnimation) {
            /**
             * Stop first, as stopping a running animation can set the
             * value it's showing, which would replace v. Marking the value
             * as updated now skips a JS animation's catch-up tick on stop,
             * which could otherwise complete it.
             */ this.updatedAt = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
            this.stop();
        }
        this.updateAndNotify(v);
        this.prev = v;
        this.prevUpdatedAt = this.prevFrameValue = undefined;
        this.stopPassiveEffect?.();
    }
    dirty() {
        const { current, changeSubscriber } = this;
        /**
         * One or the other exists. Subscribing during the direct
         * subscriber's call moves it into a new manager, which must not
         * then be notified for the same change.
         */ if (changeSubscriber) {
            changeSubscriber(current);
        } else {
            this.events?.change?.notify(current);
        }
    }
    addDependent(dependent) {
        (this.dependents || (this.dependents = new Set())).add(dependent);
    }
    removeDependent(dependent) {
        this.dependents?.delete(dependent);
    }
    updateAndNotify(v) {
        const currentTime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        /**
         * If we're updating the value during another frame or eventloop
         * than the previous frame, then the we set the previous frame value
         * to current.
         */ const prev = this.prev = this.current;
        if (this.updatedAt !== currentTime) {
            this.prevFrameValue = prev;
            this.prevUpdatedAt = this.updatedAt;
        }
        this.current = v;
        this.updatedAt = currentTime;
        if (this.canTrackVelocity === null && v !== undefined) {
            this.canTrackVelocity = isFloat(v);
        }
        // Update update subscribers
        if (v !== prev) {
            this.dirty();
            if (this.dependents) {
                for (const dependent of this.dependents){
                    dependent.dirty();
                }
            }
        }
    }
    /**
     * Returns the latest state of `MotionValue`
     *
     * @returns - The latest state of `MotionValue`
     *
     * @public
     */ get() {
        collectMotionValues.current?.push(this);
        /**
         * A value animating on the compositor isn't updated every frame,
         * so read it from its animation.
         */ const sampled = this.animation?.liveValue?.();
        return sampled === undefined ? this.current : sampled;
    }
    /**
     * The value as last set. Unlike get(), this doesn't read an animation
     * running on the compositor, which renders the value itself.
     */ getCurrent() {
        return this.current;
    }
    /**
     * @public
     */ getPrevious() {
        return this.prev;
    }
    /**
     * Returns the latest velocity of `MotionValue`
     *
     * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
     *
     * @public
     */ getVelocity() {
        const currentTime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$frameloop$2f$sync$2d$time$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"].now();
        if (!this.canTrackVelocity || this.prevFrameValue === undefined || currentTime - this.updatedAt > MAX_VELOCITY_DELTA) {
            return 0;
        }
        const delta = Math.min(this.updatedAt - this.prevUpdatedAt, MAX_VELOCITY_DELTA);
        const { current, prevFrameValue } = this;
        // Casts because of parseFloat's poor typing
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$velocity$2d$per$2d$second$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["velocityPerSecond"])(typeof current === "number" && typeof prevFrameValue === "number" ? current - prevFrameValue : parseFloat(current) - parseFloat(prevFrameValue), delta);
    }
    /**
     * Registers a new animation to control this `MotionValue`. Only one
     * animation can drive a `MotionValue` at one time.
     *
     * ```jsx
     * value.start()
     * ```
     *
     * @param animation - A function that starts the provided animation
     */ start(startAnimation) {
        return new Promise((resolve)=>this.run(startAnimation, resolve));
    }
    /**
     * As start(), without making a promise, for animations started
     * internally, which complete through their own controls.
     */ run(startAnimation, onComplete) {
        this.stop();
        this.hasAnimated = true;
        /**
         * Guard against animations that complete before startAnimation
         * has returned.
         */ let isComplete = false;
        let animation;
        // eslint-disable-next-line prefer-const -- read by the callback before assignment when completing synchronously
        animation = startAnimation(()=>{
            isComplete = true;
            this.events?.animationComplete?.notify();
            if (this.animation === animation) this.animation = undefined;
            onComplete?.();
        });
        if (!isComplete) this.animation = animation;
        this.events?.animationStart?.notify();
    }
    /**
     * Stop the currently active animation.
     *
     * @public
     */ stop() {
        if (this.animation) {
            this.animation.stop();
            this.events?.animationCancel?.notify();
        }
        // Assign rather than delete to keep the object's shape stable
        this.animation = undefined;
    }
    /**
     * Returns `true` if this value is currently animating.
     *
     * @public
     */ isAnimating() {
        return !!this.animation;
    }
    /**
     * Destroy and clean up subscribers to this `MotionValue`.
     *
     * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
     * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
     * created a `MotionValue` via the `motionValue` function.
     *
     * @public
     */ destroy() {
        this.dependents?.clear();
        this.events?.destroy?.notify();
        this.clearListeners();
        this.stop();
        this.stopPassiveEffect?.();
    }
}
function motionValue(init, options) {
    return new MotionValue(init, options);
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/auto.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auto",
    ()=>auto
]);
/**
 * ValueType for "auto"
 */ const auto = {
    test: (v)=>v === "auto",
    parse: (v)=>v
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hex.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hex",
    ()=>hex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/utils.mjs [app-client] (ecmascript)");
;
;
/**
 * #FF0000 has two characters per channel, #F00 one, which is doubled.
 */ const channel = (v, i, size)=>{
    const c = v.substring(1 + i * size, 1 + (i + 1) * size);
    return size > 1 ? c : c + c;
};
function parseHex(v) {
    const size = v.length > 5 ? 2 : 1;
    const alpha = channel(v, 3, size);
    return {
        red: parseInt(channel(v, 0, size), 16),
        green: parseInt(channel(v, 1, size), 16),
        blue: parseInt(channel(v, 2, size), 16),
        alpha: alpha ? parseInt(alpha, 16) / 255 : 1
    };
}
const hex = {
    test: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isColorString"])("#"),
    parse: parseHex,
    transform: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgbaTransform"]
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hslaToRgba",
    ()=>hslaToRgba
]);
// Adapted from https://gist.github.com/mjackson/5311256
function hueToRgb(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
}
function hslaToRgba({ hue, saturation, lightness, alpha }) {
    hue /= 360;
    saturation /= 100;
    lightness /= 100;
    let red = 0;
    let green = 0;
    let blue = 0;
    if (!saturation) {
        red = green = blue = lightness;
    } else {
        const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
        const p = 2 * lightness - q;
        red = hueToRgb(p, q, hue + 1 / 3);
        green = hueToRgb(p, q, hue);
        blue = hueToRgb(p, q, hue - 1 / 3);
    }
    return {
        red: Math.round(red * 255),
        green: Math.round(green * 255),
        blue: Math.round(blue * 255),
        alpha
    };
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hsla.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hsla",
    ()=>hsla
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/utils.mjs [app-client] (ecmascript)");
;
;
;
;
const hsla = {
    test: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isColorString"])("hsl", "hue"),
    parse: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["splitColor"])("hue", "saturation", "lightness"),
    transform: ({ hue, saturation, lightness, alpha: alpha$1 = 1 })=>{
        return "hsla(" + Math.round(hue) + ", " + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["percent"].transform((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])(saturation)) + ", " + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["percent"].transform((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])(lightness)) + ", " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"].transform(alpha$1)) + ")";
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "color",
    ()=>color
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hex.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/hsla.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs [app-client] (ecmascript)");
;
;
;
const color = {
    test: (v)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"].test(v) || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hex"].test(v) || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"].test(v),
    parse: (v)=>{
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"].test(v)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"].parse(v);
        } else if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"].test(v)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"].parse(v);
        } else {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hex"].parse(v);
        }
    },
    transform: (v)=>{
        return typeof v === "string" ? v : v.hasOwnProperty("red") ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$rgba$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgba"].transform(v) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$hsla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hsla"].transform(v);
    },
    getAnimatableNone: (v)=>{
        const parsed = color.parse(v);
        parsed.alpha = 0;
        return color.transform(parsed);
    }
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "rgbUnit",
    ()=>rgbUnit,
    "rgba",
    ()=>rgba,
    "rgbaTransform",
    ()=>rgbaTransform
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/utils.mjs [app-client] (ecmascript)");
;
;
;
;
const rgbUnit = {
    test: (v)=>typeof v === "number",
    parse: parseFloat,
    transform: (v)=>Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(0, 255, v))
};
const rgbaTransform = ({ red, green, blue, alpha: alpha$1 = 1 })=>"rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"].transform(alpha$1)) + ")";
const rgba = {
    test: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isColorString"])("rgb", "red"),
    parse: /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$utils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["splitColor"])("red", "green", "blue"),
    transform: rgbaTransform
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/utils.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isColorString",
    ()=>isColorString,
    "splitColor",
    ()=>splitColor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$float$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$single$2d$color$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs [app-client] (ecmascript)");
;
;
/**
 * Returns true if the provided string is a color, ie rgba(0,0,0,0) or #000,
 * but false if a number or multiple colors
 */ const isColorString = (type, testProp)=>(v)=>{
        return Boolean(typeof v === "string" && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$single$2d$color$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["singleColorRegex"].test(v) && v.startsWith(type) || testProp && v != null && Object.prototype.hasOwnProperty.call(v, testProp));
    };
const splitColor = (aName, bName, cName)=>(v)=>{
        if (typeof v !== "string") return v;
        const [a, b, c, alpha] = v.match(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$float$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["floatRegex"]);
        return {
            [aName]: parseFloat(a),
            [bName]: parseFloat(b),
            [cName]: parseFloat(c),
            alpha: alpha !== undefined ? parseFloat(alpha) : 1
        };
    };
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/filter.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "filter",
    ()=>filter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$float$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs [app-client] (ecmascript)");
;
;
/**
 * Properties that should default to 1 or 100%
 */ const maxDefaults = /* @__PURE__ */ new Set([
    "brightness",
    "contrast",
    "saturate",
    "opacity"
]);
function applyDefaultFilter(v) {
    const [name, value] = v.slice(0, -1).split("(");
    if (name === "drop-shadow") return v;
    const [number] = value.match(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$float$2d$regex$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["floatRegex"]) || [];
    if (!number) return v;
    const unit = value.replace(number, "");
    let defaultValue = maxDefaults.has(name) ? 1 : 0;
    if (number !== value) defaultValue *= 100;
    return name + "(" + defaultValue + unit + ")";
}
const functionRegex = /\b([a-z-]*)\(.*?\)/gu;
const filter = /* @__PURE__ */ Object.assign({}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"], {
    getAnimatableNone: (v)=>{
        const functions = v.match(functionRegex);
        return functions ? functions.map(applyDefaultFilter).join(" ") : v;
    }
});
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyseComplexValue",
    ()=>analyseComplexValue,
    "buildTransformer",
    ()=>buildTransformer,
    "complex",
    ()=>complex,
    "hasComplexValues",
    ()=>hasComplexValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/color/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs [app-client] (ecmascript)");
;
;
/**
 * Non-global copies of floatRegex and colorRegex so test() can use .test()
 * (no match array, stops at the first token) without lastIndex state.
 * Literals rather than new RegExp(x.source), so importing this module has
 * no side effects. Keep them in step with ../utils.
 */ const hasFloat = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/;
const hasColor = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function test(v) {
    return isNaN(v) && typeof v === "string" && hasComplexValues(v);
}
const NUMBER_TOKEN = "number";
const COLOR_TOKEN = "color";
const VAR_TOKEN = "var";
const VAR_FUNCTION_TOKEN = "var(";
const SPLIT_TOKEN = "${}";
// this regex consists of the `singleCssVariableRegex|rgbHSLValueRegex|digitRegex`.
// The lookahead skips digits in function names, like the 3 in matrix3d(.
const complexRegex = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
/**
 * Whether analyseComplexValue(value) would find any values, without
 * tokenising the string. CSS variables are resolved before this is
 * used, so it's enough to look for a number or a color.
 */ function hasComplexValues(value) {
    const asString = value.toString();
    return hasFloat.test(asString) || hasColor.test(asString);
}
function analyseComplexValue(value) {
    const originalValue = value.toString();
    const values = [];
    const indexes = {
        color: [],
        number: [],
        var: []
    };
    const types = [];
    let i = 0;
    const tokenised = originalValue.replace(complexRegex, (parsedValue)=>{
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].test(parsedValue)) {
            indexes.color.push(i);
            types.push(COLOR_TOKEN);
            values.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].parse(parsedValue));
        } else if (parsedValue.startsWith(VAR_FUNCTION_TOKEN)) {
            indexes.var.push(i);
            types.push(VAR_TOKEN);
            values.push(parsedValue);
        } else {
            indexes.number.push(i);
            types.push(NUMBER_TOKEN);
            values.push(parseFloat(parsedValue));
        }
        ++i;
        return SPLIT_TOKEN;
    });
    const split = tokenised.split(SPLIT_TOKEN);
    return {
        values,
        split,
        indexes,
        types
    };
}
function parseComplexValue(v) {
    return analyseComplexValue(v).values;
}
function buildTransformer({ split, types }) {
    const numSections = split.length;
    return (v)=>{
        let output = "";
        for(let i = 0; i < numSections; i++){
            output += split[i];
            if (v[i] !== undefined) {
                const type = types[i];
                if (type === NUMBER_TOKEN) {
                    output += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$utils$2f$sanitize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitize"])(v[i]);
                } else if (type === COLOR_TOKEN) {
                    output += __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].transform(v[i]);
                } else {
                    output += v[i];
                }
            }
        }
        return output;
    };
}
function createTransformer(source) {
    return buildTransformer(analyseComplexValue(source));
}
/**
 * Convert a parsed value to its zero equivalent, but preserve numbers
 * that act as divisors in CSS calc() expressions.
 *
 * analyseComplexValue extracts numbers from CSS strings and puts the
 * surrounding text into a `split` template array. For example:
 *   "calc(var(--gap) / 5)"  →  values: [var(--gap), 5]
 *                               split:  ["calc(", " / ", ")"]
 *
 * When building a zero-equivalent for animation, naively zeroing all
 * numbers turns the divisor into 0 → "calc(var(--gap) / 0)" → NaN.
 * We detect this by checking whether the text preceding a number
 * (split[i]) ends with "/" — the CSS calc division operator.
 */ const convertToZero = (value, splitBefore)=>{
    if (typeof value === "number") {
        return splitBefore?.trim().endsWith("/") ? value : 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].test(value) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$color$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["color"].getAnimatableNone(value) : value;
};
function getAnimatableNone(v) {
    const info = analyseComplexValue(v);
    const transformer = buildTransformer(info);
    return transformer(info.values.map((value, i)=>convertToZero(value, info.split[i])));
}
const complex = {
    test,
    parse: parseComplexValue,
    createTransformer,
    getAnimatableNone
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/mask.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mask",
    ()=>mask
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
;
const mask = /* @__PURE__ */ Object.assign({}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"], {
    getAnimatableNone: (v)=>{
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].parse(v);
        const transformer = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"].createTransformer(v);
        return transformer(parsed.map((v)=>typeof v === "number" ? 0 : typeof v === "object" ? {
                ...v,
                alpha: 1
            } : v));
    }
});
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/dimensions.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dimensionValueTypes",
    ()=>dimensionValueTypes,
    "findDimensionValueType",
    ()=>findDimensionValueType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$auto$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/auto.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$test$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/test.mjs [app-client] (ecmascript)");
;
;
;
;
/**
 * A list of value types commonly used for dimensions
 */ const dimensionValueTypes = [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["number"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["percent"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vw"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vh"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$auto$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auto"]
];
/**
 * Tests a dimensional value against the list of dimension ValueTypes
 */ const findDimensionValueType = (v)=>dimensionValueTypes.find((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$test$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testValueType"])(v));
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/int.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "int",
    ()=>int
]);
const int = {
    test: (v)=>typeof v === "number",
    parse: parseFloat,
    transform: Math.round
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "numberValueTypes",
    ()=>numberValueTypes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$int$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/int.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/transform.mjs [app-client] (ecmascript)");
;
;
;
;
const numberValueTypes = /* @__PURE__ */ Object.assign({
    // Border props
    borderWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderTopWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderRightWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderBottomWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderLeftWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderTopLeftRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderTopRightRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderBottomRightRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    borderBottomLeftRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    // Positioning props
    width: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    maxWidth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    height: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    maxHeight: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    top: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    right: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    bottom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    left: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    inset: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetBlock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetBlockStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetBlockEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetInline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetInlineStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    insetInlineEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    // Spacing props
    padding: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingTop: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingRight: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingBottom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingLeft: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingBlock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingBlockStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingBlockEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingInline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingInlineStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    paddingInlineEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    margin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginTop: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginRight: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginBottom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginLeft: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginBlock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginBlockStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginBlockEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginInline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginInlineStart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    marginInlineEnd: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    // Typography
    fontSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    // Misc
    backgroundPositionX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    backgroundPositionY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"]
}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$maps$2f$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformValueTypes"], {
    zIndex: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$int$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["int"],
    // SVG
    fillOpacity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"],
    strokeOpacity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"],
    numOctaves: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$int$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["int"]
});
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/maps/transform.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "transformValueTypes",
    ()=>transformValueTypes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)");
;
;
const transformValueTypes = {
    rotate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    /**
     * Internal channel for `transition.path` orientToPath. Composed onto
     * `rotate` at the transform-build sites so the user's `rotate` is
     * never read or overwritten. Not part of `transformPropOrder`.
     */ pathRotation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    rotateX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    rotateY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    rotateZ: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    scale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scale"],
    scaleX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scale"],
    scaleY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scale"],
    scaleZ: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scale"],
    skew: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    skewX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    skewY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["degrees"],
    distance: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    translateX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    translateY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    translateZ: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    x: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    y: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    z: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    perspective: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    transformPerspective: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"],
    opacity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"],
    originX: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["progressPercentage"],
    originY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["progressPercentage"],
    originZ: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$numbers$2f$units$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["px"]
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "alpha",
    ()=>alpha,
    "number",
    ()=>number,
    "scale",
    ()=>scale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)");
;
const test = (v)=>typeof v === "number";
const number = {
    test,
    parse: parseFloat,
    transform: (v)=>v
};
const alpha = {
    test,
    parse: parseFloat,
    transform: (v)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$clamp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(0, 1, v)
};
const scale = {
    test,
    parse: parseFloat,
    transform: (v)=>v,
    default: 1
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "degrees",
    ()=>degrees,
    "percent",
    ()=>percent,
    "progressPercentage",
    ()=>progressPercentage,
    "px",
    ()=>px,
    "vh",
    ()=>vh,
    "vw",
    ()=>vw
]);
/*#__NO_SIDE_EFFECTS__*/ const createUnitType = (unit)=>({
        test: (v)=>typeof v === "string" && v.endsWith(unit) && v.split(" ").length === 1,
        parse: parseFloat,
        transform: (v)=>`${v}${unit}`
    });
const degrees = /*@__PURE__*/ createUnitType("deg");
const percent = /*@__PURE__*/ createUnitType("%");
const px = /*@__PURE__*/ createUnitType("px");
const vh = /*@__PURE__*/ createUnitType("vh");
const vw = /*@__PURE__*/ createUnitType("vw");
const progressPercentage = /*@__PURE__*/ (()=>({
        ...percent,
        parse: (v)=>percent.parse(v) / 100,
        transform: (v)=>percent.transform(v * 100)
    }))();
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/test.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "testValueType",
    ()=>testValueType
]);
/**
 * Tests a provided value against a ValueType
 */ const testValueType = (v)=>(type)=>type.test(v);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAnimatableNone",
    ()=>getAnimatableNone
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$filter$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/filter.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$mask$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/complex/mask.mjs [app-client] (ecmascript)");
;
;
;
/**
 * The last call and its result. animate() on many elements asks for the
 * same none for each one, and parsing the value is the slow part.
 */ let lastKey;
let lastValue;
let lastNone;
function getAnimatableNone(key, value) {
    if (key === lastKey && value === lastValue) return lastNone;
    /**
     * Only filter and mask have their own animatable none. Every other
     * value, colors included, uses the complex one.
     */ lastNone = (key === "filter" || key === "WebkitFilter" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$filter$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["filter"] : key === "mask" || key === "WebkitMask" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$mask$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mask"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$types$2f$complex$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["complex"]).getAnimatableNone(value);
    lastKey = key;
    lastValue = value;
    return lastNone;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "floatRegex",
    ()=>floatRegex
]);
/**
 * A CSS number, including an exponent (1e-7), which is how JavaScript
 * prints small numbers.
 */ const floatRegex = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getValueAsType",
    ()=>getValueAsType
]);
/**
 * Provided a value and a ValueType, returns the value as that value type.
 */ const getValueAsType = (value, type)=>{
    return type && typeof value === "number" ? type.transform(value) : value;
};
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sanitize",
    ()=>sanitize
]);
// If this number is a decimal, make it just five decimal places
// to avoid exponents
const sanitize = (v)=>Math.round(v * 100000) / 100000;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "singleColorRegex",
    ()=>singleColorRegex
]);
const singleColorRegex = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isMotionValue",
    ()=>isMotionValue
]);
const isMotionValue = (value)=>Boolean(value && value.getVelocity);
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resolveMotionValue",
    ()=>resolveMotionValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
;
/**
 * If the provided value is a MotionValue, this returns the actual value, otherwise just the value itself
 */ function resolveMotionValue(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(value) ? value.get() : value;
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addValueToWillChange",
    ()=>addValueToWillChange
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-utils@15.0.0/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$will$2d$change$2f$is$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/will-change/is.mjs [app-client] (ecmascript)");
;
;
function addValueToWillChange(visualElement, key) {
    const willChange = visualElement.getValue("willChange");
    /**
     * It could be that a user has set willChange to a regular MotionValue,
     * in which case we can't add the value to it.
     */ if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$will$2d$change$2f$is$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isWillChangeMotionValue"])(willChange)) {
        return willChange.add(key);
    } else if (!willChange && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].WillChange) {
        const newWillChange = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$utils$40$15$2e$0$2e$0$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$global$2d$config$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionGlobalConfig"].WillChange("auto");
        visualElement.addValue("willChange", newWillChange);
        newWillChange.add(key);
    }
}
;
}),
"[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/will-change/is.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isWillChangeMotionValue",
    ()=>isWillChangeMotionValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/motion-dom@15.0.1/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs [app-client] (ecmascript)");
;
function isWillChangeMotionValue(value) {
    return Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$motion$2d$dom$40$15$2e$0$2e$1$2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$value$2f$utils$2f$is$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionValue"])(value) && value.add);
}
;
}),
]);

//# sourceMappingURL=0lr__motion-dom_dist_es_113vl_3wrfvnp._.js.map