import {
    p as l,
    A as b,
    aq as U,
    a7 as Y,
    v as S,
    c as P,
    b9 as V,
    f as F,
    bw as H,
    ca as M
} from "./itemids-BSym0T5E.js";
import {
    B as W,
    j as X,
    m as z,
    C as J,
    r as t,
    c as v,
    o as n,
    f as r,
    d as a,
    b as s,
    w as i,
    a as y,
    t as _,
    T as u,
    _ as K
} from "./vendor-B_J1Wjn2.js";
(function() {
    try {
        var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {};
        e.SENTRY_RELEASE = {
            id: "9175458746ff2ddbc79685d24b0157977c1fac09"
        }
    } catch {}
})();
try {
    (function() {
        var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {},
            o = new e.Error().stack;
        o && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[o] = "4b9be33a-579a-4037-afd7-953251fa1505", e._sentryDebugIdIdentifier = "sentry-dbid-4b9be33a-579a-4037-afd7-953251fa1505")
    })()
} catch {}
const C = () => !!U || Y.os.name === "iOS",
    ie = e => e.ios && C() ? e.ios : e.android,
    le = e => l(e.ios && C() ? "img/app-store-badge.png" : "img/google-play-badge.png"),
    de = e => {
        const o = [{
                id: "orna",
                name: e("Orna: The GPS RPG"),
                tagline: e("Adventure in the real world"),
                eyebrow: e("Your world is the map"),
                blurb: e("Turn every walk into a quest. Orna transforms the places around you into a living fantasy RPG filled with monsters, dungeons, kingdoms, raids, and legendary loot. Master strategic turn-based combat, build your origin town, and grow from wandering traveler to a hero known around the world."),
                icon: l("img/promo/orna.png"),
                hero: l("img/promo/explore.jpg"),
                android: "https://play.google.com/store/apps/details?id=playorna.com.orna",
                ios: "https://apps.apple.com/us/app/orna-a-geo-rpg/id1451775309"
            }, {
                id: "aethric",
                name: e("Hero of Aethric"),
                tagline: e("Explore a handcrafted world"),
                eyebrow: e("A vast world awaits"),
                blurb: e("Set out across a handcrafted pixel-art continent shaped by the Falling. Explore freely, meet unforgettable characters, uncover the story of a broken land, and perfect your build through tactical turn-based battles. Go solo or gather friends for guilds, dungeons, and world raids. The way you become Aethric's hero is yours to choose."),
                icon: l("img/promo/aethric.png"),
                hero: l("img/promo/aethric_promo.png"),
                android: "https://play.google.com/store/apps/details?id=com.avalon.rpg",
                ios: "https://apps.apple.com/us/app/hero-of-aethric-classic-rpg/id1645196122"
            }, {
                id: "classic",
                name: e("Orna Classic"),
                tagline: e("Return to the original era"),
                eyebrow: e("The original adventure"),
                blurb: e("Return to the leaner, tougher roots of Orna. Orna Classic preserves the focused progression, dangerous roads, and hard-earned victories that defined the original adventure. Prepare your loadout, step into the old world, and prove that grit and clever choices still make a legend."),
                icon: l("img/promo/classic.png"),
                hero: l("img/promo/classic_promo.png"),
                android: "https://play.google.com/store/apps/details?id=classic.orna.rpg",
                ios: null
            }, {
                id: "codex",
                name: e("The Codex"),
                tagline: e("The official Orna guide"),
                eyebrow: e("The official Orna guide"),
                blurb: e("Every monster, boss, raid, item, class and skill in Orna, in your pocket. Look up drops and weaknesses, plan your next build, and keep up with the events happening right now."),
                icon: l("img/codex_app.png"),
                hero: l("img/promo/codex_promo.jpg"),
                android: b.CODEX_GOOGLE_PLAY_URI,
                ios: b.CODEX_APP_STORE_URI
            }],
            c = b.REALM == "avalon" ? "aethric" : "orna";
        return o.filter(p => p.id != c)
    };
var Q = Object.defineProperty,
    Z = Object.getOwnPropertyDescriptor,
    k = (e, o, c, p) => {
        for (var d = p > 1 ? void 0 : p ? Z(o, c) : o, f = e.length - 1, g; f >= 0; f--)(g = e[f]) && (d = (p ? g(o, c, d) : g(d)) || d);
        return p && d && Q(o, c, d), d
    };
let m = class extends W {
    constructor() {
        super(...arguments), this.viewState = S, this.appState = P, this.targetState = V, this.gameContext = F
    }
    onReady() {
        P.ready && (S.scene = "map")
    }
    leaveActivity() {
        H.session = null, M(S.lastScene)
    }
};
k([X()], m.prototype, "user", 2);
k([z("appState.ready")], m.prototype, "onReady", 1);
m = k([J], m);
const $ = {
        class: "pane padded"
    },
    x = {
        class: "help"
    },
    ee = {
        class: "help"
    },
    oe = {
        key: 4
    },
    ne = {
        key: 5
    },
    ae = {
        key: 6
    };

function te(e, o, c, p, d, f) {
    const g = t("gps-title-screen"),
        O = t("top-loader"),
        E = t("daily-provider"),
        T = t("card"),
        G = t("gps-map"),
        A = t("gps-permission-provider"),
        R = t("kingdom-hall"),
        B = t("kingdoms"),
        D = t("fishing"),
        w = t("gps-character-menu"),
        I = t("tower"),
        q = t("monument"),
        j = t("message-center"),
        L = t("gauntlet"),
        N = t("deep-dungeon");
    return n(), v("div", null, [e.viewState.scene == "charmenu" ? (n(), r(g, {
        key: 0
    })) : a("", !0), e.viewState.scene == "loader" ? (n(), r(O, {
        key: 1,
        text: e.$t("Contacting game servers...")
    }, null, 8, ["text"])) : a("", !0), e.appState.ready ? (n(), r(E, {
        key: 2,
        user: e.user
    }, null, 8, ["user"])) : a("", !0), e.viewState.scene == "map" && e.user ? (n(), r(A, {
        key: 3,
        user: e.user
    }, {
        default: i(() => [e.viewState.errorState == "location" ? (n(), r(T, {
            key: 0,
            "hide-buttons": !0
        }, {
            content: i(() => [s(O), y("div", $, _(e.$t("Waiting for location...")), 1), y("div", x, _(e.$t("Your device may not be providing accurate GPS information. Please ensure that your device's location settings are set to High accuracy and that you are playing from a location with strong GPS signal.")), 1), y("div", ee, _(e.$t("Tip: disabling Wifi or Bluetooth based location services can help improve accuracy.")), 1)]),
            _: 1
        })) : a("", !0), s(G, {
            user: e.user
        }, null, 8, ["user"])]),
        _: 1
    }, 8, ["user"])) : a("", !0), s(u, {
        name: "fade"
    }, {
        default: i(() => [e.viewState.scene == "clan" && e.user.clan ? (n(), r(R, {
            key: 0,
            ref: "kingdom",
            user: e.user,
            onOnClose: o[0] || (o[0] = h => e.viewState.scene = e.viewState.lastScene)
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), s(u, {
        name: "fade"
    }, {
        default: i(() => [e.viewState.scene == "clan" && !e.user.clan ? (n(), r(B, {
            key: 0,
            user: e.user,
            onOnClose: o[1] || (o[1] = h => e.viewState.scene = e.viewState.lastScene)
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), s(u, {
        name: "quick-fade"
    }, {
        default: i(() => [e.viewState.scene == "fishing" ? (n(), r(D, {
            key: 0,
            user: e.user
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), e.viewState.scene == "tower" ? (n(), v("div", oe, [s(u, {
        name: "quick-fade"
    }, {
        default: i(() => [e.viewState.statusOpen ? (n(), r(w, {
            key: 0,
            ref: "menu",
            user: e.user
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), s(I, {
        user: e.user,
        onOnExit: o[2] || (o[2] = h => e.viewState.scene = "map")
    }, null, 8, ["user"])])) : a("", !0), e.viewState.scene == "monument" ? (n(), v("div", ne, [s(u, {
        name: "quick-fade"
    }, {
        default: i(() => [e.viewState.statusOpen ? (n(), r(w, {
            key: 0,
            user: e.user
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), s(q, {
        user: e.user,
        onOnExit: o[3] || (o[3] = h => e.viewState.scene = "map")
    }, null, 8, ["user"])])) : a("", !0), s(u, {
        name: "quick-fade"
    }, {
        default: i(() => [e.viewState.messageCenterOpen ? (n(), r(j, {
            key: 0,
            user: e.user
        }, null, 8, ["user"])) : a("", !0)]),
        _: 1
    }), e.viewState.scene == "gauntlet" ? (n(), v("div", ae, [s(L, {
        user: e.user
    }, null, 8, ["user"])])) : a("", !0), e.viewState.scene == "deep_dungeon" ? (n(), r(u, {
        key: 7,
        name: "quick-fade"
    }, {
        default: i(() => [y("div", null, [s(u, {
            name: "quick-fade"
        }, {
            default: i(() => [e.viewState.statusOpen ? (n(), r(w, {
                key: 0,
                ref: "menu",
                user: e.user
            }, null, 8, ["user"])) : a("", !0)]),
            _: 1
        }), s(N, {
            user: e.user,
            onOnExit: o[4] || (o[4] = h => e.viewState.scene = "map")
        }, null, 8, ["user"])])]),
        _: 1
    })) : a("", !0)])
}
const ue = K(m, [
    ["render", te]
]);
export {
    ue as G, le as a, de as g, ie as s
};
//# sourceMappingURL=entry-point-DbTaZnza.js.map