(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  40796,
  (e) => {
    "use strict";
    var t = e.i(65773);
    let r = (...e) =>
        e
          .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
          .join(" ")
          .trim(),
      n = (e) => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) =>
          r ? r.toUpperCase() : t.toLowerCase()
        );
        return t.charAt(0).toUpperCase() + t.slice(1);
      };
    var o = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    let i = (0, t.forwardRef)(
        (
          {
            color: e = "currentColor",
            size: n = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: a,
            className: l = "",
            children: u,
            iconNode: s,
            ...c
          },
          d
        ) =>
          (0, t.createElement)(
            "svg",
            {
              ref: d,
              ...o,
              width: n,
              height: n,
              stroke: e,
              strokeWidth: a ? (24 * Number(i)) / Number(n) : i,
              className: r("lucide", l),
              ...(!u &&
                !((e) => {
                  for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t)
                      return !0;
                  return !1;
                })(c) && { "aria-hidden": "true" }),
              ...c,
            },
            [
              ...s.map(([e, r]) => (0, t.createElement)(e, r)),
              ...(Array.isArray(u) ? u : [u]),
            ]
          )
      ),
      a = (e, o) => {
        let a = (0, t.forwardRef)(({ className: a, ...l }, u) =>
          (0, t.createElement)(i, {
            ref: u,
            iconNode: o,
            className: r(
              `lucide-${n(e)
                .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                .toLowerCase()}`,
              `lucide-${e}`,
              a
            ),
            ...l,
          })
        );
        return (a.displayName = n(e)), a;
      };
    e.s(["default", () => a], 40796);
  },
  35561,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return o;
        },
      });
    let n = e.r(65773);
    function o(e, t) {
      let r = (0, n.useRef)(null),
        o = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = o.current;
            t && ((o.current = null), t());
          } else e && (r.current = i(e, n)), t && (o.current = i(t, n));
        },
        [e, t]
      );
    }
    function i(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  51667,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      assign: function () {
        return u;
      },
      searchParamsToUrlQuery: function () {
        return i;
      },
      urlQueryToSearchParams: function () {
        return l;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    function i(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e
          ? (t[r] = n)
          : Array.isArray(e)
          ? e.push(n)
          : (t[r] = [e, n]);
      }
      return t;
    }
    function a(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
        ? ""
        : String(e);
    }
    function l(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, a(e));
        else t.set(r, a(n));
      return t;
    }
    function u(e, ...t) {
      for (let r of t) {
        for (let t of r.keys()) e.delete(t);
        for (let [t, n] of r.entries()) e.append(t, n);
      }
      return e;
    }
  },
  71081,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      formatUrl: function () {
        return l;
      },
      formatWithValidation: function () {
        return s;
      },
      urlObjectKeys: function () {
        return u;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(44066)._(e.r(51667)),
      a = /https?|ftp|gopher|file/;
    function l(e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || "",
        o = e.pathname || "",
        l = e.hash || "",
        u = e.query || "",
        s = !1;
      (t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (s = t + e.host)
          : r &&
            ((s = t + (~r.indexOf(":") ? `[${r}]` : r)),
            e.port && (s += ":" + e.port)),
        u && "object" == typeof u && (u = String(i.urlQueryToSearchParams(u)));
      let c = e.search || (u && `?${u}`) || "";
      return (
        n && !n.endsWith(":") && (n += ":"),
        e.slashes || ((!n || a.test(n)) && !1 !== s)
          ? ((s = "//" + (s || "")), o && "/" !== o[0] && (o = "/" + o))
          : s || (s = ""),
        l && "#" !== l[0] && (l = "#" + l),
        c && "?" !== c[0] && (c = "?" + c),
        (o = o.replace(/[?#]/g, encodeURIComponent)),
        (c = c.replace("#", "%23")),
        `${n}${s}${o}${c}${l}`
      );
    }
    let u = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function s(e) {
      return l(e);
    }
  },
  44147,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      DecodeError: function () {
        return y;
      },
      MiddlewareNotFoundError: function () {
        return w;
      },
      MissingStaticPage: function () {
        return x;
      },
      NormalizeError: function () {
        return b;
      },
      PageNotFoundError: function () {
        return v;
      },
      SP: function () {
        return h;
      },
      ST: function () {
        return g;
      },
      WEB_VITALS: function () {
        return i;
      },
      execOnce: function () {
        return a;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return s;
      },
      getURL: function () {
        return c;
      },
      isAbsoluteUrl: function () {
        return u;
      },
      isResSent: function () {
        return f;
      },
      loadGetInitialProps: function () {
        return m;
      },
      normalizeRepeatedSlashes: function () {
        return p;
      },
      stringifyError: function () {
        return _;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function a(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let l = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      u = (e) => l.test(e);
    function s() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function c() {
      let { href: e } = window.location,
        t = s();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function f(e) {
      return e.finished || e.headersSent;
    }
    function p(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
        (t[1] ? `?${t.slice(1).join("?")}` : "")
      );
    }
    async function m(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component
          ? { pageProps: await m(t.Component, t.ctx) }
          : {};
      let n = await e.getInitialProps(t);
      if (r && f(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            `"${d(
              e
            )}.getInitialProps()" should resolve to an object. But found "${n}" instead.`
          ),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return n;
    }
    let h = "u" > typeof performance,
      g =
        h &&
        ["mark", "measure", "getEntriesByName"].every(
          (e) => "function" == typeof performance[e]
        );
    class y extends Error {}
    class b extends Error {}
    class v extends Error {
      constructor(e) {
        super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`);
      }
    }
    class x extends Error {
      constructor(e, t) {
        super(),
          (this.message = `Failed to load static file for page: ${e} ${t}`);
      }
    }
    class w extends Error {
      constructor() {
        super(),
          (this.code = "ENOENT"),
          (this.message = "Cannot find the middleware module");
      }
    }
    function _(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  97097,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(44147),
      o = e.r(8361);
    function i(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, o.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  20276,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = (e) => {};
  },
  51506,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return y;
      },
      useLinkStatus: function () {
        return v;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(44066),
      a = e.r(76809),
      l = i._(e.r(65773)),
      u = e.r(71081),
      s = e.r(381),
      c = e.r(35561),
      d = e.r(44147),
      f = e.r(91260);
    e.r(30066);
    let p = e.r(35744),
      m = e.r(97097),
      h = e.r(66576);
    function g(e) {
      return "string" == typeof e ? e : (0, u.formatUrl)(e);
    }
    function y(t) {
      var r;
      let n,
        o,
        i,
        [u, y] = (0, l.useOptimistic)(p.IDLE_LINK_STATUS),
        v = (0, l.useRef)(null),
        {
          href: x,
          as: w,
          children: _,
          prefetch: j = null,
          passHref: P,
          replace: E,
          shallow: C,
          scroll: O,
          onClick: S,
          onMouseEnter: R,
          onTouchStart: k,
          legacyBehavior: N = !1,
          onNavigate: $,
          ref: M,
          unstable_dynamicOnHover: T,
          ...I
        } = t;
      (n = _),
        N &&
          ("string" == typeof n || "number" == typeof n) &&
          (n = (0, a.jsx)("a", { children: n }));
      let A = l.default.useContext(s.AppRouterContext),
        z = !1 !== j,
        L =
          !1 !== j
            ? null === (r = j) || "auto" === r
              ? h.FetchStrategy.PPR
              : h.FetchStrategy.Full
            : h.FetchStrategy.PPR,
        { href: U, as: D } = l.default.useMemo(() => {
          let e = g(x);
          return { href: e, as: w ? g(w) : e };
        }, [x, w]);
      if (N) {
        if (n?.$$typeof === Symbol.for("react.lazy"))
          throw Object.defineProperty(
            Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."
            ),
            "__NEXT_ERROR_CODE",
            { value: "E863", enumerable: !1, configurable: !0 }
          );
        o = l.default.Children.only(n);
      }
      let F = N ? o && "object" == typeof o && o.ref : M,
        B = l.default.useCallback(
          (e) => (
            null !== A &&
              (v.current = (0, p.mountLinkInstance)(e, U, A, L, z, y)),
            () => {
              v.current &&
                ((0, p.unmountLinkForCurrentNavigation)(v.current),
                (v.current = null)),
                (0, p.unmountPrefetchableInstance)(e);
            }
          ),
          [z, U, A, L, y]
        ),
        q = {
          ref: (0, c.useMergedRef)(B, F),
          onClick(t) {
            N || "function" != typeof S || S(t),
              N &&
                o.props &&
                "function" == typeof o.props.onClick &&
                o.props.onClick(t),
              !A ||
                t.defaultPrevented ||
                (function (t, r, n, o, i, a, u) {
                  if ("u" > typeof window) {
                    let s,
                      { nodeName: c } = t.currentTarget;
                    if (
                      ("A" === c.toUpperCase() &&
                        (((s = t.currentTarget.getAttribute("target")) &&
                          "_self" !== s) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute("download")
                    )
                      return;
                    if (!(0, m.isLocalURL)(r)) {
                      i && (t.preventDefault(), location.replace(r));
                      return;
                    }
                    if ((t.preventDefault(), u)) {
                      let e = !1;
                      if (
                        (u({
                          preventDefault: () => {
                            e = !0;
                          },
                        }),
                        e)
                      )
                        return;
                    }
                    let { dispatchNavigateAction: d } = e.r(65849);
                    l.default.startTransition(() => {
                      d(n || r, i ? "replace" : "push", a ?? !0, o.current);
                    });
                  }
                })(t, U, D, v, E, O, $);
          },
          onMouseEnter(e) {
            N || "function" != typeof R || R(e),
              N &&
                o.props &&
                "function" == typeof o.props.onMouseEnter &&
                o.props.onMouseEnter(e),
              A && z && (0, p.onNavigationIntent)(e.currentTarget, !0 === T);
          },
          onTouchStart: function (e) {
            N || "function" != typeof k || k(e),
              N &&
                o.props &&
                "function" == typeof o.props.onTouchStart &&
                o.props.onTouchStart(e),
              A && z && (0, p.onNavigationIntent)(e.currentTarget, !0 === T);
          },
        };
      return (
        (0, d.isAbsoluteUrl)(D)
          ? (q.href = D)
          : (N && !P && ("a" !== o.type || "href" in o.props)) ||
            (q.href = (0, f.addBasePath)(D)),
        (i = N
          ? l.default.cloneElement(o, q)
          : (0, a.jsx)("a", { ...I, ...q, children: n })),
        (0, a.jsx)(b.Provider, { value: u, children: i })
      );
    }
    e.r(20276);
    let b = (0, l.createContext)(p.IDLE_LINK_STATUS),
      v = () => (0, l.useContext)(b);
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  41327,
  (e, t, r) => {
    "use strict";
    function n({
      widthInt: e,
      heightInt: t,
      blurWidth: r,
      blurHeight: n,
      blurDataURL: o,
      objectFit: i,
    }) {
      let a = r ? 40 * r : e,
        l = n ? 40 * n : t,
        u = a && l ? `viewBox='0 0 ${a} ${l}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        u
          ? "none"
          : "contain" === i
          ? "xMidYMid"
          : "cover" === i
          ? "xMidYMid slice"
          : "none"
      }' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  17827,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      VALID_LOADERS: function () {
        return i;
      },
      imageConfigDefault: function () {
        return a;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = ["default", "imgix", "cloudinary", "akamai", "custom"],
      a = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumRedirects: 3,
        maximumResponseBody: 5e7,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
      };
  },
  89588,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }),
      e.r(30066);
    let n = e.r(44722),
      o = e.r(41327),
      i = e.r(17827),
      a = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function l(e) {
      return void 0 !== e.default;
    }
    function u(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
        ? Number.isFinite(e)
          ? e
          : NaN
        : "string" == typeof e && /^[0-9]+$/.test(e)
        ? parseInt(e, 10)
        : NaN;
    }
    function s(
      {
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: s = !1,
        preload: c = !1,
        loading: d,
        className: f,
        quality: p,
        width: m,
        height: h,
        fill: g = !1,
        style: y,
        overrideSrc: b,
        onLoad: v,
        onLoadingComplete: x,
        placeholder: w = "empty",
        blurDataURL: _,
        fetchPriority: j,
        decoding: P = "async",
        layout: E,
        objectFit: C,
        objectPosition: O,
        lazyBoundary: S,
        lazyRoot: R,
        ...k
      },
      N
    ) {
      var $;
      let M,
        T,
        I,
        { imgConf: A, showAltText: z, blurComplete: L, defaultLoader: U } = N,
        D = A || i.imageConfigDefault;
      if ("allSizes" in D) M = D;
      else {
        let e = [...D.deviceSizes, ...D.imageSizes].sort((e, t) => e - t),
          t = D.deviceSizes.sort((e, t) => e - t),
          r = D.qualities?.sort((e, t) => e - t);
        M = { ...D, allSizes: e, deviceSizes: t, qualities: r };
      }
      if (void 0 === U)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let F = k.loader || U;
      delete k.loader, delete k.srcSet;
      let B = "__next_img_default" in F;
      if (B) {
        if ("custom" === M.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 }
          );
      } else {
        let e = F;
        F = (t) => {
          let { config: r, ...n } = t;
          return e(n);
        };
      }
      if (E) {
        "fill" === E && (g = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[E];
        e && (y = { ...y, ...e });
        let r = { responsive: "100vw", fill: "100vw" }[E];
        r && !t && (t = r);
      }
      let q = "",
        W = u(m),
        G = u(h);
      if (($ = e) && "object" == typeof $ && (l($) || void 0 !== $.src)) {
        let t = l(e) ? e.default : e;
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 }
          );
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 }
          );
        if (
          ((T = t.blurWidth),
          (I = t.blurHeight),
          (_ = _ || t.blurDataURL),
          (q = t.src),
          !g)
        )
          if (W || G) {
            if (W && !G) {
              let e = W / t.width;
              G = Math.round(t.height * e);
            } else if (!W && G) {
              let e = G / t.height;
              W = Math.round(t.width * e);
            }
          } else (W = t.width), (G = t.height);
      }
      let K = !s && !c && ("lazy" === d || void 0 === d);
      (!(e = "string" == typeof e ? e : q) ||
        e.startsWith("data:") ||
        e.startsWith("blob:")) &&
        ((r = !0), (K = !1)),
        M.unoptimized && (r = !0),
        B &&
          !M.dangerouslyAllowSVG &&
          e.split("?", 1)[0].endsWith(".svg") &&
          (r = !0);
      let X = u(p),
        Q = Object.assign(
          g
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: C,
                objectPosition: O,
              }
            : {},
          z ? {} : { color: "transparent" },
          y
        ),
        V =
          L || "empty" === w
            ? null
            : "blur" === w
            ? `url("data:image/svg+xml;charset=utf-8,${(0, o.getImageBlurSvg)({
                widthInt: W,
                heightInt: G,
                blurWidth: T,
                blurHeight: I,
                blurDataURL: _ || "",
                objectFit: Q.objectFit,
              })}")`
            : `url("${w}")`,
        H = a.includes(Q.objectFit)
          ? "fill" === Q.objectFit
            ? "100% 100%"
            : "cover"
          : Q.objectFit,
        J = V
          ? {
              backgroundSize: H,
              backgroundPosition: Q.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: V,
            }
          : {},
        Z = (function ({
          config: e,
          src: t,
          unoptimized: r,
          width: o,
          quality: i,
          sizes: a,
          loader: l,
        }) {
          if (r) {
            let e = (0, n.getDeploymentId)();
            if (t.startsWith("/") && !t.startsWith("//") && e) {
              let r = t.includes("?") ? "&" : "?";
              t = `${t}${r}dpl=${e}`;
            }
            return { src: t, srcSet: void 0, sizes: void 0 };
          }
          let { widths: u, kind: s } = (function (
              { deviceSizes: e, allSizes: t },
              r,
              n
            ) {
              if (n) {
                let r = /(^|\s)(1?\d?\d)vw/g,
                  o = [];
                for (let e; (e = r.exec(n)); ) o.push(parseInt(e[2]));
                if (o.length) {
                  let r = 0.01 * Math.min(...o);
                  return { widths: t.filter((t) => t >= e[0] * r), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof r
                ? { widths: e, kind: "w" }
                : {
                    widths: [
                      ...new Set(
                        [r, 2 * r].map(
                          (e) => t.find((t) => t >= e) || t[t.length - 1]
                        )
                      ),
                    ],
                    kind: "x",
                  };
            })(e, o, a),
            c = u.length - 1;
          return {
            sizes: a || "w" !== s ? a : "100vw",
            srcSet: u
              .map(
                (r, n) =>
                  `${l({ config: e, src: t, quality: i, width: r })} ${
                    "w" === s ? r : n + 1
                  }${s}`
              )
              .join(", "),
            src: l({ config: e, src: t, quality: i, width: u[c] }),
          };
        })({
          config: M,
          src: e,
          unoptimized: r,
          width: W,
          quality: X,
          sizes: t,
          loader: F,
        }),
        Y = K ? "lazy" : d;
      return {
        props: {
          ...k,
          loading: Y,
          fetchPriority: j,
          width: W,
          height: G,
          decoding: P,
          className: f,
          style: { ...Q, ...J },
          sizes: Z.sizes,
          srcSet: Z.srcSet,
          src: b || Z.src,
        },
        meta: { unoptimized: r, preload: c || s, placeholder: w, fill: g },
      };
    }
  },
  78144,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return l;
        },
      });
    let n = e.r(65773),
      o = "u" < typeof window,
      i = o ? () => {} : n.useLayoutEffect,
      a = o ? () => {} : n.useEffect;
    function l(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function l() {
        if (t && t.mountedInstances) {
          let e = n.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean)
          );
          t.updateHead(r(e));
        }
      }
      return (
        o && (t?.mountedInstances?.add(e.children), l()),
        i(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          )
        ),
        i(
          () => (
            t && (t._pendingUpdate = l),
            () => {
              t && (t._pendingUpdate = l);
            }
          )
        ),
        a(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          )
        ),
        null
      );
    }
  },
  49082,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return h;
      },
      defaultHead: function () {
        return d;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(81258),
      a = e.r(44066),
      l = e.r(76809),
      u = a._(e.r(65773)),
      s = i._(e.r(78144)),
      c = e.r(23568);
    function d() {
      return [
        (0, l.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, l.jsx)(
          "meta",
          { name: "viewport", content: "width=device-width" },
          "viewport"
        ),
      ];
    }
    function f(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === u.default.Fragment
        ? e.concat(
            u.default.Children.toArray(t.props.children).reduce(
              (e, t) =>
                "string" == typeof t || "number" == typeof t ? e : e.concat(t),
              []
            )
          )
        : e.concat(t);
    }
    e.r(30066);
    let p = ["name", "httpEquiv", "charSet", "itemProp"];
    function m(e) {
      let t, r, n, o;
      return e
        .reduce(f, [])
        .reverse()
        .concat(d().reverse())
        .filter(
          ((t = new Set()),
          (r = new Set()),
          (n = new Set()),
          (o = {}),
          (e) => {
            let i = !0,
              a = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              a = !0;
              let r = e.key.slice(e.key.indexOf("$") + 1);
              t.has(r) ? (i = !1) : t.add(r);
            }
            switch (e.type) {
              case "title":
              case "base":
                r.has(e.type) ? (i = !1) : r.add(e.type);
                break;
              case "meta":
                for (let t = 0, r = p.length; t < r; t++) {
                  let r = p[t];
                  if (e.props.hasOwnProperty(r))
                    if ("charSet" === r) n.has(r) ? (i = !1) : n.add(r);
                    else {
                      let t = e.props[r],
                        n = o[r] || new Set();
                      ("name" !== r || !a) && n.has(t)
                        ? (i = !1)
                        : (n.add(t), (o[r] = n));
                    }
                }
            }
            return i;
          })
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return u.default.cloneElement(e, { key: r });
        });
    }
    let h = function ({ children: e }) {
      let t = (0, u.useContext)(c.HeadManagerContext);
      return (0, l.jsx)(s.default, {
        reduceComponentsToState: m,
        headManager: t,
        children: e,
      });
    };
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  33919,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(81258)._(e.r(65773)),
      o = e.r(17827),
      i = n.default.createContext(o.imageConfigDefault);
  },
  38236,
  (e, t, r) => {
    "use strict";
    function n(e, t) {
      let r = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e),
            0
          )
        : r;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  3661,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let n = e.r(38236),
      o = e.r(44722);
    function i({ config: e, src: t, width: r, quality: i }) {
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          "__NEXT_ERROR_CODE",
          { value: "E871", enumerable: !1, configurable: !0 }
        );
      let a = (0, n.findClosestQuality)(i, e),
        l = (0, o.getDeploymentId)();
      return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${a}${
        t.startsWith("/") && l ? `&dpl=${l}` : ""
      }`;
    }
    i.__next_img_default = !0;
    let a = i;
  },
  90986,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return x;
        },
      });
    let n = e.r(81258),
      o = e.r(44066),
      i = e.r(76809),
      a = o._(e.r(65773)),
      l = n._(e.r(93739)),
      u = n._(e.r(49082)),
      s = e.r(89588),
      c = e.r(17827),
      d = e.r(33919);
    e.r(30066);
    let f = e.r(16932),
      p = n._(e.r(3661)),
      m = e.r(35561),
      h = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !1,
      };
    function g(e, t, r, n, o, i, a) {
      let l = e?.src;
      e &&
        e["data-loaded-src"] !== l &&
        ((e["data-loaded-src"] = l),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && o(!0), r?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let n = !1,
                  o = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => o,
                  persist: () => {},
                  preventDefault: () => {
                    (n = !0), t.preventDefault();
                  },
                  stopPropagation: () => {
                    (o = !0), t.stopPropagation();
                  },
                });
              }
              n?.current && n.current(e);
            }
          }));
    }
    function y(e) {
      return a.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, a.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: n,
          width: o,
          decoding: l,
          className: u,
          style: s,
          fetchPriority: c,
          placeholder: d,
          loading: f,
          unoptimized: p,
          fill: h,
          onLoadRef: b,
          onLoadingCompleteRef: v,
          setBlurComplete: x,
          setShowAltText: w,
          sizesInput: _,
          onLoad: j,
          onError: P,
          ...E
        },
        C
      ) => {
        let O = (0, a.useCallback)(
            (e) => {
              e && (P && (e.src = e.src), e.complete && g(e, d, b, v, x, p, _));
            },
            [e, d, b, v, x, P, p, _]
          ),
          S = (0, m.useMergedRef)(C, O);
        return (0, i.jsx)("img", {
          ...E,
          ...y(c),
          loading: f,
          width: o,
          height: n,
          decoding: l,
          "data-nimg": h ? "fill" : "1",
          className: u,
          style: s,
          sizes: r,
          srcSet: t,
          src: e,
          ref: S,
          onLoad: (e) => {
            g(e.currentTarget, d, b, v, x, p, _);
          },
          onError: (e) => {
            w(!0), "empty" !== d && x(!0), P && P(e);
          },
        });
      }
    );
    function v({ isAppRouter: e, imgAttributes: t }) {
      let r = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...y(t.fetchPriority),
      };
      return e && l.default.preload
        ? (l.default.preload(t.src, r), null)
        : (0, i.jsx)(u.default, {
            children: (0, i.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...r },
              "__nimg-" + t.src + t.srcSet + t.sizes
            ),
          });
    }
    let x = (0, a.forwardRef)((e, t) => {
      let r = (0, a.useContext)(f.RouterContext),
        n = (0, a.useContext)(d.ImageConfigContext),
        o = (0, a.useMemo)(() => {
          let e = h || n || c.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            r = e.deviceSizes.sort((e, t) => e - t),
            o = e.qualities?.sort((e, t) => e - t);
          return {
            ...e,
            allSizes: t,
            deviceSizes: r,
            qualities: o,
            localPatterns:
              "u" < typeof window ? n?.localPatterns : e.localPatterns,
          };
        }, [n]),
        { onLoad: l, onLoadingComplete: u } = e,
        m = (0, a.useRef)(l);
      (0, a.useEffect)(() => {
        m.current = l;
      }, [l]);
      let g = (0, a.useRef)(u);
      (0, a.useEffect)(() => {
        g.current = u;
      }, [u]);
      let [y, x] = (0, a.useState)(!1),
        [w, _] = (0, a.useState)(!1),
        { props: j, meta: P } = (0, s.getImgProps)(e, {
          defaultLoader: p.default,
          imgConf: o,
          blurComplete: y,
          showAltText: w,
        });
      return (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)(b, {
            ...j,
            unoptimized: P.unoptimized,
            placeholder: P.placeholder,
            fill: P.fill,
            onLoadRef: m,
            onLoadingCompleteRef: g,
            setBlurComplete: x,
            setShowAltText: _,
            sizesInput: e.sizes,
            ref: t,
          }),
          P.preload
            ? (0, i.jsx)(v, { isAppRouter: !r, imgAttributes: j })
            : null,
        ],
      });
    });
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  47498,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return c;
      },
      getImageProps: function () {
        return s;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(81258),
      a = e.r(89588),
      l = e.r(90986),
      u = i._(e.r(3661));
    function s(e) {
      let { props: t } = (0, a.getImgProps)(e, {
        defaultLoader: u.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [32, 48, 64, 96, 128, 256, 384],
          qualities: [75],
          path: "/_next/image",
          loader: "default",
          dangerouslyAllowSVG: !1,
          unoptimized: !1,
        },
      });
      for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
      return { props: t };
    }
    let c = l.Image;
  },
  97444,
  (e, t, r) => {
    t.exports = e.r(47498);
  },
  14285,
  (e) => {
    "use strict";
    let t = (0, e.i(40796).default)("arrow-up-right", [
      ["path", { d: "M7 7h10v10", key: "1tivn9" }],
      ["path", { d: "M7 17 17 7", key: "1vkiza" }],
    ]);
    e.s(["ArrowUpRight", () => t], 14285);
  },
  7721,
  (e) => {
    "use strict";
    var t = e.i(76809),
      r = e.i(65773),
      n = e.i(93739),
      o = e.i(97444),
      i = e.i(51506),
      a = e.i(35259),
      l = e.i(35798);
    function u() {
      let [e, u] = (0, r.useState)(!1),
        [s, c] = (0, r.useState)(!1),
        [d, f] = (0, r.useState)(!1),
        p = (0, r.useRef)(null),
        m = (0, r.useRef)(null),
        h = (0, r.useRef)(null),
        g = (0, r.useCallback)(() => f(!1), []);
      (0, r.useEffect)(() => {
        u(!0);
      }, []),
        (0, r.useEffect)(() => {
          if (e)
            return (
              (document.body.style.overflow = d ? "hidden" : ""),
              () => {
                document.body.style.overflow = "";
              }
            );
        }, [d, e]),
        (0, r.useEffect)(() => {
          if (!e || !p.current) return;
          let t = a.default.context(() => {
            a.default.set(p.current, { yPercent: -100, opacity: 0 }),
              a.default.to(p.current, {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                delay: 0.3,
                ease: "power3.out",
              }),
              a.default.from("[data-header-logo]", {
                opacity: 0,
                x: -20,
                duration: 0.8,
                delay: 0.8,
                ease: "power3.out",
              }),
              a.default.from("[data-header-nav] a", {
                opacity: 0,
                y: -10,
                duration: 0.6,
                delay: 1,
                stagger: 0.1,
                ease: "power3.out",
              }),
              a.default.from("[data-header-cta]", {
                opacity: 0,
                x: 20,
                duration: 0.8,
                delay: 1.2,
                ease: "power3.out",
              });
          }, p);
          return () => t.revert();
        }, [e]),
        (0, r.useEffect)(() => {
          if (!e || !m.current) return;
          let t = m.current.querySelectorAll("a");
          d
            ? (a.default.to(m.current, {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out",
              }),
              a.default.fromTo(
                t,
                { opacity: 0, y: 20 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.4,
                  stagger: 0.06,
                  delay: 0.15,
                  ease: "power3.out",
                }
              ))
            : a.default.to(m.current, {
                opacity: 0,
                duration: 0.2,
                ease: "power2.in",
              });
        }, [d, e]),
        (0, r.useEffect)(() => {
          if (!e) return;
          let t = requestAnimationFrame(() => {
            l.ScrollTrigger.refresh();
            let e = document.getElementById("dark-section");
            e &&
              (h.current = l.ScrollTrigger.create({
                trigger: e,
                start: "top 64px",
                end: "bottom 64px",
                invalidateOnRefresh: !0,
                onEnter: () => c(!0),
                onLeaveBack: () => c(!1),
                onLeave: () => c(!1),
                onEnterBack: () => c(!0),
              }));
          });
          return () => {
            cancelAnimationFrame(t), h.current?.kill();
          };
        }, [e]);
      let y = [
          { href: "/services", label: "Services" },
          { href: "/about", label: "About" },
          { href: "/contact", label: "Contact" },
        ],
        b = (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)("header", {
              ref: p,
              className: `fixed top-0 right-0 left-0 z-[100] border-b backdrop-blur-xl transition-colors duration-500 ${
                s || d
                  ? "border-white/10 bg-neutral-950/80"
                  : "border-neutral-200/60 bg-white/80"
              }`,
              children: (0, t.jsxs)("div", {
                className:
                  "mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10",
                children: [
                  (0, t.jsxs)(i.default, {
                    href: "/",
                    className: "flex items-center gap-2.5",
                    "data-header-logo": !0,
                    onClick: g,
                    children: [
                      (0, t.jsx)(o.default, {
                        src: "/logo-main.png",
                        alt: "Thomas Associates",
                        width: 34,
                        height: 34,
                        className: "rounded-full",
                        priority: !0,
                      }),
                      (0, t.jsx)("span", {
                        className: `text-[0.82rem] font-medium tracking-[0.18em] uppercase transition-colors duration-500 ${
                          s || d ? "text-white" : "text-neutral-900"
                        }`,
                        children: "Thomas Associates",
                      }),
                    ],
                  }),
                  (0, t.jsx)("nav", {
                    className: "hidden items-center gap-9 md:flex",
                    "data-header-nav": !0,
                    children: y.map((e) =>
                      (0, t.jsx)(
                        i.default,
                        {
                          href: e.href,
                          className: `text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 ${
                            s
                              ? "text-neutral-400 hover:text-white"
                              : "text-neutral-600 hover:text-neutral-900"
                          }`,
                          children: e.label,
                        },
                        e.href
                      )
                    ),
                  }),
                  (0, t.jsx)(i.default, {
                    href: "/contact",
                    "data-header-cta": !0,
                    className: `hidden text-[0.72rem] font-medium uppercase tracking-[0.16em] underline underline-offset-[6px] transition-colors duration-500 md:inline ${
                      s
                        ? "text-white decoration-neutral-600 hover:decoration-white"
                        : "text-neutral-900 decoration-neutral-300 hover:decoration-neutral-900"
                    }`,
                    children: "Get Quote",
                  }),
                  (0, t.jsxs)("button", {
                    onClick: () => f((e) => !e),
                    className:
                      "relative z-[110] flex size-10 flex-col items-center justify-center gap-[5px] md:hidden",
                    "aria-label": d ? "Close menu" : "Open menu",
                    children: [
                      (0, t.jsx)("span", {
                        className: `block h-[1.5px] w-5 rounded-full transition-all duration-300 ${
                          s || d ? "bg-white" : "bg-neutral-900"
                        } ${d ? "translate-y-[6.5px] rotate-45" : ""}`,
                      }),
                      (0, t.jsx)("span", {
                        className: `block h-[1.5px] w-5 rounded-full transition-all duration-300 ${
                          s || d ? "bg-white" : "bg-neutral-900"
                        } ${d ? "opacity-0" : ""}`,
                      }),
                      (0, t.jsx)("span", {
                        className: `block h-[1.5px] w-5 rounded-full transition-all duration-300 ${
                          s || d ? "bg-white" : "bg-neutral-900"
                        } ${d ? "-translate-y-[6.5px] -rotate-45" : ""}`,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsx)("div", {
              ref: m,
              className: `fixed inset-0 z-[99] flex flex-col items-center justify-center bg-neutral-950/95 backdrop-blur-2xl md:hidden ${
                d ? "pointer-events-auto" : "pointer-events-none"
              }`,
              style: { opacity: 0 },
              children: (0, t.jsxs)("nav", {
                className: "flex flex-col items-center gap-8",
                children: [
                  y.map((e) =>
                    (0, t.jsx)(
                      i.default,
                      {
                        href: e.href,
                        onClick: g,
                        className:
                          "text-[1.6rem] font-light tracking-[-0.01em] text-white transition-colors hover:text-[#5b8af5]",
                        children: e.label,
                      },
                      e.href
                    )
                  ),
                  (0, t.jsx)(i.default, {
                    href: "/contact",
                    onClick: g,
                    className:
                      "mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e4fd8] px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1a43b8]",
                    children: "Get Quote",
                  }),
                ],
              }),
            }),
          ],
        });
      return e ? (0, n.createPortal)(b, document.body) : null;
    }
    a.default.registerPlugin(l.ScrollTrigger), e.s(["HeaderMinimal", () => u]);
  },
]);
