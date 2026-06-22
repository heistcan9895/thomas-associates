(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  16932,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = e.r(81258)._(e.r(65773)).default.createContext(null);
  },
  55280,
  (e, t, r) => {
    t.exports = e.r(18435);
  },
  48031,
  97426,
  11510,
  69787,
  (e) => {
    "use strict";
    let t = [".lcl.dev", ".lclstage.dev", ".lclclerk.com"],
      r = [".accounts.dev", ".accountsstage.dev", ".accounts.lclclerk.com"],
      n = [
        ".lcl.dev",
        ".stg.dev",
        ".lclstage.dev",
        ".stgstage.dev",
        ".dev.lclclerk.com",
        ".stg.lclclerk.com",
        ".accounts.lclclerk.com",
        "accountsstage.dev",
        "accounts.dev",
      ],
      o = [
        ".lcl.dev",
        "lclstage.dev",
        ".lclclerk.com",
        ".accounts.lclclerk.com",
      ],
      l = [".accountsstage.dev"];
    e.s(
      [
        "a",
        () => "https://api.lclclerk.com",
        "c",
        () => "https://api.clerk.com",
        "d",
        () => l,
        "i",
        () => t,
        "o",
        () => o,
        "r",
        () => n,
        "t",
        () => r,
        "u",
        () => "https://api.clerkstage.dev",
      ],
      48031
    );
    let i = (e) =>
      "u" > typeof atob && "function" == typeof atob
        ? atob(e)
        : void 0 !== globalThis.Buffer
        ? globalThis.Buffer.from(e, "base64").toString()
        : e;
    e.s(["t", () => i], 97426);
    let s = (e) =>
      "u" > typeof btoa && "function" == typeof btoa
        ? btoa(e)
        : void 0 !== globalThis.Buffer
        ? globalThis.Buffer.from(e).toString("base64")
        : e;
    e.s(["t", () => s], 11510);
    let c = "pk_live_";
    function a(e) {
      if (!e.endsWith("$")) return !1;
      let t = e.slice(0, -1);
      return !t.includes("$") && t.includes(".");
    }
    function u(e, t = {}) {
      let r;
      if (!(e = e || "") || !f(e)) {
        if (t.fatal && !e)
          throw Error(
            "Publishable key is missing. Ensure that your publishable key is correctly configured. Double-check your environment configuration for your keys, or access them here: https://dashboard.clerk.com/last-active?path=api-keys"
          );
        if (t.fatal && !f(e)) throw Error("Publishable key not valid.");
        return null;
      }
      let n = e.startsWith(c) ? "production" : "development";
      try {
        r = i(e.split("_")[2]);
      } catch {
        if (t.fatal)
          throw Error("Publishable key not valid: Failed to decode key.");
        return null;
      }
      if (!a(r)) {
        if (t.fatal)
          throw Error(
            "Publishable key not valid: Decoded key has invalid format."
          );
        return null;
      }
      let o = r.slice(0, -1);
      return (
        t.proxyUrl
          ? (o = t.proxyUrl)
          : "development" !== n &&
            t.domain &&
            t.isSatellite &&
            (o = `clerk.${t.domain}`),
        { instanceType: n, frontendApi: o }
      );
    }
    function f(e = "") {
      try {
        if (!(e.startsWith(c) || e.startsWith("pk_test_"))) return !1;
        let t = e.split("_");
        if (3 !== t.length) return !1;
        let r = t[2];
        if (!r) return !1;
        return a(i(r));
      } catch {
        return !1;
      }
    }
    function d() {
      let e = new Map();
      return {
        isDevOrStagingUrl: (t) => {
          if (!t) return !1;
          let r = "string" == typeof t ? t : t.hostname,
            o = e.get(r);
          return (
            void 0 === o && ((o = n.some((e) => r.endsWith(e))), e.set(r, o)), o
          );
        },
      };
    }
    e.s(["n", () => d, "u", () => u], 69787);
  },
  46689,
  (e) => {
    "use strict";
    let t = (...e) => {};
    e.s(["t", () => t]);
  },
  9152,
  (e) => {
    "use strict";
    let t = (e) => {
        if (0 == e.length) return "";
        if (1 == e.length) return e[0];
        let t = e.slice(0, -1).join(", ");
        return t + `, or ${e.slice(-1)}`;
      },
      r =
        /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    function n(e) {
      return r.test(e || "");
    }
    function o(e) {
      let t = e || "";
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    function l(e) {
      return e
        ? e.replace(/([-_][a-z])/g, (e) => e.toUpperCase().replace(/-|_/, ""))
        : "";
    }
    function i(e) {
      return e ? e.replace(/[A-Z]/g, (e) => `_${e.toLowerCase()}`) : "";
    }
    let s = (e) => {
        let t = (r) => {
          if (!r) return r;
          if (Array.isArray(r))
            return r.map((e) =>
              "object" == typeof e || Array.isArray(e) ? t(e) : e
            );
          let n = { ...r };
          for (let r of Object.keys(n)) {
            let o = e(r.toString());
            o !== r && ((n[o] = n[r]), delete n[r]),
              "object" == typeof n[o] && (n[o] = t(n[o]));
          }
          return n;
        };
        return t;
      },
      c = s(i),
      a = s(l);
    function u(e) {
      if ("boolean" == typeof e) return e;
      if (null == e) return !1;
      if ("string" == typeof e) {
        if ("true" === e.toLowerCase()) return !0;
        if ("false" === e.toLowerCase()) return !1;
      }
      let t = parseInt(e, 10);
      return !isNaN(t) && t > 0;
    }
    function f(e) {
      return Object.entries(e).reduce(
        (e, [t, r]) => (void 0 !== r && (e[t] = r), e),
        {}
      );
    }
    e.s([
      "a",
      () => n,
      "c",
      () => o,
      "i",
      () => f,
      "l",
      () => t,
      "n",
      () => c,
      "o",
      () => u,
      "r",
      () => a,
      "s",
      () => l,
      "t",
      () => i,
    ]);
  },
  95343,
  (e) => {
    "use strict";
    var t = e.i(46689);
    let r = () => {
      let e = t.t,
        r = t.t;
      return {
        promise: new Promise((t, n) => {
          (e = t), (r = n);
        }),
        resolve: e,
        reject: r,
      };
    };
    e.s(["t", () => r]);
  },
  64457,
  66911,
  3167,
  (e) => {
    "use strict";
    e.i(73891);
    let t = () => !1,
      r = () => !1,
      n = () => {
        try {
          return !0;
        } catch {}
        return !1;
      };
    function o(e, t, r) {
      return "function" == typeof e
        ? e(t)
        : void 0 !== e
        ? e
        : void 0 !== r
        ? r
        : void 0;
    }
    function l(e) {
      return (
        e.endsWith(".lclstage.dev") ||
        e.endsWith(".stgstage.dev") ||
        e.endsWith(".clerkstage.dev") ||
        e.endsWith(".accountsstage.dev")
      );
    }
    e.s(["n", () => n, "r", () => r, "t", () => t], 64457),
      e.s(["t", () => o], 66911),
      e.s(["t", () => l], 3167);
  },
  19981,
  68756,
  (e) => {
    "use strict";
    var t = e.i(64457);
    function r(e) {
      return Promise.all(
        Array.from(e).map((e) =>
          e.then(
            (e) => ({ status: "fulfilled", value: e }),
            (e) => ({ status: "rejected", reason: e })
          )
        )
      );
    }
    e.i(66911), e.i(3167), e.i(46689), e.i(95343);
    let n = (e) => {
      (0, t.t)() && console.error(`Clerk: ${e}`);
    };
    function o(e) {
      return "function" == typeof e ? e() : e;
    }
    let l = new Set(["__proto__", "constructor", "prototype"]),
      i = (e, t) => {
        if (e && t)
          for (let r in e)
            !l.has(r) &&
              (Object.prototype.hasOwnProperty.call(e, r) &&
              null !== e[r] &&
              "object" == typeof e[r]
                ? (void 0 === t[r] &&
                    (t[r] = new (Object.getPrototypeOf(e[r]).constructor)()),
                  i(e[r], t[r]))
                : Object.prototype.hasOwnProperty.call(e, r) &&
                  void 0 !== e[r] &&
                  (t[r] = e[r]));
      },
      s = (e, t) => {
        if (e && t)
          for (let r in e)
            !l.has(r) &&
              (Object.prototype.hasOwnProperty.call(e, r) &&
              null !== e[r] &&
              "object" == typeof e[r]
                ? (void 0 === t[r] &&
                    (t[r] = new (Object.getPrototypeOf(e[r]).constructor)()),
                  s(e[r], t[r]))
                : Object.prototype.hasOwnProperty.call(e, r) &&
                  void 0 === t[r] &&
                  (t[r] = e[r]));
      };
    e.s(
      ["a", () => r, "i", () => n, "n", () => i, "r", () => o, "t", () => s],
      68756
    ),
      e.s([], 19981);
  },
  71944,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      callServer: function () {
        return l.callServer;
      },
      createServerReference: function () {
        return s.createServerReference;
      },
      findSourceMapURL: function () {
        return i.findSourceMapURL;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let l = e.r(9985),
      i = e.r(62463),
      s = e.r(29555);
  },
  79933,
  59330,
  28512,
  5695,
  (e) => {
    "use strict";
    let t;
    e.i(19981);
    var r = e.i(64457),
      r = r,
      n = e.i(73891),
      o = e.i(48031);
    e.i(97426), e.i(11510);
    var l = e.i(69787),
      i = e.i(9152);
    e.s([], 59330);
    var s = i;
    e.s(["isTruthy", () => s.o], 28512);
    var s = i;
    n.default.env.NEXT_PUBLIC_CLERK_JS_VERSION,
      n.default.env.NEXT_PUBLIC_CLERK_JS_URL,
      n.default.env.NEXT_PUBLIC_CLERK_UI_URL,
      n.default.env.NEXT_PUBLIC_CLERK_UI_VERSION,
      n.default.env.CLERK_API_VERSION,
      n.default.env.CLERK_SECRET_KEY,
      n.default.env.CLERK_MACHINE_SECRET_KEY,
      n.default.env.CLERK_ENCRYPTION_KEY,
      n.default.env.CLERK_API_URL ||
        ((t = (0, l.u)("pk_live_Y2xlcmsuY2hyaXNuY2xlYW4uY29tJA")?.frontendApi),
        t?.startsWith("clerk.") && o.i.some((e) => t?.endsWith(e))
          ? o.c
          : o.o.some((e) => t?.endsWith(e))
          ? o.a
          : o.d.some((e) => t?.endsWith(e))
          ? o.u
          : o.c),
      n.default.env.NEXT_PUBLIC_CLERK_DOMAIN,
      n.default.env.NEXT_PUBLIC_CLERK_PROXY_URL,
      (0, s.o)(n.default.env.NEXT_PUBLIC_CLERK_IS_SATELLITE),
      n.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL;
    let c = {
      name: "@clerk/nextjs",
      version: "7.0.8",
      environment: "production",
    };
    (0, s.o)(n.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED),
      (0, s.o)(n.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DEBUG);
    let a = (0, s.o)(n.default.env.NEXT_PUBLIC_CLERK_KEYLESS_DISABLED) || !1;
    e.s(["KEYLESS_DISABLED", () => a, "SDK_METADATA", () => c], 5695);
    let u = (0, r.t)() && !a;
    e.s(["canUseKeyless", () => u], 79933);
  },
  75395,
  (e) => {
    "use strict";
    var t = e.i(55280),
      r = e.i(65773),
      n = e.i(79933);
    function o(o) {
      var l;
      let i =
        (null == (l = (0, t.useSelectedLayoutSegments)()[0])
          ? void 0
          : l.startsWith("/_not-found")) || !1;
      return (
        (0, r.useEffect)(() => {
          n.canUseKeyless &&
            !i &&
            e
              .A(94748)
              .then((e) =>
                e.syncKeylessConfigAction({
                  ...o,
                  returnUrl: window.location.href,
                })
              );
        }, [i]),
        o.children
      );
    }
    e.s(["KeylessCookieSync", () => o]);
  },
  13796,
  (e) => {
    e.v((t) =>
      Promise.all(
        ["static/chunks/6d35d136fb0bb3d1.js"].map((t) => e.l(t))
      ).then(() => t(30434))
    );
  },
  94748,
  (e) => {
    e.v((t) =>
      Promise.all(
        ["static/chunks/08f98bf3bec4d27a.js"].map((t) => e.l(t))
      ).then(() => t(77507))
    );
  },
]);
