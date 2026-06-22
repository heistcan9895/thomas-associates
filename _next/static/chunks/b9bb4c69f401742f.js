(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  30066,
  (e, t, a) => {
    "use strict";
    Object.defineProperty(a, "__esModule", { value: !0 }),
      Object.defineProperty(a, "warnOnce", {
        enumerable: !0,
        get: function () {
          return r;
        },
      });
    let r = (e) => {};
  },
  60078,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(97444),
      s = e.i(51506),
      l = e.i(14285),
      n = e.i(35259),
      i = e.i(35798),
      o = e.i(7721);
    n.default.registerPlugin(i.ScrollTrigger);
    let d = Array.from({ length: 12 }, (e, t) => ({
      src: `/chrisnclean-assets/logos-clients/Client${t + 1}.png`,
      alt: `Client ${t + 1}`,
    }));
    function c() {
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsx)(o.HeaderMinimal, {}),
          (0, t.jsxs)("main", {
            className: "bg-white",
            children: [
              (0, t.jsx)(m, {}),
              (0, t.jsx)(g, {}),
              (0, t.jsx)(u, {}),
              (0, t.jsx)(x, {}),
              (0, t.jsx)(p, {}),
              (0, t.jsx)(f, {}),
            ],
          }),
        ],
      });
    }
    function m() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = n.default.context(() => {
            n.default.from("[data-ah-label]", {
              opacity: 0,
              x: -30,
              duration: 0.8,
              delay: 0.4,
              ease: "power3.out",
            }),
              n.default.from("[data-ah-heading] > span", {
                opacity: 0,
                y: 70,
                duration: 1.1,
                delay: 0.6,
                stagger: 0.14,
                ease: "power3.out",
              }),
              n.default.from("[data-ah-desc]", {
                opacity: 0,
                y: 30,
                duration: 0.9,
                delay: 1.2,
                ease: "power3.out",
              }),
              n.default.from("[data-ah-image]", {
                opacity: 0,
                scale: 0.95,
                duration: 1.4,
                delay: 0.8,
                ease: "power3.out",
              }),
              n.default.from("[data-ah-line]", {
                scaleX: 0,
                duration: 1.4,
                delay: 1,
                ease: "power3.inOut",
                transformOrigin: "left center",
              });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          className: "relative overflow-hidden pt-24 pb-0 sm:pt-32 md:pt-44",
          children: (0, t.jsxs)("div", {
            className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
            children: [
              (0, t.jsxs)("div", {
                className: "grid gap-8 sm:gap-10 md:grid-cols-12 md:gap-6",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex flex-col justify-center md:col-span-5",
                    children: [
                      (0, t.jsx)("p", {
                        "data-ah-label": !0,
                        className:
                          "mb-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-5 sm:text-[0.7rem]",
                        children: "— About us",
                      }),
                      (0, t.jsxs)("h1", {
                        "data-ah-heading": !0,
                        className:
                          "text-[2.2rem] leading-[0.95] font-light tracking-[-0.03em] text-neutral-900 sm:text-[2.8rem] md:text-[3.6rem] lg:text-[4.6rem]",
                        children: [
                          (0, t.jsx)("span", {
                            className: "inline-block",
                            children: "Three decades",
                          }),
                          (0, t.jsx)("br", {}),
                          (0, t.jsxs)("span", {
                            className: "inline-block",
                            children: [
                              "of",
                              " ",
                              (0, t.jsx)("span", {
                                className:
                                  "italic font-extralight text-neutral-400",
                                children: "trust.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("p", {
                        "data-ah-desc": !0,
                        className:
                          "mt-5 max-w-md text-[0.85rem] leading-relaxed font-light text-neutral-500 sm:mt-8 sm:text-[0.95rem]",
                        children:
                          "What began as a local real estate consultancy in Kozhikode in 1999 grew into the most trusted name in property deals across Kerala. This is our story.",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    "data-ah-image": !0,
                    className: "relative md:col-span-7",
                    children: [
                      (0, t.jsx)("div", {
                        className:
                          "relative aspect-[4/3] w-full overflow-hidden rounded-sm",
                        children: (0, t.jsx)(r.default, {
                          src: "/chrisnclean-assets/our_story_consultant.png",
                          alt: "Thomas Associates team",
                          fill: !0,
                          className: "object-cover",
                          sizes: "(max-width: 768px) 100vw, 58vw",
                          priority: !0,
                        }),
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "pointer-events-none absolute -bottom-6 -left-1 text-[5rem] font-extralight leading-none tracking-[-0.06em] text-neutral-100 sm:text-[8rem] md:-bottom-8 md:-left-6 md:text-[14rem]",
                        children: "1992",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                "data-ah-line": !0,
                className: "mt-14 h-px w-full bg-neutral-200 sm:mt-20 md:mt-28",
              }),
            ],
          }),
        })
      );
    }
    function g() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = n.default.context(() => {
            n.default.from("[data-os-label]", {
              scrollTrigger: {
                trigger: "[data-os-label]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              x: -20,
              duration: 0.7,
              ease: "power3.out",
            }),
              n.default.from("[data-os-heading]", {
                scrollTrigger: {
                  trigger: "[data-os-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
              }),
              n.default.utils.toArray("[data-os-text]").forEach((e, t) => {
                n.default.from(e, {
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
              n.default.from("[data-os-quote]", {
                scrollTrigger: {
                  trigger: "[data-os-quote]",
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                x: -40,
                duration: 1,
                ease: "power3.out",
              }),
              n.default.utils.toArray("[data-os-stat]").forEach((e, t) => {
                n.default.from(e, {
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
              n.default.from("[data-os-img]", {
                scrollTrigger: {
                  trigger: "[data-os-img]",
                  start: "top 80%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                scale: 0.94,
                duration: 1.2,
                ease: "power3.out",
              });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          className: "py-16 sm:py-24 md:py-36",
          children: (0, t.jsx)("div", {
            className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
            children: (0, t.jsxs)("div", {
              className: "grid gap-12 sm:gap-16 md:grid-cols-12 md:gap-12",
              children: [
                (0, t.jsxs)("div", {
                  className: "md:col-span-5",
                  children: [
                    (0, t.jsx)("p", {
                      "data-os-label": !0,
                      className:
                        "mb-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-6 sm:text-[0.7rem]",
                      children: "— Our story",
                    }),
                    (0, t.jsxs)("h2", {
                      "data-os-heading": !0,
                      className:
                        "text-[1.8rem] leading-[1.05] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[2.8rem] lg:text-[3.2rem]",
                      children: [
                        "From a single bucket",
                        (0, t.jsx)("br", {}),
                        "to an state-wide",
                        (0, t.jsx)("br", {}),
                        (0, t.jsx)("span", {
                          className: "italic font-extralight text-neutral-400",
                          children: "operation.",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "mt-10 space-y-5",
                      children: [
                        (0, t.jsx)("p", {
                          "data-os-text": !0,
                          className:
                            "max-w-md text-[0.92rem] leading-[1.7] font-light text-neutral-600",
                          children:
                            "In 1999, Thomas Associates was established with a singular vision: to simplify property transactions. By focusing on customer service and complete transparency, ten became a hundred. By 1999, Thomas Associates Ltd was officially born.",
                        }),
                        (0, t.jsx)("p", {
                          "data-os-text": !0,
                          className:
                            "max-w-md text-[0.82rem] leading-relaxed font-light text-neutral-500",
                          children:
                            "Today we employ a dedicated team of trained professionals, operate a fleet equipped with the latest real estate database systems, and serve clients in every district of Kerala — from Kozhikode to Cochin, Trivandrum to Kannur.",
                        }),
                        (0, t.jsx)("p", {
                          "data-os-text": !0,
                          className:
                            "max-w-md text-[0.82rem] leading-relaxed font-light text-neutral-500",
                          children:
                            "Our growth is built on trust. Every document is thoroughly verified by legal experts. Every deal is executed with clear transparency. Every client matters.",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      "data-os-quote": !0,
                      className: "mt-14 border-l-2 border-[#1e4fd8] pl-6",
                      children: (0, t.jsxs)("p", {
                        className:
                          "text-[1.3rem] leading-[1.4] font-light tracking-[-0.01em] text-neutral-800 md:text-[1.5rem]",
                        children: [
                          "“Securing Futures",
                          (0, t.jsxs)("span", {
                            className:
                              "italic font-extralight text-neutral-400",
                            children: [" ", "with", " "],
                          }),
                          "Thomas Associates”",
                        ],
                      }),
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-14 grid grid-cols-2 gap-x-8 gap-y-8",
                      children: [
                        { number: "27+", label: "Years of Experience" },
                        { number: "2K+", label: "Clients Served" },
                        { number: "100%", label: "Kerala Coverage" },
                        { number: "24h", label: "Response Time" },
                      ].map((e) =>
                        (0, t.jsxs)(
                          "div",
                          {
                            "data-os-stat": !0,
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-[1.8rem] font-extralight tracking-[-0.03em] text-neutral-900 md:text-[2.2rem]",
                                children: e.number,
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-1 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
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
                (0, t.jsx)("div", {
                  "data-os-img": !0,
                  className: "relative md:col-span-7 md:pt-12",
                  children: (0, t.jsx)("div", {
                    className:
                      "relative aspect-[3/4] w-full overflow-hidden rounded-sm",
                    children: (0, t.jsx)(r.default, {
                      src: "/images story/WhatsApp Image 2026-06-21 at 11.45.16 AM.jpeg",
                      alt: "Thomas Associates at work",
                      fill: !0,
                      className: "object-cover",
                      sizes: "(max-width: 768px) 100vw, 58vw",
                    }),
                  }),
                }),
              ],
            }),
          }),
        })
      );
    }
    function u() {
      let e = (0, a.useRef)(null);
      (0, a.useEffect)(() => {
        if (!e.current) return;
        let t = n.default.context(() => {
          n.default.from("[data-tl-line]", {
            scrollTrigger: {
              trigger: "[data-tl-line]",
              start: "top 85%",
              toggleActions: "play none none none",
            },
            scaleX: 0,
            duration: 1.2,
            ease: "power3.inOut",
            transformOrigin: "left center",
          }),
            n.default.from("[data-tl-label]", {
              scrollTrigger: {
                trigger: "[data-tl-label]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              x: -20,
              duration: 0.7,
              ease: "power3.out",
            }),
            n.default.from("[data-tl-heading]", {
              scrollTrigger: {
                trigger: "[data-tl-heading]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              y: 40,
              duration: 1,
              ease: "power3.out",
            }),
            n.default.utils.toArray("[data-tl-item]").forEach((e, t) => {
              n.default.from(e, {
                scrollTrigger: {
                  trigger: e,
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 40,
                duration: 0.9,
                delay: 0.1 * t,
                ease: "power3.out",
              });
            });
        }, e);
        return () => t.revert();
      }, []);
      let r = [
        {
          year: "1992",
          title: "Founding Year",
          desc: "Thomas Associates starts local property consultancy in Kozhikode, establishing our core values of trust and clarity.",
        },
        {
          year: "1999",
          title: "Thomas Associates Ltd",
          desc: "The agency starts operations in Kozhikode, establishing our core values of trust and clarity.",
        },
        {
          year: "2005",
          title: "Commercial Expansion",
          desc: "We expand our offerings to high-end commercial spaces, office rentals, and warehousing solutions.",
        },
        {
          year: "2012",
          title: "NRI Consulting",
          desc: "Operations expand to cover every district in Kerala with a growing fleet and team.",
        },
        {
          year: "2018",
          title: "Legal & Paperwork Hub",
          desc: "Introduced fully in-house legal and paperwork assistance, ensuring smooth and secure registration.",
        },
        {
          year: "2024",
          title: "Trusted Heritage",
          desc: "Over 2,000 satisfied families and investors served with absolute trust and dedication.",
        },
      ];
      return (0, t.jsx)("section", {
        ref: e,
        className: "py-12 sm:py-16 md:py-24",
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
          children: [
            (0, t.jsx)("div", {
              "data-tl-line": !0,
              className: "mb-10 h-px w-full bg-neutral-200 sm:mb-16 md:mb-24",
            }),
            (0, t.jsxs)("div", {
              className: "mb-10 sm:mb-16 md:mb-24",
              children: [
                (0, t.jsx)("p", {
                  "data-tl-label": !0,
                  className:
                    "mb-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-5 sm:text-[0.7rem]",
                  children: "— Milestones",
                }),
                (0, t.jsxs)("h2", {
                  "data-tl-heading": !0,
                  className:
                    "text-[1.8rem] leading-[1] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[2.8rem] lg:text-[3.4rem]",
                  children: [
                    "30 years in",
                    (0, t.jsx)("br", {}),
                    (0, t.jsx)("span", {
                      className: "italic font-extralight text-neutral-400",
                      children: "the making.",
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "grid gap-0 sm:grid-cols-2 md:grid-cols-3",
              children: r.map((e, a) =>
                (0, t.jsxs)(
                  "div",
                  {
                    "data-tl-item": !0,
                    className: `relative py-8 md:py-10 ${
                      a % 3 != 0 ? "md:pl-10" : ""
                    } ${a % 3 != 2 ? "md:pr-10" : ""} ${
                      a >= 3 ? "md:border-t md:border-neutral-100" : ""
                    } ${
                      a > 0 && a < 3 ? "md:border-l md:border-neutral-100" : ""
                    } ${a > 3 ? "md:border-l md:border-neutral-100" : ""} ${
                      (r.length, "")
                    }`,
                    children: [
                      a > 0 &&
                        (0, t.jsx)("div", {
                          className:
                            "mb-8 h-px w-full bg-neutral-100 md:hidden",
                        }),
                      (0, t.jsx)("span", {
                        className:
                          "mb-3 block text-[2rem] font-extralight tracking-[-0.03em] text-neutral-200 md:text-[2.6rem]",
                        children: e.year,
                      }),
                      (0, t.jsx)("h3", {
                        className:
                          "text-[1rem] font-medium tracking-[-0.01em] text-neutral-900",
                        children: e.title,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-2 max-w-[30ch] text-[0.82rem] leading-relaxed font-light text-neutral-500",
                        children: e.desc,
                      }),
                    ],
                  },
                  e.year
                )
              ),
            }),
          ],
        }),
      });
    }
    function x() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = n.default.context(() => {
            n.default.from("[data-vl-line]", {
              scrollTrigger: {
                trigger: "[data-vl-line]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              scaleX: 0,
              duration: 1.2,
              ease: "power3.inOut",
              transformOrigin: "left center",
            }),
              n.default.from("[data-vl-label]", {
                scrollTrigger: {
                  trigger: "[data-vl-label]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                x: -20,
                duration: 0.7,
                ease: "power3.out",
              }),
              n.default.from("[data-vl-heading]", {
                scrollTrigger: {
                  trigger: "[data-vl-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
              }),
              n.default.utils.toArray("[data-vl-card]").forEach((e, t) => {
                n.default.from(e, {
                  scrollTrigger: {
                    trigger: e,
                    start: "top 86%",
                    toggleActions: "play none none none",
                  },
                  opacity: 0,
                  y: 50,
                  duration: 1,
                  delay: 0.15 * t,
                  ease: "power3.out",
                });
              }),
              n.default.from("[data-vl-img1]", {
                scrollTrigger: {
                  trigger: "[data-vl-img1]",
                  start: "top 80%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                scale: 0.94,
                duration: 1.3,
                ease: "power3.out",
              }),
              n.default.from("[data-vl-img2]", {
                scrollTrigger: {
                  trigger: "[data-vl-img2]",
                  start: "top 80%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1.1,
                delay: 0.2,
                ease: "power3.out",
              });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          className: "py-12 sm:py-16 md:py-24",
          children: (0, t.jsxs)("div", {
            className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
            children: [
              (0, t.jsx)("div", {
                "data-vl-line": !0,
                className: "mb-10 h-px w-full bg-neutral-200 sm:mb-16 md:mb-24",
              }),
              (0, t.jsx)("div", {
                className:
                  "mb-10 flex flex-col gap-5 sm:mb-16 sm:gap-6 md:mb-24 md:flex-row md:items-end md:justify-between",
                children: (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("p", {
                      "data-vl-label": !0,
                      className:
                        "mb-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-5 sm:text-[0.7rem]",
                      children: "— What drives us",
                    }),
                    (0, t.jsxs)("h2", {
                      "data-vl-heading": !0,
                      className:
                        "text-[1.8rem] leading-[1] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[2.8rem] lg:text-[3.4rem]",
                      children: [
                        "Built on",
                        (0, t.jsx)("br", {}),
                        (0, t.jsx)("span", {
                          className: "italic font-extralight text-neutral-400",
                          children: "principle.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.jsx)("div", {
                className: "grid gap-12 md:grid-cols-3 md:gap-0",
                children: [
                  {
                    num: "01",
                    title: "Vision",
                    desc: "Providing forward-thinking real estate consulting that anticipates market trends and helps secure high-yield assets.",
                  },
                  {
                    num: "02",
                    title: "Quality",
                    desc: "Every property verified, every title clear. We do not cut corners—literally or figuratively. Our reputation is built on legal clarity and client trust.",
                  },
                  {
                    num: "03",
                    title: "Excellence",
                    desc: "Decades of refining our service into a standard of excellence. We ensure that your home or investment is secure and hassle-free.",
                  },
                ].map((e, a) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      "data-vl-card": !0,
                      className: `${a > 0 ? "md:pl-12" : ""} ${
                        a < 2 ? "md:pr-12" : ""
                      }`,
                      children: [
                        (0, t.jsx)("div", {
                          className: "mb-8 h-px w-full bg-neutral-200 md:mb-10",
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "mb-4 block text-[0.72rem] font-light tabular-nums text-neutral-300",
                          children: e.num,
                        }),
                        (0, t.jsx)("h3", {
                          className:
                            "text-[1.8rem] font-light tracking-[-0.01em] text-neutral-900 md:text-[2.2rem]",
                          children: e.title,
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-4 text-[0.82rem] leading-relaxed font-light text-neutral-500",
                          children: e.desc,
                        }),
                      ],
                    },
                    e.title
                  )
                ),
              }),
              (0, t.jsxs)("div", {
                className:
                  "mt-14 grid gap-5 sm:mt-20 sm:gap-6 md:mt-28 md:grid-cols-12",
                children: [
                  (0, t.jsx)("div", {
                    "data-vl-img1": !0,
                    className: "relative md:col-span-8",
                    children: (0, t.jsx)("div", {
                      className:
                        "relative aspect-[16/9] w-full overflow-hidden rounded-sm",
                      children: (0, t.jsx)(r.default, {
                        src: "/images services/unnamed (1).jpg",
                        alt: "Trusted real estate partners",
                        fill: !0,
                        className: "object-cover",
                        sizes: "(max-width: 768px) 100vw, 66vw",
                      }),
                    }),
                  }),
                  (0, t.jsx)("div", {
                    "data-vl-img2": !0,
                    className: "relative md:col-span-4 md:mt-16",
                    children: (0, t.jsx)("div", {
                      className:
                        "relative aspect-[3/4] w-full overflow-hidden rounded-sm",
                      children: (0, t.jsx)(r.default, {
                        src: "/chrisnclean-assets/services/carpet-cleaning-service-2.jpg",
                        alt: "Modern office discussion",
                        fill: !0,
                        className: "object-cover",
                        sizes: "(max-width: 768px) 100vw, 33vw",
                      }),
                    }),
                  }),
                ],
              }),
            ],
          }),
        })
      );
    }
    function p() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = n.default.context(() => {
            n.default.from("[data-cl-line]", {
              scrollTrigger: {
                trigger: "[data-cl-line]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              scaleX: 0,
              duration: 1.2,
              ease: "power3.inOut",
              transformOrigin: "left center",
            }),
              n.default.from("[data-cl-label]", {
                scrollTrigger: {
                  trigger: "[data-cl-label]",
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power3.out",
              }),
              n.default.from("[data-cl-marquee]", {
                scrollTrigger: {
                  trigger: "[data-cl-marquee]",
                  start: "top 90%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
              });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsxs)("section", {
          ref: e,
          className: "py-12 sm:py-16 md:py-24",
          children: [
            (0, t.jsx)("div", {
              className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
              children: (0, t.jsx)("div", {
                "data-cl-line": !0,
                className: "mb-10 h-px w-full bg-neutral-200 sm:mb-16 md:mb-20",
              }),
            }),
            (0, t.jsx)("p", {
              "data-cl-label": !0,
              className:
                "mb-8 text-center text-[0.62rem] font-medium uppercase tracking-[0.24em] text-neutral-400 sm:mb-12 sm:text-[0.7rem]",
              children: "Trusted by leading organisations across Kerala",
            }),
            (0, t.jsxs)("div", {
              "data-cl-marquee": !0,
              className: "relative overflow-hidden",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent",
                }),
                (0, t.jsx)("div", {
                  className:
                    "pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent",
                }),
                (0, t.jsx)("div", {
                  className: "flex animate-marquee",
                  children: [...d, ...d].map((e, a) =>
                    (0, t.jsx)(
                      "div",
                      {
                        className:
                          "flex h-12 w-[160px] shrink-0 items-center justify-center px-8 md:h-14 md:w-[200px]",
                        children: (0, t.jsx)(r.default, {
                          src: e.src,
                          alt: e.alt,
                          width: 120,
                          height: 48,
                          className:
                            "max-h-10 w-auto object-contain opacity-30 grayscale transition-opacity duration-300 hover:opacity-60",
                        }),
                      },
                      a
                    )
                  ),
                }),
              ],
            }),
          ],
        })
      );
    }
    function f() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = n.default.context(() => {
            n.default.from("[data-acta-line]", {
              scrollTrigger: {
                trigger: "[data-acta-line]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              scaleX: 0,
              duration: 1.2,
              ease: "power3.inOut",
              transformOrigin: "left center",
            }),
              n.default.from("[data-acta-heading] > span", {
                scrollTrigger: {
                  trigger: "[data-acta-heading]",
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
              }),
              n.default.from("[data-acta-btn]", {
                scrollTrigger: {
                  trigger: "[data-acta-btn]",
                  start: "top 90%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 20,
                scale: 0.95,
                duration: 0.8,
                ease: "power3.out",
              });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          className: "py-16 sm:py-24 md:py-36",
          children: (0, t.jsxs)("div", {
            className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
            children: [
              (0, t.jsx)("div", {
                "data-acta-line": !0,
                className: "mb-10 h-px w-full bg-neutral-200 sm:mb-16",
              }),
              (0, t.jsxs)("div", {
                className: "flex flex-col items-center text-center",
                children: [
                  (0, t.jsxs)("h2", {
                    "data-acta-heading": !0,
                    className:
                      "text-[1.8rem] leading-[1] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[3.2rem] lg:text-[4rem]",
                    children: [
                      (0, t.jsx)("span", {
                        className: "inline-block",
                        children: "Let's work",
                      }),
                      (0, t.jsx)("br", {}),
                      (0, t.jsx)("span", {
                        className: "inline-block",
                        children: (0, t.jsx)("span", {
                          className: "italic font-extralight text-neutral-400",
                          children: "together.",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6",
                    children: [
                      (0, t.jsxs)(s.default, {
                        href: "/contact",
                        "data-acta-btn": !0,
                        className:
                          "inline-flex items-center gap-2 rounded-full bg-[#1e4fd8] px-8 py-4 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1a43b8]",
                        children: [
                          "Contact us",
                          (0, t.jsx)(l.ArrowUpRight, { className: "size-4" }),
                        ],
                      }),
                      (0, t.jsxs)(s.default, {
                        href: "/services",
                        "data-acta-btn": !0,
                        className:
                          "inline-flex items-center gap-2 rounded-full border border-neutral-200 px-8 py-4 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-400",
                        children: [
                          "View services",
                          (0, t.jsx)(l.ArrowUpRight, { className: "size-4" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        })
      );
    }
    e.s(["default", () => c]);
  },
]);
