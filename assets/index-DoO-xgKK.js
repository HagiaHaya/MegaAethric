import {
    g as H,
    ai as w,
    aF as C,
    aG as G,
    c as s,
    o as a,
    a as l,
    p as W,
    t as o,
    v as Z,
    l as X,
    i as R,
    aH as q,
    F as f,
    h as p,
    d as u,
    n as I,
    f as $,
    w as ee,
    P as te,
    ak as ae,
    aA as se
} from "./vendor-B_J1Wjn2.js";
(function() {
    try {
        var h = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {};
        h.SENTRY_RELEASE = {
            id: "9175458746ff2ddbc79685d24b0157977c1fac09"
        }
    } catch {}
})();
try {
    (function() {
        var h = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {},
            _ = new h.Error().stack;
        _ && (h._sentryDebugIds = h._sentryDebugIds || {}, h._sentryDebugIds[_] = "144181c0-d178-4c18-b2f8-f76f44e6eae6", h._sentryDebugIdIdentifier = "sentry-dbid-144181c0-d178-4c18-b2f8-f76f44e6eae6")
    })()
} catch {}
const le = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAc5JREFUOI2Fk0FIG0EUhr+EQkC01CLBIClhIeOxKTnmYIkYEOLRnEoXCiVIMIUKttCDPTW0IQpKDhKJePBiqadAIMXSyx6X9BTILkhAgiK2EVsKeyjpaaeZuKHvNrz5v/nf/DM+RpQQoj+4tizL57XvzijhRabEo/n0v0Z2tu8F8g2LJ9Y1APKizmqjJnvRSBmAnx9OFYh/WGwaDr1KkNVGjUM9KQGm4WAaDhPrmjKeb1istcJcLSwrY0UjZexODoCb7ibxREA6kQ7sTg6tFfa6J+xOjkLMphCzuTvzUun5hRD9i0yJaKTMRvHAE3DT3aR63QCgELOxOzne7LURQvT9ADupNL1KEH0/yUbxgEM9SffVYwViGg4PHmapXjeUnh9QblvfT/LjfIzj5rjc6Npeepfm7dwnjpvjVP8MANy844kAANvWIr8ut5h5/1UmMQgZPFCmENptc/ZaZ/L5JabhEE8E6FWCMpGdVJptaxHTcJh7+oXz7Kyaglt5UZdigKnPH3HHfHYvhdYK0zwZcuDlIi/q3A/95sWTFeWAq4Vlpo/W5Gu89ZRDu20AMt+3KBW/KUJAEd8CuBAAFwTQPKkxfbQG/OczeYHcGvWd/wJXU8fe4RFe/gAAAABJRU5ErkJggg==",
    oe = {
        class: "visually-hidden",
        for: "codex-query"
    },
    re = ["placeholder"],
    ne = {
        type: "submit"
    },
    ie = ["aria-label"],
    ce = ["href", "aria-current"],
    ue = ["src"],
    de = ["href", "aria-current"],
    he = ["src"],
    ve = ["aria-busy"],
    fe = {
        class: "codex-content-heading"
    },
    pe = {
        key: 0,
        role: "status"
    },
    ye = ["aria-label"],
    ge = ["value", "onChange"],
    me = {
        value: ""
    },
    _e = ["value"],
    be = ["href"],
    ke = {
        key: 1,
        class: "codex-feedback",
        role: "status"
    },
    we = {
        key: 2,
        class: "codex-feedback",
        role: "alert"
    },
    Ae = {
        key: 3,
        class: "codex-category-grid"
    },
    xe = ["href"],
    Ee = ["src"],
    Re = {
        key: 4,
        class: "codex-entry"
    },
    Ue = ["href"],
    Le = {
        class: "entry-intro"
    },
    Pe = ["src"],
    Ce = {
        key: 0,
        class: "entry-tags"
    },
    Ie = {
        key: 1,
        class: "community-banner"
    },
    Te = {
        class: "entry-description"
    },
    Ke = {
        class: "entry-facts"
    },
    Se = {
        key: 0,
        class: "entry-effects"
    },
    De = {
        class: "entry-related"
    },
    Fe = ["src"],
    qe = {
        key: 0
    },
    Be = {
        key: 1
    },
    Ye = {
        key: 1,
        "aria-hidden": "true"
    },
    je = {
        key: 0,
        class: "codex-feedback"
    },
    Je = ["href"],
    ze = {
        key: 1,
        class: "codex-result-grid"
    },
    Me = ["href"],
    Ne = ["src"],
    Qe = {
        key: 0
    },
    Ve = {
        key: 0
    },
    Oe = {
        key: 0,
        class: "exotic-label"
    },
    He = {
        key: 1,
        class: "community-label"
    },
    Ge = {
        key: 2
    },
    We = ["aria-label"],
    Ze = ["href"],
    Xe = {
        key: 1
    },
    $e = ["href"],
    et = {
        key: 3
    },
    tt = H({
        __name: "codex-app",
        props: {
            initial: {}
        },
        setup(h) {
            var F;
            const t = w(h.initial),
                v = w(new URL(window.location.href)),
                A = w(t.value.query),
                g = w(!1),
                b = w(!1),
                B = w(),
                Y = ((F = document.querySelector('meta[property="og:image"]')) == null ? void 0 : F.getAttribute("content")) || "",
                c = C(() => t.value.labels),
                U = C(() => !t.value.category && !t.value.query && !t.value.detail),
                j = C(() => ["q", "t", "c", "cl", "f"].some(i => v.value.searchParams.has(i)));
            let y, L, T = t.value.detail ? `/codex/${t.value.category}/` : v.value.pathname + v.value.search;
            const J = history.scrollRestoration;
            history.scrollRestoration = "manual";

            function P(i) {
                const r = v.value.searchParams.get("lang");
                return r && i.searchParams.set("lang", r), i
            }

            function x(i = "") {
                return P(new URL(`/codex/${i?i+"/":""}`, location.origin)).href
            }

            function z(i) {
                const r = i.pathname.split("/").filter(Boolean),
                    e = new URL("/codex/data/", location.origin);
                return e.search = i.search, e.searchParams.set("category", r[1] === "search" ? "" : r[1] || ""), r[2] ? e.searchParams.set("entry", decodeURIComponent(r[2])) : e.searchParams.delete("entry"), e
            }

            function M() {
                var e, n, d, m;
                document.title = `${t.value.title} / Orna Codex`;
                const i = ((e = t.value.detail) == null ? void 0 : e.description) || c.value.intro;
                for (const k of ['meta[name="description"]', 'meta[property="og:description"]'])(n = document.querySelector(k)) == null || n.setAttribute("content", i);
                (d = document.querySelector('meta[property="og:title"]')) == null || d.setAttribute("content", document.title);
                const r = document.querySelector('meta[property="og:image"]');
                r && r.setAttribute("content", ((m = t.value.detail) == null ? void 0 : m.sprite) || Y)
            }
            async function E(i, r = {}) {
                var d, m;
                clearTimeout(L);
                const e = P(new URL(i, location.origin));
                !t.value.detail && !g.value && !b.value && (T = v.value.pathname + v.value.search), y == null || y.abort();
                const n = new AbortController;
                y = n, r.pop || (history.replaceState({
                    ...history.state,
                    scrollY: window.scrollY
                }, "", location.href), r.replace ? history.replaceState({
                    scrollY: window.scrollY
                }, "", e) : history.pushState({
                    scrollY: 0
                }, "", e)), v.value = e, A.value = e.searchParams.get("q") || "", g.value = !0, b.value = !1;
                try {
                    const k = await fetch(z(e), {
                        signal: n.signal,
                        credentials: "same-origin",
                        headers: {
                            Accept: "application/json"
                        }
                    });
                    if (!k.ok) throw new Error(String(k.status));
                    const O = await k.json();
                    if (n.signal.aborted) return;
                    t.value = O, M(), g.value = !1, await ae(), r.keepFocus || (r.pop ? window.scrollTo({
                        top: ((d = history.state) == null ? void 0 : d.scrollY) || 0
                    }) : (m = document.getElementById("web-codex")) == null || m.scrollIntoView({
                        block: "start"
                    }))
                } catch {
                    if (n.signal.aborted) return;
                    b.value = !0
                } finally {
                    n.signal.aborted || (g.value = !1)
                }
            }

            function N(i) {
                if (i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey) return;
                const r = i.target.closest("a[href]");
                if (!r || r.target || r.hasAttribute("download")) return;
                const e = new URL(r.href);
                e.origin !== location.origin || !e.pathname.startsWith("/codex/") || (i.preventDefault(), E(e.href))
            }

            function K(i = !1) {
                const r = v.value.pathname.split("/").filter(Boolean),
                    e = r[1] && r[1] !== "search" ? r[1] : "",
                    n = P(new URL(`/codex/${e?e+"/":"search/"}`, location.origin));
                if (A.value.trim() && n.searchParams.set("q", A.value.trim()), !r[2])
                    for (const d of ["t", "c", "cl", "f"]) {
                        const m = v.value.searchParams.get(d);
                        m && n.searchParams.set(d, m)
                    }
                E(n.href, {
                    replace: i,
                    keepFocus: !0
                })
            }

            function Q() {
                clearTimeout(L), y == null || y.abort(), L = setTimeout(() => K(!0), 300)
            }

            function V(i, r) {
                const e = new URL(v.value),
                    n = r.target.value;
                n ? e.searchParams.set(i, n) : e.searchParams.delete(i), e.searchParams.delete("p"), E(e.href, {
                    keepFocus: !0
                })
            }

            function S(i) {
                const r = new URL(v.value);
                return r.searchParams.set("p", String(i)), r.href
            }

            function D() {
                E(location.href, {
                    pop: !0
                })
            }
            return window.addEventListener("popstate", D), G(() => {
                clearTimeout(L), y == null || y.abort(), window.removeEventListener("popstate", D), history.scrollRestoration = J
            }), (i, r) => (a(), s("div", {
                class: "codex-shell",
                onClick: N
            }, [l("form", {
                class: "codex-search-form",
                role: "search",
                onSubmit: r[1] || (r[1] = X(e => K(), ["prevent"]))
            }, [l("label", oe, o(c.value.search), 1), r[3] || (r[3] = l("span", {
                "aria-hidden": "true",
                class: "search-symbol"
            }, "⌕", -1)), W(l("input", {
                id: "codex-query",
                "onUpdate:modelValue": r[0] || (r[0] = e => A.value = e),
                type: "search",
                name: "q",
                autocomplete: "off",
                placeholder: c.value.searchPlaceholder,
                onInput: Q
            }, null, 40, re), [
                [Z, A.value]
            ]), l("button", ne, o(c.value.search), 1)], 32), l("div", {
                class: I(["codex-layout", {
                    "is-home": U.value && !g.value && !b.value
                }])
            }, [l("aside", {
                class: "codex-sidebar",
                "aria-label": c.value.categories
            }, [l("p", null, o(c.value.browse), 1), l("a", {
                href: x(),
                "aria-current": t.value.category ? void 0 : "page"
            }, [l("img", {
                src: q(le),
                alt: "",
                width: "24",
                height: "24"
            }, null, 8, ue), R(o(c.value.all), 1)], 8, ce), (a(!0), s(f, null, p(t.value.categories, e => (a(), s("a", {
                key: e.key,
                href: x(e.key),
                "aria-current": t.value.category === e.key ? "page" : void 0
            }, [l("img", {
                src: e.sprite,
                alt: "",
                width: "24",
                height: "24"
            }, null, 8, he), R(o(e.name), 1)], 8, de))), 128))], 8, ie), l("div", {
                class: "codex-content",
                "aria-busy": g.value
            }, [l("div", fe, [l("h1", {
                ref_key: "heading",
                ref: B,
                tabindex: "-1"
            }, o(U.value ? c.value.browse : t.value.title), 513), !U.value && !t.value.detail && !g.value && !b.value ? (a(), s("p", pe, o(t.value.count.toLocaleString(t.value.language)) + " " + o(c.value.results), 1)) : u("", !0)]), !t.value.detail && t.value.filters.length ? (a(), s("div", {
                key: 0,
                class: "codex-filters",
                "aria-label": c.value.filters
            }, [(a(!0), s(f, null, p(t.value.filters, e => (a(), s("label", {
                key: e.key
            }, [R(o(e.label) + " ", 1), l("select", {
                value: v.value.searchParams.get(e.key) || "",
                onChange: n => V(e.key, n)
            }, [l("option", me, o(c.value.allOptions), 1), (a(!0), s(f, null, p(e.options, n => (a(), s("option", {
                key: n.value,
                value: n.value
            }, o(n.label), 9, _e))), 128))], 40, ge)]))), 128)), j.value ? (a(), s("a", {
                key: 0,
                href: x(t.value.category),
                class: "codex-reset"
            }, o(c.value.clear) + " ×", 9, be)) : u("", !0)], 8, ye)) : u("", !0), g.value ? (a(), s("div", ke, r[4] || (r[4] = [l("span", {
                class: "codex-loading-book",
                "aria-hidden": "true"
            }, null, -1)]))) : b.value ? (a(), s("div", we, [l("p", null, o(c.value.error), 1), l("button", {
                onClick: r[2] || (r[2] = e => E(v.value.href, {
                    pop: !0
                }))
            }, o(c.value.retry), 1)])) : U.value ? (a(), s("div", Ae, [(a(!0), s(f, null, p(t.value.categories, e => (a(), s("a", {
                key: e.key,
                href: x(e.key),
                class: "codex-category-card"
            }, [l("img", {
                src: e.sprite,
                alt: "",
                width: "64",
                height: "64"
            }, null, 8, Ee), l("strong", null, o(e.name), 1)], 8, xe))), 128))])) : t.value.detail ? (a(), s("article", Re, [l("a", {
                href: q(T),
                class: "codex-back"
            }, "← " + o(c.value.back), 9, Ue), l("div", Le, [l("div", {
                class: I(["entry-icon", t.value.detail.rarity])
            }, [l("img", {
                src: t.value.detail.sprite,
                alt: "",
                width: "128",
                height: "128"
            }, null, 8, Pe)], 2), l("div", null, [t.value.detail.tags.length ? (a(), s("div", Ce, [(a(!0), s(f, null, p(t.value.detail.tags, e => (a(), s("span", {
                key: e
            }, o(e), 1))), 128))])) : u("", !0), t.value.detail.community ? (a(), s("div", Ie, [l("strong", null, o(c.value.community), 1), l("small", null, o(c.value.communityDescription), 1)])) : u("", !0), l("p", Te, o(t.value.detail.description), 1)])]), l("dl", Ke, [(a(!0), s(f, null, p(t.value.detail.facts, e => (a(), s("div", {
                key: e.label
            }, [l("dt", null, o(e.label), 1), l("dd", null, o(e.value), 1)]))), 128))]), t.value.detail.effects.length ? (a(), s("ul", Se, [(a(!0), s(f, null, p(t.value.detail.effects, (e, n) => (a(), s("li", {
                key: n
            }, o(e), 1))), 128))])) : u("", !0), (a(!0), s(f, null, p(t.value.detail.sections, e => (a(), s("section", {
                key: e.title,
                class: "entry-section"
            }, [l("h2", null, o(e.title), 1), (a(!0), s(f, null, p(e.texts, (n, d) => (a(), s("p", {
                key: d,
                class: "entry-description"
            }, o(n), 1))), 128)), l("div", De, [(a(!0), s(f, null, p(e.entries, (n, d) => (a(), $(te(n.url ? "a" : "div"), {
                key: n.url || d,
                href: n.url || void 0,
                class: "related-entry"
            }, {
                default: ee(() => [n.sprite ? (a(), s("img", {
                    key: 0,
                    src: n.sprite,
                    alt: "",
                    width: "40",
                    height: "40",
                    loading: "lazy"
                }, null, 8, Fe)) : u("", !0), l("div", null, [l("strong", null, o(n.name), 1), n.meta ? (a(), s("small", qe, o(n.meta), 1)) : u("", !0), n.description ? (a(), s("p", Be, o(n.description), 1)) : u("", !0)]), n.url ? (a(), s("span", Ye, "↗")) : u("", !0)]),
                _: 2
            }, 1032, ["href"]))), 128))])]))), 128))])) : (a(), s(f, {
                key: 5
            }, [t.value.results.length ? (a(), s("div", ze, [(a(!0), s(f, null, p(t.value.results, e => {
                var n;
                return a(), s("a", {
                    key: e.url,
                    href: e.url,
                    class: "codex-result-card"
                }, [l("div", {
                    class: I(["result-icon", e.rarity])
                }, [l("img", {
                    src: e.sprite,
                    alt: "",
                    width: "64",
                    height: "64",
                    loading: "lazy"
                }, null, 8, Ne)], 2), l("div", null, [l("small", null, [R(o((n = t.value.categories.find(d => d.key === e.category)) == null ? void 0 : n.name) + " ", 1), e.tier ? (a(), s("span", Qe, "· ★ " + o(e.tier), 1)) : u("", !0)]), l("strong", null, [R(o(e.name), 1), e.arisen ? (a(), s("span", Ve, " (" + o(c.value.arisen) + ")", 1)) : u("", !0)]), e.exotic ? (a(), s("span", Oe, o(c.value.exotic), 1)) : u("", !0), e.community ? (a(), s("span", He, o(c.value.community), 1)) : u("", !0), e.tier ? u("", !0) : (a(), s("p", Ge, o(e.description), 1))])], 8, Me)
            }), 128))])) : (a(), s("div", je, [l("p", null, o(c.value.empty), 1), l("a", {
                href: x(t.value.category)
            }, o(c.value.clear), 9, Je)])), t.value.pages > 1 ? (a(), s("div", {
                key: 2,
                class: "codex-pagination",
                role: "navigation",
                "aria-label": c.value.page
            }, [t.value.page > 1 ? (a(), s("a", {
                key: 0,
                href: S(t.value.page - 1)
            }, "← " + o(c.value.previous), 9, Ze)) : (a(), s("span", Xe)), l("span", null, o(c.value.page) + " " + o(t.value.page) + " " + o(c.value.of) + " " + o(t.value.pages), 1), t.value.page < t.value.pages ? (a(), s("a", {
                key: 2,
                href: S(t.value.page + 1)
            }, o(c.value.next) + " →", 9, $e)) : (a(), s("span", et))], 8, We)) : u("", !0)], 64))], 8, ve)], 2)]))
        }
    });

function st() {
    var t;
    const h = (t = document.getElementById("codex-bootstrap")) == null ? void 0 : t.textContent;
    if (!h) return;
    const _ = JSON.parse(h);
    se(tt, {
        initial: _
    }).mount("#web-codex")
}
export {
    st as mountCodex
};
//# sourceMappingURL=index-DoO-xgKK.js.map