module.exports = [
"[project]/src/components/home/HomeHero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomeHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$plus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-plus.mjs [app-ssr] (ecmascript) <export default as PlusCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seedData.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function HomeHero() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [suggestions, setSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSearching, setIsSearching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showCombobox, setShowCombobox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const comboboxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Debounced search logic (Phase 0 Bug #11 Fix)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!searchQuery.trim()) {
            setSuggestions([]);
            setShowCombobox(false);
            return;
        }
        setIsSearching(true);
        const timer = setTimeout(()=>{
            const q = searchQuery.toLowerCase().trim();
            const matches = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_BOOKS"].filter((b)=>b.title.toLowerCase().includes(q) || b.authors.toLowerCase().includes(q) || b.categoryName?.toLowerCase().includes(q) || b.isbn13?.includes(q)).slice(0, 5);
            setSuggestions(matches);
            setIsSearching(false);
            setShowCombobox(true);
        }, 200);
        return ()=>clearTimeout(timer);
    }, [
        searchQuery
    ]);
    // Click outside listener for combobox
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleClickOutside = (e)=>{
            if (comboboxRef.current && !comboboxRef.current.contains(e.target)) {
                setShowCombobox(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return ()=>document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        if (!searchQuery.trim()) return;
        router.push(`/books?q=${encodeURIComponent(searchQuery.trim())}`);
    };
    const heroBooks = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_BOOKS"].slice(0, 3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-[var(--border)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none -z-10"
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeHero.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-7 text-center lg:text-left space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-700/50 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                            className: "w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 77,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "India's Dedicated Book Marketplace"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 78,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[var(--text-dark)] leading-[1.15]",
                                    children: [
                                        "Give books a second chapter.",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 dark:from-amber-400 dark:via-orange-300 dark:to-yellow-400",
                                            children: "Buy & sell across India."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 83,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed",
                                    children: [
                                        "Connect directly with avid readers and independent bookshops. Save up to ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "70% off retail"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 89,
                                            columnNumber: 88
                                        }, this),
                                        " on pre-owned and new books, or declutter your shelf with zero listing fees and protected escrow payouts."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 88,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: comboboxRef,
                                    className: "relative max-w-xl mx-auto lg:mx-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                            onSubmit: handleSearchSubmit,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative flex items-center shadow-lg shadow-stone-200/50 dark:shadow-none rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-1.5 focus-within:ring-2 focus-within:ring-amber-500/40 focus-within:border-amber-500 transition-all",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        htmlFor: "hero-book-search",
                                                        className: "sr-only",
                                                        children: "Search for books, authors, genres, or ISBN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 96,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                        className: "w-5 h-5 ml-3 text-[var(--text-muted)]",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 99,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        id: "hero-book-search",
                                                        type: "search",
                                                        role: "combobox",
                                                        "aria-expanded": showCombobox,
                                                        "aria-autocomplete": "list",
                                                        "aria-controls": "hero-search-suggestions",
                                                        value: searchQuery,
                                                        onChange: (e)=>setSearchQuery(e.target.value),
                                                        placeholder: "Search by title, author, genre, or ISBN...",
                                                        className: "w-full bg-transparent px-3 py-2 text-sm sm:text-base text-[var(--text-dark)] placeholder-[var(--text-muted)] focus:outline-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 100,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "submit",
                                                        className: "px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm flex items-center gap-1.5 transition-all active:scale-95 shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Search"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                                            lineNumber: 116,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 112,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                lineNumber: 95,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 94,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "aria-live": "polite",
                                            className: "sr-only",
                                            children: showCombobox && suggestions.length > 0 ? `${suggestions.length} suggestions found.` : showCombobox && searchQuery ? "No suggestions found." : ""
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 122,
                                            columnNumber: 15
                                        }, this),
                                        showCombobox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            id: "hero-search-suggestions",
                                            role: "listbox",
                                            className: "absolute left-0 right-0 top-full mt-2 bg-[var(--surface-raised)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden z-50 divide-y divide-[var(--border)] animate-fade-in",
                                            children: suggestions.length > 0 ? suggestions.map((book)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    role: "option",
                                                    "aria-selected": "false",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/books/${book.slug}`,
                                                        onClick: ()=>setShowCombobox(false),
                                                        className: "flex items-center justify-between p-3 hover:bg-[var(--surface-muted)] transition-colors text-left",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `w-8 h-10 rounded-sm bg-gradient-to-br ${book.coverGradient} flex items-center justify-center text-white text-[8px] font-bold shrink-0`,
                                                                        children: "📖"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                        lineNumber: 146,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs sm:text-sm font-bold text-[var(--text-dark)] line-clamp-1",
                                                                                children: book.title
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                                lineNumber: 150,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-[11px] text-[var(--text-muted)]",
                                                                                children: [
                                                                                    "by ",
                                                                                    book.authors,
                                                                                    " • ",
                                                                                    book.categoryName
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                                lineNumber: 153,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                        lineNumber: 149,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 145,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-right shrink-0 pl-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-bold text-[var(--text-dark)]",
                                                                        children: [
                                                                            "from ",
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(book.minPricePaise)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                        lineNumber: 159,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-[10px] text-[var(--text-muted)] block",
                                                                        children: [
                                                                            book.offerCount,
                                                                            " offers"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                        lineNumber: 162,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 158,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 140,
                                                        columnNumber: 25
                                                    }, this)
                                                }, book.id, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 139,
                                                    columnNumber: 23
                                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "p-4 text-center text-xs text-[var(--text-muted)]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: [
                                                            'No listings found for "',
                                                            searchQuery,
                                                            '".'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 171,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/sell",
                                                        className: "inline-block mt-2 font-bold text-amber-600 hover:underline",
                                                        children: "Have this book? Be the first to sell it →"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                lineNumber: 170,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 132,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 93,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/books",
                                            className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100 font-bold text-sm shadow-md transition-all active:scale-95",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Browse Marketplace"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 191,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 186,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/sell",
                                            className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 font-bold text-sm transition-all active:scale-95",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$plus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusCircle$3e$__["PlusCircle"], {
                                                    className: "w-4 h-4 text-amber-600 dark:text-amber-400",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 198,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Sell a Book (0% Fee)"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 194,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 185,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-4 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 border-t border-[var(--border)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]",
                                                    children: "12,500+"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[var(--text-muted)]",
                                                    children: "Books Circulated"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]",
                                                    children: "Up to 70%"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[var(--text-muted)]",
                                                    children: "Reader Savings"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 209,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]",
                                                    children: "7 Days"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[var(--text-muted)]",
                                                    children: "Buyer Protection"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                                    lineNumber: 215,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 213,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHero.tsx",
                                    lineNumber: 204,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomeHero.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5 flex justify-center items-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative w-full max-w-sm sm:max-w-md h-[340px] sm:h-[400px] flex items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-indigo-500/20 rounded-3xl blur-2xl -z-10"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this),
                                    heroBooks.map((book, idx)=>{
                                        const zIndex = idx === 1 ? "z-30 scale-105 shadow-2xl" : idx === 0 ? "z-20 -translate-x-12 sm:-translate-x-16 rotate-[-6deg]" : "z-10 translate-x-12 sm:translate-x-16 rotate-[6deg]";
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/books/${book.slug}`,
                                            className: `hero-book-card absolute select-none ${zIndex}`,
                                            style: {
                                                transformOrigin: "bottom center",
                                                bottom: idx === 1 ? "25px" : "35px"
                                            },
                                            title: `View ${book.title} (from ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(book.minPricePaise)})`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-44 sm:w-52 h-64 sm:h-76 rounded-r-xl rounded-l-sm bg-gradient-to-br ${book.coverGradient} p-4 text-white flex flex-col justify-between shadow-2xl border-r-2 border-t border-b border-stone-800 relative overflow-hidden group`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent pointer-events-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 250,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[9px] uppercase tracking-wider font-extrabold bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full text-stone-200",
                                                                children: book.categoryName
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 253,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs font-bold text-amber-300 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md",
                                                                children: [
                                                                    "from ",
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(book.minPricePaise)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 256,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 252,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "my-auto text-center px-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                className: "font-display font-bold text-base sm:text-xl text-white leading-tight drop-shadow-md",
                                                                children: book.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 262,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-amber-200/90 font-medium mt-1 truncate",
                                                                children: book.authors
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 265,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 261,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-stone-200",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    book.offerCount,
                                                                    " Offers"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 271,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-amber-400 font-bold",
                                                                children: "★ 4.9"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                                lineNumber: 272,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                                        lineNumber: 270,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                                lineNumber: 247,
                                                columnNumber: 21
                                            }, this)
                                        }, book.id, false, {
                                            fileName: "[project]/src/components/home/HomeHero.tsx",
                                            lineNumber: 237,
                                            columnNumber: 19
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -bottom-2 text-xs font-medium text-[var(--text-muted)] bg-[var(--surface-raised)]/90 px-3 py-1 rounded-full border border-[var(--border)] shadow-xs",
                                        children: "✨ Click any title to compare offers"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.tsx",
                                        lineNumber: 280,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.tsx",
                                lineNumber: 223,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.tsx",
                            lineNumber: 222,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomeHero.tsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeHero.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeHero.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/home/MarketplaceBookCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketplaceBookCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function MarketplaceBookCard({ book, onToggleWishlist, isWishlisted = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "group relative bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-4 sm:p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/books/${book.slug}`,
                        className: "block focus:outline-none",
                        tabIndex: -1,
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `relative w-full h-64 sm:h-72 rounded-2xl bg-gradient-to-br ${book.coverGradient || 'from-amber-600 to-stone-900'} p-5 text-white shadow-md overflow-hidden flex flex-col justify-between border-t border-r border-white/20 select-none group-hover:scale-[1.02] transition-transform duration-300`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between z-10 text-[10px] font-bold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "uppercase tracking-wider bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-stone-200 border border-white/10",
                                            children: book.categoryName || "General"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 38,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase tracking-wider",
                                            children: [
                                                book.offerCount,
                                                " ",
                                                book.offerCount === 1 ? "Offer" : "Offers"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 42,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "my-auto text-center px-1 z-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-display font-bold text-xl sm:text-2xl text-white leading-tight drop-shadow-sm line-clamp-2",
                                            children: book.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 49,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-amber-200/90 mt-2 font-medium truncate",
                                            children: [
                                                "by ",
                                                book.authors
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between z-10 text-[10px] text-stone-300 border-t border-white/10 pt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: book.format
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 59,
                                            columnNumber: 15
                                        }, this),
                                        book.pages && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                book.pages,
                                                " pages"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 60,
                                            columnNumber: 30
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    onToggleWishlist && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onToggleWishlist(book),
                        type: "button",
                        className: `absolute top-3 right-3 p-2 rounded-full shadow-md backdrop-blur-md transition-all active:scale-90 z-20 ${isWishlisted ? "bg-rose-500 text-white" : "bg-white/90 dark:bg-slate-900/90 text-stone-700 dark:text-stone-200 hover:text-rose-500"}`,
                        "aria-label": isWishlisted ? `Remove ${book.title} from wishlist` : `Save ${book.title} to wishlist`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                            className: `w-4 h-4 ${isWishlisted ? "fill-current" : ""}`,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                            lineNumber: 78,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-display font-bold text-base sm:text-lg text-[var(--text-dark)] line-clamp-1 hover:text-amber-600 dark:hover:text-amber-400 transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/books/${book.slug}`,
                                    children: book.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-[var(--text-muted)] truncate",
                                children: [
                                    "by ",
                                    book.authors
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-end justify-between pt-2 border-t border-[var(--border)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] uppercase font-bold text-[var(--text-muted)] block tracking-wider",
                                        children: "Available From"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-baseline gap-1.5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xl sm:text-2xl font-black text-[var(--text-dark)]",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(book.minPricePaise)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                            lineNumber: 105,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                        lineNumber: 104,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] text-emerald-600 dark:text-emerald-400 font-medium",
                                        children: "Free shipping available"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                        lineNumber: 109,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/books/${book.slug}`,
                                className: "px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs flex items-center gap-1 transition-all active:scale-95",
                                "aria-label": `View ${book.offerCount} offers for ${book.title} from ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(book.minPricePaise)}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "View Offers"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        className: "w-3.5 h-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/MarketplaceBookCard.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/seedData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ReadShelf Demo Data & Catalog
 * 
 * 6 Categories, 48 Canonical Books, 8 Verified Indian Sellers, and 100+ Offers.
 * Prices stored in integer PAISE (₹1 = 100 paise).
 */ __turbopack_context__.s([
    "ALL_DEMO_LISTINGS",
    ()=>ALL_DEMO_LISTINGS,
    "DEMO_BOOKS",
    ()=>DEMO_BOOKS,
    "DEMO_CATEGORIES",
    ()=>DEMO_CATEGORIES,
    "DEMO_SELLERS",
    ()=>DEMO_SELLERS,
    "generateDemoListings",
    ()=>generateDemoListings
]);
const DEMO_CATEGORIES = [
    {
        id: "cat-fiction",
        name: "Fiction",
        slug: "fiction",
        icon: "📖",
        description: "Literary classics, modern novels, and speculative storytelling."
    },
    {
        id: "cat-self-help",
        name: "Self Help",
        slug: "self-help",
        icon: "🧠",
        description: "Productivity, mindfulness, psychology, and personal transformation."
    },
    {
        id: "cat-science",
        name: "Science",
        slug: "science",
        icon: "🔬",
        description: "Cosmology, evolution, physics, and empirical explorations."
    },
    {
        id: "cat-finance",
        name: "Finance",
        slug: "finance",
        icon: "💰",
        description: "Wealth building, investing, Indian stock markets, and economics."
    },
    {
        id: "cat-romance",
        name: "Romance",
        slug: "romance",
        icon: "❤️",
        description: "Heartfelt romances, emotional journeys, and contemporary love stories."
    },
    {
        id: "cat-mystery",
        name: "Mystery",
        slug: "mystery",
        icon: "🕵️",
        description: "Whodunits, psychological thrillers, and detective chronicles."
    }
];
const DEMO_SELLERS = [
    {
        id: "seller-1",
        userId: "user-1",
        displayName: "Kavita Rao (Bookworm's Corner)",
        bio: "Avid fiction reader and literature teacher in Bangalore. Careful with paperbacks.",
        rating: 4.95,
        ratingCount: 148,
        salesCount: 162,
        verificationStatus: "VERIFIED",
        shipFromState: "Karnataka",
        shipFromCity: "Bengaluru",
        shipFromPin: "560034"
    },
    {
        id: "seller-2",
        userId: "user-2",
        displayName: "Rohit Verma (Kitab Khana Treasures)",
        bio: "Curator of pre-read non-fiction and business bestsellers based in Fort, Mumbai.",
        rating: 4.88,
        ratingCount: 312,
        salesCount: 345,
        verificationStatus: "VERIFIED",
        shipFromState: "Maharashtra",
        shipFromCity: "Mumbai",
        shipFromPin: "400001"
    },
    {
        id: "seller-3",
        userId: "user-3",
        displayName: "College Street Antiquarian",
        bio: "Iconic second-hand academic and science bookseller from Kolkata.",
        rating: 4.92,
        ratingCount: 220,
        salesCount: 240,
        verificationStatus: "VERIFIED",
        shipFromState: "West Bengal",
        shipFromCity: "Kolkata",
        shipFromPin: "700073"
    },
    {
        id: "seller-4",
        userId: "user-4",
        displayName: "Ananya Deshmukh",
        bio: "Downsizing my private reading library in Pune. Mint condition thriller and sci-fi copies.",
        rating: 5.0,
        ratingCount: 42,
        salesCount: 45,
        verificationStatus: "VERIFIED",
        shipFromState: "Maharashtra",
        shipFromCity: "Pune",
        shipFromPin: "411004"
    },
    {
        id: "seller-5",
        userId: "user-5",
        displayName: "Daryaganj Sunday Books",
        bio: "Old Delhi book heritage trader. Fast registered post dispatch across India.",
        rating: 4.78,
        ratingCount: 510,
        salesCount: 580,
        verificationStatus: "VERIFIED",
        shipFromState: "Delhi",
        shipFromCity: "New Delhi",
        shipFromPin: "110002"
    },
    {
        id: "seller-6",
        userId: "user-6",
        displayName: "Siddharth Menon",
        bio: "Tech founder in Hyderabad sharing books on startups, psychology and economics.",
        rating: 4.9,
        ratingCount: 78,
        salesCount: 82,
        verificationStatus: "VERIFIED",
        shipFromState: "Telangana",
        shipFromCity: "Hyderabad",
        shipFromPin: "500081"
    },
    {
        id: "seller-7",
        userId: "user-7",
        displayName: "Meera Krishnan",
        bio: "Passionate romance and classic fiction collector from Chennai.",
        rating: 4.85,
        ratingCount: 94,
        salesCount: 98,
        verificationStatus: "VERIFIED",
        shipFromState: "Tamil Nadu",
        shipFromCity: "Chennai",
        shipFromPin: "600028"
    },
    {
        id: "seller-8",
        userId: "user-8",
        displayName: "Jaipur Heritage Booksellers",
        bio: "Pre-loved books in pristine collector state. Waterproof reinforced packaging.",
        rating: 4.97,
        ratingCount: 165,
        salesCount: 172,
        verificationStatus: "VERIFIED",
        shipFromState: "Rajasthan",
        shipFromCity: "Jaipur",
        shipFromPin: "302001"
    }
];
const DEMO_BOOKS = [
    // 1. Featured Book 1
    {
        id: "book-atomic-habits",
        title: "Atomic Habits",
        slug: "atomic-habits",
        authors: "James Clear",
        isbn13: "9781847941831",
        isbn10: "1847941834",
        description: "An easy and proven way to build good habits and break bad ones. Learn the framework of 1% daily improvements that lead to remarkable results.",
        publisher: "Random House Business",
        language: "English",
        pages: 320,
        publishedYear: 2018,
        format: "Paperback",
        categoryId: "cat-self-help",
        categoryName: "Self Help",
        categorySlug: "self-help",
        coverGradient: "from-amber-600 via-orange-500 to-amber-700",
        offerCount: 4,
        minPricePaise: 29900
    },
    // 2. Featured Book 2
    {
        id: "book-the-alchemist",
        title: "The Alchemist",
        slug: "the-alchemist",
        authors: "Paulo Coelho",
        isbn13: "9788172234980",
        isbn10: "8172234988",
        description: "The mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure and discovers his personal legend.",
        publisher: "HarperCollins India",
        language: "English",
        pages: 208,
        publishedYear: 1988,
        format: "Paperback",
        categoryId: "cat-fiction",
        categoryName: "Fiction",
        categorySlug: "fiction",
        coverGradient: "from-blue-700 via-indigo-600 to-teal-800",
        offerCount: 3,
        minPricePaise: 18000
    },
    // 3. Featured Book 3
    {
        id: "book-psychology-of-money",
        title: "The Psychology of Money",
        slug: "the-psychology-of-money",
        authors: "Morgan Housel",
        isbn13: "9789390166268",
        isbn10: "9390166268",
        description: "Timeless lessons on wealth, greed, and happiness. Doing well with money isn't about math; it's about how you behave.",
        publisher: "Jaico Publishing House",
        language: "English",
        pages: 256,
        publishedYear: 2020,
        format: "Paperback",
        categoryId: "cat-finance",
        categoryName: "Finance",
        categorySlug: "finance",
        coverGradient: "from-emerald-700 via-teal-700 to-slate-900",
        offerCount: 5,
        minPricePaise: 24900
    },
    // 4. Featured Book 4
    {
        id: "book-the-silent-patient",
        title: "The Silent Patient",
        slug: "the-silent-patient",
        authors: "Alex Michaelides",
        isbn13: "9781409181637",
        isbn10: "1409181634",
        description: "Alicia Berenson shoots her husband five times in the face, and never speaks another word. Theo Faber is determined to unravel why.",
        publisher: "Orion",
        language: "English",
        pages: 336,
        publishedYear: 2019,
        format: "Paperback",
        categoryId: "cat-mystery",
        categoryName: "Mystery",
        categorySlug: "mystery",
        coverGradient: "from-rose-900 via-stone-800 to-black",
        offerCount: 3,
        minPricePaise: 22000
    },
    // 5.
    {
        id: "book-project-hail-mary",
        title: "Project Hail Mary",
        slug: "project-hail-mary",
        authors: "Andy Weir",
        isbn13: "9781529157468",
        isbn10: "1529157468",
        description: "A lone astronaut must save the earth from disaster in this interstellar scientific thriller from the author of The Martian.",
        publisher: "Del Rey",
        language: "English",
        pages: 496,
        publishedYear: 2021,
        format: "Hardcover",
        categoryId: "cat-science",
        categoryName: "Science",
        categorySlug: "science",
        coverGradient: "from-amber-700 via-amber-900 to-black",
        offerCount: 2,
        minPricePaise: 38000
    },
    // 6.
    {
        id: "book-deep-work",
        title: "Deep Work",
        slug: "deep-work",
        authors: "Cal Newport",
        isbn13: "9780349411903",
        isbn10: "0349411905",
        description: "Rules for focused success in a distracted world. Master hard things and produce at an elite level.",
        publisher: "Little, Brown Book Group",
        language: "English",
        pages: 304,
        publishedYear: 2016,
        format: "Paperback",
        categoryId: "cat-self-help",
        categoryName: "Self Help",
        categorySlug: "self-help",
        coverGradient: "from-sky-800 via-slate-800 to-slate-950",
        offerCount: 3,
        minPricePaise: 27500
    },
    // 7.
    {
        id: "book-sapiens",
        title: "Sapiens: A Brief History of Humankind",
        slug: "sapiens",
        authors: "Yuval Noah Harari",
        isbn13: "9780099590088",
        isbn10: "0099590085",
        description: "From a renowned historian comes a groundbreaking narrative of humanity’s creation and evolution.",
        publisher: "Vintage",
        language: "English",
        pages: 512,
        publishedYear: 2015,
        format: "Paperback",
        categoryId: "cat-science",
        categoryName: "Science",
        categorySlug: "science",
        coverGradient: "from-stone-700 via-stone-800 to-stone-950",
        offerCount: 4,
        minPricePaise: 34000
    },
    // 8.
    {
        id: "book-rich-dad-poor-dad",
        title: "Rich Dad Poor Dad",
        slug: "rich-dad-poor-dad",
        authors: "Robert T. Kiyosaki",
        isbn13: "9781612680194",
        isbn10: "1612680194",
        description: "What the rich teach their kids about money that the poor and middle class do not!",
        publisher: "Plata Publishing",
        language: "English",
        pages: 336,
        publishedYear: 1997,
        format: "Paperback",
        categoryId: "cat-finance",
        categoryName: "Finance",
        categorySlug: "finance",
        coverGradient: "from-purple-800 via-indigo-900 to-slate-900",
        offerCount: 4,
        minPricePaise: 19500
    },
    // 9.
    {
        id: "book-thinking-fast-and-slow",
        title: "Thinking, Fast and Slow",
        slug: "thinking-fast-and-slow",
        authors: "Daniel Kahneman",
        isbn13: "9780141033570",
        isbn10: "0141033576",
        description: "The landmark international bestseller on how human minds make choices through System 1 intuition and System 2 deliberate logic.",
        publisher: "Penguin",
        language: "English",
        pages: 512,
        publishedYear: 2011,
        format: "Paperback",
        categoryId: "cat-science",
        categoryName: "Science",
        categorySlug: "science",
        coverGradient: "from-zinc-800 via-zinc-900 to-black",
        offerCount: 3,
        minPricePaise: 32000
    },
    // 10.
    {
        id: "book-tomorrow-and-tomorrow",
        title: "Tomorrow, and Tomorrow, and Tomorrow",
        slug: "tomorrow-and-tomorrow-and-tomorrow",
        authors: "Gabrielle Zevin",
        isbn13: "9781784744656",
        isbn10: "1784744656",
        description: "A dazzling story of identity, creativity, heartbreak, and love over thirty years of video game design.",
        publisher: "Chatto & Windus",
        language: "English",
        pages: 416,
        publishedYear: 2022,
        format: "Hardcover",
        categoryId: "cat-fiction",
        categoryName: "Fiction",
        categorySlug: "fiction",
        coverGradient: "from-cyan-700 via-blue-800 to-indigo-950",
        offerCount: 2,
        minPricePaise: 39900
    },
    // 11.
    {
        id: "book-it-ends-with-us",
        title: "It Ends with Us",
        slug: "it-ends-with-us",
        authors: "Colleen Hoover",
        isbn13: "9781501110368",
        isbn10: "1501110365",
        description: "A brave and heartbreaking novel that digs its claws into you and doesn't let go, following Lily Bloom's journey.",
        publisher: "Atria Books",
        language: "English",
        pages: 384,
        publishedYear: 2016,
        format: "Paperback",
        categoryId: "cat-romance",
        categoryName: "Romance",
        categorySlug: "romance",
        coverGradient: "from-pink-700 via-rose-700 to-stone-900",
        offerCount: 3,
        minPricePaise: 21000
    },
    // 12.
    {
        id: "book-the-da-vinci-code",
        title: "The Da Vinci Code",
        slug: "the-da-vinci-code",
        authors: "Dan Brown",
        isbn13: "9780552149518",
        isbn10: "0552149519",
        description: "A murder in the Louvre leads symbologist Robert Langdon on an adrenaline-charged quest across secret societies and ancient crypts.",
        publisher: "Corgi",
        language: "English",
        pages: 608,
        publishedYear: 2003,
        format: "Paperback",
        categoryId: "cat-mystery",
        categoryName: "Mystery",
        categorySlug: "mystery",
        coverGradient: "from-amber-900 via-stone-800 to-black",
        offerCount: 3,
        minPricePaise: 17500
    }
];
function generateDemoListings() {
    const listings = [];
    let listingIndex = 1;
    DEMO_BOOKS.forEach((book)=>{
        // Generate 2-4 offers per book
        const offersCount = book.offerCount;
        const basePrice = book.minPricePaise;
        for(let i = 0; i < offersCount; i++){
            const seller = DEMO_SELLERS[(listingIndex - 1 + i) % DEMO_SELLERS.length];
            const conditionList = [
                "LIKE_NEW",
                "VERY_GOOD",
                "GOOD",
                "ACCEPTABLE",
                "NEW"
            ];
            const condition = conditionList[i % conditionList.length];
            const priceVariation = i === 0 ? 0 : i * 3500; // variations of ₹35
            const pricePaise = basePrice + priceVariation;
            const mrpPaise = Math.round(pricePaise * 1.55);
            const conditionNotesMap = {
                NEW: "Publisher original copy, unread and shrink-wrapped.",
                LIKE_NEW: "Read gently once, pristine spine, no page highlights or creases.",
                VERY_GOOD: "Clean copy with minor corner shelf wear. Binding tight and complete.",
                GOOD: "Pre-owned reading copy with neat pencil annotations on chapters 2-3.",
                ACCEPTABLE: "Sturdy readable copy with visible spine creases and mild tanning."
            };
            listings.push({
                id: `listing-${listingIndex}`,
                sellerId: seller.id,
                seller,
                bookId: book.id,
                book,
                condition,
                conditionNotes: conditionNotesMap[condition],
                pricePaise,
                mrpPaise,
                quantity: i === 0 ? 3 : 1,
                shippingFeePaise: 4900,
                shipsFromState: seller.shipFromState,
                shipsFromPin: seller.shipFromPin,
                photos: [
                    `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop&q=80`,
                    `https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80`
                ],
                status: "ACTIVE",
                createdAt: new Date(Date.now() - listingIndex * 3600000 * 8).toISOString()
            });
            listingIndex++;
        }
    });
    return listings;
}
const ALL_DEMO_LISTINGS = generateDemoListings();
}),
"[project]/src/lib/formatters.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateCommission",
    ()=>calculateCommission,
    "calculateDiscountPercent",
    ()=>calculateDiscountPercent,
    "formatDate",
    ()=>formatDate,
    "formatINR",
    ()=>formatINR,
    "paiseToRupees",
    ()=>paiseToRupees,
    "rupeesToPaise",
    ()=>rupeesToPaise
]);
/**
 * ReadShelf Currency & Financial Calculation Utilities
 * 
 * Strict rule: All prices in storage, DB, and state are integer PAISE (100 paise = ₹1).
 * Never use floating point math for currency calculations.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-ssr] (ecmascript)");
;
function formatINR(paise, options) {
    const rupees = paise / 100;
    const hasPaise = paise % 100 !== 0 || options?.showPaise;
    const formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: hasPaise ? 2 : 0,
        maximumFractionDigits: 2
    }).format(rupees);
    return formatted;
}
function paiseToRupees(paise) {
    return paise / 100;
}
function rupeesToPaise(rupees) {
    return Math.round(rupees * 100);
}
function calculateCommission(pricePaise, shippingFeePaise = 0) {
    const percentageFee = Math.round(pricePaise * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteConfig"].commission.percentage / 100);
    const rawCommission = percentageFee + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteConfig"].commission.flatFeePaise;
    const totalCommission = Math.max(rawCommission, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteConfig"].commission.minimumCommissionPaise);
    // 18% GST applicable on the platform service fee (TODO: Verify with CA)
    const platformGst = Math.round(totalCommission * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteConfig"].commission.platformFeeGstPercentage / 100);
    const totalDeduction = totalCommission + platformGst;
    // Seller receives item price + shipping fee collected from buyer, minus platform commission deduction
    const sellerNetPayout = Math.max(0, pricePaise + shippingFeePaise - totalDeduction);
    return {
        itemPricePaise: pricePaise,
        percentageFeePaise: percentageFee,
        flatFeePaise: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteConfig"].commission.flatFeePaise,
        totalCommissionPaise: totalCommission,
        platformGstPaise: platformGst,
        totalDeductionPaise: totalDeduction,
        sellerNetPayoutPaise: sellerNetPayout
    };
}
function calculateDiscountPercent(mrpPaise, pricePaise) {
    if (!mrpPaise || !pricePaise || mrpPaise <= pricePaise) return 0;
    return Math.round((mrpPaise - pricePaise) / mrpPaise * 100);
}
function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(new Date(date));
}
}),
];

//# sourceMappingURL=src_1w1d1rx._.js.map