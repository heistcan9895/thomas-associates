(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  75635,
  8796,
  26026,
  87822,
  57222,
  93755,
  22485,
  78688,
  40889,
  69545,
  24115,
  (e) => {
    "use strict";
    let t, r, n, i, a, s, o, l, u, c;
    function d(e) {
      return function (t) {
        let r = t ?? this;
        if (!r)
          throw TypeError(
            `${e.kind || e.name} type guard requires an error object`
          );
        return (
          (!!e.kind &&
            "object" == typeof r &&
            null !== r &&
            "constructor" in r &&
            r.constructor?.kind === e.kind) ||
          r instanceof e
        );
      };
    }
    var p,
      h,
      f,
      g = class e extends Error {
        static kind = "ClerkError";
        clerkError = !0;
        code;
        longMessage;
        docsUrl;
        cause;
        get name() {
          return this.constructor.name;
        }
        constructor(t) {
          super(
            new.target.formatMessage(
              new.target.kind,
              t.message,
              t.code,
              t.docsUrl
            ),
            { cause: t.cause }
          ),
            Object.setPrototypeOf(this, e.prototype),
            (this.code = t.code),
            (this.docsUrl = t.docsUrl),
            (this.longMessage = t.longMessage),
            (this.cause = t.cause);
        }
        toString() {
          return `[${this.name}]
Message:${this.message}`;
        }
        static formatMessage(e, t, r, n) {
          let i = "Clerk:",
            a = RegExp(i.replace(" ", "\\s*"), "i");
          return (
            (t = t.replace(a, "")),
            (t = `${i} ${t.trim()}

(code="${r}")

`),
            n &&
              (t += `

Docs: ${n}`),
            t
          );
        }
      };
    function m(e) {
      return (
        d(g)(e) ||
        (!!e &&
          "object" == typeof e &&
          "clerkError" in e &&
          !0 === e.clerkError)
      );
    }
    var y = class e extends g {
      static kind = "ClerkRuntimeError";
      clerkRuntimeError = !0;
      constructor(t, r) {
        super({ ...r, message: t }), Object.setPrototypeOf(this, e.prototype);
      }
    };
    let v = d(y);
    e.s(
      ["a", () => d, "i", () => m, "n", () => v, "r", () => g, "t", () => y],
      8796
    );
    var b = class {
      static kind = "ClerkAPIError";
      code;
      message;
      longMessage;
      meta;
      constructor(e) {
        const t = {
          code: e.code,
          message: e.message,
          longMessage: e.long_message,
          meta: {
            paramName: e.meta?.param_name,
            sessionId: e.meta?.session_id,
            emailAddresses: e.meta?.email_addresses,
            identifiers: e.meta?.identifiers,
            zxcvbn: e.meta?.zxcvbn,
            plan: e.meta?.plan,
            isPlanUpgradePossible: e.meta?.is_plan_upgrade_possible,
          },
        };
        (this.code = t.code),
          (this.message = t.message),
          (this.longMessage = t.longMessage),
          (this.meta = t.meta);
      }
    };
    let P = d(b);
    function k(e = []) {
      return e.length > 0 ? e.map((e) => new b(e)) : [];
    }
    function _(e) {
      return new b(e);
    }
    function E(e) {
      return {
        code: e?.code || "",
        message: e?.message || "",
        long_message: e?.longMessage,
        meta: {
          param_name: e?.meta?.paramName,
          session_id: e?.meta?.sessionId,
          email_addresses: e?.meta?.emailAddresses,
          identifiers: e?.meta?.identifiers,
          zxcvbn: e?.meta?.zxcvbn,
          plan: e?.meta?.plan,
          is_plan_upgrade_possible: e?.meta?.isPlanUpgradePossible,
        },
      };
    }
    var S = class e extends g {
      static kind = "ClerkAPIResponseError";
      status;
      clerkTraceId;
      retryAfter;
      errors;
      constructor(t, r) {
        const { data: n, status: i, clerkTraceId: a, retryAfter: s } = r;
        super({ ...r, message: t, code: "api_response_error" }),
          Object.setPrototypeOf(this, e.prototype),
          (this.status = i),
          (this.clerkTraceId = a),
          (this.retryAfter = s),
          (this.errors = (n || []).map((e) => new b(e)));
      }
      toString() {
        let e = `[${this.name}]
Message:${this.message}
Status:${this.status}
Serialized errors: ${this.errors.map((e) => JSON.stringify(e))}`;
        return (
          this.clerkTraceId &&
            (e += `
Clerk Trace ID: ${this.clerkTraceId}`),
          e
        );
      }
      static formatMessage(e, t, r, n) {
        return t;
      }
    };
    let w = d(S);
    var C = class e extends S {
        static kind = "MissingExpiredTokenError";
        static ERROR_CODE = "missing_expired_token";
        static STATUS = 422;
        static is(t) {
          return (
            w(t) &&
            t.status === e.STATUS &&
            t.errors.length > 0 &&
            t.errors[0].code === e.ERROR_CODE
          );
        }
      },
      R = class e extends y {
        static kind = "ClerkOfflineError";
        static ERROR_CODE = "clerk_offline";
        constructor(t) {
          super(t, { code: e.ERROR_CODE }),
            Object.setPrototypeOf(this, e.prototype);
        }
        static is(t) {
          return (
            null != t && (t instanceof e || (v(t) && t.code === e.ERROR_CODE))
          );
        }
      };
    let I = Object.freeze({
      InvalidProxyUrlErrorMessage:
        "The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",
      InvalidPublishableKeyErrorMessage:
        "The publishableKey passed to Clerk is invalid. You can get your Publishable key at https://dashboard.clerk.com/last-active?path=api-keys. (key={{key}})",
      MissingPublishableKeyErrorMessage:
        "Missing publishableKey. You can get your key at https://dashboard.clerk.com/last-active?path=api-keys.",
      MissingSecretKeyErrorMessage:
        "Missing secretKey. You can get your key at https://dashboard.clerk.com/last-active?path=api-keys.",
      MissingClerkProvider:
        "{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider",
    });
    function O({ packageName: e, customMessages: t }) {
      let r = e;
      function n(e, t) {
        if (!t) return `${r}: ${e}`;
        let n = e;
        for (let r of e.matchAll(/{{([a-zA-Z0-9-_]+)}}/g)) {
          let e = (t[r[1]] || "").toString();
          n = n.replace(`{{${r[1]}}}`, e);
        }
        return `${r}: ${n}`;
      }
      let i = { ...I, ...t };
      return {
        setPackageName({ packageName: e }) {
          return "string" == typeof e && (r = e), this;
        },
        setMessages({ customMessages: e }) {
          return Object.assign(i, e || {}), this;
        },
        throwInvalidPublishableKeyError(e) {
          throw Error(n(i.InvalidPublishableKeyErrorMessage, e));
        },
        throwInvalidProxyUrl(e) {
          throw Error(n(i.InvalidProxyUrlErrorMessage, e));
        },
        throwMissingPublishableKeyError() {
          throw Error(n(i.MissingPublishableKeyErrorMessage));
        },
        throwMissingSecretKeyError() {
          throw Error(n(i.MissingSecretKeyErrorMessage));
        },
        throwMissingClerkProviderError(e) {
          throw Error(n(i.MissingClerkProvider, e));
        },
        throw(e) {
          throw Error(n(e));
        },
      };
    }
    var z = class e extends Error {
      code;
      constructor(t) {
        super(t),
          (this.code = t),
          (this.name = "EmailLinkError"),
          Object.setPrototypeOf(this, e.prototype);
      }
    };
    let x = {
        Expired: "expired",
        Failed: "failed",
        ClientMismatch: "client_mismatch",
      },
      M = {
        Expired: "expired",
        Failed: "failed",
        ClientMismatch: "client_mismatch",
      };
    var T = class extends y {
      code;
      constructor(e, { code: t }) {
        super(e, { code: t }), (this.code = t);
      }
    };
    function L(e) {
      let t = e?.status;
      return e?.errors?.[0]?.code === "authentication_invalid" && 401 === t;
    }
    function F(e) {
      return [
        "captcha_invalid",
        "captcha_not_enabled",
        "captcha_missing_token",
      ].includes(e.errors[0].code);
    }
    function U(e) {
      let t = e?.status;
      return !!t && t >= 400 && t < 500;
    }
    function A(e) {
      return e?.status === 429;
    }
    function D(e) {
      let t = e?.status;
      return 401 === t || 422 === t;
    }
    function j(e) {
      return (`${e.message}${e.name}` || "")
        .toLowerCase()
        .replace(/\s+/g, "")
        .includes("networkerror");
    }
    function K(e) {
      return w(e) || Q(e) || v(e);
    }
    function N(e) {
      return v(e) && "reverification_cancelled" === e.code;
    }
    function Q(e) {
      return (
        "code" in e && [4001, 32602, 32603].includes(e.code) && "message" in e
      );
    }
    function q(e) {
      return w(e) && e.errors?.[0]?.code === "user_locked";
    }
    function $(e) {
      return w(e) && e.errors?.[0]?.code === "form_password_pwned";
    }
    function B(e) {
      return w(e) && e.errors?.[0]?.code === "form_password_compromised";
    }
    function W(e) {
      return "EmailLinkError" === e.name;
    }
    function V(e) {
      for (let [t, r] of Object.entries({
        isClerkAPIResponseError: w,
        isClerkRuntimeError: v,
      }))
        Object.assign(e, { [t]: r });
      return e;
    }
    e.s(
      [
        "C",
        () => w,
        "D",
        () => b,
        "E",
        () => k,
        "O",
        () => P,
        "S",
        () => S,
        "T",
        () => _,
        "_",
        () => x,
        "a",
        () => W,
        "b",
        () => R,
        "c",
        () => j,
        "d",
        () => N,
        "f",
        () => D,
        "g",
        () => z,
        "h",
        () => T,
        "i",
        () => F,
        "l",
        () => B,
        "m",
        () => q,
        "n",
        () => A,
        "o",
        () => K,
        "p",
        () => L,
        "r",
        () => U,
        "s",
        () => Q,
        "t",
        () => V,
        "u",
        () => $,
        "v",
        () => M,
        "w",
        () => E,
        "x",
        () => C,
        "y",
        () => O,
      ],
      26026
    ),
      e.s([], 87822),
      e.i(48031),
      e.i(97426),
      e.i(11510);
    var G = e.i(69787);
    let J = "reverification-error",
      Y = {
        strict_mfa: { afterMinutes: 10, level: "multi_factor" },
        strict: { afterMinutes: 10, level: "second_factor" },
        moderate: { afterMinutes: 60, level: "second_factor" },
        lax: { afterMinutes: 1440, level: "second_factor" },
      },
      H = new Set(["first_factor", "second_factor", "multi_factor"]),
      Z = new Set(["strict_mfa", "strict", "moderate", "lax"]),
      X = new Set(["o", "org", "organization"]),
      ee = new Set(["u", "user"]),
      et = (e, t) => {
        let { org: r, user: n } = er(e),
          [i, a] = t.split(":"),
          s = void 0 !== a,
          o = a || i;
        if (s && !X.has(i) && !ee.has(i)) throw Error(`Invalid scope: ${i}`);
        if (s) {
          if (X.has(i)) return r.includes(o);
          if (ee.has(i)) return n.includes(o);
        }
        return [...r, ...n].includes(o);
      },
      er = (e) => {
        let t = [],
          r = [];
        if (!e) return { org: t, user: r };
        let n = e.split(",");
        for (let e = 0; e < n.length; e++) {
          let i = n[e].trim(),
            a = i.indexOf(":");
          if (-1 === a)
            throw Error(`Invalid claim element (missing colon): ${i}`);
          let s = i.slice(0, a),
            o = i.slice(a + 1);
          "o" === s
            ? t.push(o)
            : "u" === s
            ? r.push(o)
            : ("ou" === s || "uo" === s) && (t.push(o), r.push(o));
        }
        return { org: t, user: r };
      },
      en = (e) => {
        let t, r;
        if (!e) return !1;
        let n = "string" == typeof e && Z.has(e),
          i =
            "object" == typeof e &&
            ((t = e.level), H.has(t)) &&
            "number" == typeof (r = e.afterMinutes) &&
            r > 0;
        return (
          (!!n || !!i) &&
          ((e) => ("string" == typeof e ? Y[e] : e)).bind(null, e)
        );
      },
      ei = (e, t, r) => (!e && r ? ea(r) : es(t)),
      ea = (e) => {
        let t = e.userId,
          r = e.user,
          n = e.sessionId,
          i = e.sessionStatus,
          a = e.sessionClaims;
        return {
          userId: t,
          user: r,
          sessionId: n,
          session: e.session,
          sessionStatus: i,
          sessionClaims: a,
          organization: e.organization,
          orgId: e.orgId,
          orgRole: e.orgRole,
          orgPermissions: e.orgPermissions,
          orgSlug: e.orgSlug,
          actor: e.actor,
          factorVerificationAge: e.factorVerificationAge,
        };
      },
      es = (e) => {
        let t = e.user ? e.user.id : e.user,
          r = e.user,
          n = e.session ? e.session.id : e.session,
          i = e.session,
          a = e.session?.status,
          s = e.session ? e.session.lastActiveToken?.jwt?.claims : null,
          o = e.session ? e.session.factorVerificationAge : null,
          l = i?.actor,
          u = e.organization,
          c = e.organization ? e.organization.id : e.organization,
          d = u?.slug,
          p = u
            ? r?.organizationMemberships?.find((e) => e.organization.id === c)
            : u,
          h = p ? p.permissions : p;
        return {
          userId: t,
          user: r,
          sessionId: n,
          session: i,
          sessionStatus: a,
          sessionClaims: s,
          organization: u,
          orgId: c,
          orgRole: p ? p.role : p,
          orgSlug: d,
          orgPermissions: h,
          actor: l,
          factorVerificationAge: o,
        };
      };
    e.i(46689);
    var eo = e.i(9152),
      el = e.i(73891),
      eu = class {
        #e;
        #t = 864e5;
        constructor(e) {
          this.#e = e;
        }
        isEventThrottled(e) {
          let t = Date.now(),
            r = this.#r(e),
            n = this.#e.getItem(r);
          return (!!n && !(t - n > this.#t)) || (this.#e.setItem(r, t), !1);
        }
        #r(e) {
          let { sk: t, pk: r, payload: n, ...i } = e,
            a = { ...n, ...i };
          return JSON.stringify(
            Object.keys({ ...n, ...i })
              .sort()
              .map((e) => a[e])
          );
        }
      },
      ec = class {
        #n = "clerk_telemetry_throttler";
        getItem(e) {
          return this.#i()[e];
        }
        setItem(e, t) {
          try {
            let r = this.#i();
            (r[e] = t), localStorage.setItem(this.#n, JSON.stringify(r));
          } catch (e) {
            e instanceof DOMException &&
              ("QuotaExceededError" === e.name ||
                "NS_ERROR_DOM_QUOTA_REACHED" === e.name) &&
              localStorage.length > 0 &&
              localStorage.removeItem(this.#n);
          }
        }
        removeItem(e) {
          try {
            let t = this.#i();
            delete t[e], localStorage.setItem(this.#n, JSON.stringify(t));
          } catch {}
        }
        #i() {
          try {
            let e = localStorage.getItem(this.#n);
            if (!e) return {};
            return JSON.parse(e);
          } catch {
            return {};
          }
        }
        static isSupported() {
          return "u" > typeof window && !!window.localStorage;
        }
      },
      ed = class {
        #e = new Map();
        #a = 1e4;
        getItem(e) {
          return this.#e.size > this.#a ? void this.#e.clear() : this.#e.get(e);
        }
        setItem(e, t) {
          this.#e.set(e, t);
        }
        removeItem(e) {
          this.#e.delete(e);
        }
      };
    let ep = new Set(["error", "warn", "info", "debug", "trace"]);
    var eh = class {
      #s;
      #o;
      #l = {};
      #u = [];
      #c = null;
      constructor(e) {
        (this.#s = {
          maxBufferSize: e.maxBufferSize ?? 5,
          samplingRate: e.samplingRate ?? 1,
          perEventSampling: e.perEventSampling ?? !0,
          disabled: e.disabled ?? !1,
          debug: e.debug ?? !1,
          endpoint: "https://clerk-telemetry.com",
        }),
          !e.clerkVersion && "u" < typeof window
            ? (this.#l.clerkVersion = "")
            : (this.#l.clerkVersion = e.clerkVersion ?? ""),
          (this.#l.sdk = e.sdk),
          (this.#l.sdkVersion = e.sdkVersion),
          (this.#l.publishableKey = e.publishableKey ?? "");
        const t = (0, G.u)(e.publishableKey);
        t && (this.#l.instanceType = t.instanceType),
          e.secretKey && (this.#l.secretKey = e.secretKey.substring(0, 16)),
          (this.#o = new eu(ec.isSupported() ? new ec() : new ed()));
      }
      get isEnabled() {
        return !(
          "development" !== this.#l.instanceType ||
          this.#s.disabled ||
          (void 0 !== el.default &&
            el.default.env &&
            (0, eo.o)(el.default.env.CLERK_TELEMETRY_DISABLED)) ||
          ("u" > typeof window && window?.navigator?.webdriver)
        );
      }
      get isDebug() {
        return (
          this.#s.debug ||
          (void 0 !== el.default &&
            el.default.env &&
            (0, eo.o)(el.default.env.CLERK_TELEMETRY_DEBUG))
        );
      }
      record(e) {
        try {
          let t = this.#d(e.event, e.payload);
          if ((this.#p(t.event, t), !this.#h(t, e.eventSamplingRate))) return;
          this.#u.push({ kind: "event", value: t }), this.#f();
        } catch (e) {
          console.error("[clerk/telemetry] Error recording telemetry event", e);
        }
      }
      recordLog(e) {
        try {
          if (!this.#g(e)) return;
          let t = "string" == typeof e?.level && ep.has(e.level),
            r = "string" == typeof e?.message && e.message.trim().length > 0,
            n = null,
            i = e?.timestamp;
          if ("number" == typeof i || "string" == typeof i) {
            let e = new Date(i);
            Number.isNaN(e.getTime()) || (n = e);
          }
          if (!t || !r || null === n) {
            this.isDebug &&
              "u" > typeof console &&
              console.warn(
                "[clerk/telemetry] Dropping invalid telemetry log entry",
                {
                  levelIsValid: t,
                  messageIsValid: r,
                  timestampIsValid: null !== n,
                }
              );
            return;
          }
          let a = this.#m(),
            s = {
              sdk: a.name,
              sdkv: a.version,
              cv: this.#l.clerkVersion ?? "",
              lvl: e.level,
              msg: e.message,
              ts: n.toISOString(),
              pk: this.#l.publishableKey || null,
              payload: this.#y(e.context),
            };
          this.#u.push({ kind: "log", value: s }), this.#f();
        } catch (e) {
          console.error(
            "[clerk/telemetry] Error recording telemetry log entry",
            e
          );
        }
      }
      #h(e, t) {
        return this.isEnabled && !this.isDebug && this.#v(e, t);
      }
      #g(e) {
        return !0;
      }
      #v(e, t) {
        let r = Math.random();
        return (
          !!(
            r <= this.#s.samplingRate &&
            (!1 === this.#s.perEventSampling || void 0 === t || r <= t)
          ) && !this.#o.isEventThrottled(e)
        );
      }
      #f() {
        if ("u" < typeof window) return void this.#b();
        if (this.#u.length >= this.#s.maxBufferSize) {
          this.#c &&
            ("u" > typeof cancelIdleCallback
              ? cancelIdleCallback(Number(this.#c))
              : clearTimeout(Number(this.#c))),
            this.#b();
          return;
        }
        this.#c ||
          ("requestIdleCallback" in window
            ? (this.#c = requestIdleCallback(() => {
                this.#b(), (this.#c = null);
              }))
            : (this.#c = setTimeout(() => {
                this.#b(), (this.#c = null);
              }, 0)));
      }
      #b() {
        let e = [...this.#u];
        if (((this.#u = []), (this.#c = null), 0 === e.length)) return;
        let t = e.filter((e) => "event" === e.kind).map((e) => e.value),
          r = e.filter((e) => "log" === e.kind).map((e) => e.value);
        t.length > 0 &&
          fetch(new URL("/v1/event", this.#s.endpoint), {
            headers: { "Content-Type": "application/json" },
            keepalive: !0,
            method: "POST",
            body: JSON.stringify({ events: t }),
          }).catch(() => void 0),
          r.length > 0 &&
            fetch(new URL("/v1/logs", this.#s.endpoint), {
              headers: { "Content-Type": "application/json" },
              keepalive: !0,
              method: "POST",
              body: JSON.stringify({ logs: r }),
            }).catch(() => void 0);
      }
      #p(e, t) {
        this.isDebug &&
          (void 0 !== console.groupCollapsed
            ? (console.groupCollapsed("[clerk/telemetry]", e),
              console.log(t),
              console.groupEnd())
            : console.log("[clerk/telemetry]", e, t));
      }
      #m() {
        let e = { name: this.#l.sdk, version: this.#l.sdkVersion };
        if ("u" > typeof window) {
          let t = window;
          if (t.Clerk) {
            let r = t.Clerk;
            if (
              "object" == typeof r &&
              null !== r &&
              "constructor" in r &&
              "function" == typeof r.constructor &&
              r.constructor.sdkMetadata
            ) {
              let { name: t, version: n } = r.constructor.sdkMetadata;
              void 0 !== t && (e.name = t), void 0 !== n && (e.version = n);
            }
          }
        }
        return e;
      }
      #d(e, t) {
        let r = this.#m();
        return {
          event: e,
          cv: this.#l.clerkVersion ?? "",
          it: this.#l.instanceType ?? "",
          sdk: r.name,
          sdkv: r.version,
          ...(this.#l.publishableKey ? { pk: this.#l.publishableKey } : {}),
          ...(this.#l.secretKey ? { sk: this.#l.secretKey } : {}),
          payload: t,
        };
      }
      #y(e) {
        if (null == e || "object" != typeof e) return null;
        try {
          let t = JSON.parse(JSON.stringify(e));
          if (t && "object" == typeof t && !Array.isArray(t)) return t;
          return null;
        } catch {
          return null;
        }
      }
    };
    let ef = "COMPONENT_MOUNTED",
      eg = new Set(["SignIn", "SignUp"]);
    function em(e) {
      return eg.has(e) ? 1 : 0.1;
    }
    function ey(e) {
      return function (t, r, n) {
        return {
          event: e,
          eventSamplingRate: e === ef ? em(t) : 0.1,
          payload: {
            component: t,
            appearanceProp: !!r?.appearance,
            theme: !!r?.appearance?.theme,
            elements: !!r?.appearance?.elements,
            variables: !!r?.appearance?.variables,
            ...n,
          },
        };
      };
    }
    function ev(e, t, r) {
      return ey(ef)(e, t, r);
    }
    function eb(e, t, r) {
      return ey("COMPONENT_OPENED")(e, t, r);
    }
    function eP(e, t = {}) {
      return {
        event: ef,
        eventSamplingRate: em(e),
        payload: { component: e, ...t },
      };
    }
    function ek(e, t) {
      return {
        event: "METHOD_CALLED",
        eventSamplingRate: 0.1,
        payload: { method: e, ...t },
      };
    }
    function e_(e) {
      return {
        event: "FRAMEWORK_METADATA",
        eventSamplingRate: 0.1,
        payload: e,
      };
    }
    let eE = "THEME_USAGE";
    function eS(e) {
      return {
        event: eE,
        eventSamplingRate: 1,
        payload: (function (e) {
          let t;
          if (!e || "object" != typeof e) return {};
          let r = e.theme;
          if (!r) return {};
          if (Array.isArray(r))
            for (let e of r) {
              let r = ew(e);
              if (r) {
                t = r;
                break;
              }
            }
          else t = ew(r);
          return { themeName: t };
        })(e),
      };
    }
    function ew(e) {
      return "string" == typeof e
        ? e
        : "object" == typeof e &&
          null !== e &&
          "name" in e &&
          "string" == typeof e.name
        ? e.name
        : void 0;
    }
    e.s(
      [
        "a",
        () => ek,
        "c",
        () => eb,
        "i",
        () => e_,
        "l",
        () => eh,
        "n",
        () => eE,
        "o",
        () => eP,
        "r",
        () => eS,
        "s",
        () => ev,
        "t",
        () => 1,
      ],
      57222
    );
    var eC = e.i(95343),
      eR = e.i(65773),
      eI = class {
        constructor() {
          (this.listeners = new Set()),
            (this.subscribe = this.subscribe.bind(this));
        }
        subscribe(e) {
          return (
            this.listeners.add(e),
            this.onSubscribe(),
            () => {
              this.listeners.delete(e), this.onUnsubscribe();
            }
          );
        }
        hasListeners() {
          return this.listeners.size > 0;
        }
        onSubscribe() {}
        onUnsubscribe() {}
      },
      eO = {
        setTimeout: (e, t) => setTimeout(e, t),
        clearTimeout: (e) => clearTimeout(e),
        setInterval: (e, t) => setInterval(e, t),
        clearInterval: (e) => clearInterval(e),
      },
      ez = new (class {
        #P = eO;
        #k = !1;
        setTimeoutProvider(e) {
          this.#P = e;
        }
        setTimeout(e, t) {
          return this.#P.setTimeout(e, t);
        }
        clearTimeout(e) {
          this.#P.clearTimeout(e);
        }
        setInterval(e, t) {
          return this.#P.setInterval(e, t);
        }
        clearInterval(e) {
          this.#P.clearInterval(e);
        }
      })(),
      ex = "u" < typeof window || "Deno" in globalThis;
    function eM() {}
    function eT(e) {
      return "number" == typeof e && e >= 0 && e !== 1 / 0;
    }
    function eL(e, t) {
      return "function" == typeof e ? e(t) : e;
    }
    function eF(e, t) {
      return "function" == typeof e ? e(t) : e;
    }
    var eU = Object.prototype.hasOwnProperty;
    function eA(e, t) {
      if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
      for (let r in e) if (e[r] !== t[r]) return !1;
      return !0;
    }
    function eD(e) {
      return Array.isArray(e) && e.length === Object.keys(e).length;
    }
    function ej(e) {
      if (!eK(e)) return !1;
      let t = e.constructor;
      if (void 0 === t) return !0;
      let r = t.prototype;
      return (
        !!eK(r) &&
        !!r.hasOwnProperty("isPrototypeOf") &&
        Object.getPrototypeOf(e) === Object.prototype
      );
    }
    function eK(e) {
      return "[object Object]" === Object.prototype.toString.call(e);
    }
    function eN(e, t, r) {
      return "function" == typeof r.structuralSharing
        ? r.structuralSharing(e, t)
        : !1 !== r.structuralSharing
        ? (function e(t, r) {
            if (t === r) return t;
            let n = eD(t) && eD(r);
            if (!n && !(ej(t) && ej(r))) return r;
            let i = (n ? t : Object.keys(t)).length,
              a = n ? r : Object.keys(r),
              s = a.length,
              o = n ? Array(s) : {},
              l = 0;
            for (let u = 0; u < s; u++) {
              let s = n ? u : a[u],
                c = t[s],
                d = r[s];
              if (c === d) {
                (o[s] = c), (n ? u < i : eU.call(t, s)) && l++;
                continue;
              }
              if (
                null === c ||
                null === d ||
                "object" != typeof c ||
                "object" != typeof d
              ) {
                o[s] = d;
                continue;
              }
              let p = e(c, d);
              (o[s] = p), p === c && l++;
            }
            return i === s && l === i ? t : o;
          })(e, t)
        : t;
    }
    function eQ(e, t, r = 0) {
      let n = [...e, t];
      return r && n.length > r ? n.slice(1) : n;
    }
    function eq(e, t, r = 0) {
      let n = [t, ...e];
      return r && n.length > r ? n.slice(0, -1) : n;
    }
    var e$ = Symbol(),
      eB = new (class extends eI {
        #_;
        #E;
        #S;
        constructor() {
          super(),
            (this.#S = (e) => {
              if (!ex && window.addEventListener) {
                let t = () => e();
                return (
                  window.addEventListener("visibilitychange", t, !1),
                  () => {
                    window.removeEventListener("visibilitychange", t);
                  }
                );
              }
            });
        }
        onSubscribe() {
          this.#E || this.setEventListener(this.#S);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#E?.(), (this.#E = void 0));
        }
        setEventListener(e) {
          (this.#S = e),
            this.#E?.(),
            (this.#E = e((e) => {
              "boolean" == typeof e ? this.setFocused(e) : this.onFocus();
            }));
        }
        setFocused(e) {
          this.#_ !== e && ((this.#_ = e), this.onFocus());
        }
        onFocus() {
          let e = this.isFocused();
          this.listeners.forEach((t) => {
            t(e);
          });
        }
        isFocused() {
          return "boolean" == typeof this.#_
            ? this.#_
            : globalThis.document?.visibilityState !== "hidden";
        }
      })(),
      eW =
        ((t = []),
        (r = 0),
        (n = (e) => {
          e();
        }),
        (i = (e) => {
          e();
        }),
        (a = function (e) {
          setTimeout(e, 0);
        }),
        {
          batch: (e) => {
            let s;
            r++;
            try {
              s = e();
            } finally {
              let e;
              --r ||
                ((e = t),
                (t = []),
                e.length &&
                  a(() => {
                    i(() => {
                      e.forEach((e) => {
                        n(e);
                      });
                    });
                  }));
            }
            return s;
          },
          batchCalls:
            (e) =>
            (...t) => {
              s(() => {
                e(...t);
              });
            },
          schedule: (s = (e) => {
            r
              ? t.push(e)
              : a(() => {
                  n(e);
                });
          }),
          setNotifyFunction: (e) => {
            n = e;
          },
          setBatchNotifyFunction: (e) => {
            i = e;
          },
          setScheduler: (e) => {
            a = e;
          },
        }),
      eV = new (class extends eI {
        #w = !0;
        #E;
        #S;
        constructor() {
          super(),
            (this.#S = (e) => {
              if (!ex && window.addEventListener) {
                let t = () => e(!0),
                  r = () => e(!1);
                return (
                  window.addEventListener("online", t, !1),
                  window.addEventListener("offline", r, !1),
                  () => {
                    window.removeEventListener("online", t),
                      window.removeEventListener("offline", r);
                  }
                );
              }
            });
        }
        onSubscribe() {
          this.#E || this.setEventListener(this.#S);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#E?.(), (this.#E = void 0));
        }
        setEventListener(e) {
          (this.#S = e), this.#E?.(), (this.#E = e(this.setOnline.bind(this)));
        }
        setOnline(e) {
          this.#w !== e &&
            ((this.#w = e),
            this.listeners.forEach((t) => {
              t(e);
            }));
        }
        isOnline() {
          return this.#w;
        }
      })();
    function eG() {
      let e,
        t,
        r = new Promise((r, n) => {
          (e = r), (t = n);
        });
      function n(e) {
        Object.assign(r, e), delete r.resolve, delete r.reject;
      }
      return (
        (r.status = "pending"),
        r.catch(() => {}),
        (r.resolve = (t) => {
          n({ status: "fulfilled", value: t }), e(t);
        }),
        (r.reject = (e) => {
          n({ status: "rejected", reason: e }), t(e);
        }),
        r
      );
    }
    var eJ = class extends eI {
      constructor(e, t) {
        super(),
          (this.options = t),
          (this.#C = e),
          (this.#R = null),
          (this.#I = eG()),
          this.bindMethods(),
          this.setOptions(t);
      }
      #C;
      #O = void 0;
      #z = void 0;
      #x = void 0;
      #M;
      #T;
      #I;
      #R;
      #L;
      #F;
      #U;
      #A;
      #D;
      #j;
      #K = new Set();
      bindMethods() {
        this.refetch = this.refetch.bind(this);
      }
      onSubscribe() {
        1 === this.listeners.size &&
          (this.#O.addObserver(this),
          eY(this.#O, this.options) ? this.#N() : this.updateResult(),
          this.#Q());
      }
      onUnsubscribe() {
        this.hasListeners() || this.destroy();
      }
      shouldFetchOnReconnect() {
        return eH(this.#O, this.options, this.options.refetchOnReconnect);
      }
      shouldFetchOnWindowFocus() {
        return eH(this.#O, this.options, this.options.refetchOnWindowFocus);
      }
      destroy() {
        (this.listeners = new Set()),
          this.#q(),
          this.#$(),
          this.#O.removeObserver(this);
      }
      setOptions(e) {
        let t = this.options,
          r = this.#O;
        if (
          ((this.options = this.#C.defaultQueryOptions(e)),
          void 0 !== this.options.enabled &&
            "boolean" != typeof this.options.enabled &&
            "function" != typeof this.options.enabled &&
            "boolean" != typeof eF(this.options.enabled, this.#O))
        )
          throw Error(
            "Expected enabled to be a boolean or a callback that returns a boolean"
          );
        this.#B(),
          this.#O.setOptions(this.options),
          t._defaulted &&
            !eA(this.options, t) &&
            this.#C
              .getQueryCache()
              .notify({
                type: "observerOptionsUpdated",
                query: this.#O,
                observer: this,
              });
        let n = this.hasListeners();
        n && eZ(this.#O, r, this.options, t) && this.#N(),
          this.updateResult(),
          n &&
            (this.#O !== r ||
              eF(this.options.enabled, this.#O) !== eF(t.enabled, this.#O) ||
              eL(this.options.staleTime, this.#O) !==
                eL(t.staleTime, this.#O)) &&
            this.#W();
        let i = this.#V();
        n &&
          (this.#O !== r ||
            eF(this.options.enabled, this.#O) !== eF(t.enabled, this.#O) ||
            i !== this.#j) &&
          this.#G(i);
      }
      getOptimisticResult(e) {
        var t, r;
        let n = this.#C.getQueryCache().build(this.#C, e),
          i = this.createResult(n, e);
        return (
          (t = this),
          (r = i),
          eA(t.getCurrentResult(), r) ||
            ((this.#x = i),
            (this.#T = this.options),
            (this.#M = this.#O.state)),
          i
        );
      }
      getCurrentResult() {
        return this.#x;
      }
      trackResult(e, t) {
        return new Proxy(e, {
          get: (e, r) => (
            this.trackProp(r),
            t?.(r),
            "promise" === r &&
              (this.trackProp("data"),
              this.options.experimental_prefetchInRender ||
                "pending" !== this.#I.status ||
                this.#I.reject(
                  Error(
                    "experimental_prefetchInRender feature flag is not enabled"
                  )
                )),
            Reflect.get(e, r)
          ),
        });
      }
      trackProp(e) {
        this.#K.add(e);
      }
      getCurrentQuery() {
        return this.#O;
      }
      refetch({ ...e } = {}) {
        return this.fetch({ ...e });
      }
      fetchOptimistic(e) {
        let t = this.#C.defaultQueryOptions(e),
          r = this.#C.getQueryCache().build(this.#C, t);
        return r.fetch().then(() => this.createResult(r, t));
      }
      fetch(e) {
        return this.#N({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
          () => (this.updateResult(), this.#x)
        );
      }
      #N(e) {
        this.#B();
        let t = this.#O.fetch(this.options, e);
        return e?.throwOnError || (t = t.catch(eM)), t;
      }
      #W() {
        this.#q();
        let e = eL(this.options.staleTime, this.#O);
        if (ex || this.#x.isStale || !eT(e)) return;
        let t = Math.max(this.#x.dataUpdatedAt + (e || 0) - Date.now(), 0);
        this.#A = ez.setTimeout(() => {
          this.#x.isStale || this.updateResult();
        }, t + 1);
      }
      #V() {
        return (
          ("function" == typeof this.options.refetchInterval
            ? this.options.refetchInterval(this.#O)
            : this.options.refetchInterval) ?? !1
        );
      }
      #G(e) {
        this.#$(),
          (this.#j = e),
          !ex &&
            !1 !== eF(this.options.enabled, this.#O) &&
            eT(this.#j) &&
            0 !== this.#j &&
            (this.#D = ez.setInterval(() => {
              (this.options.refetchIntervalInBackground || eB.isFocused()) &&
                this.#N();
            }, this.#j));
      }
      #Q() {
        this.#W(), this.#G(this.#V());
      }
      #q() {
        this.#A && (ez.clearTimeout(this.#A), (this.#A = void 0));
      }
      #$() {
        this.#D && (ez.clearInterval(this.#D), (this.#D = void 0));
      }
      createResult(e, t) {
        let r,
          n = this.#O,
          i = this.options,
          a = this.#x,
          s = this.#M,
          o = this.#T,
          l = e !== n ? e.state : this.#z,
          { state: u } = e,
          c = { ...u },
          d = !1;
        if (t._optimisticResults) {
          var p;
          let r = this.hasListeners(),
            a = !r && eY(e, t),
            s = r && eZ(e, n, t, i);
          (a || s) &&
            (c = {
              ...c,
              ...((p = u.data),
              {
                fetchFailureCount: 0,
                fetchFailureReason: null,
                fetchStatus:
                  (e.options.networkMode ?? "online") !== "online" ||
                  eV.isOnline()
                    ? "fetching"
                    : "paused",
                ...(void 0 === p && { error: null, status: "pending" }),
              }),
            }),
            "isRestoring" === t._optimisticResults && (c.fetchStatus = "idle");
        }
        let { error: h, errorUpdatedAt: f, status: g } = c;
        r = c.data;
        let m = !1;
        if (void 0 !== t.placeholderData && void 0 === r && "pending" === g) {
          let e;
          a?.isPlaceholderData && t.placeholderData === o?.placeholderData
            ? ((e = a.data), (m = !0))
            : (e =
                "function" == typeof t.placeholderData
                  ? t.placeholderData(this.#U?.state.data, this.#U)
                  : t.placeholderData),
            void 0 !== e &&
              ((g = "success"), (r = eN(a?.data, e, t)), (d = !0));
        }
        if (t.select && void 0 !== r && !m)
          if (a && r === s?.data && t.select === this.#L) r = this.#F;
          else
            try {
              (this.#L = t.select),
                (r = t.select(r)),
                (r = eN(a?.data, r, t)),
                (this.#F = r),
                (this.#R = null);
            } catch (e) {
              this.#R = e;
            }
        this.#R &&
          ((h = this.#R), (r = this.#F), (f = Date.now()), (g = "error"));
        let y = "fetching" === c.fetchStatus,
          v = "pending" === g,
          b = "error" === g,
          P = v && y,
          k = void 0 !== r,
          _ = {
            status: g,
            fetchStatus: c.fetchStatus,
            isPending: v,
            isSuccess: "success" === g,
            isError: b,
            isInitialLoading: P,
            isLoading: P,
            data: r,
            dataUpdatedAt: c.dataUpdatedAt,
            error: h,
            errorUpdatedAt: f,
            failureCount: c.fetchFailureCount,
            failureReason: c.fetchFailureReason,
            errorUpdateCount: c.errorUpdateCount,
            isFetched: c.dataUpdateCount > 0 || c.errorUpdateCount > 0,
            isFetchedAfterMount:
              c.dataUpdateCount > l.dataUpdateCount ||
              c.errorUpdateCount > l.errorUpdateCount,
            isFetching: y,
            isRefetching: y && !v,
            isLoadingError: b && !k,
            isPaused: "paused" === c.fetchStatus,
            isPlaceholderData: d,
            isRefetchError: b && k,
            isStale: eX(e, t),
            refetch: this.refetch,
            promise: this.#I,
            isEnabled: !1 !== eF(t.enabled, e),
          };
        if (this.options.experimental_prefetchInRender) {
          let t = (e) => {
              "error" === _.status
                ? e.reject(_.error)
                : void 0 !== _.data && e.resolve(_.data);
            },
            r = () => {
              t((this.#I = _.promise = eG()));
            },
            i = this.#I;
          switch (i.status) {
            case "pending":
              e.queryHash === n.queryHash && t(i);
              break;
            case "fulfilled":
              ("error" === _.status || _.data !== i.value) && r();
              break;
            case "rejected":
              ("error" !== _.status || _.error !== i.reason) && r();
          }
        }
        return _;
      }
      updateResult() {
        let e = this.#x,
          t = this.createResult(this.#O, this.options);
        if (
          ((this.#M = this.#O.state),
          (this.#T = this.options),
          void 0 !== this.#M.data && (this.#U = this.#O),
          eA(t, e))
        )
          return;
        this.#x = t;
        let r = () => {
          if (!e) return !0;
          let { notifyOnChangeProps: t } = this.options,
            r = "function" == typeof t ? t() : t;
          if ("all" === r || (!r && !this.#K.size)) return !0;
          let n = new Set(r ?? this.#K);
          return (
            this.options.throwOnError && n.add("error"),
            Object.keys(this.#x).some((t) => this.#x[t] !== e[t] && n.has(t))
          );
        };
        this.#J({ listeners: r() });
      }
      #B() {
        let e = this.#C.getQueryCache().build(this.#C, this.options);
        if (e === this.#O) return;
        let t = this.#O;
        (this.#O = e),
          (this.#z = e.state),
          this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
      }
      onQueryUpdate() {
        this.updateResult(), this.hasListeners() && this.#Q();
      }
      #J(e) {
        eW.batch(() => {
          e.listeners &&
            this.listeners.forEach((e) => {
              e(this.#x);
            }),
            this.#C
              .getQueryCache()
              .notify({ query: this.#O, type: "observerResultsUpdated" });
        });
      }
    };
    function eY(e, t) {
      return (
        (!1 !== eF(t.enabled, e) &&
          void 0 === e.state.data &&
          ("error" !== e.state.status || !1 !== t.retryOnMount)) ||
        (void 0 !== e.state.data && eH(e, t, t.refetchOnMount))
      );
    }
    function eH(e, t, r) {
      if (!1 !== eF(t.enabled, e) && "static" !== eL(t.staleTime, e)) {
        let n = "function" == typeof r ? r(e) : r;
        return "always" === n || (!1 !== n && eX(e, t));
      }
      return !1;
    }
    function eZ(e, t, r, n) {
      return (
        (e !== t || !1 === eF(n.enabled, e)) &&
        (!r.suspense || "error" !== e.state.status) &&
        eX(e, r)
      );
    }
    function eX(e, t) {
      return !1 !== eF(t.enabled, e) && e.isStaleByTime(eL(t.staleTime, e));
    }
    function e0(e) {
      return {
        onFetch: (t, r) => {
          let n = t.options,
            i = t.fetchOptions?.meta?.fetchMore?.direction,
            a = t.state.data?.pages || [],
            s = t.state.data?.pageParams || [],
            o = { pages: [], pageParams: [] },
            l = 0,
            u = async () => {
              var r, u;
              let c = !1,
                d =
                  ((r = t.options),
                  (u = t.fetchOptions),
                  !r.queryFn && u?.initialPromise
                    ? () => u.initialPromise
                    : r.queryFn && r.queryFn !== e$
                    ? r.queryFn
                    : () =>
                        Promise.reject(
                          Error(`Missing queryFn: '${r.queryHash}'`)
                        )),
                p = async (e, r, n) => {
                  if (c) return Promise.reject();
                  if (null == r && e.pages.length) return Promise.resolve(e);
                  let i = (() => {
                      var e, i;
                      let a,
                        s,
                        o = {
                          client: t.client,
                          queryKey: t.queryKey,
                          pageParam: r,
                          direction: n ? "backward" : "forward",
                          meta: t.options.meta,
                        };
                      return (
                        (e = () => t.signal),
                        (i = () => (c = !0)),
                        (s = !1),
                        Object.defineProperty(o, "signal", {
                          enumerable: !0,
                          get: () => (
                            (a ??= e()),
                            s ||
                              ((s = !0),
                              a.aborted
                                ? i()
                                : a.addEventListener("abort", i, { once: !0 })),
                            a
                          ),
                        }),
                        o
                      );
                    })(),
                    a = await d(i),
                    { maxPages: s } = t.options,
                    o = n ? eq : eQ;
                  return {
                    pages: o(e.pages, a, s),
                    pageParams: o(e.pageParams, r, s),
                  };
                };
              if (i && a.length) {
                let e = "backward" === i,
                  t = { pages: a, pageParams: s },
                  r = (e ? e2 : e1)(n, t);
                o = await p(t, r, e);
              } else {
                let t = e ?? a.length;
                do {
                  let e = 0 === l ? s[0] ?? n.initialPageParam : e1(n, o);
                  if (l > 0 && null == e) break;
                  (o = await p(o, e)), l++;
                } while (l < t);
              }
              return o;
            };
          t.options.persister
            ? (t.fetchFn = () =>
                t.options.persister?.(
                  u,
                  {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  r
                ))
            : (t.fetchFn = u);
        },
      };
    }
    function e1(e, { pages: t, pageParams: r }) {
      let n = t.length - 1;
      return t.length > 0 ? e.getNextPageParam(t[n], t, r[n], r) : void 0;
    }
    function e2(e, { pages: t, pageParams: r }) {
      return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, r[0], r) : void 0;
    }
    var e4 = class extends eJ {
        constructor(e, t) {
          super(e, t);
        }
        bindMethods() {
          super.bindMethods(),
            (this.fetchNextPage = this.fetchNextPage.bind(this)),
            (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
        }
        setOptions(e) {
          super.setOptions({ ...e, behavior: e0() });
        }
        getOptimisticResult(e) {
          return (e.behavior = e0()), super.getOptimisticResult(e);
        }
        fetchNextPage(e) {
          return this.fetch({
            ...e,
            meta: { fetchMore: { direction: "forward" } },
          });
        }
        fetchPreviousPage(e) {
          return this.fetch({
            ...e,
            meta: { fetchMore: { direction: "backward" } },
          });
        }
        createResult(e, t) {
          var r, n;
          let { state: i } = e,
            a = super.createResult(e, t),
            {
              isFetching: s,
              isRefetching: o,
              isError: l,
              isRefetchError: u,
            } = a,
            c = i.fetchMeta?.fetchMore?.direction,
            d = l && "forward" === c,
            p = s && "forward" === c,
            h = l && "backward" === c,
            f = s && "backward" === c;
          return {
            ...a,
            fetchNextPage: this.fetchNextPage,
            fetchPreviousPage: this.fetchPreviousPage,
            hasNextPage: !!(r = i.data) && null != e1(t, r),
            hasPreviousPage:
              !!(n = i.data) && !!t.getPreviousPageParam && null != e2(t, n),
            isFetchNextPageError: d,
            isFetchingNextPage: p,
            isFetchPreviousPageError: h,
            isFetchingPreviousPage: f,
            isRefetchError: u && !d && !h,
            isRefetching: o && !p && !f,
          };
        }
      },
      e5 = Object.prototype.hasOwnProperty;
    function e8(e, t, r) {
      for (r of e.keys()) if (e6(r, t)) return r;
    }
    function e6(e, t) {
      var r, n, i;
      if (e === t) return !0;
      if (e && t && (r = e.constructor) === t.constructor) {
        if (r === Date) return e.getTime() === t.getTime();
        if (r === RegExp) return e.toString() === t.toString();
        if (r === Array) {
          if ((n = e.length) === t.length) for (; n-- && e6(e[n], t[n]); );
          return -1 === n;
        }
        if (r === Set) {
          if (e.size !== t.size) return !1;
          for (n of e)
            if (
              ((i = n) && "object" == typeof i && !(i = e8(t, i))) ||
              !t.has(i)
            )
              return !1;
          return !0;
        }
        if (r === Map) {
          if (e.size !== t.size) return !1;
          for (n of e)
            if (
              ((i = n[0]) && "object" == typeof i && !(i = e8(t, i))) ||
              !e6(n[1], t.get(i))
            )
              return !1;
          return !0;
        }
        if (r === ArrayBuffer) (e = new Uint8Array(e)), (t = new Uint8Array(t));
        else if (r === DataView) {
          if ((n = e.byteLength) === t.byteLength)
            for (; n-- && e.getInt8(n) === t.getInt8(n); );
          return -1 === n;
        }
        if (ArrayBuffer.isView(e)) {
          if ((n = e.byteLength) === t.byteLength)
            for (; n-- && e[n] === t[n]; );
          return -1 === n;
        }
        if (!r || "object" == typeof e) {
          for (r in ((n = 0), e))
            if (
              (e5.call(e, r) && ++n && !e5.call(t, r)) ||
              !(r in t) ||
              !e6(e[r], t[r])
            )
              return !1;
          return Object.keys(t).length === n;
        }
      }
      return e != e && t != t;
    }
    function e9(e, t) {
      if (!e)
        throw "string" == typeof t
          ? Error(t)
          : Error(`${t.displayName} not found`);
    }
    let e7 = (e, t) => {
        let { assertCtxFn: r = e9 } = t || {},
          n = eR.default.createContext(void 0);
        return (
          (n.displayName = e),
          [
            n,
            () => {
              let t = eR.default.useContext(n);
              return r(t, `${e} not found`), t.value;
            },
            () => {
              let e = eR.default.useContext(n);
              return e ? e.value : {};
            },
          ]
        );
      },
      [e3, te] = e7("ClerkInstanceContext"),
      [tt, tr] = e7("InitialStateContext");
    function tn({ children: e, initialState: t }) {
      let [r] = (0, eR.useState)(t),
        n = eR.default.useMemo(() => ({ value: r }), [r]);
      return eR.default.createElement(tt.Provider, { value: n }, e);
    }
    function ti() {
      let e = tr();
      if (e instanceof Promise)
        if ("use" in eR.default && "function" == typeof eR.default.use)
          return eR.default.use(e);
        else
          throw Error(
            "initialState cannot be a promise if React version is less than 19"
          );
      return e;
    }
    eR.default.createContext({});
    let [ta, ts] = e7("CheckoutContext"),
      to = ({ children: e, ...t }) =>
        eR.default.createElement(ta.Provider, { value: { value: t } }, e);
    function tl(e) {
      if (!eR.default.useContext(e3)) {
        if ("function" == typeof e) return void e();
        throw Error(
          `${e} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim()
        );
      }
    }
    function tu(e) {
      return {
        queryKey: [e.stablePrefix, e.authenticated, e.tracked, e.untracked],
        invalidationKey: [e.stablePrefix, e.authenticated, e.tracked],
        stableKey: e.stablePrefix,
        authenticated: e.authenticated,
      };
    }
    function tc(e) {
      if (e)
        return function (e) {
          return e;
        };
    }
    let td = (o = new Proxy(function () {}, {
        get(e, t) {
          if ("then" !== t)
            return "toString" === t
              ? () => "[ClerkMockQueryClient]"
              : t === Symbol.toPrimitive
              ? () => 0
              : o;
        },
        apply: () => o,
        construct: () => o,
        has: () => !1,
        set: () => !1,
      })),
      tp = () => {
        let e = te(),
          t = e.__internal_queryClient,
          [, r] = (0, eR.useState)(
            "object" == typeof t &&
              "__tag" in t &&
              "clerk-rq-client" === t.__tag
          );
        (0, eR.useEffect)(() => {
          let t = () => r(!0);
          return (
            e.on("queryClientStatus", t),
            () => {
              e.off("queryClientStatus", t);
            }
          );
        }, [e, r]);
        let n =
          "object" == typeof t && "__tag" in t && "clerk-rq-client" === t.__tag;
        return [t?.client || td, n];
      };
    function th(e, t) {
      let [r, n] = tp(),
        i = n ? r.defaultQueryOptions(e) : e;
      i._optimisticResults = "optimistic";
      let a = eR.useMemo(() => new t(r, i), [r]),
        s = a.getOptimisticResult(i),
        o = !1 !== e.subscribed;
      return (eR.useSyncExternalStore(
        eR.useCallback(
          (e) => {
            let t = o ? a.subscribe(eW.batchCalls(e)) : eM;
            return a.updateResult(), t;
          },
          [a, o]
        ),
        () => a.getCurrentResult(),
        () => a.getCurrentResult()
      ),
      eR.useEffect(() => {
        a.setOptions(i);
      }, [i, a]),
      n)
        ? i.notifyOnChangeProps
          ? s
          : a.trackResult(s)
        : {
            data: void 0,
            error: null,
            isLoading: !1,
            isFetching: !1,
            status: "pending",
          };
    }
    function tf(e) {
      var t;
      let r,
        n,
        {
          isSignedOut: i,
          stableKeys: a,
          authenticated: s = !0,
          onCleanup: o,
        } = e,
        l = (0, eR.useRef)(a),
        [u] = tp(),
        c =
          ((t = !i),
          (r = (0, eR.useRef)(t)),
          (n = (0, eR.useRef)(null)),
          r.current !== t && ((n.current = r.current), (r.current = t)),
          n.current);
      (0, eR.useEffect)(() => {
        !0 === s &&
          c &&
          !0 === i &&
          (u.removeQueries({
            predicate: (e) => {
              let [t, r] = e.queryKey;
              return (
                !0 === r &&
                "string" == typeof t &&
                (Array.isArray(l.current)
                  ? l.current.includes(t)
                  : l.current === t)
              );
            },
          }),
          o?.());
      }, [s, i, c, u]);
    }
    let tg = (e, t) => {
        let r = "boolean" == typeof e && e,
          n = (0, eR.useRef)(
            r ? t.initialPage : e?.initialPage ?? t.initialPage
          ),
          i = (0, eR.useRef)(r ? t.pageSize : e?.pageSize ?? t.pageSize),
          a = {};
        for (let n of Object.keys(t)) a[n] = r ? t[n] : e?.[n] ?? t[n];
        return { ...a, initialPage: n.current, pageSize: i.current };
      },
      tm = (e) => {
        let t,
          { fetcher: r, config: n, keys: i } = e,
          [a, s] = (0, eR.useState)(n.initialPage ?? 1),
          o = (0, eR.useRef)(n.initialPage ?? 1),
          l = (0, eR.useRef)(n.pageSize ?? 10),
          u = n.enabled ?? !0,
          c = n.isSignedIn,
          d = n.infinite ?? !1,
          p = "cache" === n.__experimental_mode,
          h = n.keepPreviousData ?? !1,
          [f] = tp(),
          g = u && !!r && !p && !1 !== c,
          [m, y] = (0, eR.useState)(0),
          v = (0, eR.useCallback)((e) => {
            y(e);
          }, []),
          b = (0, eR.useMemo)(() => {
            let [e, t, r, n] = i.queryKey;
            return [
              e,
              t,
              r,
              {
                ...n,
                args: { ...n.args, initialPage: a, pageSize: l.current },
              },
            ];
          }, [i.queryKey, a]),
          P = th(
            {
              queryKey: b,
              queryFn: ({ queryKey: e }) => {
                let { args: t } = e[3];
                if (r) return r(t);
              },
              staleTime: 6e4,
              enabled: g && !d,
              placeholderData: tc(h),
            },
            eJ
          ),
          k = (0, eR.useMemo)(() => {
            let [e, t, r, n] = i.queryKey;
            return [e + "-inf", t, r, n];
          }, [i.queryKey]),
          _ = th(
            {
              queryKey: k,
              initialPageParam: n.initialPage ?? 1,
              getNextPageParam: (e, t, r) => {
                let i = e?.total_count ?? 0;
                return (t.length + (n.initialPage ? n.initialPage - 1 : 0)) *
                  (n.pageSize ?? 10) <
                  i
                  ? r + 1
                  : void 0;
              },
              queryFn: ({ pageParam: e, queryKey: t }) => {
                let { args: n } = t[3];
                if (r) return r({ ...n, initialPage: e, pageSize: l.current });
              },
              staleTime: 6e4,
              enabled: g && d,
            },
            e4
          );
        tf({
          isSignedOut: !1 === c,
          authenticated: i.authenticated,
          stableKeys: [(t = i.stableKey), `${t}-inf`],
          onCleanup: () => {
            s(o.current), Promise.resolve().then(() => v((e) => e + 1));
          },
        });
        let {
            data: E,
            count: S,
            page: w,
          } = (0, eR.useMemo)(() => {
            if (d) {
              let e = f.getQueryData(k),
                t = g ? _.data?.pages ?? e?.pages ?? [] : e?.pages ?? [],
                r = Array.isArray(t) ? t.filter(Boolean) : [];
              return {
                data:
                  r
                    .map((e) => e?.data)
                    .flat()
                    .filter(Boolean) ?? [],
                count: r[r.length - 1]?.total_count ?? 0,
                page: r.length > 0 ? r.length : o.current,
              };
            }
            let e = g ? P.data ?? f.getQueryData(b) : f.getQueryData(b);
            return {
              data: Array.isArray(e?.data) ? e.data : [],
              count: "number" == typeof e?.total_count ? e.total_count : 0,
              page: a,
            };
          }, [g, m, d, _.data?.pages, P.data, f, k, b, a]),
          C = (0, eR.useCallback)(
            (e) => {
              if (d) {
                let t = Math.max(0, "function" == typeof e ? e(w) : e),
                  r = f.getQueryData(k);
                t - (_.data?.pages ?? r?.pages ?? []).length > 0 &&
                  _.fetchNextPage({ cancelRefetch: !1 });
                return;
              }
              return s(e);
            },
            [_, w, d, f, k]
          ),
          R = d ? _.isLoading : P.isLoading,
          I = d ? _.isFetching : P.isFetching,
          O = (d ? _.error : P.error) ?? null,
          z = (0, eR.useCallback)(() => {
            d
              ? _.fetchNextPage({ cancelRefetch: !1 })
              : s((e) => Math.max(0, e + 1));
          }, [_, d]),
          x = (0, eR.useCallback)(() => {
            d || s((e) => Math.max(0, e - 1));
          }, [d]),
          M = (o.current - 1) * l.current,
          T = Math.ceil((S - M) / l.current),
          L = d ? !!_.hasNextPage : S - M > w * l.current,
          F = d ? !!_.hasPreviousPage : (w - 1) * l.current > M;
        return {
          data: E,
          count: S,
          error: O,
          isLoading: R,
          isFetching: I,
          isError: !!O,
          page: w,
          pageCount: T,
          fetchPage: C,
          fetchNext: z,
          fetchPrevious: x,
          hasNextPage: L,
          hasPreviousPage: F,
          revalidate: async () => {
            await f.invalidateQueries({ queryKey: i.invalidationKey });
            let [e, ...t] = i.invalidationKey;
            return f.invalidateQueries({ queryKey: [e + "-inf", ...t] });
          },
          setData: (e) => (
            d
              ? (f.setQueryData(k, (t = {}) => {
                  let r = Array.isArray(t?.pages) ? t.pages : [],
                    n = "function" == typeof e ? e(r) : e;
                  return { ...t, pages: n };
                }),
                v((e) => e + 1))
              : (f.setQueryData(b, (t = { data: [], total_count: 0 }) =>
                  "function" == typeof e ? e(t) : e
                ),
                v((e) => e + 1)),
            Promise.resolve()
          ),
        };
      };
    function ty() {
      let e = te(),
        t = ti(),
        r = (0, eR.useCallback)(() => t?.organization, [t?.organization]);
      return (0, eR.useSyncExternalStore)(
        (0, eR.useCallback)(
          (t) => e.addListener(t, { skipInitialEmit: !0 }),
          [e]
        ),
        (0, eR.useCallback)(
          () =>
            e.loaded && e.__internal_lastEmittedResources
              ? e.__internal_lastEmittedResources.organization
              : r(),
          [e, r]
        ),
        r
      );
    }
    function tv() {
      let e = te(),
        t = ti(),
        r = (0, eR.useCallback)(() => (t ? ea(t)?.session : void 0), [t]);
      return (0, eR.useSyncExternalStore)(
        (0, eR.useCallback)(
          (t) => e.addListener(t, { skipInitialEmit: !0 }),
          [e]
        ),
        (0, eR.useCallback)(
          () =>
            e.loaded && e.__internal_lastEmittedResources
              ? e.__internal_lastEmittedResources.session
              : r(),
          [e, r]
        ),
        r
      );
    }
    let tb = () => (tl("useClerk"), te());
    function tP(e) {
      let t = tb(),
        r = (0, eR.useRef)(!1);
      (0, eR.useEffect)(() => {
        r.current ||
          ((r.current = !0),
          t.__internal_attemptToEnableEnvironmentSetting?.({
            for: "organizations",
            caller: e,
          }));
      }, [t, e]);
    }
    let tk = {
      data: void 0,
      count: void 0,
      error: void 0,
      isLoading: !1,
      isFetching: !1,
      isError: !1,
      page: void 0,
      pageCount: void 0,
      fetchPage: void 0,
      fetchNext: void 0,
      fetchPrevious: void 0,
      hasNextPage: !1,
      hasPreviousPage: !1,
      revalidate: void 0,
      setData: void 0,
    };
    function t_(e) {
      var t, r;
      let {
        domains: n,
        membershipRequests: i,
        memberships: a,
        invitations: s,
      } = e || {};
      tl("useOrganization"), tP("useOrganization");
      let o = ty(),
        l = tv(),
        u = tg(n, {
          initialPage: 1,
          pageSize: 10,
          keepPreviousData: !1,
          infinite: !1,
          enrollmentMode: void 0,
        }),
        c = tg(i, {
          initialPage: 1,
          pageSize: 10,
          status: "pending",
          keepPreviousData: !1,
          infinite: !1,
        }),
        d = tg(a, {
          initialPage: 1,
          pageSize: 10,
          role: void 0,
          keepPreviousData: !1,
          infinite: !1,
          query: void 0,
        }),
        p = tg(s, {
          initialPage: 1,
          pageSize: 10,
          status: ["pending"],
          keepPreviousData: !1,
          infinite: !1,
        }),
        h = te();
      h.telemetry?.record(ek("useOrganization"));
      let f =
          void 0 === n
            ? void 0
            : {
                initialPage: u.initialPage,
                pageSize: u.pageSize,
                enrollmentMode: u.enrollmentMode,
              },
        g =
          void 0 === i
            ? void 0
            : {
                initialPage: c.initialPage,
                pageSize: c.pageSize,
                status: c.status,
              },
        m =
          void 0 === a
            ? void 0
            : {
                initialPage: d.initialPage,
                pageSize: d.pageSize,
                role: d.role,
                query: d.query,
              },
        y =
          void 0 === s
            ? void 0
            : {
                initialPage: p.initialPage,
                pageSize: p.pageSize,
                status: p.status,
              },
        v = tm({
          fetcher: o?.getDomains,
          config: {
            keepPreviousData: u.keepPreviousData,
            infinite: u.infinite,
            enabled: !!f,
            isSignedIn: null !== o,
            initialPage: u.initialPage,
            pageSize: u.pageSize,
          },
          keys: tu({
            stablePrefix: "domains",
            authenticated: !0,
            tracked: { organizationId: o?.id },
            untracked: { args: f },
          }),
        }),
        b = tm({
          fetcher: o?.getMembershipRequests,
          config: {
            keepPreviousData: c.keepPreviousData,
            infinite: c.infinite,
            enabled: !!g,
            isSignedIn: null !== o,
            initialPage: c.initialPage,
            pageSize: c.pageSize,
          },
          keys: tu({
            stablePrefix: "membershipRequests",
            authenticated: !0,
            tracked: { organizationId: o?.id },
            untracked: { args: g },
          }),
        }),
        P = tm({
          fetcher: o?.getMemberships,
          config: {
            keepPreviousData: d.keepPreviousData,
            infinite: d.infinite,
            enabled: !!m,
            isSignedIn: null !== o,
            initialPage: d.initialPage,
            pageSize: d.pageSize,
          },
          keys: tu({
            stablePrefix: "memberships",
            authenticated: !0,
            tracked: { organizationId: o?.id },
            untracked: { args: m },
          }),
        }),
        k = tm({
          fetcher: o?.getInvitations,
          config: {
            keepPreviousData: p.keepPreviousData,
            infinite: p.infinite,
            enabled: !!y,
            isSignedIn: null !== o,
            initialPage: p.initialPage,
            pageSize: p.pageSize,
          },
          keys: tu({
            stablePrefix: "invitations",
            authenticated: !0,
            tracked: { organizationId: o?.id },
            untracked: { args: y },
          }),
        });
      return void 0 === o
        ? {
            isLoaded: !1,
            organization: void 0,
            membership: void 0,
            domains: tk,
            membershipRequests: tk,
            memberships: tk,
            invitations: tk,
          }
        : null === o
        ? {
            isLoaded: !0,
            organization: null,
            membership: null,
            domains: null,
            membershipRequests: null,
            memberships: null,
            invitations: null,
          }
        : !h.loaded && o
        ? {
            isLoaded: !0,
            organization: o,
            membership: void 0,
            domains: tk,
            membershipRequests: tk,
            memberships: tk,
            invitations: tk,
          }
        : {
            isLoaded: h.loaded,
            organization: o,
            membership:
              ((t = l.user.organizationMemberships),
              (r = o.id),
              t.find((e) => e.organization.id === r)),
            domains: v,
            membershipRequests: b,
            memberships: P,
            invitations: k,
          };
    }
    function tE() {
      let e = te(),
        t = ti(),
        r = (0, eR.useCallback)(() => t?.user, [t?.user]);
      return (0, eR.useSyncExternalStore)(
        (0, eR.useCallback)(
          (t) => e.addListener(t, { skipInitialEmit: !0 }),
          [e]
        ),
        (0, eR.useCallback)(
          () =>
            e.loaded && e.__internal_lastEmittedResources
              ? e.__internal_lastEmittedResources.user
              : r(),
          [e, r]
        ),
        r
      );
    }
    let tS = "useOrganizationCreationDefaults";
    function tw(e = {}) {
      tl(tS);
      let { keepPreviousData: t = !0, enabled: r = !0 } = e,
        n = te(),
        i = tE(),
        a =
          n.__internal_environment?.organizationSettings
            ?.organizationCreationDefaults?.enabled ?? !1;
      n.telemetry?.record(ek(tS));
      let { queryKey: s } = (function (e) {
          let { userId: t } = e;
          return (0, eR.useMemo)(
            () =>
              tu({
                stablePrefix: "organizationCreationDefaults",
                authenticated: !!t,
                tracked: { userId: t ?? null },
                untracked: { args: {} },
              }),
            [t]
          );
        })({ userId: i?.id ?? null }),
        o = !!i && r && a && n.loaded,
        l = th(
          {
            queryKey: s,
            queryFn: i?.getOrganizationCreationDefaults,
            enabled: o,
            placeholderData: tc(t),
          },
          eJ
        );
      return {
        data: l.data,
        error: l.error ?? null,
        isLoading: l.isLoading,
        isFetching: l.isFetching,
      };
    }
    let tC = {
      data: void 0,
      count: void 0,
      error: void 0,
      isLoading: !1,
      isFetching: !1,
      isError: !1,
      page: void 0,
      pageCount: void 0,
      fetchPage: void 0,
      fetchNext: void 0,
      fetchPrevious: void 0,
      hasNextPage: !1,
      hasPreviousPage: !1,
      revalidate: void 0,
      setData: void 0,
    };
    function tR(e) {
      let {
        userMemberships: t,
        userInvitations: r,
        userSuggestions: n,
      } = e || {};
      tl("useOrganizationList"), tP("useOrganizationList");
      let i = tg(t, {
          initialPage: 1,
          pageSize: 10,
          keepPreviousData: !1,
          infinite: !1,
        }),
        a = tg(r, {
          initialPage: 1,
          pageSize: 10,
          status: "pending",
          keepPreviousData: !1,
          infinite: !1,
        }),
        s = tg(n, {
          initialPage: 1,
          pageSize: 10,
          status: "pending",
          keepPreviousData: !1,
          infinite: !1,
        }),
        o = te(),
        l = tE();
      o.telemetry?.record(ek("useOrganizationList"));
      let u =
          void 0 === t
            ? void 0
            : { initialPage: i.initialPage, pageSize: i.pageSize },
        c =
          void 0 === r
            ? void 0
            : {
                initialPage: a.initialPage,
                pageSize: a.pageSize,
                status: a.status,
              },
        d =
          void 0 === n
            ? void 0
            : {
                initialPage: s.initialPage,
                pageSize: s.pageSize,
                status: s.status,
              },
        p = !!(o.loaded && l),
        h = tm({
          fetcher: l?.getOrganizationMemberships,
          config: {
            keepPreviousData: i.keepPreviousData,
            infinite: i.infinite,
            enabled: !!u,
            isSignedIn: null !== l,
            initialPage: i.initialPage,
            pageSize: i.pageSize,
          },
          keys: tu({
            stablePrefix: "userMemberships",
            authenticated: !0,
            tracked: { userId: l?.id },
            untracked: { args: u },
          }),
        }),
        f = tm({
          fetcher: l?.getOrganizationInvitations,
          config: {
            keepPreviousData: a.keepPreviousData,
            infinite: a.infinite,
            enabled: !!c,
            isSignedIn: null !== l,
            initialPage: a.initialPage,
            pageSize: a.pageSize,
          },
          keys: tu({
            stablePrefix: "userInvitations",
            authenticated: !0,
            tracked: { userId: l?.id },
            untracked: { args: c },
          }),
        }),
        g = tm({
          fetcher: l?.getOrganizationSuggestions,
          config: {
            keepPreviousData: s.keepPreviousData,
            infinite: s.infinite,
            enabled: !!d,
            isSignedIn: null !== l,
            initialPage: s.initialPage,
            pageSize: s.pageSize,
          },
          keys: tu({
            stablePrefix: "userSuggestions",
            authenticated: !0,
            tracked: { userId: l?.id },
            untracked: { args: d },
          }),
        });
      return p
        ? {
            isLoaded: p,
            setActive: o.setActive,
            createOrganization: o.createOrganization,
            userMemberships: h,
            userInvitations: f,
            userSuggestions: g,
          }
        : {
            isLoaded: !1,
            createOrganization: void 0,
            setActive: void 0,
            userMemberships: tC,
            userInvitations: tC,
            userSuggestions: tC,
          };
    }
    let tI =
        "u" > typeof window ? eR.default.useLayoutEffect : eR.default.useEffect,
      tO = "useSession",
      tz = () => {
        tl(tO);
        let e = tv(),
          t = te();
        return (t.telemetry?.record(ek(tO)), void 0 === e)
          ? { isLoaded: !1, isSignedIn: void 0, session: void 0 }
          : null === e
          ? { isLoaded: !0, isSignedIn: !1, session: null }
          : { isLoaded: !0, isSignedIn: t.isSignedIn, session: e };
      },
      tx,
      tM = () => tx,
      tT = "useSessionList",
      tL = () => {
        let e;
        tl(tT);
        let t = te(),
          r =
            ((e = te()),
            (0, eR.useSyncExternalStore)(
              (0, eR.useCallback)(
                (t) => e.addListener(t, { skipInitialEmit: !0 }),
                [e]
              ),
              (0, eR.useCallback)(
                () =>
                  e.loaded && e.__internal_lastEmittedResources
                    ? e.__internal_lastEmittedResources.client
                    : tx,
                [e]
              ),
              tM
            ));
        return (te().telemetry?.record(ek(tT)), r)
          ? { isLoaded: !0, sessions: r.sessions, setActive: t.setActive }
          : { isLoaded: !1, sessions: void 0, setActive: void 0 };
      },
      tF = "useUser";
    function tU() {
      tl(tF);
      let e = tE();
      return (te().telemetry?.record(ek(tF)), void 0 === e)
        ? { isLoaded: !1, isSignedIn: void 0, user: void 0 }
        : null === e
        ? { isLoaded: !0, isSignedIn: !1, user: null }
        : { isLoaded: !0, isSignedIn: !0, user: e };
    }
    let tA = e6;
    async function tD(e) {
      try {
        let t = await e;
        if (t instanceof Response) return t.json();
        return t;
      } catch (e) {
        if (
          w(e) &&
          e.errors.find(
            ({ code: e }) => "session_reverification_required" === e
          )
        )
          return {
            clerk_error: {
              type: "forbidden",
              reason: J,
              metadata: { reverification: void 0 },
            },
          };
        throw e;
      }
    }
    let tj = (e, t) => {
      let { __internal_openReverification: r, telemetry: n } = tb(),
        i = (0, eR.useRef)(e),
        a = (0, eR.useRef)(t);
      return (
        n?.record(
          ek("useReverification", {
            onNeedsReverification: !!t?.onNeedsReverification,
          })
        ),
        tI(() => {
          (i.current = e), (a.current = t);
        }),
        (0, eR.useCallback)(
          (...e) => {
            var t;
            return ((t = { openUIComponent: r, telemetry: n, ...a.current }),
            function (e) {
              return async (...r) => {
                let n,
                  i = await tD(e(...r));
                if (
                  (n = i) &&
                  "object" == typeof n &&
                  "clerk_error" in n &&
                  n.clerk_error?.type === "forbidden" &&
                  n.clerk_error?.reason === J
                ) {
                  let n = (0, eC.t)(),
                    a = en(i.clerk_error.metadata?.reverification),
                    s = a ? a().level : void 0,
                    o = () => {
                      n.reject(
                        new y("User cancelled attempted verification", {
                          code: "reverification_cancelled",
                        })
                      );
                    },
                    l = () => {
                      n.resolve(!0);
                    };
                  void 0 === t.onNeedsReverification
                    ? t.openUIComponent?.({
                        level: s,
                        afterVerification: l,
                        afterVerificationCancelled: o,
                      })
                    : t.onNeedsReverification({
                        cancel: o,
                        complete: l,
                        level: s,
                      }),
                    await n.promise,
                    (i = await tD(e(...r)));
                }
                return i;
              };
            })(i.current)(...e);
          },
          [r, n]
        )
      );
    };
    function tK(e) {
      let t = te(),
        r = e?.enabled ?? !0,
        n = t.__internal_environment,
        i = tE(),
        a = ty(),
        s = n?.commerceSettings.billing.user.enabled,
        o = n?.commerceSettings.billing.organization.enabled,
        l = e?.for === "organization" ? o : e?.for === "user" ? s : s || o,
        u = e?.for === "organization",
        c = !(e?.authenticated ?? !0) || ((!u || !!a?.id) && !!i?.id);
      return l && r && t.loaded && c;
    }
    function tN({ hookName: e, resourceType: t, useFetcher: r, options: n }) {
      return function (i) {
        let { for: a, enabled: s, ...o } = i || {},
          l = a || "user";
        tl(e);
        let u = r(l),
          c = tg(o, {
            initialPage: 1,
            pageSize: 10,
            keepPreviousData: !1,
            infinite: !1,
            __experimental_mode: void 0,
          }),
          d = te(),
          p = tE(),
          h = ty();
        d.telemetry?.record(ek(e));
        let f = "organization" === l,
          g = tK({ for: l, enabled: s, authenticated: !n?.unauthenticated }),
          m =
            void 0 === o
              ? void 0
              : {
                  initialPage: c.initialPage,
                  pageSize: c.pageSize,
                  ...(n?.unauthenticated ? {} : f ? { orgId: h?.id } : {}),
                },
          y = !!m && d.loaded && !!g;
        return tm({
          fetcher: u,
          config: {
            keepPreviousData: c.keepPreviousData,
            infinite: c.infinite,
            enabled: y,
            ...(n?.unauthenticated ? {} : { isSignedIn: null !== p }),
            __experimental_mode: c.__experimental_mode,
            initialPage: c.initialPage,
            pageSize: c.pageSize,
          },
          keys: tu({
            stablePrefix: t,
            authenticated: !n?.unauthenticated,
            tracked: n?.unauthenticated
              ? { for: l }
              : { userId: p?.id, ...(f ? { orgId: h?.id } : {}) },
            untracked: { args: m },
          }),
        });
      };
    }
    tN({
      hookName: "useStatements",
      resourceType: "billing-statements",
      useFetcher: () => {
        let e = te();
        if (e.loaded) return e.billing.getStatements;
      },
    }),
      tN({
        hookName: "usePaymentAttempts",
        resourceType: "billing-payment-attempts",
        useFetcher: () => {
          let e = te();
          if (e.loaded) return e.billing.getPaymentAttempts;
        },
      }),
      tN({
        hookName: "usePaymentMethods",
        resourceType: "billing-payment-methods",
        useFetcher: (e) => {
          let t = ty(),
            r = tE();
          return "organization" === e
            ? t?.getPaymentMethods
            : r?.getPaymentMethods;
        },
      }),
      tN({
        hookName: "usePlans",
        resourceType: "billing-plans",
        useFetcher: (e) => {
          let t = te();
          if (t.loaded) return (r) => t.billing.getPlans({ ...r, for: e });
        },
        options: { unauthenticated: !0 },
      });
    let tQ = (e) => {
      let t = ts(),
        { for: r, planId: n, planPeriod: i } = e || t,
        a = ty(),
        { isLoaded: s, user: o } = tU(),
        l = te();
      if (null === o && s)
        throw Error(
          'Clerk: Ensure that `useCheckout` is inside a component wrapped with `<Show when="signed-in" />`.'
        );
      if (s && "organization" === r && null === a)
        throw Error(
          "Clerk: Ensure your flow checks for an active organization. Retrieve `orgId` from `useAuth()` and confirm it is defined. For SSR, see: https://clerk.com/docs/reference/backend/types/auth-object#how-to-access-the-auth-object"
        );
      let u = (0, eR.useCallback)(
          () => l.__experimental_checkout({ planId: n, planPeriod: i, for: r }),
          [o?.id, a?.id, n, i, r]
        ),
        c = (0, eR.useCallback)(
          (e) =>
            l.loaded
              ? l.__internal_state.__internal_effect(() => {
                  u(), e();
                })
              : () => {},
          [u, l.loaded, l.__internal_state]
        ),
        d = (0, eR.useCallback)(() => u(), [u]);
      return (0, eR.useSyncExternalStore)(c, d, d);
    };
    function tq(e) {
      let t = e.clerk;
      if (
        (t ||
          (function () {
            throw Error(
              "ClerkJS: Clerk instance not found. Make sure Clerk is initialized before using any Clerk components."
            );
          })(),
        e.initialState instanceof Promise &&
          !("use" in eR.default && "function" == typeof eR.default.use))
      )
        throw Error(
          "initialState cannot be a promise if React version is less than 19"
        );
      let r = eR.default.useMemo(() => ({ value: t }), [e.clerkStatus]);
      return eR.default.createElement(
        tn,
        { initialState: e.initialState },
        eR.default.createElement(
          e3.Provider,
          { value: r },
          eR.default.createElement(to, { value: void 0 }, e.children)
        )
      );
    }
    let t$ = (e) => {
        let t = (0, eR.useRef)(e);
        return (
          (0, eR.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      },
      tB = (e, t, r) => {
        let n = !!r,
          i = (0, eR.useRef)(r);
        (0, eR.useEffect)(() => {
          i.current = r;
        }, [r]),
          (0, eR.useEffect)(() => {
            if (!n || !e) return () => {};
            let r = (...e) => {
              i.current && i.current(...e);
            };
            return (
              e.on(t, r),
              () => {
                e.off(t, r);
              }
            );
          }, [n, t, e, i]);
      },
      tW = eR.default.createContext(null);
    tW.displayName = "ElementsContext";
    let tV = (e, t) => {
        if (!e)
          throw Error(
            `Could not find Elements context; You need to wrap the part of your app that ${t} in an <Elements> provider.`
          );
        return e;
      },
      tG = ({ stripe: e, options: t, children: r }) => {
        let n = eR.default.useMemo(() => tH(e), [e]),
          [i, a] = eR.default.useState(() => ({
            stripe: "sync" === n.tag ? n.stripe : null,
            elements: "sync" === n.tag ? n.stripe.elements(t) : null,
          }));
        eR.default.useEffect(() => {
          let e = !0,
            r = (e) => {
              a((r) => (r.stripe ? r : { stripe: e, elements: e.elements(t) }));
            };
          return (
            "async" !== n.tag || i.stripe
              ? "sync" !== n.tag || i.stripe || r(n.stripe)
              : n.stripePromise.then((t) => {
                  t && e && r(t);
                }),
            () => {
              e = !1;
            }
          );
        }, [n, i, t]);
        let s = t$(e);
        eR.default.useEffect(() => {
          null !== s &&
            s !== e &&
            console.warn(
              "Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it."
            );
        }, [s, e]);
        let o = t$(t);
        return (
          eR.default.useEffect(() => {
            if (!i.elements) return;
            let e = t1(t, o, ["clientSecret", "fonts"]);
            e && i.elements.update(e);
          }, [t, o, i.elements]),
          eR.default.createElement(tW.Provider, { value: i }, r)
        );
      },
      tJ =
        "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
      tY = (e, t = tJ) => {
        if (null === e || t0(e)) return e;
        throw Error(t);
      },
      tH = (e, t = tJ) => {
        if (tX(e))
          return {
            tag: "async",
            stripePromise: Promise.resolve(e).then((e) => tY(e, t)),
          };
        let r = tY(e, t);
        return null === r ? { tag: "empty" } : { tag: "sync", stripe: r };
      },
      tZ = (e) => null !== e && "object" == typeof e,
      tX = (e) => tZ(e) && "function" == typeof e.then,
      t0 = (e) =>
        tZ(e) &&
        "function" == typeof e.elements &&
        "function" == typeof e.createToken &&
        "function" == typeof e.createPaymentMethod &&
        "function" == typeof e.confirmCardPayment,
      t1 = (e, t, r) =>
        tZ(e)
          ? Object.keys(e).reduce((n, i) => {
              let a = !tZ(t) || !t4(e[i], t[i]);
              return r.includes(i)
                ? (a &&
                    console.warn(
                      `Unsupported prop change: options.${i} is not a mutable property.`
                    ),
                  n)
                : a
                ? { ...(n || {}), [i]: e[i] }
                : n;
            }, null)
          : null,
      t2 = "[object Object]",
      t4 = (e, t) => {
        if (!tZ(e) || !tZ(t)) return e === t;
        let r = Array.isArray(e);
        if (r !== Array.isArray(t)) return !1;
        let n = Object.prototype.toString.call(e) === t2;
        if (n !== (Object.prototype.toString.call(t) === t2)) return !1;
        if (!n && !r) return e === t;
        let i = Object.keys(e),
          a = Object.keys(t);
        if (i.length !== a.length) return !1;
        let s = {};
        for (let e = 0; e < i.length; e += 1) s[i[e]] = !0;
        for (let e = 0; e < a.length; e += 1) s[a[e]] = !0;
        let o = Object.keys(s);
        return o.length === i.length && o.every((r) => t4(e[r], t[r]));
      },
      t5 = (e) => tV(eR.default.useContext(tW), e),
      t8 =
        ((p = "payment"),
        (h = "u" < typeof window),
        (l = `${p.charAt(0).toUpperCase() + p.slice(1)}Element`),
        ((u = h
          ? (e) => {
              t5(`mounts <${l}>`);
              let { id: t, className: r } = e;
              return eR.default.createElement("div", { id: t, className: r });
            }
          : ({
              id: e,
              className: t,
              fallback: r,
              options: n = {},
              onBlur: i,
              onFocus: a,
              onReady: s,
              onChange: o,
              onEscape: u,
              onClick: c,
              onLoadError: d,
              onLoaderStart: h,
              onNetworksChange: f,
              onConfirm: g,
              onCancel: m,
              onShippingAddressChange: y,
              onShippingRateChange: v,
            }) => {
              let b,
                P = t5(`mounts <${l}>`),
                k = "elements" in P ? P.elements : null,
                [_, E] = eR.default.useState(null),
                S = eR.default.useRef(null),
                w = eR.default.useRef(null),
                [C, R] = (0, eR.useState)(!1);
              tB(_, "blur", i),
                tB(_, "focus", a),
                tB(_, "escape", u),
                tB(_, "click", c),
                tB(_, "loaderror", d),
                tB(_, "loaderstart", h),
                tB(_, "networkschange", f),
                tB(_, "confirm", g),
                tB(_, "cancel", m),
                tB(_, "shippingaddresschange", y),
                tB(_, "shippingratechange", v),
                tB(_, "change", o),
                s &&
                  (b = () => {
                    R(!0), s(_);
                  }),
                tB(_, "ready", b),
                eR.default.useLayoutEffect(() => {
                  if (null === S.current && null !== w.current && k) {
                    let e = null;
                    k && (e = k.create(p, n)),
                      (S.current = e),
                      E(e),
                      e && e.mount(w.current);
                  }
                }, [k, n]);
              let I = t$(n);
              return (
                eR.default.useEffect(() => {
                  if (!S.current) return;
                  let e = t1(n, I, ["paymentRequest"]);
                  e && "update" in S.current && S.current.update(e);
                }, [n, I]),
                eR.default.useLayoutEffect(
                  () => () => {
                    if (S.current && "function" == typeof S.current.destroy)
                      try {
                        S.current.destroy(), (S.current = null);
                      } catch {}
                  },
                  []
                ),
                eR.default.createElement(
                  eR.default.Fragment,
                  null,
                  !C && r,
                  eR.default.createElement("div", {
                    id: e,
                    style: {
                      height: C ? "unset" : "0px",
                      visibility: C ? "visible" : "hidden",
                    },
                    className: t,
                    ref: w,
                  })
                )
              );
            }).displayName = l),
        (u.__elementType = p),
        u),
      [t6, t9] = e7("PaymentElementContext"),
      [t7, t3] = e7("StripeUtilsContext"),
      re = ({ children: e }) => {
        let t = (() => {
            let { stripe: e } = t5("calls useStripe()");
            return e;
          })(),
          r = (() => {
            let { elements: e } = tV(
              eR.default.useContext(tW),
              "calls useElements()"
            );
            return e;
          })();
        return eR.default.createElement(
          t7.Provider,
          { value: { value: { stripe: t, elements: r } } },
          e
        );
      },
      rt = ({ children: e }) =>
        eR.default.createElement(t7.Provider, { value: { value: {} } }, e),
      rr = ({ children: e, ...t }) => {
        let r = ((e = "user") => {
            let t,
              r =
                ((t = tb()),
                th(
                  {
                    queryKey: ["clerk-stripe-sdk"],
                    queryFn: async () => ({
                      loadStripe: await t.__internal_loadStripeJs(),
                    }),
                    staleTime: 1 / 0,
                    refetchOnWindowFocus: !1,
                    placeholderData: tc(!0),
                  },
                  eJ
                ).data ?? null),
              n = tb().__internal_environment,
              { initializedPaymentMethod: i, initializePaymentMethod: a } =
                (function (e) {
                  let { for: t } = e ?? {},
                    r = ty(),
                    n = tE(),
                    i = "organization" === t ? r : n,
                    a = tK(e),
                    s = "billing-payment-method-initialize",
                    o = (0, eR.useMemo)(
                      () => [s, !0, { resourceId: i?.id }, {}],
                      [i?.id]
                    ),
                    l = !!i?.id && a;
                  tf({
                    isSignedOut: null === n,
                    authenticated: !0,
                    stableKeys: s,
                  });
                  let u = th(
                      {
                        queryKey: o,
                        queryFn: async () => {
                          if (i)
                            return i.initializePaymentMethod({
                              gateway: "stripe",
                            });
                        },
                        enabled: l,
                        staleTime: 6e4,
                        refetchOnWindowFocus: !1,
                        placeholderData: tc(l),
                      },
                      eJ
                    ),
                    [c] = tp(),
                    d = (0, eR.useCallback)(async () => {
                      if (!i) return;
                      let e = await i.initializePaymentMethod({
                        gateway: "stripe",
                      });
                      return c.setQueryData(o, e), e;
                    }, [c, o, i]);
                  return {
                    initializedPaymentMethod: u.data ?? void 0,
                    initializePaymentMethod: d,
                  };
                })({ for: e }),
              s = n?.commerceSettings.billing.stripePublishableKey ?? void 0;
            return {
              stripe: (function (e) {
                let {
                    stripeClerkLibs: t,
                    externalGatewayId: r,
                    stripePublishableKey: n,
                  } = e,
                  i = (0, eR.useMemo)(
                    () => [
                      "stripe-sdk",
                      { externalGatewayId: r, stripePublishableKey: n },
                    ],
                    [r, n]
                  ),
                  a = tK({ authenticated: !0 });
                return th(
                  {
                    queryKey: i,
                    queryFn: () =>
                      t && r && n
                        ? t.loadStripe(n, { stripeAccount: r })
                        : null,
                    enabled: !!(t && r && n) && a,
                    staleTime: 6e4,
                    refetchOnWindowFocus: !1,
                    placeholderData: tc(!0),
                  },
                  eJ
                ).data;
              })({
                stripeClerkLibs: r,
                externalGatewayId: i?.externalGatewayId,
                stripePublishableKey: s,
              }),
              initializePaymentMethod: a,
              externalClientSecret: i?.externalClientSecret,
              paymentMethodOrder: i?.paymentMethodOrder,
            };
          })(t.for),
          [n, i] = (0, eR.useState)(!1);
        return eR.default.createElement(
          t6.Provider,
          {
            value: {
              value: {
                ...t,
                ...r,
                setIsPaymentElementReady: i,
                isPaymentElementReady: n,
              },
            },
          },
          e
        );
      },
      rn = ({ children: e, ...t }) =>
        eR.default.createElement(rr, t, eR.default.createElement(ri, null, e)),
      ri = (e) => {
        let { stripe: t, externalClientSecret: r, stripeAppearance: n } = t9(),
          i = (() => {
            let e = tb(),
              t = "en";
            try {
              t = e.__internal_getOption("localization")?.locale || "en";
            } catch {}
            return t.split("-")[0];
          })();
        return t && r
          ? eR.default.createElement(
              tG,
              {
                key: r,
                stripe: t,
                options: {
                  loader: "never",
                  clientSecret: r,
                  appearance: { variables: n },
                  locale: i,
                },
              },
              eR.default.createElement(re, null, e.children)
            )
          : eR.default.createElement(rt, null, e.children);
      },
      ra = ({ fallback: e }) => {
        let {
            setIsPaymentElementReady: t,
            paymentMethodOrder: r,
            checkout: n,
            stripe: i,
            externalClientSecret: a,
            paymentDescription: s,
            for: o,
          } = t9(),
          l = tb().__internal_environment,
          u = (0, eR.useMemo)(() => {
            if (n && n.totals && n.plan)
              return {
                recurringPaymentRequest: {
                  paymentDescription: s || "",
                  managementURL:
                    "organization" === o
                      ? l?.displayConfig.organizationProfileUrl || ""
                      : l?.displayConfig.userProfileUrl || "",
                  regularBilling: {
                    amount:
                      n.totals.totalDueNow?.amount ||
                      n.totals.grandTotal.amount,
                    label: n.plan.name,
                    recurringPaymentIntervalUnit:
                      "annual" === n.planPeriod ? "year" : "month",
                  },
                },
              };
          }, [n, s, o, l]),
          c = (0, eR.useMemo)(
            () => ({
              layout: { type: "tabs", defaultCollapsed: !1 },
              paymentMethodOrder: r,
              applePay: u,
            }),
            [u, r]
          ),
          d = (0, eR.useCallback)(() => {
            t(!0);
          }, [t]);
        return i && a
          ? eR.default.createElement(t8, {
              fallback: e,
              onReady: d,
              options: c,
            })
          : eR.default.createElement(eR.default.Fragment, null, e);
      },
      rs = () => {
        throw Error(
          "Clerk: Unable to submit, Stripe libraries are not yet loaded. Be sure to check `isFormReady` before calling `submit`."
        );
      },
      ro = () => {
        let { isPaymentElementReady: e, initializePaymentMethod: t } = t9(),
          { stripe: r, elements: n } = t3(),
          { externalClientSecret: i } = t9(),
          a = (0, eR.useCallback)(async () => {
            if (!r || !n) return rs();
            let { setupIntent: e, error: t } = await r.confirmSetup({
              elements: n,
              confirmParams: { return_url: window.location.href },
              redirect: "if_required",
            });
            return t
              ? {
                  data: null,
                  error: {
                    gateway: "stripe",
                    error: { code: t.code, message: t.message, type: t.type },
                  },
                }
              : {
                  data: { gateway: "stripe", paymentToken: e.payment_method },
                  error: null,
                };
          }, [r, n]),
          s = (0, eR.useCallback)(async () => {
            if (!r || !n) return rs();
            await t();
          }, [r, n, t]),
          o = !!(r && i);
        return o
          ? {
              submit: a,
              reset: s,
              isFormReady: e,
              provider: { name: "stripe" },
              isProviderReady: o,
            }
          : {
              submit: rs,
              reset: rs,
              isFormReady: !1,
              provider: void 0,
              isProviderReady: !1,
            };
      },
      [rl, , ru] = e7("PortalProvider"),
      rc = ({ children: e, getContainer: t }) => {
        let r = eR.default.useMemo(() => ({ value: { getContainer: t } }), [t]);
        return eR.default.createElement(rl.Provider, { value: r }, e);
      };
    rc.displayName = "UNSAFE_PortalProvider";
    let rd = () => {
      let e = ru();
      return e && "getContainer" in e && e.getContainer
        ? e.getContainer
        : () => null;
    };
    e.s(
      [
        "ClerkContextProvider",
        () => tq,
        "InitialStateProvider",
        () => tn,
        "UNSAFE_PortalProvider",
        () => rc,
        "__experimental_CheckoutProvider",
        () => to,
        "__experimental_PaymentElement",
        () => ra,
        "__experimental_PaymentElementProvider",
        () => rn,
        "__experimental_useCheckout",
        () => tQ,
        "__experimental_usePaymentElement",
        () => ro,
        "__internal_useSessionBase",
        () => tv,
        "isDeeplyEqual",
        () => tA,
        "useAssertWrappedByClerkProvider",
        () => tl,
        "useClerk",
        () => tb,
        "useClerkInstanceContext",
        () => te,
        "useInitialStateContext",
        () => ti,
        "useOrganization",
        () => t_,
        "useOrganizationCreationDefaults",
        () => tw,
        "useOrganizationList",
        () => tR,
        "usePortalRoot",
        () => rd,
        "useReverification",
        () => tj,
        "useSession",
        () => tz,
        "useSessionList",
        () => tL,
        "useUser",
        () => tU,
      ],
      93755
    );
    var rp = O({ packageName: "@clerk/react" });
    function rh(e) {
      rp.setMessages(e).setPackageName(e);
    }
    var rf = (e) => {
      tl(() => {
        rp.throwMissingClerkProviderError({ source: e });
      });
    };
    e.s(
      [
        "errorThrower",
        () => rp,
        "setErrorThrowerOptions",
        () => rh,
        "useAssertWrappedByClerkProvider",
        () => rf,
        "useIsomorphicClerkContext",
        () => te,
      ],
      22485
    ),
      e.i(19981);
    var rg = e.i(68756),
      rg = rg,
      rm = eR;
    let ry = {
        get url() {
          return `file://${e.P(
            "node_modules/.pnpm/@clerk+shared@4.4.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@clerk/shared/dist/runtime/getEnvVariable.mjs"
          )}`;
        },
      },
      rv = (e, t) => {
        if (
          void 0 !== el.default &&
          el.default.env &&
          "string" == typeof el.default.env[e]
        )
          return el.default.env[e];
        if (ry.env && "string" == typeof ry.env[e]) return ry.env[e];
        if (t?.cloudflare?.env) return t.cloudflare.env[e] || "";
        if (t?.env) return t.env[e] || "";
        if (t && "string" == typeof t[e]) return t[e];
        try {
          return globalThis[e];
        } catch {}
        return "";
      };
    var rb = e.i(93739);
    let rP = (e, ...t) => {
      let r = { ...e };
      for (let e of t) delete r[e];
      return r;
    };
    function rk() {
      return "u" > typeof window;
    }
    e.s([], 78688);
    let r_ = RegExp(
      "bot|spider|crawl|APIs-Google|AdsBot|Googlebot|mediapartners|Google Favicon|FeedFetcher|Google-Read-Aloud|DuplexWeb-Google|googleweblight|bing|yandex|baidu|duckduck|yahoo|ecosia|ia_archiver|facebook|instagram|pinterest|reddit|slack|twitter|whatsapp|youtube|semrush",
      "i"
    );
    function rE(e) {
      return !!e && r_.test(e);
    }
    function rS() {
      let e = rk() ? window?.navigator : null;
      return !!e && !rE(e?.userAgent) && !e?.webdriver;
    }
    function rw() {
      let e = rk() ? window?.navigator : null;
      return !!e && ("boolean" != typeof e.onLine || !!e.onLine);
    }
    function rC() {
      return rw() && rS();
    }
    e.s(
      [
        "a",
        () => rE,
        "i",
        () => rC,
        "n",
        () => rw,
        "r",
        () => rS,
        "t",
        () => rk,
      ],
      40889
    ),
      e.s([], 69545),
      e.s(["inBrowser", () => rk], 24115);
    var rR = (e) =>
        `The <${e}/> component uses path-based routing by default unless a different routing strategy is provided using the \`routing\` prop. When path-based routing is used, you need to provide the path where the component is mounted on by using the \`path\` prop. Example: <${e} path={'/my-path'} />`,
      rI = (e) =>
        `The \`path\` prop will only be respected when the Clerk component uses path-based routing. To resolve this error, pass \`routing='path'\` to the <${e}/> component, or drop the \`path\` prop to switch to hash-based routing. For more details please refer to our docs: https://clerk.com/docs`,
      rO = (e) => (t) => {
        try {
          return rm.default.Children.only(e);
        } catch {
          return rp.throw(
            `You've passed multiple children components to <${t}/>. You can only pass a single child component or text.`
          );
        }
      },
      rz = (e, t) => (
        e || (e = t),
        "string" == typeof e &&
          (e = rm.default.createElement("button", null, e)),
        e
      ),
      rx =
        (e) =>
        (...t) => {
          if (e && "function" == typeof e) return e(...t);
        },
      rM = (e) => {
        let t = ((e, t) =>
          void 0 !== e ? e : rv(`VITE_${t}`) || rv(t) || void 0)(
          e.publishableKey,
          "CLERK_PUBLISHABLE_KEY"
        );
        return { ...e, ...(void 0 !== t && { publishableKey: t }) };
      };
    function rT(e) {
      return "function" == typeof e;
    }
    var rL = new Map();
    function rF(e, t, r) {
      let n = e.displayName || e.name || t || "Component",
        i = (n) => (
          !(function (e, t, r = 1) {
            rm.default.useEffect(() => {
              let n = rL.get(e) || 0;
              return n == r
                ? rp.throw(t)
                : (rL.set(e, n + 1),
                  () => {
                    rL.set(e, (rL.get(e) || 1) - 1);
                  });
            }, []);
          })(t, r),
          rm.default.createElement(e, { ...n })
        );
      return (i.displayName = `withMaxAllowedInstancesGuard(${n})`), i;
    }
    var rU = (e) => {
        let [t, r] = (0, rm.useState)(new Map());
        return e.map((e) => ({
          id: e.id,
          mount: (t) => r((r) => new Map(r).set(String(e.id), t)),
          unmount: () =>
            r((t) => {
              let r = new Map(t);
              return r.set(String(e.id), null), r;
            }),
          portal: () => {
            let r = t.get(String(e.id));
            return r ? (0, rb.createPortal)(e.component, r) : null;
          },
        }));
      },
      rA = (e, t) =>
        !!e &&
        rm.default.isValidElement(e) &&
        (null == e ? void 0 : e.type) === t,
      rD = (e, t) =>
        rN(
          {
            children: e,
            reorderItemsLabels: ["account", "security", "billing", "apiKeys"],
            LinkComponent: r4,
            PageComponent: r2,
            MenuItemsComponent: r6,
            componentName: "UserProfile",
          },
          t
        ),
      rj = (e, t) =>
        rN(
          {
            children: e,
            reorderItemsLabels: ["general", "members", "billing", "apiKeys"],
            LinkComponent: nt,
            PageComponent: ne,
            componentName: "OrganizationProfile",
          },
          t
        ),
      rK = (e) => {
        let t = [],
          r = [nt, ne, r6, r2, r4];
        return (
          rm.default.Children.forEach(e, (e) => {
            r.some((t) => rA(e, t)) || t.push(e);
          }),
          t
        );
      },
      rN = (e, t) => {
        let {
            children: r,
            LinkComponent: n,
            PageComponent: i,
            MenuItemsComponent: a,
            reorderItemsLabels: s,
            componentName: o,
          } = e,
          { allowForAnyChildren: l = !1 } = t || {},
          u = [];
        rm.default.Children.forEach(r, (e) => {
          if (!rA(e, i) && !rA(e, n) && !rA(e, a)) {
            e &&
              !l &&
              (0, rg.i)(
                `<${o} /> can only accept <${o}.Page /> and <${o}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`
              );
            return;
          }
          let { props: t } = e,
            { children: r, label: c, url: d, labelIcon: p } = t;
          if (rA(e, i))
            if (rQ(t, s)) u.push({ label: c });
            else if (rq(t))
              u.push({ label: c, labelIcon: p, children: r, url: d });
            else
              return void (0, rg.i)(
                `Missing props. <${o}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`
              );
          if (rA(e, n))
            if (r$(t)) u.push({ label: c, labelIcon: p, url: d });
            else
              return void (0, rg.i)(
                `Missing props. <${o}.Link /> component requires the following props: url, label and labelIcon.`
              );
        });
        let c = [],
          d = [],
          p = [];
        u.forEach((e, t) => {
          if (rq(e)) {
            c.push({ component: e.children, id: t }),
              d.push({ component: e.labelIcon, id: t });
            return;
          }
          r$(e) && p.push({ component: e.labelIcon, id: t });
        });
        let h = rU(c),
          f = rU(d),
          g = rU(p),
          m = [],
          y = [];
        return (
          u.forEach((e, t) => {
            if (rQ(e, s)) return void m.push({ label: e.label });
            if (rq(e)) {
              let {
                  portal: r,
                  mount: n,
                  unmount: i,
                } = h.find((e) => e.id === t),
                { portal: a, mount: s, unmount: o } = f.find((e) => e.id === t);
              m.push({
                label: e.label,
                url: e.url,
                mount: n,
                unmount: i,
                mountIcon: s,
                unmountIcon: o,
              }),
                y.push(r),
                y.push(a);
              return;
            }
            if (r$(e)) {
              let {
                portal: r,
                mount: n,
                unmount: i,
              } = g.find((e) => e.id === t);
              m.push({
                label: e.label,
                url: e.url,
                mountIcon: n,
                unmountIcon: i,
              }),
                y.push(r);
              return;
            }
          }),
          { customPages: m, customPagesPortals: y }
        );
      },
      rQ = (e, t) => {
        let { children: r, label: n, url: i, labelIcon: a } = e;
        return !r && !i && !a && t.some((e) => e === n);
      },
      rq = (e) => {
        let { children: t, label: r, url: n, labelIcon: i } = e;
        return !!t && !!n && !!i && !!r;
      },
      r$ = (e) => {
        let { children: t, label: r, url: n, labelIcon: i } = e;
        return !t && !!n && !!i && !!r;
      },
      rB = (e, t) => {
        let { children: r, label: n, onClick: i, labelIcon: a } = e;
        return !r && !i && !a && t.some((e) => e === n);
      },
      rW = (e) => {
        let { label: t, labelIcon: r, onClick: n, open: i } = e;
        return !!r && !!t && ("function" == typeof n || "string" == typeof i);
      },
      rV = (e) => {
        let { label: t, href: r, labelIcon: n } = e;
        return !!r && !!n && !!t;
      },
      rG =
        ((c = (f = {
          childList: !0,
          subtree: !0,
          isReady: (e, t) => {
            var r;
            return (
              !!(null == e ? void 0 : e.childElementCount) &&
              (null == (r = null == e ? void 0 : e.matches)
                ? void 0
                : r.call(e, t)) &&
              e.childElementCount > 0
            );
          },
        }).isReady),
        (e) =>
          new Promise((t, r) => {
            let {
              root: n = null == document ? void 0 : document.body,
              selector: i,
              timeout: a = 0,
            } = e;
            if (!n) return void r(Error("No root element provided"));
            let s = n;
            if ((i && (s = null == n ? void 0 : n.querySelector(i)), c(s, i)))
              return void t();
            let o = new MutationObserver((e) => {
              for (let r of e)
                if (
                  (!s && i && (s = null == n ? void 0 : n.querySelector(i)),
                  ((f.childList && "childList" === r.type) ||
                    (f.attributes && "attributes" === r.type)) &&
                    c(s, i))
                ) {
                  o.disconnect(), t();
                  return;
                }
            });
            o.observe(n, f),
              a > 0 &&
                setTimeout(() => {
                  o.disconnect(), r(Error(`Timeout waiting for ${i}`));
                }, a);
          }));
    function rJ(e, t) {
      let r = (0, rm.useRef)(),
        [n, i] = (0, rm.useState)("rendering");
      return (
        (0, rm.useEffect)(() => {
          if (!e)
            throw Error(
              "Clerk: no component name provided, unable to detect mount."
            );
          if ("u" > typeof window && !r.current) {
            let n = `[data-clerk-component="${e}"]`,
              a = null == t ? void 0 : t.selector;
            r.current = rG({ selector: a ? n + a : n })
              .then(() => {
                i("rendered");
              })
              .catch(() => {
                i("error");
              });
          }
        }, [e, null == t ? void 0 : t.selector]),
        n
      );
    }
    var rY = (e) =>
        null == e
          ? void 0
          : e.map(({ mountIcon: e, unmountIcon: t, ...r }) => r),
      rH = class extends rm.default.PureComponent {
        constructor() {
          super(...arguments), (this.rootRef = rm.default.createRef());
        }
        componentDidUpdate(e) {
          var t, r, n, i;
          if (!("mount" in e) || !("mount" in this.props)) return;
          let a = rP(e.props, "customPages", "customMenuItems", "children"),
            s = rP(
              this.props.props,
              "customPages",
              "customMenuItems",
              "children"
            ),
            o =
              (null == (t = a.customPages) ? void 0 : t.length) !==
              (null == (r = s.customPages) ? void 0 : r.length),
            l =
              (null == (n = a.customMenuItems) ? void 0 : n.length) !==
              (null == (i = s.customMenuItems) ? void 0 : i.length),
            u = rY(e.props.customMenuItems),
            c = rY(this.props.props.customMenuItems);
          (!tA(a, s) || !tA(u, c) || o || l) &&
            this.rootRef.current &&
            this.props.updateProps({
              node: this.rootRef.current,
              props: this.props.props,
            });
        }
        componentDidMount() {
          this.rootRef.current &&
            ("mount" in this.props &&
              this.props.mount(this.rootRef.current, this.props.props),
            "open" in this.props && this.props.open(this.props.props));
        }
        componentWillUnmount() {
          this.rootRef.current &&
            ("mount" in this.props && this.props.unmount(this.rootRef.current),
            "open" in this.props && this.props.close());
        }
        render() {
          let { hideRootHtmlElement: e = !1 } = this.props,
            t = {
              ref: this.rootRef,
              ...this.props.rootProps,
              ...(this.props.component && {
                "data-clerk-component": this.props.component,
              }),
            };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            !e && rm.default.createElement("div", { ...t }),
            this.props.children
          );
        }
      },
      rZ = (e, t) => {
        let r =
          ("string" == typeof t ? t : null == t ? void 0 : t.component) ||
          e.displayName ||
          e.name ||
          "Component";
        e.displayName = r;
        let n = "string" == typeof t ? void 0 : t,
          i = (t) => {
            rf(r || "withClerk");
            let i = te(),
              a = rd();
            return i.loaded || (null == n ? void 0 : n.renderWhileLoading)
              ? rm.default.createElement(e, {
                  getContainer: a,
                  ...t,
                  component: r,
                  clerk: i,
                })
              : null;
          };
        return (i.displayName = `withClerk(${r})`), i;
      },
      rX = (e) => {
        var t, r;
        return rm.default.createElement(
          rm.default.Fragment,
          null,
          null == (t = null == e ? void 0 : e.customPagesPortals)
            ? void 0
            : t.map((e, t) => (0, rm.createElement)(e, { key: t })),
          null == (r = null == e ? void 0 : e.customMenuItemsPortals)
            ? void 0
            : r.map((e, t) => (0, rm.createElement)(e, { key: t }))
        );
      },
      r0 = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountSignIn,
                unmount: e.unmountSignIn,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "SignIn", renderWhileLoading: !0 }
      ),
      r1 = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountSignUp,
                unmount: e.unmountSignUp,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "SignUp", renderWhileLoading: !0 }
      );
    function r2({ children: e }) {
      return (
        (0, rg.i)(
          "<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    function r4({ children: e }) {
      return (
        (0, rg.i)(
          "<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    var r5 = Object.assign(
        rZ(
          ({ clerk: e, component: t, fallback: r, ...n }) => {
            let i = "rendering" === rJ(t) || !e.loaded,
              a = { ...(i && r && { style: { display: "none" } }) },
              { customPages: s, customPagesPortals: o } = rD(n.children);
            return rm.default.createElement(
              rm.default.Fragment,
              null,
              i && r,
              rm.default.createElement(
                rH,
                {
                  component: t,
                  mount: e.mountUserProfile,
                  unmount: e.unmountUserProfile,
                  updateProps: e.__internal_updateProps,
                  props: { ...n, customPages: s },
                  rootProps: a,
                },
                rm.default.createElement(rX, { customPagesPortals: o })
              )
            );
          },
          { component: "UserProfile", renderWhileLoading: !0 }
        ),
        { Page: r2, Link: r4 }
      ),
      r8 = (0, rm.createContext)({
        mount: () => {},
        unmount: () => {},
        updateProps: () => {},
      });
    function r6({ children: e }) {
      return (
        (0, rg.i)(
          "<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    function r9({ children: e }) {
      return (
        (0, rg.i)(
          "<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    function r7({ children: e }) {
      return (
        (0, rg.i)(
          "<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    var r3 = Object.assign(
      rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          var i;
          let a = "rendering" === rJ(t) || !e.loaded,
            s = { ...(a && r && { style: { display: "none" } }) },
            { customPages: o, customPagesPortals: l } = rD(n.children, {
              allowForAnyChildren: !!n.__experimental_asProvider,
            }),
            u = { ...n.userProfileProps, customPages: o },
            { customMenuItems: c, customMenuItemsPortals: d } = (({
              children: e,
              MenuItemsComponent: t,
              MenuActionComponent: r,
              MenuLinkComponent: n,
              UserProfileLinkComponent: i,
              UserProfilePageComponent: a,
              reorderItemsLabels: s,
              allowForAnyChildren: o = !1,
            }) => {
              let l = [],
                u = [],
                c = [];
              rm.default.Children.forEach(e, (e) => {
                if (!rA(e, t) && !rA(e, i) && !rA(e, a)) {
                  e &&
                    !o &&
                    (0, rg.i)(
                      "<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component."
                    );
                  return;
                }
                if (rA(e, i) || rA(e, a)) return;
                let { props: u } = e;
                rm.default.Children.forEach(u.children, (e) => {
                  if (!rA(e, r) && !rA(e, n)) {
                    e &&
                      (0, rg.i)(
                        "<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component."
                      );
                    return;
                  }
                  let { props: t } = e,
                    {
                      label: i,
                      labelIcon: a,
                      href: o,
                      onClick: u,
                      open: c,
                    } = t;
                  if (rA(e, r))
                    if (rB(t, s)) l.push({ label: i });
                    else {
                      if (!rW(t))
                        return void (0, rg.i)(
                          "Missing props. <UserButton.Action /> component requires the following props: label."
                        );
                      let e = { label: i, labelIcon: a };
                      if (void 0 !== u) l.push({ ...e, onClick: u });
                      else {
                        if (void 0 === c)
                          return void (0, rg.i)(
                            "Custom menu item must have either onClick or open property"
                          );
                        l.push({ ...e, open: c.startsWith("/") ? c : `/${c}` });
                      }
                    }
                  if (rA(e, n))
                    if (!rV(t))
                      return void (0, rg.i)(
                        "Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon."
                      );
                    else l.push({ label: i, labelIcon: a, href: o });
                });
              });
              let d = [],
                p = [];
              l.forEach((e, t) => {
                rW(e) && d.push({ component: e.labelIcon, id: t }),
                  rV(e) && p.push({ component: e.labelIcon, id: t });
              });
              let h = rU(d),
                f = rU(p);
              return (
                l.forEach((e, t) => {
                  if ((rB(e, s) && u.push({ label: e.label }), rW(e))) {
                    let {
                        portal: r,
                        mount: n,
                        unmount: i,
                      } = h.find((e) => e.id === t),
                      a = { label: e.label, mountIcon: n, unmountIcon: i };
                    "onClick" in e
                      ? (a.onClick = e.onClick)
                      : "open" in e && (a.open = e.open),
                      u.push(a),
                      c.push(r);
                  }
                  if (rV(e)) {
                    let {
                      portal: r,
                      mount: n,
                      unmount: i,
                    } = f.find((e) => e.id === t);
                    u.push({
                      label: e.label,
                      href: e.href,
                      mountIcon: n,
                      unmountIcon: i,
                    }),
                      c.push(r);
                  }
                }),
                { customMenuItems: u, customMenuItemsPortals: c }
              );
            })({
              children: n.children,
              reorderItemsLabels: ["manageAccount", "signOut"],
              MenuItemsComponent: r6,
              MenuActionComponent: r9,
              MenuLinkComponent: r7,
              UserProfileLinkComponent: r4,
              UserProfilePageComponent: r2,
              allowForAnyChildren:
                null !=
                  (i = { allowForAnyChildren: !!n.__experimental_asProvider }
                    .allowForAnyChildren) && i,
            }),
            p = rK(n.children),
            h = {
              mount: e.mountUserButton,
              unmount: e.unmountUserButton,
              updateProps: e.__internal_updateProps,
              props: { ...n, userProfileProps: u, customMenuItems: c },
            };
          return rm.default.createElement(
            r8.Provider,
            { value: h },
            a && r,
            e.loaded &&
              rm.default.createElement(
                rH,
                {
                  component: t,
                  ...h,
                  hideRootHtmlElement: !!n.__experimental_asProvider,
                  rootProps: s,
                },
                n.__experimental_asProvider ? p : null,
                rm.default.createElement(rX, {
                  customPagesPortals: l,
                  customMenuItemsPortals: d,
                })
              )
          );
        },
        { component: "UserButton", renderWhileLoading: !0 }
      ),
      {
        UserProfilePage: r2,
        UserProfileLink: r4,
        MenuItems: r6,
        Action: r9,
        Link: r7,
        __experimental_Outlet: function (e) {
          let t = (0, rm.useContext)(r8),
            r = { ...t, props: { ...t.props, ...e } };
          return rm.default.createElement(rH, { ...r });
        },
      }
    );
    function ne({ children: e }) {
      return (
        (0, rg.i)(
          "<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    function nt({ children: e }) {
      return (
        (0, rg.i)(
          "<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`."
        ),
        rm.default.createElement(rm.default.Fragment, null, e)
      );
    }
    var nr = Object.assign(
        rZ(
          ({ clerk: e, component: t, fallback: r, ...n }) => {
            let i = "rendering" === rJ(t) || !e.loaded,
              a = { ...(i && r && { style: { display: "none" } }) },
              { customPages: s, customPagesPortals: o } = rj(n.children);
            return rm.default.createElement(
              rm.default.Fragment,
              null,
              i && r,
              e.loaded &&
                rm.default.createElement(
                  rH,
                  {
                    component: t,
                    mount: e.mountOrganizationProfile,
                    unmount: e.unmountOrganizationProfile,
                    updateProps: e.__internal_updateProps,
                    props: { ...n, customPages: s },
                    rootProps: a,
                  },
                  rm.default.createElement(rX, { customPagesPortals: o })
                )
            );
          },
          { component: "OrganizationProfile", renderWhileLoading: !0 }
        ),
        { Page: ne, Link: nt }
      ),
      nn = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountCreateOrganization,
                unmount: e.unmountCreateOrganization,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "CreateOrganization", renderWhileLoading: !0 }
      ),
      ni = (0, rm.createContext)({
        mount: () => {},
        unmount: () => {},
        updateProps: () => {},
      }),
      na = Object.assign(
        rZ(
          ({ clerk: e, component: t, fallback: r, ...n }) => {
            let i = "rendering" === rJ(t) || !e.loaded,
              a = { ...(i && r && { style: { display: "none" } }) },
              { customPages: s, customPagesPortals: o } = rj(n.children, {
                allowForAnyChildren: !!n.__experimental_asProvider,
              }),
              l = { ...n.organizationProfileProps, customPages: s },
              u = rK(n.children),
              c = {
                mount: e.mountOrganizationSwitcher,
                unmount: e.unmountOrganizationSwitcher,
                updateProps: e.__internal_updateProps,
                props: { ...n, organizationProfileProps: l },
                rootProps: a,
                component: t,
              };
            return (
              e.__experimental_prefetchOrganizationSwitcher(),
              rm.default.createElement(
                ni.Provider,
                { value: c },
                rm.default.createElement(
                  rm.default.Fragment,
                  null,
                  i && r,
                  e.loaded &&
                    rm.default.createElement(
                      rH,
                      {
                        ...c,
                        hideRootHtmlElement: !!n.__experimental_asProvider,
                      },
                      n.__experimental_asProvider ? u : null,
                      rm.default.createElement(rX, { customPagesPortals: o })
                    )
                )
              )
            );
          },
          { component: "OrganizationSwitcher", renderWhileLoading: !0 }
        ),
        {
          OrganizationProfilePage: ne,
          OrganizationProfileLink: nt,
          __experimental_Outlet: function (e) {
            let t = (0, rm.useContext)(ni),
              r = { ...t, props: { ...t.props, ...e } };
            return rm.default.createElement(rH, { ...r });
          },
        }
      ),
      ns = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountOrganizationList,
                unmount: e.unmountOrganizationList,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "OrganizationList", renderWhileLoading: !0 }
      ),
      no = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                open: e.openGoogleOneTap,
                close: e.closeGoogleOneTap,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "GoogleOneTap", renderWhileLoading: !0 }
      ),
      nl = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountWaitlist,
                unmount: e.unmountWaitlist,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "Waitlist", renderWhileLoading: !0 }
      ),
      nu = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i =
              "rendering" ===
                rJ(t, { selector: '[data-component-status="ready"]' }) ||
              !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountPricingTable,
                unmount: e.unmountPricingTable,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "PricingTable", renderWhileLoading: !0 }
      ),
      nc = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountAPIKeys,
                unmount: e.unmountAPIKeys,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "ApiKeys", renderWhileLoading: !0 }
      ),
      nd = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountUserAvatar,
                unmount: e.unmountUserAvatar,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "UserAvatar", renderWhileLoading: !0 }
      ),
      np = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountTaskChooseOrganization,
                unmount: e.unmountTaskChooseOrganization,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "TaskChooseOrganization", renderWhileLoading: !0 }
      ),
      nh = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountTaskResetPassword,
                unmount: e.unmountTaskResetPassword,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "TaskResetPassword", renderWhileLoading: !0 }
      ),
      nf = rZ(
        ({ clerk: e, component: t, fallback: r, ...n }) => {
          let i = "rendering" === rJ(t) || !e.loaded,
            a = { ...(i && r && { style: { display: "none" } }) };
          return rm.default.createElement(
            rm.default.Fragment,
            null,
            i && r,
            e.loaded &&
              rm.default.createElement(rH, {
                component: t,
                mount: e.mountTaskSetupMFA,
                unmount: e.unmountTaskSetupMFA,
                updateProps: e.__internal_updateProps,
                props: n,
                rootProps: a,
              })
          );
        },
        { component: "TaskSetupMFA", renderWhileLoading: !0 }
      ),
      ng = {
        actor: void 0,
        factorVerificationAge: null,
        orgId: void 0,
        orgPermissions: void 0,
        orgRole: void 0,
        orgSlug: void 0,
        sessionClaims: void 0,
        sessionId: void 0,
        sessionStatus: void 0,
        userId: void 0,
      },
      nm = (e) =>
        new Promise((t) => {
          let r = (n) => {
            ["ready", "degraded"].includes(n) && (t(), e.off("status", r));
          };
          e.on("status", r, { notify: !0 });
        }),
      ny = (e = {}) => {
        var t;
        let r, n, i, a;
        rf("useAuth");
        let { treatPendingAsSignedOut: s } = null != e ? e : {},
          o =
            ((r = te()),
            (n = ti()),
            (i = (0, rm.useCallback)(() => n, [n])),
            (a = (0, rm.useSyncExternalStore)(
              (0, rm.useCallback)(
                (e) => r.addListener(e, { skipInitialEmit: !0 }),
                [r]
              ),
              (0, rm.useCallback)(
                () =>
                  r.loaded && r.__internal_lastEmittedResources
                    ? r.__internal_lastEmittedResources
                    : i(),
                [r, i]
              ),
              i
            )),
            (0, rm.useMemo)(() => {
              var e;
              return a
                ? {
                    sessionId: (e = !("client" in a)
                      ? ei(!1, {}, a)
                      : ei(!0, a, void 0)).sessionId,
                    sessionStatus: e.sessionStatus,
                    sessionClaims: e.sessionClaims,
                    userId: e.userId,
                    actor: e.actor,
                    orgId: e.orgId,
                    orgRole: e.orgRole,
                    orgSlug: e.orgSlug,
                    orgPermissions: e.orgPermissions,
                    factorVerificationAge: e.factorVerificationAge,
                  }
                : ng;
            }, [a])),
          l = te(),
          u = (0, rm.useCallback)(
            async (e) => {
              if (!rk())
                throw new y(
                  "useAuth().getToken() can only be used in browser environments. To access auth data server-side, see the Auth object reference doc: https://clerk.com/docs/reference/backend/types/auth-object",
                  { code: "clerk_runtime_not_browser" }
                );
              return (await nm(l), l.session) ? l.session.getToken(e) : null;
            },
            [l]
          ),
          c = (0, rm.useCallback)(
            async (...e) => (await nm(l), l.signOut(...e)),
            [l]
          );
        return (
          null == (t = l.telemetry) ||
            t.record(ek("useAuth", { treatPendingAsSignedOut: s })),
          nv({ ...o, getToken: u, signOut: c }, { treatPendingAsSignedOut: s })
        );
      };
    function nv(e, { treatPendingAsSignedOut: t = !0 } = {}) {
      let {
          userId: r,
          orgId: n,
          orgRole: i,
          has: a,
          signOut: s,
          getToken: o,
          orgPermissions: l,
          factorVerificationAge: u,
          sessionClaims: c,
        } = null != e ? e : {},
        d = (0, rm.useCallback)(
          (e) => {
            let t;
            return a
              ? a(e)
              : ((t = {
                  userId: r,
                  orgId: n,
                  orgRole: i,
                  orgPermissions: l,
                  factorVerificationAge: u,
                  features: (null == c ? void 0 : c.fea) || "",
                  plans: (null == c ? void 0 : c.pla) || "",
                }),
                (e) => {
                  if (!t.userId) return !1;
                  let r = ((e, t) => {
                      let { features: r, plans: n } = t;
                      return e.feature && r
                        ? et(r, e.feature)
                        : e.plan && n
                        ? et(n, e.plan)
                        : null;
                    })(e, t),
                    n = ((e, t) => {
                      let { orgId: r, orgRole: n, orgPermissions: i } = t;
                      return (e.role || e.permission) && r && n && i
                        ? e.permission
                          ? i.includes(e.permission.replace(/^(org:)*/, "org:"))
                          : e.role
                          ? n.replace(/^(org:)*/, "org:") ===
                            e.role.replace(/^(org:)*/, "org:")
                          : null
                        : null;
                    })(e, t),
                    i = ((e, { factorVerificationAge: t }) => {
                      if (!e.reverification || !t) return null;
                      let r = en(e.reverification);
                      if (!r) return null;
                      let { level: n, afterMinutes: i } = r(),
                        [a, s] = t,
                        o = -1 !== a ? i > a : null,
                        l = -1 !== s ? i > s : null;
                      switch (n) {
                        case "first_factor":
                          return o;
                        case "second_factor":
                          return -1 !== s ? l : o;
                        case "multi_factor":
                          return -1 === s ? o : o && l;
                      }
                    })(e, t);
                  return [r || n, i].some((e) => null === e)
                    ? [r || n, i].some((e) => !0 === e)
                    : [r || n, i].every((e) => !0 === e);
                })(e);
          },
          [a, r, n, i, l, u, c]
        ),
        p = (({
          authObject: {
            sessionId: e,
            sessionStatus: t,
            userId: r,
            actor: n,
            orgId: i,
            orgRole: a,
            orgSlug: s,
            signOut: o,
            getToken: l,
            has: u,
            sessionClaims: c,
          },
          options: { treatPendingAsSignedOut: d = !0 },
        }) =>
          void 0 === e && void 0 === r
            ? {
                actor: void 0,
                getToken: l,
                has: () => !1,
                isLoaded: !1,
                isSignedIn: void 0,
                orgId: void 0,
                orgRole: void 0,
                orgSlug: void 0,
                sessionClaims: void 0,
                sessionId: e,
                signOut: o,
                userId: r,
              }
            : null === e && null === r
            ? {
                actor: null,
                getToken: l,
                has: () => !1,
                isLoaded: !0,
                isSignedIn: !1,
                orgId: null,
                orgRole: null,
                orgSlug: null,
                sessionClaims: null,
                sessionId: e,
                signOut: o,
                userId: r,
              }
            : d && "pending" === t
            ? {
                actor: null,
                getToken: l,
                has: () => !1,
                isLoaded: !0,
                isSignedIn: !1,
                orgId: null,
                orgRole: null,
                orgSlug: null,
                sessionClaims: null,
                sessionId: null,
                signOut: o,
                userId: null,
              }
            : e && c && r && i && a
            ? {
                actor: n || null,
                getToken: l,
                has: u,
                isLoaded: !0,
                isSignedIn: !0,
                orgId: i,
                orgRole: a,
                orgSlug: s || null,
                sessionClaims: c,
                sessionId: e,
                signOut: o,
                userId: r,
              }
            : e && c && r && !i
            ? {
                actor: n || null,
                getToken: l,
                has: u,
                isLoaded: !0,
                isSignedIn: !0,
                orgId: null,
                orgRole: null,
                orgSlug: null,
                sessionClaims: c,
                sessionId: e,
                signOut: o,
                userId: r,
              }
            : void 0)({
          authObject: { ...e, getToken: o, signOut: s, has: d },
          options: { treatPendingAsSignedOut: t },
        });
      return (
        p ||
        rp.throw(
          "Invalid state. Feel free to submit a bug or reach out to support here: https://clerk.com/support"
        )
      );
    }
    function nb(e) {
      let { startEmailLinkFlow: t, cancelEmailLinkFlow: r } =
        rm.default.useMemo(() => e.createEmailLinkFlow(), [e]);
      return (
        rm.default.useEffect(() => r, []),
        { startEmailLinkFlow: t, cancelEmailLinkFlow: r }
      );
    }
    function nP(e) {
      var t, r, n;
      rf("useClerkSignal");
      let i = te();
      switch (e) {
        case "signIn":
          null == (t = i.telemetry) ||
            t.record(ek("useSignIn", { apiVersion: "2025-11" }));
          break;
        case "signUp":
          null == (r = i.telemetry) ||
            r.record(ek("useSignUp", { apiVersion: "2025-11" }));
          break;
        case "waitlist":
          null == (n = i.telemetry) ||
            n.record(ek("useWaitlist", { apiVersion: "2025-11" }));
      }
      let a = (0, rm.useCallback)(
          (t) =>
            i.loaded
              ? i.__internal_state.__internal_effect(() => {
                  switch (e) {
                    case "signIn":
                      i.__internal_state.signInSignal();
                      break;
                    case "signUp":
                      i.__internal_state.signUpSignal();
                      break;
                    case "waitlist":
                      i.__internal_state.waitlistSignal();
                      break;
                    default:
                      throw Error(`Unknown signal: ${e}`);
                  }
                  t();
                })
              : () => {},
          [i, i.loaded, i.__internal_state]
        ),
        s = (0, rm.useCallback)(() => {
          switch (e) {
            case "signIn":
              return i.__internal_state.signInSignal();
            case "signUp":
              return i.__internal_state.signUpSignal();
            case "waitlist":
              return i.__internal_state.waitlistSignal();
            default:
              throw Error(`Unknown signal: ${e}`);
          }
        }, [i.__internal_state]);
      return (0, rm.useSyncExternalStore)(a, s, s);
    }
    var nk = () => nP("signIn"),
      n_ = () => nP("signUp");
    function nE() {
      return nP("waitlist");
    }
    e.s(
      [
        "APIKeys",
        () => nc,
        "CreateOrganization",
        () => nn,
        "GoogleOneTap",
        () => no,
        "OrganizationList",
        () => ns,
        "OrganizationProfile",
        () => nr,
        "OrganizationSwitcher",
        () => na,
        "PricingTable",
        () => nu,
        "SignIn",
        () => r0,
        "SignUp",
        () => r1,
        "TaskChooseOrganization",
        () => np,
        "TaskResetPassword",
        () => nh,
        "TaskSetupMFA",
        () => nf,
        "UserAvatar",
        () => nd,
        "UserButton",
        () => r3,
        "UserProfile",
        () => r5,
        "Waitlist",
        () => nl,
        "assertSingleChild",
        () => rO,
        "incompatibleRoutingWithPathProvidedError",
        () => rI,
        "isConstructor",
        () => rT,
        "mergeWithEnv",
        () => rM,
        "multipleClerkProvidersError",
        () =>
          "You've added multiple <ClerkProvider> components in your React component tree. Wrap your components in a single <ClerkProvider>.",
        "noPathProvidedError",
        () => rR,
        "normalizeWithDefaultValue",
        () => rz,
        "safeExecute",
        () => rx,
        "unsupportedNonBrowserDomainOrProxyUrlFunction",
        () =>
          "Unsupported usage of isSatellite, domain or proxyUrl. The usage of isSatellite, domain or proxyUrl as function is not supported in non-browser environments.",
        "useAuth",
        () => ny,
        "useDerivedAuth",
        () => nv,
        "useEmailLink",
        () => nb,
        "useSignIn",
        () => nk,
        "useSignUp",
        () => n_,
        "useWaitlist",
        () => nE,
        "withClerk",
        () => rZ,
        "withMaxAllowedInstancesGuard",
        () => rF,
      ],
      75635
    );
  },
]);
