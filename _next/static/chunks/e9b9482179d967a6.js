(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  25415,
  (e) => {
    "use strict";
    e.i(72751);
    var t = e.i(14971),
      r = e.i(93755);
    e.i(89995),
      e.s([], 66483),
      e.i(66483),
      e.s(
        [
          "AuthenticateWithRedirectCallback",
          () => t.AuthenticateWithRedirectCallback,
          "ClerkDegraded",
          () => t.ClerkDegraded,
          "ClerkFailed",
          () => t.ClerkFailed,
          "ClerkLoaded",
          () => t.ClerkLoaded,
          "ClerkLoading",
          () => t.ClerkLoading,
          "MultisessionAppSupport",
          () => t.MultisessionAppSupport,
          "RedirectToCreateOrganization",
          () => t.RedirectToCreateOrganization,
          "RedirectToOrganizationProfile",
          () => t.RedirectToOrganizationProfile,
          "RedirectToSignIn",
          () => t.RedirectToSignIn,
          "RedirectToSignUp",
          () => t.RedirectToSignUp,
          "RedirectToTasks",
          () => t.RedirectToTasks,
          "RedirectToUserProfile",
          () => t.RedirectToUserProfile,
          "Show",
          () => t.Show,
          "UNSAFE_PortalProvider",
          () => r.UNSAFE_PortalProvider,
        ],
        25415
      );
  },
  68930,
  (e) => {
    "use strict";
    e.i(72751);
    var t = e.i(75635),
      r = e.i(93755);
    e.i(34077), e.i(87822);
    var n = e.i(26026),
      n = n,
      i = n,
      o = e.i(8796),
      o = o,
      a = n,
      s = n,
      l = n,
      u = n,
      c = n,
      d = n,
      i = n,
      o = o,
      a = n,
      s = n,
      l = n,
      u = n,
      c = n,
      d = n;
    e.s([], 82424), e.i(82424);
    var i = n,
      o = o,
      a = n,
      s = n,
      l = n,
      u = n,
      c = n,
      d = n;
    e.s(
      [
        "EmailLinkErrorCode",
        () => c._,
        "EmailLinkErrorCodeStatus",
        () => d.v,
        "isClerkAPIResponseError",
        () => i.C,
        "isClerkRuntimeError",
        () => o.n,
        "isEmailLinkError",
        () => a.a,
        "isKnownError",
        () => s.o,
        "isMetamaskError",
        () => l.s,
        "isReverificationCancelledError",
        () => u.d,
        "useAuth",
        () => t.useAuth,
        "useClerk",
        () => r.useClerk,
        "useEmailLink",
        () => t.useEmailLink,
        "useOrganization",
        () => r.useOrganization,
        "useOrganizationCreationDefaults",
        () => r.useOrganizationCreationDefaults,
        "useOrganizationList",
        () => r.useOrganizationList,
        "useReverification",
        () => r.useReverification,
        "useSession",
        () => r.useSession,
        "useSessionList",
        () => r.useSessionList,
        "useSignIn",
        () => t.useSignIn,
        "useSignUp",
        () => t.useSignUp,
        "useUser",
        () => r.useUser,
        "useWaitlist",
        () => t.useWaitlist,
      ],
      68930
    );
  },
  19152,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "BailoutToCSR", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(92027);
    function i({ reason: e, children: t }) {
      if ("u" < typeof window)
        throw Object.defineProperty(
          new n.BailoutToCSRError(e),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return t;
    }
  },
  22353,
  (e, t, r) => {
    "use strict";
    function n(e) {
      return e
        .split("/")
        .map((e) => encodeURIComponent(e))
        .join("/");
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "encodeURIPath", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  19617,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "PreloadChunks", {
        enumerable: !0,
        get: function () {
          return l;
        },
      });
    let n = e.r(76809),
      i = e.r(93739),
      o = e.r(2095),
      a = e.r(22353),
      s = e.r(44722);
    function l({ moduleIds: e }) {
      if ("u" > typeof window) return null;
      let t = o.workAsyncStorage.getStore();
      if (void 0 === t) return null;
      let r = [];
      if (t.reactLoadableManifest && e) {
        let n = t.reactLoadableManifest;
        for (let t of e) {
          if (!n[t]) continue;
          let e = n[t].files;
          r.push(...e);
        }
      }
      if (0 === r.length) return null;
      let l = (0, s.getDeploymentIdQueryOrEmptyString)();
      return (0, n.jsx)(n.Fragment, {
        children: r.map((e) => {
          let r = `${t.assetPrefix}/_next/${(0, a.encodeURIPath)(e)}${l}`;
          return e.endsWith(".css")
            ? (0, n.jsx)(
                "link",
                {
                  precedence: "dynamic",
                  href: r,
                  rel: "stylesheet",
                  as: "style",
                  nonce: t.nonce,
                },
                e
              )
            : ((0, i.preload)(r, {
                as: "script",
                fetchPriority: "low",
                nonce: t.nonce,
              }),
              null);
        }),
      });
    }
  },
  90424,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return u;
        },
      });
    let n = e.r(76809),
      i = e.r(65773),
      o = e.r(19152),
      a = e.r(19617);
    function s(e) {
      return { default: e && "default" in e ? e.default : e };
    }
    let l = {
        loader: () => Promise.resolve(s(() => null)),
        loading: null,
        ssr: !0,
      },
      u = function (e) {
        let t = { ...l, ...e },
          r = (0, i.lazy)(() => t.loader().then(s)),
          u = t.loading;
        function c(e) {
          let s = u
              ? (0, n.jsx)(u, { isLoading: !0, pastDelay: !0, error: null })
              : null,
            l = !t.ssr || !!t.loading,
            c = l ? i.Suspense : i.Fragment,
            d = t.ssr
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    "u" < typeof window
                      ? (0, n.jsx)(a.PreloadChunks, { moduleIds: t.modules })
                      : null,
                    (0, n.jsx)(r, { ...e }),
                  ],
                })
              : (0, n.jsx)(o.BailoutToCSR, {
                  reason: "next/dynamic",
                  children: (0, n.jsx)(r, { ...e }),
                });
          return (0, n.jsx)(c, { ...(l ? { fallback: s } : {}), children: d });
        }
        return (c.displayName = "LoadableComponent"), c;
      };
  },
  5686,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(81258)._(e.r(90424));
    function i(e, t) {
      let r = {};
      "function" == typeof e && (r.loader = e);
      let i = { ...r, ...t };
      return (0, n.default)({ ...i, modules: i.loadableGenerated?.modules });
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  87927,
  (e) => {
    "use strict";
    var t = e.i(89995),
      r = e.i(93755),
      n = e.i(5686),
      i = e.i(55280),
      o = e.i(65773);
    let a =
        "u" > typeof window ? o.default.useLayoutEffect : o.default.useEffect,
      s = o.default.createContext(void 0);
    s.displayName = "ClerkNextOptionsCtx";
    let l = () => {
        let e = o.default.useContext(s);
        return null == e ? void 0 : e.value;
      },
      u = (e) => {
        let { children: t, options: r } = e;
        return o.default.createElement(s.Provider, { value: { value: r } }, t);
      };
    var c = e.i(79933),
      d = e.i(73891);
    e.i(59330);
    var f = e.i(28512),
      h = e.i(5695);
    let p = (e) => {
      var t;
      return {
        ...e,
        publishableKey:
          e.publishableKey || "pk_live_Y2xlcmsuY2hyaXNuY2xlYW4uY29tJA",
        __internal_clerkJSUrl:
          e.__internal_clerkJSUrl || d.default.env.NEXT_PUBLIC_CLERK_JS_URL,
        __internal_clerkJSVersion:
          e.__internal_clerkJSVersion ||
          d.default.env.NEXT_PUBLIC_CLERK_JS_VERSION,
        __internal_clerkUIUrl:
          e.__internal_clerkUIUrl || d.default.env.NEXT_PUBLIC_CLERK_UI_URL,
        __internal_clerkUIVersion:
          e.__internal_clerkUIVersion ||
          d.default.env.NEXT_PUBLIC_CLERK_UI_VERSION,
        prefetchUI: (function (e) {
          if (
            !1 === e ||
            "false" === d.default.env.NEXT_PUBLIC_CLERK_PREFETCH_UI
          )
            return !1;
        })(e.prefetchUI),
        proxyUrl: e.proxyUrl || d.default.env.NEXT_PUBLIC_CLERK_PROXY_URL || "",
        domain: e.domain || d.default.env.NEXT_PUBLIC_CLERK_DOMAIN || "",
        isSatellite:
          e.isSatellite ||
          (0, f.isTruthy)(d.default.env.NEXT_PUBLIC_CLERK_IS_SATELLITE),
        signInUrl: e.signInUrl || "/sign-in",
        signUpUrl:
          e.signUpUrl || d.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "",
        signInForceRedirectUrl:
          e.signInForceRedirectUrl ||
          d.default.env.NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL ||
          "",
        signUpForceRedirectUrl:
          e.signUpForceRedirectUrl ||
          d.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL ||
          "",
        signInFallbackRedirectUrl:
          e.signInFallbackRedirectUrl ||
          d.default.env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL ||
          "",
        signUpFallbackRedirectUrl:
          e.signUpFallbackRedirectUrl ||
          d.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL ||
          "",
        newSubscriptionRedirectUrl:
          e.newSubscriptionRedirectUrl ||
          d.default.env.NEXT_PUBLIC_CLERK_CHECKOUT_CONTINUE_URL ||
          "",
        telemetry:
          null != (t = e.telemetry)
            ? t
            : {
                disabled: (0, f.isTruthy)(
                  d.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED
                ),
                debug: (0, f.isTruthy)(
                  d.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DEBUG
                ),
              },
        sdkMetadata: h.SDK_METADATA,
        unsafe_disableDevelopmentModeConsoleWarning: (0, f.isTruthy)(
          d.default.env
            .NEXT_PUBLIC_CLERK_UNSAFE_DISABLE_DEVELOPMENT_MODE_CONSOLE_WARNING
        ),
      };
    };
    e.i(78688);
    var g = e.i(57222),
      g = g,
      m = e.i(64340);
    let v = () => {
      var e, t;
      let n = (0, r.useClerk)(),
        { pagesRouter: i } = (0, m.usePagesRouter)();
      return (
        null == (t = n.telemetry) ||
          t.record(
            (0, g.i)({
              router: i ? "pages" : "app",
              ...((
                null == (e = null == globalThis ? void 0 : globalThis.next)
                  ? void 0
                  : e.version
              )
                ? { nextjsVersion: globalThis.next.version }
                : {}),
            })
          ),
        null
      );
    };
    var _ = e.i(71944);
    let y = (0, _.createServerReference)(
      "002da2f7aba84c8aef6ba8104578b9cdb5e3081c00",
      _.callServer,
      void 0,
      _.findSourceMapURL,
      "invalidateCacheAction"
    );
    e.i(72751);
    var E = e.i(91737);
    function C(e) {
      let {
          publishableKey: t,
          __internal_clerkJSUrl: r,
          __internal_clerkJSVersion: n,
          __internal_clerkUIUrl: i,
          __internal_clerkUIVersion: a,
          nonce: s,
          domain: l,
          proxyUrl: u,
          prefetchUI: c,
        } = e,
        d = {
          publishableKey: t,
          __internal_clerkJSUrl: r,
          __internal_clerkJSVersion: n,
          __internal_clerkUIUrl: i,
          __internal_clerkUIVersion: a,
          nonce: s,
          domain: l,
          proxyUrl: u,
        };
      return o.default.createElement(
        o.default.Fragment,
        null,
        o.default.createElement("script", {
          src: (0, E.clerkJSScriptUrl)(d),
          "data-clerk-js-script": !0,
          async: !0,
          crossOrigin: "anonymous",
          ...(0, E.buildClerkJSScriptAttributes)(d),
        }),
        !1 !== c &&
          o.default.createElement("link", {
            rel: "preload",
            href: (0, E.clerkUIScriptUrl)(d),
            as: "script",
            crossOrigin: "anonymous",
            nonce: s,
          })
      );
    }
    function b() {
      let {
          publishableKey: e,
          __internal_clerkJSUrl: t,
          __internal_clerkJSVersion: n,
          __internal_clerkUIUrl: i,
          __internal_clerkUIVersion: a,
          nonce: s,
          prefetchUI: u,
        } = l(),
        { domain: c, proxyUrl: d } = (0, r.useClerk)();
      return e
        ? o.default.createElement(C, {
            publishableKey: e,
            __internal_clerkJSUrl: t,
            __internal_clerkJSVersion: n,
            __internal_clerkUIUrl: i,
            __internal_clerkUIVersion: a,
            nonce: s,
            domain: c,
            proxyUrl: d,
            prefetchUI: u,
          })
        : null;
    }
    let S = (e) => {
        var t;
        return (
          null != window.__clerk_internal_navigations ||
            (window.__clerk_internal_navigations = {}),
          null != (t = window.__clerk_internal_navigations)[e] || (t[e] = {}),
          window.__clerk_internal_navigations[e]
        );
      },
      T = (e) => {
        let { windowNav: t, routerNav: r, name: n } = e,
          [i, a] = (0, o.useTransition)();
        t &&
          (S(n).fun = (e, i) => {
            var o, s;
            let l = S(n);
            return (null !=
            (s = null == (o = l.promisesBuffer) ? void 0 : o.length)
              ? s
              : 0) > 0 && l.pendingDestination === e
              ? new Promise((e) => {
                  null != l.promisesBuffer || (l.promisesBuffer = []),
                    l.promisesBuffer.push(e);
                })
              : ((l.pendingDestination = e),
                new Promise((n) => {
                  null != l.promisesBuffer || (l.promisesBuffer = []),
                    l.promisesBuffer.push(n),
                    a(() => {
                      var n;
                      (null == (n = null == i ? void 0 : i.__internal_metadata)
                        ? void 0
                        : n.navigationType) === "internal"
                        ? t(null, "", e)
                        : r(e);
                    });
                }));
          });
        let s = () => {
          var e;
          let t = S(n);
          null == (e = t.promisesBuffer) || e.forEach((e) => e()),
            (t.promisesBuffer = []),
            (t.pendingDestination = void 0);
        };
        return (
          (0, o.useEffect)(() => (s(), s), []),
          (0, o.useEffect)(() => {
            i || s();
          }, [i]),
          (0, o.useCallback)((e, t) => S(n).fun(e, t), [])
        );
      },
      w = (0, n.default)(() =>
        e.A(13796).then((e) => e.KeylessCreatorOrReader)
      ),
      R = (e) => {
        let r,
          n,
          {
            __internal_invokeMiddlewareOnAuthStateChange: s = !0,
            __internal_scriptsSlot: l,
            children: c,
          } = e,
          d = (0, i.useRouter)(),
          f =
            ((r = (0, i.useRouter)()),
            T({
              windowNav:
                "u" > typeof window
                  ? window.history.pushState.bind(window.history)
                  : void 0,
              routerNav: r.push.bind(r),
              name: "push",
            })),
          h =
            ((n = (0, i.useRouter)()),
            T({
              windowNav:
                "u" > typeof window
                  ? window.history.replaceState.bind(window.history)
                  : void 0,
              routerNav: n.replace.bind(n),
              name: "replace",
            }));
        a(() => {
          (window.__internal_onBeforeSetActive = (e) =>
            new Promise((t) => {
              var r;
              let n =
                (null == (r = null == window ? void 0 : window.next)
                  ? void 0
                  : r.version) || "";
              (n.startsWith("15") || n.startsWith("16")) && "sign-out" === e
                ? t()
                : y().then(() => t());
            })),
            (window.__internal_onAfterSetActive = () => {
              if (s) return d.refresh();
            });
        }, []);
        let g = p({ ...e, routerPush: f, routerReplace: h });
        return o.default.createElement(
          u,
          { options: g },
          o.default.createElement(
            t.InternalClerkProvider,
            { ...g },
            o.default.createElement(v, null),
            null != l ? l : o.default.createElement(b, null),
            c
          )
        );
      },
      k=(props)=>props.children||null;let { children: t, disableKeyless: n = !1, ...i } = e,
          a = p(i).publishableKey;
        return l()
          ? i.initialState
            ? o.default.createElement(
                r.InitialStateProvider,
                { initialState: i.initialState },
                t
              )
            : t
          : a || !c.canUseKeyless || n
          ? o.default.createElement(R, { ...i }, t)
          : o.default.createElement(
              w,
              null,
              o.default.createElement(R, { ...i }, t)
            );
      };
    e.s(["ClientClerkProvider", () => k], 87927);
  },
  89554,
  (e) => {
    "use strict";
    var t = e.i(76809),
      r = e.i(65773),
      n = (e, t, r, n, i, o, a, s) => {
        let l = document.documentElement,
          u = ["light", "dark"];
        function c(t) {
          var r;
          (Array.isArray(e) ? e : [e]).forEach((e) => {
            let r = "class" === e,
              n = r && o ? i.map((e) => o[e] || e) : i;
            r
              ? (l.classList.remove(...n),
                l.classList.add(o && o[t] ? o[t] : t))
              : l.setAttribute(e, t);
          }),
            (r = t),
            s && u.includes(r) && (l.style.colorScheme = r);
        }
        if (n) c(n);
        else
          try {
            let e = localStorage.getItem(t) || r,
              n =
                a && "system" === e
                  ? window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light"
                  : e;
            c(n);
          } catch (e) {}
      },
      i = ["light", "dark"],
      o = "(prefers-color-scheme: dark)",
      a = "u" < typeof window,
      s = r.createContext(void 0),
      l = (e) =>
        r.useContext(s)
          ? r.createElement(r.Fragment, null, e.children)
          : r.createElement(c, { ...e }),
      u = ["light", "dark"],
      c = ({
        forcedTheme: e,
        disableTransitionOnChange: t = !1,
        enableSystem: n = !0,
        enableColorScheme: a = !0,
        storageKey: l = "theme",
        themes: c = u,
        defaultTheme: g = n ? "system" : "light",
        attribute: m = "data-theme",
        value: v,
        children: _,
        nonce: y,
        scriptProps: E,
      }) => {
        let [C, b] = r.useState(() => f(l, g)),
          [S, T] = r.useState(() => ("system" === C ? p() : C)),
          w = v ? Object.values(v) : c,
          R = r.useCallback(
            (e) => {
              let r = e;
              if (!r) return;
              "system" === e && n && (r = p());
              let o = v ? v[r] : r,
                s = t ? h(y) : null,
                l = document.documentElement,
                u = (e) => {
                  "class" === e
                    ? (l.classList.remove(...w), o && l.classList.add(o))
                    : e.startsWith("data-") &&
                      (o ? l.setAttribute(e, o) : l.removeAttribute(e));
                };
              if ((Array.isArray(m) ? m.forEach(u) : u(m), a)) {
                let e = i.includes(g) ? g : null,
                  t = i.includes(r) ? r : e;
                l.style.colorScheme = t;
              }
              null == s || s();
            },
            [y]
          ),
          k = r.useCallback(
            (e) => {
              let t = "function" == typeof e ? e(C) : e;
              b(t);
              try {
                localStorage.setItem(l, t);
              } catch (e) {}
            },
            [C]
          ),
          P = r.useCallback(
            (t) => {
              T(p(t)), "system" === C && n && !e && R("system");
            },
            [C, e]
          );
        r.useEffect(() => {
          let e = window.matchMedia(o);
          return e.addListener(P), P(e), () => e.removeListener(P);
        }, [P]),
          r.useEffect(() => {
            let e = (e) => {
              e.key === l && (e.newValue ? b(e.newValue) : k(g));
            };
            return (
              window.addEventListener("storage", e),
              () => window.removeEventListener("storage", e)
            );
          }, [k]),
          r.useEffect(() => {
            R(null != e ? e : C);
          }, [e, C]);
        let U = r.useMemo(
          () => ({
            theme: C,
            setTheme: k,
            forcedTheme: e,
            resolvedTheme: "system" === C ? S : C,
            themes: n ? [...c, "system"] : c,
            systemTheme: n ? S : void 0,
          }),
          [C, k, e, S, n, c]
        );
        return r.createElement(
          s.Provider,
          { value: U },
          r.createElement(d, {
            forcedTheme: e,
            storageKey: l,
            attribute: m,
            enableSystem: n,
            enableColorScheme: a,
            defaultTheme: g,
            value: v,
            themes: c,
            nonce: y,
            scriptProps: E,
          }),
          _
        );
      },
      d = r.memo(
        ({
          forcedTheme: e,
          storageKey: t,
          attribute: i,
          enableSystem: o,
          enableColorScheme: a,
          defaultTheme: s,
          value: l,
          themes: u,
          nonce: c,
          scriptProps: d,
        }) => {
          let f = JSON.stringify([i, t, s, e, u, l, o, a]).slice(1, -1);
          return r.createElement("script", {
            ...d,
            suppressHydrationWarning: !0,
            nonce: "u" < typeof window ? c : "",
            dangerouslySetInnerHTML: { __html: `(${n.toString()})(${f})` },
          });
        }
      ),
      f = (e, t) => {
        let r;
        if (!a) {
          try {
            r = localStorage.getItem(e) || void 0;
          } catch (e) {}
          return r || t;
        }
      },
      h = (e) => {
        let t = document.createElement("style");
        return (
          e && t.setAttribute("nonce", e),
          t.appendChild(
            document.createTextNode(
              "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
            )
          ),
          document.head.appendChild(t),
          () => {
            window.getComputedStyle(document.body),
              setTimeout(() => {
                document.head.removeChild(t);
              }, 1);
          }
        );
      },
      p = (e) => (
        e || (e = window.matchMedia(o)), e.matches ? "dark" : "light"
      );
    function g({ children: e, ...r }) {
      return (0, t.jsx)(l, {
        attribute: "class",
        defaultTheme: "light",
        forcedTheme: "light",
        disableTransitionOnChange: !0,
        ...r,
        children: e,
      });
    }
    e.s(["ThemeProvider", () => g], 89554);
  },
  7482,
  (e) => {
    "use strict";
    var t = e.i(76809),
      r = e.i(65773),
      n = e.i(35259),
      i = e.i(35798),
      o,
      a,
      s,
      l,
      u,
      c,
      d,
      f,
      h,
      p,
      g,
      m,
      v,
      _,
      y,
      E = function () {
        return "u" > typeof window;
      },
      C = function () {
        return o || (E() && (o = window.gsap) && o.registerPlugin && o);
      },
      b = function (e) {
        return h.maxScroll(e || s);
      },
      S = function (e, t) {
        var r,
          n,
          i = e.parentNode || u,
          o = e.getBoundingClientRect(),
          a = i.getBoundingClientRect(),
          l = a.top - o.top,
          c = a.bottom - o.bottom,
          d = (Math.abs(l) > Math.abs(c) ? l : c) / (1 - t),
          f = -d * t;
        return (
          d > 0 &&
            ((n =
              0.5 == (r = a.height / (s.innerHeight + a.height))
                ? 2 * a.height
                : 2 *
                  Math.min(a.height, Math.abs((-d * r) / (2 * r - 1))) *
                  (t || 1)),
            (f += t ? -n * t : -n / 2),
            (d += n)),
          { change: d, offset: f }
        );
      },
      T = function (e) {
        var t = l.querySelector(".ScrollSmoother-wrapper");
        return (
          t ||
            ((t = l.createElement("div")).classList.add(
              "ScrollSmoother-wrapper"
            ),
            e.parentNode.insertBefore(t, e),
            t.appendChild(e)),
          t
        );
      },
      w = (function () {
        var e;
        function t(e) {
          var r = this;
          a ||
            t.register(o) ||
            console.warn("Please gsap.registerPlugin(ScrollSmoother)"),
            (e = this.vars = e || {}),
            p && p.kill(),
            (p = this),
            _(this);
          var n,
            i,
            E,
            C,
            w,
            R,
            k,
            P,
            U,
            L,
            I,
            N,
            x,
            O,
            A,
            B,
            M = e,
            j = M.smoothTouch,
            F = M.onUpdate,
            K = M.onStop,
            D = M.smooth,
            z = M.onFocusIn,
            X = M.normalizeScroll,
            W = M.wholePixels,
            V = this,
            H = e.effectsPrefix || "",
            J = h.getScrollFunc(s),
            Y =
              1 === h.isTouch
                ? !0 === j
                  ? 0.8
                  : parseFloat(j) || 0
                : 0 === D || !1 === D
                ? 0
                : parseFloat(D) || 0.8,
            G = (Y && +e.speed) || 1,
            $ = 0,
            q = 0,
            Q = 1,
            Z = m(0),
            ee = function () {
              return Z.update(-$);
            },
            et = { y: 0 },
            er = function () {
              return (n.style.overflow = "visible");
            },
            en = function (e) {
              e.update();
              var t = e.getTween();
              t && (t.pause(), (t._time = t._dur), (t._tTime = t._tDur)),
                (A = !1),
                e.animation.progress(e.progress, !0);
            },
            ei = function (e, r) {
              ((e !== $ && !L) || r) &&
                (W && (e = Math.round(e)),
                Y &&
                  ((n.style.transform =
                    "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                    e +
                    ", 0, 1)"),
                  (n._gsap.y = e + "px")),
                (q = e - $),
                ($ = e),
                h.isUpdating || t.isRefreshing || h.update());
            },
            eo = function (e) {
              return arguments.length
                ? (e < 0 && (e = 0),
                  (et.y = -e),
                  (A = !0),
                  L ? ($ = -e) : ei(-e),
                  h.isRefreshing ? C.update() : J(e / G),
                  this)
                : -$;
            },
            ea =
              "u" > typeof ResizeObserver &&
              !1 !== e.autoResize &&
              new ResizeObserver(function () {
                if (!h.isRefreshing) {
                  var e = b(i) * G;
                  e < -$ && eo(e), y.restart(!0);
                }
              }),
            es = function (e) {
              (i.scrollTop = 0),
                (e.target.contains && e.target.contains(i)) ||
                  (z && !1 === z(r, e)) ||
                  (h.isInViewport(e.target) ||
                    e.target === B ||
                    r.scrollTo(e.target, !1, "center center"),
                  (B = e.target));
            },
            el = function (e, t) {
              if (e < t.start) return e;
              var r = isNaN(t.ratio) ? 1 : t.ratio,
                n = t.end - t.start,
                i = e - t.start,
                o = t.offset || 0,
                a = t.pins || [],
                s = a.offset || 0,
                l =
                  (t._startClamp && t.start <= 0) || (t.pins && t.pins.offset)
                    ? 0
                    : t._endClamp && t.end === b()
                    ? 1
                    : 0.5;
              return (
                a.forEach(function (t) {
                  (n -= t.distance), t.nativeStart <= e && (i -= t.distance);
                }),
                s && (i *= (n - s / r) / n),
                e + (i - o * l) / r - i
              );
            },
            eu = function e(t, r, n) {
              n || (t.pins.length = t.pins.offset = 0);
              var i,
                a,
                s,
                l,
                u,
                c,
                d,
                f,
                h = t.pins,
                p = t.markers;
              for (d = 0; d < r.length; d++)
                if (
                  ((f = r[d]),
                  t.trigger &&
                    f.trigger &&
                    t !== f &&
                    (f.trigger === t.trigger ||
                      f.pinnedContainer === t.trigger ||
                      t.trigger.contains(f.trigger)) &&
                    ((u = f._startNative || f._startClamp || f.start),
                    (c = f._endNative || f._endClamp || f.end),
                    (s = el(u, t)),
                    (l = f.pin && c > 0 ? s + (c - u) : el(c, t)),
                    f.setPositions(
                      s,
                      l,
                      !0,
                      (f._startClamp ? Math.max(0, s) : s) - u
                    ),
                    f.markerStart &&
                      p.push(
                        o.quickSetter([f.markerStart, f.markerEnd], "y", "px")
                      ),
                    f.pin && f.end > 0 && !n))
                ) {
                  if (
                    ((i = f.end - f.start), (a = t._startClamp && f.start < 0))
                  ) {
                    if (t.start > 0) {
                      t.setPositions(0, t.end + (t._startNative - t.start), !0),
                        e(t, r);
                      return;
                    }
                    (i += f.start), (h.offset = -f.start);
                  }
                  h.push({
                    start: f.start,
                    nativeStart: u,
                    end: f.end,
                    distance: i,
                    trig: f,
                  }),
                    t.setPositions(t.start, t.end + (a ? -f.start : i), !0);
                }
            },
            ec = function (e, t) {
              w.forEach(function (r) {
                return eu(r, e, t);
              });
            },
            ed = function () {
              (u = l.documentElement),
                (c = l.body),
                er(),
                requestAnimationFrame(er),
                w &&
                  (h.getAll().forEach(function (e) {
                    (e._startNative = e.start), (e._endNative = e.end);
                  }),
                  w.forEach(function (e) {
                    var t = e._startClamp || e.start,
                      r = e.autoSpeed
                        ? Math.min(b(), e.end)
                        : t + Math.abs((e.end - t) / e.ratio),
                      n = r - e.end;
                    if ((t -= n / 2) > (r -= n / 2)) {
                      var i = t;
                      (t = r), (r = i);
                    }
                    e._startClamp && t < 0
                      ? ((n =
                          (r = e.ratio < 0 ? b() : e.end / e.ratio) - e.end),
                        (t = 0))
                      : (e.ratio < 0 || (e._endClamp && r >= b())) &&
                        ((r = b()),
                        (t =
                          e.ratio < 0 || e.ratio > 1
                            ? 0
                            : r - (r - e.start) / e.ratio),
                        (n = (r - t) * e.ratio - (e.end - e.start))),
                      (e.offset = n || 1e-4),
                      (e.pins.length = e.pins.offset = 0),
                      e.setPositions(t, r, !0);
                  }),
                  ec(h.sort())),
                Z.reset();
            },
            ef = function () {
              return h.addEventListener("refresh", ed);
            },
            eh = function () {
              return (
                w &&
                w.forEach(function (e) {
                  return e.vars.onRefresh(e);
                })
              );
            },
            ep = function () {
              return (
                w &&
                  w.forEach(function (e) {
                    return e.vars.onRefreshInit(e);
                  }),
                eh
              );
            },
            eg = function (e, t, r, n) {
              return function () {
                var i = "function" == typeof t ? t(r, n) : t;
                i ||
                  0 === i ||
                  (i = n.getAttribute("data-" + H + e) || +("speed" === e)),
                  n.setAttribute("data-" + H + e, i);
                var o = "clamp(" === (i + "").substr(0, 6);
                return { clamp: o, value: o ? i.substr(6, i.length - 7) : i };
              };
            },
            em = function (e, t, r, n, a) {
              a = ("function" == typeof a ? a(n, e) : a) || 0;
              var s,
                l,
                u,
                c,
                d,
                p,
                m = eg("speed", t, n, e),
                v = eg("lag", r, n, e),
                _ = o.getProperty(e, "y"),
                y = e._gsap,
                E = [],
                C = function () {
                  (t = m()),
                    (r = parseFloat(v().value)),
                    (s = parseFloat(t.value) || 1),
                    (d =
                      (u = "auto" === t.value) ||
                      (l && l._startClamp && l.start <= 0) ||
                      E.offset
                        ? 0
                        : l && l._endClamp && l.end === b()
                        ? 1
                        : 0.5),
                    c && c.kill(),
                    (c =
                      r &&
                      o.to(e, {
                        ease: g,
                        overwrite: !1,
                        y: "+=0",
                        duration: r,
                      })),
                    l && ((l.ratio = s), (l.autoSpeed = u));
                },
                T = function () {
                  (y.y = _ + "px"), y.renderTransform(1), C();
                },
                R = [],
                k = 0,
                P = function (t) {
                  if (u) {
                    T();
                    var r = S(e, f(0, 1, -t.start / (t.end - t.start)));
                    (k = r.change), (p = r.offset);
                  } else
                    (p = E.offset || 0), (k = (t.end - t.start - p) * (1 - s));
                  E.forEach(function (e) {
                    return (k -= e.distance * (1 - s));
                  }),
                    (t.offset = k || 0.001),
                    t.vars.onUpdate(t),
                    c && c.progress(1);
                };
              return (
                C(),
                (1 !== s || u || c) &&
                  ((l = h.create({
                    trigger: u ? e.parentNode : e,
                    start: function () {
                      return t.clamp
                        ? "clamp(top bottom+=" + a + ")"
                        : "top bottom+=" + a;
                    },
                    end: function () {
                      return t.value < 0
                        ? "max"
                        : t.clamp
                        ? "clamp(bottom top-=" + a + ")"
                        : "bottom top-=" + a;
                    },
                    scroller: i,
                    scrub: !0,
                    refreshPriority: -999,
                    onRefreshInit: T,
                    onRefresh: P,
                    onKill: function (e) {
                      var t = w.indexOf(e);
                      t >= 0 && w.splice(t, 1), T();
                    },
                    onUpdate: function (e) {
                      var t,
                        r,
                        n,
                        i = _ + k * (e.progress - d),
                        a = E.length,
                        s = 0;
                      if (e.offset) {
                        if (a) {
                          for (r = -$, n = e.end; a--; ) {
                            if (
                              (t = E[a]).trig.isActive ||
                              (r >= t.start && r <= t.end)
                            ) {
                              c &&
                                ((t.trig.progress +=
                                  t.trig.direction < 0 ? 0.001 : -0.001),
                                t.trig.update(0, 0, 1),
                                c.resetTo("y", parseFloat(y.y), -q, !0),
                                Q && c.progress(1));
                              return;
                            }
                            r > t.end && (s += t.distance), (n -= t.distance);
                          }
                          i =
                            _ +
                            s +
                            k *
                              ((o.utils.clamp(e.start, e.end, r) -
                                e.start -
                                s) /
                                (n - e.start) -
                                d);
                        }
                        R.length &&
                          !u &&
                          R.forEach(function (e) {
                            return e(i - s);
                          }),
                          (i = Math.round(1e5 * (i + p)) / 1e5 || 0),
                          c
                            ? (c.resetTo("y", i, -q, !0), Q && c.progress(1))
                            : ((y.y = i + "px"), y.renderTransform(1));
                      }
                    },
                  })),
                  P(l),
                  (o.core.getCache(l.trigger).stRevert = ep),
                  (l.startY = _),
                  (l.pins = E),
                  (l.markers = R),
                  (l.ratio = s),
                  (l.autoSpeed = u),
                  (e.style.willChange = "transform")),
                l
              );
            };
          function ev() {
            return (
              (E = n.clientHeight),
              (n.style.overflow = "visible"),
              (c.style.height = s.innerHeight + (E - s.innerHeight) / G + "px"),
              E - s.innerHeight
            );
          }
          ef(),
            h.addEventListener("killAll", ef),
            o.delayedCall(0.5, function () {
              return (Q = 0);
            }),
            (this.scrollTop = eo),
            (this.scrollTo = function (e, t, n) {
              var i = o.utils.clamp(
                0,
                b(),
                isNaN(e) ? r.offset(e, n, !!t && !L) : +e
              );
              t
                ? L
                  ? o.to(r, {
                      duration: Y,
                      scrollTop: i,
                      overwrite: "auto",
                      ease: g,
                    })
                  : J(i)
                : eo(i);
            }),
            (this.offset = function (e, t, r) {
              var n,
                i = (e = d(e)[0]).style.cssText,
                a = h.create({ trigger: e, start: t || "top top" });
              return (
                w && (Q ? h.refresh() : ec([a], !0)),
                (n = a.start / (r ? G : 1)),
                a.kill(!1),
                (e.style.cssText = i),
                (o.core.getCache(e).uncache = 1),
                n
              );
            }),
            (this.content = function (e) {
              if (arguments.length) {
                var t =
                  d(e || "#smooth-content")[0] ||
                  console.warn(
                    "ScrollSmoother needs a valid content element."
                  ) ||
                  c.children[0];
                return (
                  t !== n &&
                    ((U = (n = t).getAttribute("style") || ""),
                    ea && ea.observe(n),
                    o.set(n, {
                      overflow: "visible",
                      width: "100%",
                      boxSizing: "border-box",
                      y: "+=0",
                    }),
                    Y || o.set(n, { clearProps: "transform" })),
                  this
                );
              }
              return n;
            }),
            (this.wrapper = function (e) {
              return arguments.length
                ? ((P =
                    (i = d(e || "#smooth-wrapper")[0] || T(n)).getAttribute(
                      "style"
                    ) || ""),
                  ev(),
                  o.set(
                    i,
                    Y
                      ? {
                          overflow: "hidden",
                          position: "fixed",
                          height: "100%",
                          width: "100%",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                        }
                      : {
                          overflow: "visible",
                          position: "relative",
                          width: "100%",
                          height: "auto",
                          top: "auto",
                          bottom: "auto",
                          left: "auto",
                          right: "auto",
                        }
                  ),
                  this)
                : i;
            }),
            (this.effects = function (e, t) {
              if ((w || (w = []), !e)) return w.slice(0);
              (e = d(e)).forEach(function (e) {
                for (var t = w.length; t--; ) w[t].trigger === e && w[t].kill();
              });
              var r,
                n,
                i,
                o = (t = t || {}),
                a = o.speed,
                s = o.lag,
                l = o.effectsPadding,
                u = [];
              for (n = 0; n < e.length; n++)
                (i = em(e[n], a, s, n, l)) && u.push(i);
              return (
                (r = w).push.apply(r, u), !1 !== t.refresh && h.refresh(), u
              );
            }),
            (this.sections = function (e, t) {
              if ((R || (R = []), !e)) return R.slice(0);
              var r,
                n = d(e).map(function (e) {
                  return h.create({
                    trigger: e,
                    start: "top 120%",
                    end: "bottom -20%",
                    onToggle: function (t) {
                      (e.style.opacity = t.isActive ? "1" : "0"),
                        (e.style.pointerEvents = t.isActive ? "all" : "none");
                    },
                  });
                });
              return (
                t && t.add ? (r = R).push.apply(r, n) : (R = n.slice(0)), n
              );
            }),
            this.content(e.content),
            this.wrapper(e.wrapper),
            (this.render = function (e) {
              return ei(e || 0 === e ? e : $);
            }),
            (this.getVelocity = function () {
              return Z.getVelocity(-$);
            }),
            h.scrollerProxy(i, {
              scrollTop: eo,
              scrollHeight: function () {
                return ev() && c.scrollHeight;
              },
              fixedMarkers: !1 !== e.fixedMarkers && !!Y,
              content: n,
              getBoundingClientRect: function () {
                return {
                  top: 0,
                  left: 0,
                  width: s.innerWidth,
                  height: s.innerHeight,
                };
              },
            }),
            h.defaults({ scroller: i });
          var e_ = h.getAll().filter(function (e) {
            return e.scroller === s || e.scroller === i;
          });
          e_.forEach(function (e) {
            return e.revert(!0, !0);
          }),
            (C = h.create({
              animation: o.fromTo(
                et,
                {
                  y: function () {
                    return (O = 0), 0;
                  },
                },
                {
                  y: function () {
                    return (O = 1), -ev();
                  },
                  immediateRender: !1,
                  ease: "none",
                  data: "ScrollSmoother",
                  duration: 100,
                  onUpdate: function () {
                    if (O) {
                      var e = A;
                      e && (en(C), (et.y = $)),
                        ei(et.y, e),
                        ee(),
                        F && !L && F(V);
                    }
                  },
                }
              ),
              onRefreshInit: function (e) {
                if (!t.isRefreshing) {
                  if (((t.isRefreshing = !0), w)) {
                    var r = h.getAll().filter(function (e) {
                      return !!e.pin;
                    });
                    w.forEach(function (e) {
                      e.vars.pinnedContainer ||
                        r.forEach(function (t) {
                          if (t.pin.contains(e.trigger)) {
                            var r = e.vars;
                            (r.pinnedContainer = t.pin),
                              (e.vars = null),
                              e.init(r, e.animation);
                          }
                        });
                    });
                  }
                  var n = e.getTween();
                  (x = n && n._end > n._dp._time),
                    (N = $),
                    (et.y = 0),
                    Y &&
                      (1 === h.isTouch && (i.style.position = "absolute"),
                      (i.scrollTop = 0),
                      1 === h.isTouch && (i.style.position = "fixed"));
                }
              },
              onRefresh: function (e) {
                e.animation.invalidate(),
                  (et.y = 0),
                  e.setPositions(e.start, ev() / G),
                  x || en(e),
                  (et.y = -J() * G),
                  ei(et.y),
                  Q ||
                    (x && (A = !1),
                    e.animation.progress(
                      o.utils.clamp(0, 1, -(N / G / e.end))
                    )),
                  x && ((e.progress -= 0.001), e.update()),
                  (t.isRefreshing = !1);
              },
              id: "ScrollSmoother",
              scroller: s,
              invalidateOnRefresh: !0,
              start: 0,
              refreshPriority: -9999,
              end: function () {
                return ev() / G;
              },
              onScrubComplete: function () {
                Z.reset(), K && K(r);
              },
              scrub: Y || !0,
            })),
            (this.smooth = function (t) {
              return (
                arguments.length &&
                  ((G = ((Y = t || 0) && +e.speed) || 1), C.scrubDuration(t)),
                C.getTween() ? C.getTween().duration() : 0
              );
            }),
            C.getTween() && (C.getTween().vars.ease = e.ease || g),
            (this.scrollTrigger = C),
            e.effects &&
              this.effects(
                !0 === e.effects
                  ? "[data-" + H + "speed], [data-" + H + "lag]"
                  : e.effects,
                { effectsPadding: e.effectsPadding, refresh: !1 }
              ),
            e.sections &&
              this.sections(!0 === e.sections ? "[data-section]" : e.sections),
            e_.forEach(function (e) {
              (e.vars.scroller = i),
                e.revert(!1, !0),
                e.init(e.vars, e.animation);
            }),
            (this.paused = function (e, t) {
              return arguments.length
                ? (!!L !== e &&
                    (e
                      ? (C.getTween() && C.getTween().pause(),
                        J(-$ / G),
                        Z.reset(),
                        (I = h.normalizeScroll()) && I.disable(),
                        ((L = h.observe({
                          preventDefault: !0,
                          type: "wheel,touch,scroll",
                          debounce: !1,
                          allowClicks: !0,
                          onChangeY: function () {
                            return eo(-$);
                          },
                        })).nested = v(u, "wheel,touch,scroll", !0, !1 !== t)))
                      : (L.nested.kill(),
                        L.kill(),
                        (L = 0),
                        I && I.enable(),
                        (C.progress = (-$ / G - C.start) / (C.end - C.start)),
                        en(C))),
                  this)
                : !!L;
            }),
            (this.kill = this.revert =
              function () {
                r.paused(!1), en(C), C.kill();
                for (var e = (w || []).concat(R || []), t = e.length; t--; )
                  e[t].kill();
                h.scrollerProxy(i),
                  h.removeEventListener("killAll", ef),
                  h.removeEventListener("refresh", ed),
                  (i.style.cssText = P),
                  (n.style.cssText = U);
                var o = h.defaults({});
                o && o.scroller === i && h.defaults({ scroller: s }),
                  r.normalizer && h.normalizeScroll(!1),
                  clearInterval(k),
                  (p = null),
                  ea && ea.disconnect(),
                  c.style.removeProperty("height"),
                  s.removeEventListener("focusin", es);
              }),
            (this.refresh = function (e, t) {
              return C.refresh(e, t);
            }),
            X &&
              (this.normalizer = h.normalizeScroll(
                !0 === X ? { debounce: !0, content: !Y && n } : X
              )),
            h.config(e),
            "scrollBehavior" in s.getComputedStyle(c) &&
              o.set([c, u], { scrollBehavior: "auto" }),
            s.addEventListener("focusin", es),
            (k = setInterval(ee, 250)),
            "loading" === l.readyState ||
              requestAnimationFrame(function () {
                return h.refresh();
              });
        }
        return (
          (t.register = function (e) {
            return (
              !a &&
                ((o = e || C()),
                E() &&
                  window.document &&
                  ((s = window),
                  (u = (l = document).documentElement),
                  (c = l.body)),
                o) &&
                ((d = o.utils.toArray),
                (f = o.utils.clamp),
                (g = o.parseEase("expo")),
                (_ = o.core.context || function () {}),
                (h = o.core.globals().ScrollTrigger),
                o.core.globals("ScrollSmoother", t),
                c && h) &&
                ((y = o
                  .delayedCall(0.2, function () {
                    return h.isRefreshing || (p && p.refresh());
                  })
                  .pause()),
                (m = h.core._getVelocityProp),
                (v = h.core._inputObserver),
                (t.refresh = h.refresh),
                (a = 1)),
              a
            );
          }),
          (e = [
            {
              key: "progress",
              get: function () {
                return this.scrollTrigger
                  ? this.scrollTrigger.animation._time / 100
                  : 0;
              },
            },
          ]),
          (function (e, t) {
            for (var r = 0; r < t.length; r++) {
              var n = t[r];
              (n.enumerable = n.enumerable || !1),
                (n.configurable = !0),
                "value" in n && (n.writable = !0),
                Object.defineProperty(e, n.key, n);
            }
          })(t.prototype, e),
          t
        );
      })();
    function R({ children: e }) {
      let n = (0, r.useRef)(null),
        i = (0, r.useRef)(null),
        [o, a] = (0, r.useState)(!1),
        [s, l] = (0, r.useState)(!1);
      return ((0, r.useEffect)(() => {
        a(window.innerWidth < 768), l(!0);
      }, []),
      (0, r.useEffect)(() => {
        if (!s || o || !n.current || !i.current) return;
        let e = w.create({
          wrapper: n.current,
          content: i.current,
          smooth: 1.2,
          effects: !0,
        });
        return () => {
          e.kill();
        };
      }, [s, o]),
      s && o)
        ? (0, t.jsx)(t.Fragment, { children: e })
        : (0, t.jsx)("div", {
            id: "smooth-wrapper",
            ref: n,
            children: (0, t.jsx)("div", {
              id: "smooth-content",
              ref: i,
              children: e,
            }),
          });
    }
    (w.version = "3.14.2"),
      (w.create = function (e) {
        return p && e && p.content() === d(e.content)[0] ? p : new w(e);
      }),
      (w.get = function () {
        return p;
      }),
      C() && o.registerPlugin(w),
      n.default.registerPlugin(i.ScrollTrigger, w),
      e.s(["SmoothScroll", () => R], 7482);
  },
  59875,
  (e) => {
    "use strict";
    var t = e.i(55280),
      r = e.i(65773);
    function n() {
      let e = (0, t.usePathname)(),
        n = (0, r.useRef)("");
      return (
        (0, r.useEffect)(() => {
          if (
            e !== n.current &&
            ((n.current = e),
            !(e.startsWith("/dashboard") || e.startsWith("/sign-in")))
          )
            try {
              navigator.sendBeacon(
                "/api/analytics/track",
                JSON.stringify({ path: e })
              );
            } catch {
              (()=>Promise.resolve(new Response(JSON.stringify({success:true,message:"Demo mode"}),{status:200,headers:{"Content-Type":"application/json"}}))).call(this,{
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ path: e }),
                keepalive: !0,
              }).catch(() => {});
            }
        }, [e]),
        null
      );
    }
    e.s(["AnalyticsTracker", () => n]);
  },
]);
