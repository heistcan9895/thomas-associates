(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  92555,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(35259),
      s = e.i(35798);
    function n() {
      let e = (0, a.useRef)(null),
        n = (0, a.useRef)(null),
        l = (0, a.useRef)([]),
        i = (0, a.useRef)(0),
        [o, c] = (0, a.useState)(!1),
        d = (0, a.useRef)(!1),
        m = (0, a.useRef)(121),
        u = (0, a.useCallback)((t) => {
          let a = e.current;
          if (!a) return;
          let r = a.getContext("2d");
          if (!r) return;
          let s = l.current[t];
          if (!s || !s.complete) return;
          let n = a.width,
            i = a.height,
            o = s.naturalWidth,
            c = s.naturalHeight,
            d = Math.max(n / o, i / c),
            m = o * d,
            u = c * d,
            x = (n - m) / 2,
            h = (i - u) / 2;
          r.clearRect(0, 0, n, i),
            (r.fillStyle = "#ffffff"),
            r.fillRect(0, 0, n, i),
            r.drawImage(s, x, h, m, u);
        }, []),
        x = (0, a.useCallback)(() => {
          let t = e.current;
          if (!t) return;
          let a = Math.min(window.devicePixelRatio || 1, 2);
          (t.width = window.innerWidth * a),
            (t.height = window.innerHeight * a),
            (t.style.width = "100%"),
            (t.style.height = "100%"),
            u(i.current);
        }, [u]);
      return (
        (0, a.useEffect)(() => {
          let e = () => {
            let e = window.innerWidth < 768;
            c(e), (d.current = e);
          };
          e();
          let t = () => {
            e(), x();
          };
          return (
            window.addEventListener("resize", t),
            () => window.removeEventListener("resize", t)
          );
        }, [x]),
        (0, a.useEffect)(() => {
          let e = d.current,
            t = e ? 73 : 121,
            a = e ? "/frames-mobile/" : "/frames-v2/";
          m.current = t;
          let o = [],
            c = 0;
          for (let e = 0; e < t; e++) {
            let t = new Image();
            (t.src = (function (e, t, a) {
              let r = String(Math.min(Math.max(t, 1), 999)).padStart(3, "0");
              return `${e}${r}.jpg`;
            })(a, e + 1, 0)),
              (t.onload = () => {
                1 == ++c && ((i.current = 0), x());
              }),
              o.push(t);
          }
          (l.current = o), x();
          let h = r.default.context(() => {
            let a = { frame: 0 },
              l = n.current?.offsetHeight ?? window.innerHeight;
            r.default.set("[data-hero-title]", {
              yPercent: -50,
              y: 0,
              opacity: 1,
            }),
              r.default.set("[data-hero-hint]", { opacity: 1 }),
              r.default.from("[data-hero-subtitle]", {
                opacity: 0,
                y: 20,
                duration: 0.8,
                delay: 0.6,
                ease: "power3.out",
              }),
              r.default.from("[data-hero-heading] > *", {
                opacity: 0,
                y: 60,
                duration: 1,
                delay: 0.8,
                stagger: 0.15,
                ease: "power3.out",
              }),
              r.default.from("[data-hero-desc]", {
                opacity: 0,
                y: 30,
                duration: 0.9,
                delay: 1.4,
                ease: "power3.out",
              }),
              r.default.from("[data-hero-hint]", {
                opacity: 0,
                y: 20,
                duration: 0.8,
                delay: 1.8,
                ease: "power3.out",
              }),
              s.ScrollTrigger.create({
                trigger: n.current,
                start: "top top",
                end: `+=${l * (e ? 3 : 4)}`,
                pin: !0,
                pinSpacing: !0,
                scrub: e ? 0.6 : 0.4,
                animation: r.default.to(a, {
                  frame: t - 1,
                  snap: "frame",
                  ease: "none",
                  onUpdate: () => {
                    let e = Math.round(a.frame);
                    e !== i.current && ((i.current = e), u(e));
                  },
                }),
                onUpdate: (t) => {
                  let a = t.progress,
                    s = Math.min(a / 0.3, 1);
                  r.default.set("[data-hero-title]", {
                    yPercent: -50,
                    y: (e ? -15 : -120) * s,
                    opacity: 1,
                  });
                  let n = Math.min(a / 0.15, 1);
                  r.default.set("[data-hero-hint]", { opacity: 1 - n });
                },
              });
          }, n);
          return () => {
            h.revert();
          };
        }, [o, u, x]),
        (0, t.jsxs)("section", {
          ref: n,
          className: "relative h-svh w-full overflow-hidden bg-white",
          children: [
            (0, t.jsx)("canvas", { ref: e, className: "absolute inset-0" }),
            (0, t.jsxs)("div", {
              className: "pointer-events-none absolute inset-0 z-10",
              children: [
                (0, t.jsxs)("div", {
                  "data-hero-title": !0,
                  className:
                    "absolute top-[30%] right-[5%] max-w-[90%] text-right sm:top-1/2 sm:right-[6%] sm:max-w-[min(46ch,44%)] md:right-[8%]",
                  style: { transform: "translateY(-50%)" },
                  children: [
                    (0, t.jsx)("p", {
                      "data-hero-subtitle": !0,
                      className:
                        "mb-3 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-neutral-500 sm:mb-4 sm:text-[0.7rem]",
                      children: "Est. 1999 · Kerala",
                    }),
                    (0, t.jsxs)("h1", {
                      "data-hero-heading": !0,
                      className:
                        "text-[1.8rem] leading-[0.95] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2.4rem] md:text-[3.6rem] lg:text-[4.6rem]",
                      children: [
                        (0, t.jsx)("span", {
                          className: "inline-block",
                          children: "From chaos",
                        }),
                        (0, t.jsx)("br", {}),
                        (0, t.jsxs)("span", {
                          className: "inline-block",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "italic font-extralight text-neutral-500",
                              children: "to",
                            }),
                            " ",
                            (0, t.jsx)("span", {
                              className: "font-semibold",
                              children: "spotless.",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      "data-hero-desc": !0,
                      className:
                        "mt-4 ml-auto max-w-[34ch] text-[0.78rem] leading-relaxed font-light text-neutral-600 sm:mt-5 sm:text-[0.88rem]",
                      children:
                        "Premium real estate that transforms your property journey — scroll to see our listings.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  "data-hero-hint": !0,
                  className:
                    "absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-10",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "text-[0.58rem] font-medium uppercase tracking-[0.3em] text-neutral-400 sm:text-[0.62rem]",
                      children: "Scroll",
                    }),
                    (0, t.jsx)("div", {
                      className: "h-6 w-px animate-pulse bg-neutral-300 sm:h-8",
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
      );
    }
    r.default.registerPlugin(s.ScrollTrigger), e.s(["HeroV2", () => n]);
  },
  70575,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(14285);
    function s() {
      return null;
    }
    e.s(["HeroContactMobile", () => s]);
  },
  44935,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(97444),
      s = e.i(14285),
      n = e.i(35259),
      l = e.i(35798);
    n.default.registerPlugin(l.ScrollTrigger);
    let i = [
      {
        num: "01",
        title: "Residential Properties",
        titleGr: "Premium Living Spaces",
        desc: "Crystal-clear, streak-free results that let natural light transform every room.",
        image: "/images story/WhatsApp Image 2026-06-21 at 11.45.16 AM.jpeg",
        href: "/services#residential-properties",
      },
      {
        num: "02",
        title: "Commercial & Warehousing",
        titleGr: "Office Spaces & Warehouses",
        desc: "Deep extraction of stains, odors and allergens — with free pickup & delivery.",
        image: "/images services/unnamed (1).jpg",
        href: "/services#commercial-warehousing",
      },
      {
        num: "03",
        title: "NRI Investment Consulting",
        titleGr: "Global Wealth Advisory",
        desc: "Top-to-bottom sanitization with 174°C steam technology. Every corner, every surface.",
        image: "/chrisnclean-assets/services/legal-assistance-hero.jpg",
        href: "/services#nri-consulting",
      },
      {
        num: "04",
        title: "Commercial",
        titleGr: "Εμπορικός Καθαρισμός",
        desc: "Trusted by NCR, Deloitte and 15,000+ businesses across Kerala since 1992.",
        image: "/images services/unnamed (1).jpg",
        href: "/services#commercial",
      },
    ];
    function o(e) {
      l.ScrollTrigger.getAll().forEach((e) => e.kill()),
        (window.location.href = e);
    }
    function c() {
      let [e, c] = (0, a.useState)(null),
        d = (0, a.useRef)(null),
        m = (0, a.useRef)(null),
        u = (0, a.useRef)(null),
        x = (0, a.useRef)({ x: 0, y: 0 }),
        h = (0, a.useRef)({ x: 0, y: 0 }),
        p = (0, a.useRef)(0),
        g = (e, t, a) => e + (t - e) * a,
        f = (0, a.useCallback)(() => {
          (h.current.x = g(h.current.x, x.current.x, 0.1)),
            (h.current.y = g(h.current.y, x.current.y, 0.1)),
            d.current &&
              (d.current.style.transform = `translate(${h.current.x}px, ${h.current.y}px)`),
            (p.current = requestAnimationFrame(f));
        }, []);
      (0, a.useEffect)(() => {
        if (!(window.innerWidth < 768))
          return (
            (p.current = requestAnimationFrame(f)),
            () => cancelAnimationFrame(p.current)
          );
      }, [f]),
        (0, a.useEffect)(() => {
          if (!m.current || window.innerWidth < 768) return;
          let e = m.current.offsetHeight,
            t = l.ScrollTrigger.create({
              trigger: m.current,
              start: "bottom bottom",
              end: `+=${e}`,
              pin: !0,
              pinSpacing: !1,
            });
          return () => {
            t.kill();
          };
        }, []),
        (0, a.useEffect)(() => {
          if (!m.current) return;
          let e = n.default.context(() => {
            n.default.from("[data-svc-label]", {
              scrollTrigger: {
                trigger: "[data-svc-label]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              x: -30,
              duration: 0.8,
              ease: "power3.out",
            }),
              n.default.from("[data-svc-heading]", {
                scrollTrigger: {
                  trigger: "[data-svc-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
              }),
              n.default.from("[data-svc-tagline]", {
                scrollTrigger: {
                  trigger: "[data-svc-tagline]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power3.out",
              }),
              n.default.utils.toArray("[data-svc-row]").forEach((e, t) => {
                n.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 88%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 40,
                  duration: 0.9,
                  delay: 0.08 * t,
                  ease: "power3.out",
                });
              }),
              n.default.utils.toArray("[data-svc-mobile-img]").forEach((e) => {
                n.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 92%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  scale: 1.06,
                  y: 20,
                  duration: 0.7,
                  ease: "power3.out",
                });
              });
          }, m);
          return () => e.revert();
        }, []);
      let b = (0, a.useCallback)((e) => {
        if (!u.current || !d.current) return;
        let t = u.current.getBoundingClientRect(),
          a = d.current.offsetWidth,
          r = d.current.offsetHeight;
        (x.current.x = e.clientX - t.left - a / 2),
          (x.current.y = e.clientY - t.top - r / 2);
      }, []);
      return (0, t.jsx)("section", {
        ref: m,
        id: "services",
        className: "relative z-10 w-full overflow-hidden bg-white",
        onMouseMove: b,
        children: (0, t.jsxs)("div", {
          className:
            "mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32",
          children: [
            (0, t.jsxs)("div", {
              className:
                "mb-12 flex items-end justify-between sm:mb-20 md:mb-28",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("p", {
                      "data-svc-label": !0,
                      className:
                        "mb-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-5 sm:text-[0.7rem]",
                      children: "— What we do",
                    }),
                    (0, t.jsx)("h2", {
                      "data-svc-heading": !0,
                      className:
                        "text-[1.8rem] leading-[1] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[3rem] lg:text-[3.6rem]",
                      children: "Services",
                    }),
                  ],
                }),
                (0, t.jsx)("p", {
                  "data-svc-tagline": !0,
                  className:
                    "hidden max-w-xs text-right text-[0.82rem] leading-relaxed font-light text-neutral-500 md:block",
                  children:
                    "27+ years of trusted real estate services across Kozhikode and Kerala.",
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              ref: u,
              className: "relative",
              children: [
                (0, t.jsx)("div", {
                  ref: d,
                  className:
                    "pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/5] w-[280px] overflow-hidden rounded-sm md:block",
                  style: {
                    opacity: +(null !== e),
                    transition: "opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                    willChange: "transform",
                  },
                  children: i.map((a, s) =>
                    (0, t.jsx)(
                      "div",
                      {
                        className: "absolute inset-0",
                        style: {
                          opacity: +(e === s),
                          transform: e === s ? "scale(1)" : "scale(1.08)",
                          transition:
                            "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                        },
                        children: (0, t.jsx)(r.default, {
                          src: a.image,
                          alt: a.title,
                          fill: !0,
                          className: "object-cover",
                          sizes: "280px",
                        }),
                      },
                      a.num
                    )
                  ),
                }),
                (0, t.jsx)("div", { className: "border-t border-neutral-200" }),
                i.map((e, a) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      role: "link",
                      tabIndex: 0,
                      "data-svc-row": !0,
                      onClick: () => o(e.href),
                      onKeyDown: (t) => {
                        "Enter" === t.key && o(e.href);
                      },
                      onMouseEnter: () => c(a),
                      onMouseLeave: () => c(null),
                      className:
                        "group block cursor-pointer border-b border-neutral-200",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "relative flex items-center gap-4 py-6 sm:gap-6 sm:py-8 md:gap-10 md:py-10",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "text-[0.65rem] font-light tabular-nums text-neutral-300 transition-colors duration-300 group-hover:text-[#1e4fd8] sm:text-[0.72rem]",
                              children: e.num,
                            }),
                            (0, t.jsxs)("div", {
                              className: "flex-1 md:max-w-[55%]",
                              children: [
                                (0, t.jsx)("h3", {
                                  className:
                                    "text-[1.3rem] font-light tracking-[-0.01em] text-neutral-900 transition-colors duration-300 group-hover:text-[#1e4fd8] sm:text-[1.6rem] md:text-[2.4rem] lg:text-[3rem]",
                                  children: e.title,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 group-hover:text-neutral-500 sm:mt-1 sm:text-[0.7rem]",
                                  children: e.titleGr,
                                }),
                              ],
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "hidden max-w-[22ch] text-[0.82rem] leading-relaxed font-light text-neutral-500 transition-opacity duration-300 group-hover:text-neutral-700 md:block",
                              children: e.desc,
                            }),
                            (0, t.jsx)("div", {
                              className:
                                "ml-auto flex size-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 transition-all duration-300 group-hover:border-[#1e4fd8] group-hover:bg-[#1e4fd8] sm:size-10",
                              children: (0, t.jsx)(s.ArrowUpRight, {
                                className:
                                  "size-3.5 text-neutral-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:size-4",
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          "data-svc-mobile-img": !0,
                          className:
                            "relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-sm sm:mb-6 sm:aspect-[16/9] md:hidden",
                          children: (0, t.jsx)(r.default, {
                            src: e.image,
                            alt: e.title,
                            fill: !0,
                            className: "object-cover",
                            sizes: "100vw",
                          }),
                        }),
                      ],
                    },
                    e.num
                  )
                ),
              ],
            }),
          ],
        }),
      });
    }
    e.s(["ServicesV2", () => c]);
  },
  86495,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(97444),
      s = e.i(35259),
      n = e.i(35798);
    s.default.registerPlugin(n.ScrollTrigger);
    let l = Array.from({ length: 12 }, (e, t) => ({
      src: `/chrisnclean-assets/logos-clients/Client${t + 1}.png`,
      alt: `Client ${t + 1}`,
    }));
    function i() {
      let e = (0, a.useRef)(null);
      (0, a.useRef)(null);
      let n = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          let t = e.current;
          if (!t) return;
          let a = window.innerWidth < 768 ? 30 : 80,
            r = !1,
            s = () => {
              let e = t.getBoundingClientRect(),
                s = window.innerHeight,
                n = 1 - (e.top + e.height) / (s + e.height);
              (t.style.transform = `translateY(${(n - 0.5) * a}px)`), (r = !1);
            },
            n = () => {
              r || ((r = !0), requestAnimationFrame(s));
            };
          return (
            window.addEventListener("scroll", n, { passive: !0 }),
            () => window.removeEventListener("scroll", n)
          );
        }, []),
        (0, a.useEffect)(() => {
          if (!n.current) return;
          let e = s.default.context(() => {
            s.default.from("[data-about-image]", {
              scrollTrigger: {
                trigger: "[data-about-image]",
                start: "top 80%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              scale: 0.92,
              duration: 1.2,
              ease: "power3.out",
            }),
              s.default.from("[data-about-label]", {
                scrollTrigger: {
                  trigger: "[data-about-label]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                x: -20,
                duration: 0.7,
                ease: "power3.out",
              }),
              s.default.from("[data-about-heading] > *", {
                scrollTrigger: {
                  trigger: "[data-about-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
              }),
              s.default.utils.toArray("[data-about-text]").forEach((e, t) => {
                s.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 88%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 30,
                  duration: 0.9,
                  delay: 0.1 * t,
                  ease: "power3.out",
                });
              }),
              s.default.from("[data-about-motto]", {
                scrollTrigger: {
                  trigger: "[data-about-motto]",
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                x: -40,
                duration: 1,
                ease: "power3.out",
              }),
              s.default.utils.toArray("[data-about-stat]").forEach((e, t) => {
                s.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 90%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 30,
                  duration: 0.8,
                  delay: 0.12 * t,
                  ease: "power3.out",
                });
              }),
              s.default.from("[data-about-clients-label]", {
                scrollTrigger: {
                  trigger: "[data-about-clients-label]",
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power3.out",
              }),
              s.default.from("[data-about-marquee]", {
                scrollTrigger: {
                  trigger: "[data-about-marquee]",
                  start: "top 90%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
              }),
              s.default.utils.toArray("[data-about-pillar]").forEach((e, t) => {
                s.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 88%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 50,
                  duration: 1,
                  delay: 0.15 * t,
                  ease: "power3.out",
                });
              });
          }, n);
          return () => e.revert();
        }, []),
        (0, t.jsxs)("section", {
          ref: n,
          id: "about",
          className: "relative w-full",
          children: [
            (0, t.jsx)("div", {
              className:
                "mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-40",
              children: (0, t.jsxs)("div", {
                className: "grid gap-10 sm:gap-16 md:grid-cols-12 md:gap-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "relative md:col-span-6 lg:col-span-7",
                    children: [
                      (0, t.jsx)("div", {
                        "data-about-image": !0,
                        className: "relative overflow-hidden rounded-sm",
                        children: (0, t.jsx)("div", {
                          ref: e,
                          className: "will-change-transform",
                          children: (0, t.jsx)("div", {
                            className:
                              "relative aspect-[3/4] w-full overflow-hidden",
                            children: (0, t.jsx)(r.default, {
                              src: "/chrisnclean-assets/our_story_consultant.png",
                              alt: "Thomas Associates team at work",
                              fill: !0,
                              className: "object-cover",
                              sizes: "(max-width: 768px) 100vw, 58vw",
                            }),
                          }),
                        }),
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "absolute -bottom-6 -right-1 z-10 sm:-bottom-8 md:-right-8",
                        children: (0, t.jsx)("span", {
                          className:
                            "text-[4.5rem] font-extralight leading-none tracking-[-0.06em] text-white/[0.04] sm:text-[7rem] md:text-[12rem]",
                          children: "1992",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "flex flex-col justify-center md:col-span-6 lg:col-span-5",
                    children: [
                      (0, t.jsx)("p", {
                        "data-about-label": !0,
                        className:
                          "mb-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#5b8af5] sm:mb-6 sm:text-[0.7rem]",
                        children: "— Our story",
                      }),
                      (0, t.jsxs)("h2", {
                        "data-about-heading": !0,
                        className:
                          "text-[1.8rem] leading-[1.05] font-light tracking-[-0.02em] text-white sm:text-[2.2rem] md:text-[3rem] lg:text-[3.6rem]",
                        children: [
                          (0, t.jsx)("span", {
                            className: "inline-block",
                            children: "Three decades of",
                          }),
                          (0, t.jsx)("br", {}),
                          (0, t.jsxs)("span", {
                            className: "inline-block",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "italic font-extralight text-[#5b8af5]",
                                children: "pristine",
                              }),
                              " ",
                              "spaces.",
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("p", {
                        "data-about-text": !0,
                        className:
                          "mt-8 max-w-md text-[0.92rem] leading-[1.7] font-light text-neutral-400",
                        children:
                          "What began as a local real estate agency in 1999 grew into Kerala's most trusted property consultant. Thomas Associates was officially founded in 1999 and has since served over Trusted Heritage.",
                      }),
                      (0, t.jsx)("p", {
                        "data-about-text": !0,
                        className:
                          "mt-5 max-w-md text-[0.82rem] leading-relaxed font-light text-neutral-500",
                        children:
                          "Modern equipment and decades of hands-on experience drive everything we do. From a single window to an entire office tower, the standard never changes.",
                      }),
                      (0, t.jsx)("div", {
                        "data-about-motto": !0,
                        className: "mt-14 border-l-2 border-[#1e4fd8] pl-5",
                        children: (0, t.jsxs)("p", {
                          className:
                            "text-[1.2rem] font-light tracking-[-0.01em] text-white md:text-[1.6rem]",
                          children: [
                            "Securing Futures",
                            (0, t.jsxs)("span", {
                              className:
                                "italic font-extralight text-neutral-500",
                              children: [" ", "with", " "],
                            }),
                            "Thomas Associates",
                          ],
                        }),
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:mt-14 sm:gap-x-8 sm:gap-y-8",
                        children: [
                          { number: "27+", label: "Years of Experience" },
                          { number: "2K+", label: "Clients Served" },
                          { number: "100%", label: "Kerala Coverage" },
                          { number: "24h", label: "Response Time" },
                        ].map((e) =>
                          (0, t.jsxs)(
                            "div",
                            {
                              "data-about-stat": !0,
                              children: [
                                (0, t.jsx)("p", {
                                  className:
                                    "text-[1.8rem] font-extralight tracking-[-0.03em] text-white md:text-[2.4rem]",
                                  children: e.number,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-500",
                                  children: e.label,
                                }),
                              ],
                            },
                            e.label
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsxs)("div", {
              className: "py-16 md:py-20",
              children: [
                (0, t.jsx)("p", {
                  "data-about-clients-label": !0,
                  className:
                    "mb-12 text-center text-[0.7rem] font-medium uppercase tracking-[0.24em] text-neutral-500",
                  children: "Trusted by leading organizations",
                }),
                (0, t.jsxs)("div", {
                  "data-about-marquee": !0,
                  className: "relative overflow-hidden",
                  children: [
                    (0, t.jsx)("div", {
                      className:
                        "pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-neutral-950 to-transparent md:w-24",
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-neutral-950 to-transparent md:w-24",
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex flex-col gap-4 md:gap-0",
                      children: [
                        (0, t.jsx)("div", {
                          className: "flex animate-marquee",
                          children: [...l.slice(0, 6), ...l.slice(0, 6)].map(
                            (e, a) =>
                              (0, t.jsx)(
                                "div",
                                {
                                  className:
                                    "flex h-12 w-[130px] shrink-0 items-center justify-center px-5 md:h-14 md:w-[200px] md:px-8",
                                  children: (0, t.jsx)(r.default, {
                                    src: e.src,
                                    alt: e.alt,
                                    width: 120,
                                    height: 48,
                                    className:
                                      "max-h-9 w-auto object-contain opacity-50 brightness-0 invert md:max-h-10 md:opacity-40",
                                  }),
                                },
                                `r1-${a}`
                              )
                          ),
                        }),
                        (0, t.jsx)("div", {
                          className: "flex animate-marquee-reverse",
                          children: [...l.slice(6), ...l.slice(6)].map((e, a) =>
                            (0, t.jsx)(
                              "div",
                              {
                                className:
                                  "flex h-12 w-[130px] shrink-0 items-center justify-center px-5 md:h-14 md:w-[200px] md:px-8",
                                children: (0, t.jsx)(r.default, {
                                  src: e.src,
                                  alt: e.alt,
                                  width: 120,
                                  height: 48,
                                  className:
                                    "max-h-9 w-auto object-contain opacity-50 brightness-0 invert md:max-h-10 md:opacity-40",
                                }),
                              },
                              `r2-${a}`
                            )
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("div", {
              children: (0, t.jsx)("div", {
                className:
                  "mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32",
                children: (0, t.jsx)("div", {
                  className: "grid gap-10 sm:gap-16 md:grid-cols-3 md:gap-0",
                  children: [
                    {
                      num: "01",
                      title: "Vision",
                      desc: "Providing forward-thinking real estate consulting that anticipates market trends and helps secure high-yield assets.",
                    },
                    {
                      num: "02",
                      title: "Quality",
                      desc: "Every surface inspected, every corner verified — results you can see and feel.",
                    },
                    {
                      num: "03",
                      title: "Excellence",
                      desc: "Three decades of refining our craft into a standard others aspire to reach.",
                    },
                  ].map((e, a) =>
                    (0, t.jsxs)(
                      "div",
                      {
                        "data-about-pillar": !0,
                        className: `group ${a > 0 ? "md:pl-12" : ""}`,
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "mb-4 block text-[0.72rem] font-light tabular-nums text-neutral-600",
                            children: e.num,
                          }),
                          (0, t.jsx)("h3", {
                            className:
                              "text-[1.8rem] font-light tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-[#5b8af5] md:text-[2.4rem]",
                            children: e.title,
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-4 max-w-[28ch] text-[0.82rem] leading-relaxed font-light text-neutral-500",
                            children: e.desc,
                          }),
                        ],
                      },
                      e.title
                    )
                  ),
                }),
              }),
            }),
          ],
        })
      );
    }
    e.s(["AboutV2", () => i]);
  },
  20839,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(51506),
      s = e.i(14285),
      n = e.i(78090),
      l = e.i(49879),
      i = e.i(9159),
      o = e.i(35259),
      c = e.i(28690),
      d = e.i(35798);
    o.default.registerPlugin(d.ScrollTrigger);
    let m = ["Immediately", "This week", "Flexible"];
    function u() {
      let [e, d] = (0, a.useState)(!1),
        u = (0, a.useRef)(null),
        [h, p] = (0, a.useState)(!1),
        [g, f] = (0, a.useState)(null),
        [b, y] = (0, a.useState)(null),
        j = async (e) => {
          e.preventDefault(), p(!0), y(null);
          try {
            let t = e.currentTarget,
              a = Object.fromEntries(new FormData(t));
            (
              await (()=>Promise.resolve(new Response(JSON.stringify({success:true,message:"Demo mode"}),{status:200,headers:{"Content-Type":"application/json"}}))).call(this,{
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...a, time_frame: g, source: "home" }),
              })
            ).ok
              ? d(!0)
              : y(
                  "Something went wrong. Please try again or call us directly."
                );
          } catch {
            y("Network error. Please try again or call us directly.");
          } finally {
            p(!1);
          }
        };
      return (
        (0, a.useEffect)(() => {
          if (!u.current) return;
          let e = o.default.context(() => {
            o.default.from("[data-contact-label]", {
              scrollTrigger: {
                trigger: "[data-contact-label]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              x: -20,
              duration: 0.7,
              ease: "power3.out",
            }),
              o.default.from("[data-contact-heading] > *", {
                scrollTrigger: {
                  trigger: "[data-contact-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
              }),
              o.default.from("[data-contact-desc]", {
                scrollTrigger: {
                  trigger: "[data-contact-desc]",
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 25,
                duration: 0.8,
                ease: "power3.out",
              }),
              o.default.utils.toArray("[data-contact-info]").forEach((e, t) => {
                o.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 90%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 25,
                  duration: 0.8,
                  delay: 0.1 * t,
                  ease: "power3.out",
                });
              }),
              o.default.utils
                .toArray("[data-contact-field]")
                .forEach((e, t) => {
                  o.default.from(e, {
                    scrollTrigger: {
                      trigger: e,
                      start: "top 92%",
                      toggleActions: "play none none none",
                    },
                    opacity: 0,
                    y: 20,
                    duration: 0.7,
                    delay: 0.08 * t,
                    ease: "power3.out",
                  });
                }),
              o.default.from("[data-contact-submit]", {
                scrollTrigger: {
                  trigger: "[data-contact-submit]",
                  start: "top 92%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 20,
                scale: 0.95,
                duration: 0.8,
                ease: "power3.out",
              }),
              o.default.from("[data-contact-footer]", {
                scrollTrigger: {
                  trigger: "[data-contact-footer]",
                  start: "top 95%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 15,
                duration: 0.8,
                ease: "power3.out",
              });
          }, u);
          return () => e.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: u,
          id: "contact",
          className: "relative w-full",
          children: (0, t.jsxs)("div", {
            className:
              "mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32",
            children: [
              (0, t.jsxs)("div", {
                className: "grid gap-10 sm:gap-16 md:grid-cols-12 md:gap-12",
                children: [
                  (0, t.jsxs)("div", {
                    className: "md:col-span-7",
                    children: [
                      (0, t.jsxs)("p", {
                        "data-contact-label": !0,
                        className:
                          "mb-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#5b8af5] sm:mb-6 sm:text-[0.7rem]",
                        children: [
                          "— Get in touch",
                          " ",
                          (0, t.jsxs)("span", {
                            lang: "el",
                            className: "font-normal text-neutral-500",
                            children: ["· ", c.SITE_CONTACT_TITLE_EL],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("h2", {
                        "data-contact-heading": !0,
                        className:
                          "text-[1.8rem] leading-[1] font-light tracking-[-0.02em] text-white sm:text-[2.2rem] md:text-[3.4rem] lg:text-[4rem]",
                        children: [
                          (0, t.jsx)("span", {
                            className: "inline-block",
                            children: "Let's make your",
                          }),
                          (0, t.jsx)("br", {}),
                          (0, t.jsxs)("span", {
                            className: "inline-block",
                            children: [
                              "space",
                              " ",
                              (0, t.jsx)("span", {
                                className:
                                  "italic font-extralight text-[#5b8af5]",
                                children: "shine.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("p", {
                        "data-contact-desc": !0,
                        className:
                          "mt-6 max-w-md text-[0.92rem] leading-relaxed font-light text-neutral-400",
                        children:
                          "Book a free quote in minutes. We'll reach out with the perfect plan for your home or office.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-14 space-y-6",
                        children: [
                          (0, t.jsxs)("div", {
                            "data-contact-info": !0,
                            className: "flex gap-3.5",
                            children: [
                              (0, t.jsx)(i.Phone, {
                                className:
                                  "mt-0.5 size-[1.15rem] shrink-0 text-neutral-400",
                                strokeWidth: 1.35,
                                "aria-hidden": !0,
                              }),
                              (0, t.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, t.jsx)("p", {
                                    className:
                                      "mb-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: c.SITE_CONTACT.phoneMobile.label,
                                  }),
                                  (0, t.jsxs)(r.default, {
                                    href: c.SITE_CONTACT.phoneMobile.tel,
                                    className:
                                      "group inline-flex items-center gap-2 text-[1.05rem] font-light text-white",
                                    children: [
                                      c.SITE_CONTACT.phoneMobile.display,
                                      (0, t.jsx)(s.ArrowUpRight, {
                                        className:
                                          "size-4 text-neutral-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            "data-contact-info": !0,
                            className: "flex gap-3.5",
                            children: [
                              (0, t.jsx)(i.Phone, {
                                className:
                                  "mt-0.5 size-[1.15rem] shrink-0 text-neutral-400",
                                strokeWidth: 1.35,
                                "aria-hidden": !0,
                              }),
                              (0, t.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, t.jsx)("p", {
                                    className:
                                      "mb-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children:
                                      c.SITE_CONTACT.phoneLandline.label,
                                  }),
                                  (0, t.jsxs)(r.default, {
                                    href: c.SITE_CONTACT.phoneLandline.tel,
                                    className:
                                      "group inline-flex items-center gap-2 text-[1.05rem] font-light text-white",
                                    children: [
                                      c.SITE_CONTACT.phoneLandline.display,
                                      (0, t.jsx)(s.ArrowUpRight, {
                                        className:
                                          "size-4 text-neutral-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            "data-contact-info": !0,
                            className: "flex gap-3.5",
                            children: [
                              (0, t.jsx)(n.Mail, {
                                className:
                                  "mt-0.5 size-[1.15rem] shrink-0 text-neutral-400",
                                strokeWidth: 1.35,
                                "aria-hidden": !0,
                              }),
                              (0, t.jsxs)("div", {
                                className: "min-w-0 break-words",
                                children: [
                                  (0, t.jsx)("p", {
                                    className:
                                      "mb-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: "Email",
                                  }),
                                  (0, t.jsxs)(r.default, {
                                    href: c.SITE_CONTACT.email.href,
                                    className:
                                      "group inline-flex flex-wrap items-center gap-2 text-[1.05rem] font-light text-white",
                                    children: [
                                      c.SITE_CONTACT.email.display,
                                      (0, t.jsx)(s.ArrowUpRight, {
                                        className:
                                          "size-4 shrink-0 text-neutral-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            "data-contact-info": !0,
                            className: "flex gap-3.5",
                            children: [
                              (0, t.jsx)(l.MapPin, {
                                className:
                                  "mt-0.5 size-[1.15rem] shrink-0 text-neutral-400",
                                strokeWidth: 1.35,
                                "aria-hidden": !0,
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("p", {
                                    className:
                                      "mb-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: "Address",
                                  }),
                                  (0, t.jsxs)("a", {
                                    href: "https://maps.app.goo.gl/U8tz3tZpRi6f1c9E9",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className:
                                      "text-[1.05rem] font-light leading-snug text-white transition-colors hover:text-[#5b8af5]",
                                    children: [
                                      c.SITE_CONTACT.address.lines[0],
                                      (0, t.jsx)("br", {}),
                                      c.SITE_CONTACT.address.lines[1],
                                    ],
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-1.5 text-[0.8rem] font-light text-neutral-500",
                                    children:
                                      c.SITE_CONTACT.address.linesEn.join(", "),
                                  }),
                                  (0, t.jsxs)("p", {
                                    className:
                                      "mt-2 text-[0.82rem] font-light text-neutral-500",
                                    children: [
                                      c.SITE_CONTACT.hours.summary,
                                      " · ",
                                      c.SITE_CONTACT.hours.detail,
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "md:col-span-5 md:pt-4 max-md:mt-2",
                    children: e
                      ? (0, t.jsxs)("div", {
                          className:
                            "flex h-full flex-col justify-center max-md:rounded-2xl max-md:border max-md:border-white/15 max-md:bg-white/[0.04] max-md:p-6 max-md:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]",
                          children: [
                            (0, t.jsx)("p", {
                              className:
                                "mb-4 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                              children: "— Thank you",
                            }),
                            (0, t.jsx)("h3", {
                              className:
                                "text-[1.8rem] leading-[1.05] font-light tracking-[-0.01em] text-white",
                              children: "Message received.",
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-4 max-w-sm text-[0.9rem] font-light text-neutral-400",
                              children:
                                "We'll get back to you shortly with a personalised quote.",
                            }),
                          ],
                        })
                      : (0, t.jsxs)("div", {
                          className:
                            "max-md:rounded-2xl max-md:border max-md:border-white/15 max-md:bg-white/[0.04] max-md:p-6 max-md:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "mb-6 flex items-center gap-3 md:hidden",
                              children: [
                                (0, t.jsx)("span", {
                                  className: "h-px flex-1 bg-white/15",
                                }),
                                (0, t.jsx)("span", {
                                  className:
                                    "shrink-0 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-neutral-400",
                                  children: "Send a message",
                                }),
                                (0, t.jsx)("span", {
                                  className: "h-px flex-1 bg-white/15",
                                }),
                              ],
                            }),
                            (0, t.jsxs)("form", {
                              onSubmit: j,
                              id: "contact-form",
                              className: "space-y-7",
                              children: [
                                (0, t.jsx)("div", {
                                  "data-contact-field": !0,
                                  children: (0, t.jsx)(x, {
                                    label: "Name",
                                    name: "name",
                                    placeholder: "Your full name",
                                  }),
                                }),
                                (0, t.jsx)("div", {
                                  "data-contact-field": !0,
                                  children: (0, t.jsx)(x, {
                                    label: "Email",
                                    name: "email",
                                    type: "email",
                                    placeholder: "you@example.com",
                                  }),
                                }),
                                (0, t.jsx)("div", {
                                  "data-contact-field": !0,
                                  children: (0, t.jsx)(x, {
                                    label: "Phone",
                                    name: "phone",
                                    type: "tel",
                                    required: !1,
                                    placeholder: "Optional",
                                  }),
                                }),
                                (0, t.jsxs)("div", {
                                  "data-contact-field": !0,
                                  className: "flex flex-col",
                                  children: [
                                    (0, t.jsx)("label", {
                                      htmlFor: "service",
                                      className:
                                        "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                      children: "Service",
                                    }),
                                    (0, t.jsxs)("select", {
                                      id: "service",
                                      name: "service",
                                      defaultValue: "",
                                      className:
                                        "appearance-none border-b border-white/[0.06] bg-transparent py-2 text-[0.95rem] font-light text-white outline-none transition-colors focus:border-[#1e4fd8] max-md:border-white/18 [&>option]:bg-neutral-900 [&>option]:text-white",
                                      children: [
                                        (0, t.jsx)("option", {
                                          value: "",
                                          disabled: !0,
                                          children: "Select a service",
                                        }),
                                        (0, t.jsx)("option", {
                                          value: "Residential Properties",
                                          children: "Residential Properties",
                                        }),
                                        (0, t.jsx)("option", {
                                          value: "Commercial & Warehousing",
                                          children: "Commercial & Warehousing",
                                        }),
                                        (0, t.jsx)("option", {
                                          value: "NRI Investment Consulting",
                                          children: "NRI Investment Consulting",
                                        }),
                                        (0, t.jsx)("option", {
                                          value: "Legal & Paperwork Assistance",
                                          children: "Legal & Paperwork Assistance",
                                        }),
                                        (0, t.jsx)("option", {
                                          value: "Other",
                                          children: "Other",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  "data-contact-field": !0,
                                  className: "flex flex-col",
                                  children: [
                                    (0, t.jsx)("label", {
                                      htmlFor: "message",
                                      className:
                                        "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                      children: "Message",
                                    }),
                                    (0, t.jsx)("textarea", {
                                      id: "message",
                                      name: "message",
                                      rows: 3,
                                      required: !0,
                                      placeholder:
                                        "Tell us about your space...",
                                      className:
                                        "resize-none border-b border-white/[0.06] bg-transparent py-2 text-[0.95rem] font-light text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[#1e4fd8] max-md:border-white/18",
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  "data-contact-field": !0,
                                  children: [
                                    (0, t.jsx)("p", {
                                      className:
                                        "mb-3 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                      children: "How soon do you need this?",
                                    }),
                                    (0, t.jsx)("div", {
                                      className: "flex flex-col gap-1",
                                      children: m.map((e) => {
                                        let a = g === e;
                                        return (0, t.jsxs)(
                                          "button",
                                          {
                                            type: "button",
                                            onClick: () => f(a ? null : e),
                                            "aria-pressed": a,
                                            className: `flex items-center gap-3 py-2 text-left text-[0.92rem] font-light transition-colors ${
                                              a
                                                ? "text-white"
                                                : "text-neutral-400 hover:text-white"
                                            }`,
                                            children: [
                                              (0, t.jsx)("span", {
                                                "aria-hidden": !0,
                                                className: `size-3.5 shrink-0 rounded-full border transition-colors ${
                                                  a
                                                    ? "border-[#1e4fd8] bg-[#1e4fd8]"
                                                    : "border-white/25"
                                                }`,
                                              }),
                                              e,
                                            ],
                                          },
                                          e
                                        );
                                      }),
                                    }),
                                  ],
                                }),
                                b &&
                                  (0, t.jsx)("p", {
                                    className:
                                      "text-[0.82rem] font-light text-red-400",
                                    children: b,
                                  }),
                                (0, t.jsxs)("button", {
                                  type: "submit",
                                  "data-contact-submit": !0,
                                  disabled: h,
                                  className:
                                    "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1e4fd8] px-7 py-4 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1a43b8] disabled:opacity-60 md:w-auto md:justify-start",
                                  children: [
                                    h ? "Sending..." : "Send message",
                                    !h &&
                                      (0, t.jsx)(s.ArrowUpRight, {
                                        className: "size-4",
                                      }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                "data-contact-footer": !0,
                className:
                  "mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-[0.68rem] font-light text-neutral-500 sm:mt-20 sm:gap-4 sm:pt-8 sm:text-[0.72rem] md:flex-row md:items-center",
                children: [
                  (0, t.jsxs)("p", {
                    children: [
                      "© ",
                      new Date().getFullYear(),
                      " Thomas Associates Ltd. All rights reserved.",
                    ],
                  }),
                  (0, t.jsxs)("nav", {
                    className: "flex gap-6",
                    children: [
                      (0, t.jsx)(r.default, {
                        href: "/services",
                        className:
                          "uppercase tracking-[0.14em] transition-colors hover:text-white",
                        children: "Services",
                      }),
                      (0, t.jsx)(r.default, {
                        href: "/about",
                        className:
                          "uppercase tracking-[0.14em] transition-colors hover:text-white",
                        children: "About",
                      }),
                      (0, t.jsx)(r.default, {
                        href: "/contact",
                        className:
                          "uppercase tracking-[0.14em] transition-colors hover:text-white",
                        children: "Contact",
                      }),
                    ],
                  }),
                  (0, t.jsx)("p", {
                    className: "tracking-[0.14em] uppercase",
                    children: "Thomas Associates Kerala since 1999",
                  }),
                ],
              }),
            ],
          }),
        })
      );
    }
    function x({
      label: e,
      name: a,
      type: r = "text",
      placeholder: s,
      required: n = !0,
    }) {
      return (0, t.jsxs)("div", {
        className: "flex flex-col",
        children: [
          (0, t.jsx)("label", {
            htmlFor: a,
            className:
              "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
            children: e,
          }),
          (0, t.jsx)("input", {
            id: a,
            name: a,
            type: r,
            required: n,
            placeholder: s,
            className:
              "border-b border-white/[0.06] bg-transparent py-2 text-[0.95rem] font-light text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[#1e4fd8] max-md:border-white/18",
          }),
        ],
      });
    }
    e.s(["ContactMinimal", () => u]);
  },
]);
