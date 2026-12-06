module.exports = [
"[project]/apps/web-avatar/components/brand/split-a-graphics.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CaloSchematic",
    ()=>CaloSchematic,
    "EispSchematic",
    ()=>EispSchematic,
    "RadarSchematic",
    ()=>RadarSchematic,
    "SplitAMonolith",
    ()=>SplitAMonolith,
    "WorkshopPlate",
    ()=>WorkshopPlate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/next@16.4.6+3ae38086074b7782/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$framer$2d$motion$40$15$2e$0$2e$1$2b$ab9c01e4ccdf52df$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/framer-motion@15.0.1+ab9c01e4ccdf52df/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
const MONOLITH_STAMPS = {
    id: [
        'MERAH NYALI · PERAK NIAT',
        'NAKAL GAYA · ADEM HATI',
        'SANTAI · TAPI KELAR'
    ],
    en: [
        'RED NERVE · PEARL INTENT',
        'ROGUE STYLE · CLEAN HEART',
        'CHILL · STILL SHIPS'
    ]
};
function SplitAMonolith({ locale }) {
    const [stampIdx, setStampIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [kicks, setKicks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const stamps = MONOLITH_STAMPS[locale];
    function handleKick() {
        setStampIdx((prev)=>(prev + 1) % stamps.length);
        setKicks((prev)=>prev + 1);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$framer$2d$motion$40$15$2e$0$2e$1$2b$ab9c01e4ccdf52df$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].figure, {
        className: "split-monolith",
        initial: {
            opacity: 0,
            y: 18
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            duration: 0.45,
            delay: 0.14,
            ease: [
                0.16,
                1,
                0.3,
                1
            ]
        },
        "aria-label": locale === 'id' ? 'Pelat geometri Split-A Merah dan Perak Kapur AVATAR' : 'AVATAR Merah and Pearl-Silver Split-A identity plate',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "split-monolith-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "06°S · WIB"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "MERAH / PERAK"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$framer$2d$motion$40$15$2e$0$2e$1$2b$ab9c01e4ccdf52df$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                type: "button",
                className: "split-monolith-trigger",
                onClick: handleKick,
                whileHover: "hover",
                whileTap: {
                    scale: 0.985
                },
                "aria-label": locale === 'id' ? 'Klik pelat Split-A untuk mengganti cap motto AVATAR' : 'Click Split-A plate to cycle AVATAR workshop motto',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$framer$2d$motion$40$15$2e$0$2e$1$2b$ab9c01e4ccdf52df$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "split-monolith-frame",
                    initial: kicks > 0 ? {
                        scale: 0.97,
                        rotate: -1.2
                    } : false,
                    animate: {
                        scale: 1,
                        rotate: 0
                    },
                    transition: {
                        type: 'spring',
                        stiffness: 460,
                        damping: 24
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 220 220",
                        fill: "none",
                        role: "img",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "mp-top-half",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: "0",
                                            y: "0",
                                            width: "220",
                                            height: "110"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                            lineNumber: 64,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 63,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "mp-bottom-half",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: "0",
                                            y: "110",
                                            width: "220",
                                            height: "110"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                            lineNumber: 67,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 66,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "0",
                                y: "0",
                                width: "220",
                                height: "110",
                                fill: "var(--merah)"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "0",
                                y: "110",
                                width: "220",
                                height: "110",
                                fill: "var(--perak)"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 73,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "0",
                                y1: "110",
                                x2: "220",
                                y2: "110",
                                stroke: "var(--surface-obsidian)",
                                strokeOpacity: "0.22",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "18",
                                y1: "34",
                                x2: "202",
                                y2: "34",
                                stroke: "var(--ink-on-dark)",
                                strokeOpacity: "0.3",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "18",
                                y1: "186",
                                x2: "202",
                                y2: "186",
                                stroke: "var(--surface-obsidian)",
                                strokeOpacity: "0.2",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "110",
                                y1: "14",
                                x2: "110",
                                y2: "110",
                                stroke: "var(--ink-on-dark)",
                                strokeOpacity: "0.24",
                                strokeDasharray: "3 4",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "110",
                                y1: "110",
                                x2: "110",
                                y2: "206",
                                stroke: "var(--surface-obsidian)",
                                strokeOpacity: "0.18",
                                strokeDasharray: "3 4",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 113,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#mp-top-half)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M36 186 L104 34 H136 L68 186 H36 Z",
                                        fill: "var(--ink-on-dark)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 126,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M114 34 H148 L194 186 H160 L114 34 Z",
                                        fill: "var(--ink-on-dark)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#mp-bottom-half)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M36 186 L104 34 H136 L68 186 H36 Z",
                                        fill: "var(--surface-obsidian)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M114 34 H148 L194 186 H160 L114 34 Z",
                                        fill: "var(--surface-obsidian)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 133,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$framer$2d$motion$40$15$2e$0$2e$1$2b$ab9c01e4ccdf52df$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].g, {
                                variants: {
                                    hover: {
                                        x: 6
                                    }
                                },
                                transition: {
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 24
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M68 128 H166 V154 H56 L68 128 Z",
                                    fill: "var(--merah)"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "174",
                                y: "176",
                                width: "10",
                                height: "10",
                                fill: "var(--merah)"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 143,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this)
                }, kicks, false, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: "split-monolith-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: stamps[stampIdx]
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "22° SPLIT"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
function RadarSchematic({ locale, large = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: large ? 'radar-schematic radar-schematic-large' : 'radar-schematic',
        "aria-label": locale === 'id' ? 'Skema cara kerja RADAR tanpa mengintip privasi' : 'RADAR privacy-respecting network map schematic',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "RADAR · FILE 001"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: locale === 'id' ? 'TAU POLANYA · NGGAK KEPO ISINYA' : 'READS PATTERNS · NEVER SNOOPS'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-canvas",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 460 250",
                    fill: "none",
                    role: "img",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "20",
                            y1: "42",
                            x2: "440",
                            y2: "42",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.12",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "20",
                            y1: "125",
                            x2: "440",
                            y2: "125",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.2",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 186,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "20",
                            y1: "208",
                            x2: "440",
                            y2: "208",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.12",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 195,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "158",
                            y1: "18",
                            x2: "94",
                            y2: "232",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.24",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 206,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "286",
                            y1: "18",
                            x2: "350",
                            y2: "232",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.24",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "114",
                            y: "121",
                            width: "232",
                            height: "8",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "26",
                            y: "96",
                            width: "84",
                            height: "58",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45",
                            strokeWidth: "1",
                            fill: "var(--surface-obsidian)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "26",
                            y: "96",
                            width: "84",
                            height: "14",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 237,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "34",
                            y: "106",
                            fill: "var(--putih)",
                            fontSize: "7.5",
                            fontWeight: "600",
                            fontFamily: "var(--mono)",
                            letterSpacing: "0.06em",
                            children: "ROUTER LO"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 238,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "34",
                            y: "126",
                            fill: "var(--ink-on-dark)",
                            fontSize: "9",
                            fontFamily: "var(--mono)",
                            children: "MIKROTIK"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "34",
                            y: "142",
                            fill: "var(--muted-on-dark)",
                            fontSize: "7.5",
                            fontFamily: "var(--mono)",
                            children: "LAN → WAN"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 252,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "168",
                            y: "54",
                            width: "124",
                            height: "44",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.34",
                            strokeWidth: "1",
                            fill: "var(--surface-obsidian-elevated)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 257,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "178",
                            y: "72",
                            fill: "var(--ink-on-dark)",
                            fontSize: "8.5",
                            fontFamily: "var(--mono)",
                            children: "DNS / SNI / DHCP"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 267,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "178",
                            y: "88",
                            fill: "var(--muted-on-dark)",
                            fontSize: "7.5",
                            fontFamily: "var(--mono)",
                            children: "JEJAK TERBUKA"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 270,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "168",
                            y: "152",
                            width: "124",
                            height: "44",
                            stroke: "var(--merah-on-dark)",
                            strokeOpacity: "0.9",
                            strokeWidth: "1",
                            fill: "var(--surface-obsidian-elevated)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 274,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "178",
                            y: "170",
                            fill: "var(--merah-on-dark)",
                            fontSize: "8.5",
                            fontFamily: "var(--mono)",
                            children: "CHAT & HTTPS"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 284,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "178",
                            y: "186",
                            fill: "var(--ink-on-dark)",
                            fontSize: "7.5",
                            fontFamily: "var(--mono)",
                            children: "HARAM DIBONGKAR"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 287,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "230",
                            y1: "98",
                            x2: "230",
                            y2: "121",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 292,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "230",
                            y1: "129",
                            x2: "230",
                            y2: "152",
                            stroke: "var(--merah-on-dark)",
                            strokeDasharray: "2 3",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 293,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "350",
                            y: "62",
                            width: "88",
                            height: "126",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45",
                            strokeWidth: "1",
                            fill: "var(--surface-obsidian)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 304,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "350",
                            y: "62",
                            width: "88",
                            height: "16",
                            fill: "var(--perak)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 314,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "358",
                            y: "73",
                            fill: "var(--surface-obsidian)",
                            fontSize: "7.5",
                            fontWeight: "700",
                            fontFamily: "var(--mono)",
                            children: "RADAR GO"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 315,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "358",
                            y: "96",
                            fill: "var(--ink-on-dark)",
                            fontSize: "8",
                            fontFamily: "var(--mono)",
                            children: "01 SIAPA AKTIF"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 325,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "358",
                            y1: "106",
                            x2: "430",
                            y2: "106",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.16"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 328,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "358",
                            y: "122",
                            fill: "var(--ink-on-dark)",
                            fontSize: "8",
                            fontFamily: "var(--mono)",
                            children: "02 KE MANA AJA"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 336,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "358",
                            y1: "132",
                            x2: "430",
                            y2: "132",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.16"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 339,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "358",
                            y: "148",
                            fill: "var(--ink-on-dark)",
                            fontSize: "8",
                            fontFamily: "var(--mono)",
                            children: "03 SEDOT KUOTA"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 347,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "358",
                            y1: "158",
                            x2: "430",
                            y2: "158",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.16"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 350,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "358",
                            y: "174",
                            fill: "var(--merah-on-dark)",
                            fontSize: "8",
                            fontWeight: "600",
                            fontFamily: "var(--mono)",
                            children: "04 LAPORAN"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 358,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 176,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: "schematic-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: locale === 'id' ? 'INTERNET LO NGGAK SEPOLOS ITU.' : 'YOUR INTERNET IS NOT THAT INNOCENT.'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 372,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "LOKAL · 06°S"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 371,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
function WorkshopPlate({ locale }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: "workshop-print",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "print-crop",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "print-serial",
                        children: "MEJA OPREK · 01"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 390,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 220 220",
                        fill: "none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "wp-top-half",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: "0",
                                            y: "0",
                                            width: "220",
                                            height: "110"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                            lineNumber: 394,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 393,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "wp-bottom-half",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: "0",
                                            y: "110",
                                            width: "220",
                                            height: "110"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                            lineNumber: 397,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 396,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 392,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "16",
                                y1: "16",
                                x2: "32",
                                y2: "16",
                                stroke: "var(--ink-on-dark)",
                                strokeWidth: "1.2"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 401,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "16",
                                y1: "16",
                                x2: "16",
                                y2: "32",
                                stroke: "var(--ink-on-dark)",
                                strokeWidth: "1.2"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 402,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "204",
                                y1: "204",
                                x2: "188",
                                y2: "204",
                                stroke: "var(--surface-obsidian)",
                                strokeWidth: "1.2"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 403,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "204",
                                y1: "204",
                                x2: "204",
                                y2: "188",
                                stroke: "var(--surface-obsidian)",
                                strokeWidth: "1.2"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#wp-top-half)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M40 182 L103 38 H134 L71 182 H40 Z",
                                        fill: "var(--ink-on-dark)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 421,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M113 38 H144 L186 182 H154 L113 38 Z",
                                        fill: "var(--ink-on-dark)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 422,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 420,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#wp-bottom-half)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M40 182 L103 38 H134 L71 182 H40 Z",
                                        fill: "var(--surface-obsidian)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 425,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M113 38 H144 L186 182 H154 L113 38 Z",
                                        fill: "var(--surface-obsidian)"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                        lineNumber: 426,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 424,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M68 124 H160 V148 H57 L68 124 Z",
                                fill: "var(--merah)"
                            }, void 0, false, {
                                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                                lineNumber: 428,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 391,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "print-index",
                        children: "06°S · WIB"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 430,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 389,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: "print-caption",
                children: locale === 'id' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        "BONGKAR. PAHAMI. BERESIN.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 436,
                            columnNumber: 13
                        }, this),
                        "NAKAL DI GAYA, ADEM DI HATI."
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 434,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        "BREAK IT. OWN IT. SHIP IT.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 442,
                            columnNumber: 13
                        }, this),
                        "CHEEKY OUTSIDE, CLEAN INSIDE."
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 440,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 432,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
        lineNumber: 388,
        columnNumber: 5
    }, this);
}
function EispSchematic({ locale, large = false }) {
    const isId = locale === 'id';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: `radar-schematic ${large ? 'radar-schematic-large' : ''}`,
        "aria-label": isId ? 'Skema arsitektur portabel E-ISP yang bekerja di atas RADAR' : 'Portable E-ISP architecture schematic powered by RADAR',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "E-ISP · FILE 002"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 467,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: isId ? 'BUTUH RADAR · PORTABEL' : 'REQUIRES RADAR · PORTABLE'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 468,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 466,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-canvas",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 640 310",
                    fill: "none",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "16",
                            y1: "155",
                            x2: "624",
                            y2: "155",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 472,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "210",
                            y1: "22",
                            x2: "210",
                            y2: "288",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.08"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 480,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "428",
                            y1: "22",
                            x2: "428",
                            y2: "288",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.08"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 488,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "54",
                            width: "154",
                            height: "58",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.65"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 498,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "78",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "11",
                            fontWeight: "600",
                            children: "POP-UTARA · RB4011"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 506,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "98",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: "PPPoE / DHCP / QUEUE"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 516,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "128",
                            width: "154",
                            height: "58",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 520,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "152",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "11",
                            fontWeight: "600",
                            children: "POP-SELATAN · hAP"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 528,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "172",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: "HOTSPOT / HYBRID"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 538,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "202",
                            width: "154",
                            height: "56",
                            stroke: "var(--merah)",
                            strokeOpacity: "0.85"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 542,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "226",
                            fill: "var(--merah-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            fontWeight: "600",
                            children: isId ? 'RADAR (MATA ROUTER)' : 'RADAR (ROUTER EYES)'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 543,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "38",
                            y: "244",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: isId ? 'BACA KLIEN OTOMATIS' : 'AUTO-READS CLIENTS'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 553,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M178 83 H210 V132 H234",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 558,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M178 157 H234",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 559,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M178 230 H210 V178 H234",
                            stroke: "var(--merah)",
                            strokeWidth: "1.8"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 560,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "234,152 246,157 234,162",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 561,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "246",
                            y: "64",
                            width: "168",
                            height: "186",
                            fill: "var(--surface-obsidian-elevated)",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 564,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "246",
                            y: "64",
                            width: "168",
                            height: "32",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 573,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "84",
                            fill: "var(--putih)",
                            fontFamily: "var(--mono)",
                            fontSize: "11",
                            fontWeight: "700",
                            children: "E-ISP PORTABLE GO"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 574,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "122",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            children: isId ? '01 TARIK PELANGGAN' : '01 SYNC SUBSCRIBERS'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 584,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "148",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            children: isId ? '02 TAGIHAN BULANAN' : '02 MONTHLY INVOICES'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 587,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "174",
                            fill: "var(--merah-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "600",
                            children: isId ? '03 KASIR QRIS EMVCo' : '03 EMVCo QRIS PAY'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 590,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "200",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            children: isId ? '04 STRUK WA BERADAB' : '04 POLITE WA RECEIPT'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 600,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "260",
                            y: "232",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "9.5",
                            children: "JSON LEDGER · NO VPS"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 603,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M414 157 H452",
                            stroke: "var(--merah)",
                            strokeWidth: "2.2"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 608,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "452,151 464,157 452,163",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 609,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "464",
                            y: "64",
                            width: "152",
                            height: "84",
                            fill: "var(--perak)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 612,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "88",
                            fill: "var(--merah)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: isId ? 'QRIS LUNAS' : 'QRIS SETTLED'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 613,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "110",
                            fill: "var(--surface-obsidian)",
                            fontFamily: "var(--mono)",
                            fontSize: "11",
                            fontWeight: "700",
                            children: isId ? 'AUTO-BUKA JALUR' : 'AUTO-UNISOLATE'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 623,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "130",
                            fill: "var(--surface-obsidian)",
                            fillOpacity: "0.76",
                            fontFamily: "var(--mono)",
                            fontSize: "9.5",
                            children: "/ppp secret set ..."
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 633,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "464",
                            y: "166",
                            width: "152",
                            height: "84",
                            stroke: "var(--merah)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 644,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "190",
                            fill: "var(--merah-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: isId ? 'EKSEKUSI KAPAN SAJA' : 'EXECUTE ANYTIME'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 645,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "212",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: isId ? 'ISOLIR HALUS / .RSC' : 'HUMANE ISOLIR / .RSC'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 655,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "478",
                            y: "232",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "9.5",
                            children: isId ? 'JALAN DI LAPTOP / STB' : 'LAPTOP / MINI PC / STB'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 658,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 471,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 470,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: isId ? 'COLOK LAPTOP · BACA ROUTER · TAGIHAN BERES.' : 'PLUG IN · READ ROUTERS · COLLECT CLEAN.'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 664,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "06°S · MERAH / PERAK"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 669,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 663,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
        lineNumber: 458,
        columnNumber: 5
    }, this);
}
function CaloSchematic({ locale, large = false }) {
    const isId = locale === 'id';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: `radar-schematic ${large ? 'radar-schematic-large' : ''}`,
        "aria-label": isId ? 'Skema arsitektur gerbang AI publik MoE AVATAR CALO dengan lima alias spesialis' : 'AVATAR CALO public MoE AI gateway schematic showing five specialist aliases',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "CALO · FILE 003"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 691,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: isId ? 'GERBANG AI PUBLIK MoE · GRATIS ADA JATAH' : 'PUBLIC MoE AI GATEWAY · FAIR FREE QUOTA'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 692,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 690,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-canvas",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 640 310",
                    fill: "none",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "16",
                            y1: "155",
                            x2: "624",
                            y2: "155",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.1"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 700,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "204",
                            y1: "22",
                            x2: "204",
                            y2: "288",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.08"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 708,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "432",
                            y1: "22",
                            x2: "432",
                            y2: "288",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.08"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 716,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "64",
                            width: "152",
                            height: "76",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.65",
                            fill: "var(--surface-obsidian)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 726,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "64",
                            width: "152",
                            height: "22",
                            fill: "var(--perak)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 735,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "79",
                            fill: "var(--surface-obsidian)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            fontWeight: "700",
                            children: isId ? '1 KUNCI TAMU' : '1 GUEST KEY'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 736,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "106",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: "calo-guest-xxxx"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 746,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "126",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "9.5",
                            children: "OPENAI SDK / cURL"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 749,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "24",
                            y: "166",
                            width: "152",
                            height: "76",
                            stroke: "var(--merah)",
                            strokeOpacity: "0.85",
                            fill: "var(--surface-obsidian)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 753,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "190",
                            fill: "var(--merah-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            fontWeight: "700",
                            children: isId ? 'JATAH ADIL PUBLIK' : 'FAIR PUBLIC CAP'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 762,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "210",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            children: "6 RPM · 30 / DAY"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 772,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "36",
                            y: "228",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "9",
                            children: "429 + RETRY-AFTER"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 775,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M176 102 H204 V142 H228",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 780,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M176 204 H204 V168 H228",
                            stroke: "var(--merah)",
                            strokeWidth: "1.8"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 781,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "228,150 240,155 228,160",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 782,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "240",
                            y: "54",
                            width: "174",
                            height: "202",
                            fill: "var(--surface-obsidian-elevated)",
                            stroke: "var(--ink-on-dark)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 785,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "240",
                            y: "54",
                            width: "174",
                            height: "32",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 794,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "74",
                            fill: "var(--putih)",
                            fontFamily: "var(--mono)",
                            fontSize: "11",
                            fontWeight: "700",
                            children: "CALO MoE ROUTER"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 795,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "112",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: isId ? '01 CEK JATAH SLIDING' : '01 SLIDING RATE LIMIT'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 805,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "138",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: isId ? '02 PILIH SPESIALIS MoE' : '02 MoE EXPERT ROUTING'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 808,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "164",
                            fill: "var(--merah-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            fontWeight: "700",
                            children: isId ? '03 AUTO-FAILOVER LANE' : '03 AUTO-FAILOVER LANE'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 811,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "190",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10",
                            children: isId ? '04 HEADER TRANSPARAN' : '04 TRANSPARENT TRACE'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 821,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "254",
                            y: "236",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "9.5",
                            children: "/api/calo/v1 · PUBLIC MoE"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 824,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M414 155 H448",
                            stroke: "var(--merah)",
                            strokeWidth: "2.2"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 829,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "448,149 460,155 448,161",
                            fill: "var(--merah)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 830,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "460",
                            y: "38",
                            width: "156",
                            height: "40",
                            fill: "var(--surface-obsidian)",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 833,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "56",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: "01 calo-kilat"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 842,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "70",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "8.5",
                            children: "moe-express-01 · fast lane"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 852,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "460",
                            y: "86",
                            width: "156",
                            height: "40",
                            fill: "var(--surface-obsidian)",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 856,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "104",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: "02 joki-naskah"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 865,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "118",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "8.5",
                            children: "anti-robot copywriter"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 875,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "460",
                            y: "134",
                            width: "156",
                            height: "40",
                            fill: "var(--surface-obsidian)",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 879,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "152",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: "03 dukun-kode"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 888,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "166",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "8.5",
                            children: "2 AM bug exorcist"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 898,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "460",
                            y: "182",
                            width: "156",
                            height: "40",
                            fill: "var(--surface-obsidian)",
                            stroke: "var(--ink-on-dark)",
                            strokeOpacity: "0.45"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 902,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "200",
                            fill: "var(--ink-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: "04 adem-adab"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 911,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "214",
                            fill: "var(--muted-on-dark)",
                            fontFamily: "var(--mono)",
                            fontSize: "8.5",
                            children: "calm manners guard"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 921,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "460",
                            y: "230",
                            width: "156",
                            height: "44",
                            fill: "var(--perak)",
                            stroke: "var(--merah)",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 925,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "248",
                            fill: "var(--merah)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5",
                            fontWeight: "700",
                            children: "05 penipu-halu"
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 934,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "472",
                            y: "264",
                            fill: "var(--surface-obsidian)",
                            fontFamily: "var(--mono)",
                            fontSize: "8.5",
                            fontWeight: "600",
                            children: isId ? 'SATIRE DETEKTOR NGIBUL' : 'BS & HYPE DETECTOR'
                        }, void 0, false, {
                            fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                            lineNumber: 944,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                    lineNumber: 699,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 698,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "schematic-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: isId ? 'NAMA BOLEH NAKAL · ROUTING TETAP LURUS.' : 'CHEEKY ALIASES · HONEST ROUTING.'
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 957,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$4$2e$6$2b$3ae38086074b7782$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "06°S · MERAH / PERAK"
                    }, void 0, false, {
                        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                        lineNumber: 960,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
                lineNumber: 956,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web-avatar/components/brand/split-a-graphics.tsx",
        lineNumber: 682,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=apps_web-avatar_components_brand_split-a-graphics_tsx_1dnexp4_ogvrx._.js.map