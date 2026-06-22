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
  9159,
  (e) => {
    "use strict";
    let t = (0, e.i(40796).default)("phone", [
      [
        "path",
        {
          d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
          key: "9njp5v",
        },
      ],
    ]);
    e.s(["Phone", () => t], 9159);
  },
  78090,
  (e) => {
    "use strict";
    let t = (0, e.i(40796).default)("mail", [
      ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
      [
        "rect",
        { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
      ],
    ]);
    e.s(["Mail", () => t], 78090);
  },
  49879,
  28690,
  (e) => {
    "use strict";
    let t = (0, e.i(40796).default)("map-pin", [
      [
        "path",
        {
          d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
          key: "1r0f0z",
        },
      ],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ]);
    e.s(["MapPin", () => t], 49879),
      e.s(
        [
          "SITE_CONTACT",
          0,
          {
            phoneMobile: {
              label: "Mobile",
              display: "93875 23327",
              tel: "+919387523327",
            },
            phoneLandline: {
              label: "Landline",
              display: "93875 23327",
              tel: "+919387523327",
            },
            email: {
              display: "info@thomasassociatesreal.com",
              href: "mailto:info@thomasassociatesreal.com",
            },
            address: {
              lines: ["Ground Floor, Our College Building, UK Sankunni Road", "Mavoor Rd, Koombara, Kozhikode, Kerala 673001"],
              linesEn: ["Ground Floor, Our College Building, UK Sankunni Road", "Mavoor Rd, Koombara, Kozhikode, Kerala 673001"],
            },
            hours: {
              label: "Hours",
              summary: "Mon – Sat",
              detail: "09:30 – 18:00",
            },
          },
          "SITE_CONTACT_TITLE_EL",
          0,
          "Contact",
        ],
        28690
      );
  },
  69139,
  (e) => {
    "use strict";
    var t = e.i(76809),
      a = e.i(65773),
      r = e.i(97444),
      l = e.i(51506),
      s = e.i(14285),
      n = e.i(9159),
      i = e.i(78090),
      o = e.i(49879);
    let c = (0, e.i(40796).default)("clock", [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
    ]);
    var d = e.i(35259),
      m = e.i(35798),
      u = e.i(7721),
      x = e.i(28690);
    function p() {
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsx)(u.HeaderMinimal, {}),
          (0, t.jsxs)("main", {
            className: "bg-white",
            children: [
              (0, t.jsx)(h, {}),
              (0, t.jsx)(f, {}),
              (0, t.jsx)(g, {}),
              (0, t.jsx)(b, {}),
            ],
          }),
        ],
      });
    }
    function h() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = d.default.context(() => {
            d.default.from("[data-ch-label]", {
              opacity: 0,
              x: -30,
              duration: 0.8,
              delay: 0.4,
              ease: "power3.out",
            }),
              d.default.from("[data-ch-heading] > span", {
                opacity: 0,
                y: 70,
                duration: 1.1,
                delay: 0.6,
                stagger: 0.14,
                ease: "power3.out",
              }),
              d.default.from("[data-ch-desc]", {
                opacity: 0,
                y: 30,
                duration: 0.9,
                delay: 1.2,
                ease: "power3.out",
              }),
              d.default.from("[data-ch-image]", {
                opacity: 0,
                scale: 0.96,
                duration: 1.4,
                delay: 0.8,
                ease: "power3.out",
              }),
              d.default.from("[data-ch-line]", {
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
                      (0, t.jsxs)("p", {
                        "data-ch-label": !0,
                        className:
                          "mb-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-5 sm:text-[0.7rem]",
                        children: [
                          "— Contact",
                          " ",
                          (0, t.jsxs)("span", {
                            lang: "el",
                            className: "font-normal text-neutral-400",
                            children: ["· ", x.SITE_CONTACT_TITLE_EL],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("h1", {
                        "data-ch-heading": !0,
                        className:
                          "text-[2.2rem] leading-[0.95] font-light tracking-[-0.03em] text-neutral-900 sm:text-[2.8rem] md:text-[3.6rem] lg:text-[4.6rem]",
                        children: [
                          (0, t.jsx)("span", {
                            className: "inline-block",
                            children: "Let's make it",
                          }),
                          (0, t.jsx)("br", {}),
                          (0, t.jsx)("span", {
                            className: "inline-block",
                            children: (0, t.jsx)("span", {
                              className:
                                "italic font-extralight text-neutral-400",
                              children: "happen.",
                            }),
                          }),
                        ],
                      }),
                      (0, t.jsx)("p", {
                        "data-ch-desc": !0,
                        className:
                          "mt-5 max-w-md text-[0.85rem] leading-relaxed font-light text-neutral-500 sm:mt-8 sm:text-[0.95rem]",
                        children:
                          "Whether it's a quick question or a full project briefing, we're here. Reach out and we'll get back to you within 24 hours.",
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    "data-ch-image": !0,
                    className: "relative md:col-span-7",
                    children: (0, t.jsx)("div", {
                      className:
                        "relative aspect-[4/3] w-full overflow-hidden rounded-sm",
                      children: (0, t.jsx)(r.default, {
                        src: "/images story/WhatsApp Image 2026-06-21 at 11.45.16 AM.jpeg",
                        alt: "Contact Thomas Associates",
                        fill: !0,
                        className: "object-cover",
                        sizes: "(max-width: 768px) 100vw, 58vw",
                        priority: !0,
                      }),
                    }),
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                "data-ch-line": !0,
                className: "mt-14 h-px w-full bg-neutral-200 sm:mt-20 md:mt-28",
              }),
            ],
          }),
        })
      );
    }
    function f() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = d.default.context(() => {
            d.default.utils.toArray("[data-cd-card]").forEach((e, t) => {
              d.default.from(e, {
                scrollTrigger: {
                  trigger: e,
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 40,
                duration: 0.9,
                delay: 0.12 * t,
                ease: "power3.out",
              });
            });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          className: "py-16 sm:py-24 md:py-32",
          children: (0, t.jsx)("div", {
            className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
            children: (0, t.jsx)("div", {
              className:
                "grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 md:gap-0",
              children: [
                {
                  key: "phones",
                  icon: n.Phone,
                  label: "Phone",
                  detail: `${x.SITE_CONTACT.hours.summary}, ${x.SITE_CONTACT.hours.detail}`,
                  content: (0, t.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      (0, t.jsxs)(l.default, {
                        href: x.SITE_CONTACT.phoneMobile.tel,
                        className:
                          "group flex items-center gap-1.5 text-[1rem] font-light text-neutral-900",
                        children: [
                          x.SITE_CONTACT.phoneMobile.display,
                          (0, t.jsx)(s.ArrowUpRight, {
                            className:
                              "size-3.5 text-neutral-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                          }),
                        ],
                      }),
                      (0, t.jsxs)(l.default, {
                        href: x.SITE_CONTACT.phoneLandline.tel,
                        className:
                          "group flex items-center gap-1.5 text-[1rem] font-light text-neutral-900",
                        children: [
                          x.SITE_CONTACT.phoneLandline.display,
                          (0, t.jsx)(s.ArrowUpRight, {
                            className:
                              "size-3.5 text-neutral-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                {
                  key: "email",
                  icon: i.Mail,
                  label: "Email",
                  detail: "We reply within 24 hours",
                  content: (0, t.jsxs)(l.default, {
                    href: x.SITE_CONTACT.email.href,
                    className:
                      "group inline-flex items-center gap-1.5 break-all text-[1rem] font-light text-neutral-900",
                    children: [
                      x.SITE_CONTACT.email.display,
                      (0, t.jsx)(s.ArrowUpRight, {
                        className:
                          "size-3.5 shrink-0 text-neutral-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                      }),
                    ],
                  }),
                },
                {
                  key: "location",
                  icon: o.MapPin,
                  label: "Location",
                  detail: "Serving all districts state-wide",
                  content: (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsxs)("a", {
                        href: "https://maps.app.goo.gl/U8tz3tZpRi6f1c9E9",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "text-[1rem] font-light leading-snug text-neutral-900 transition-colors hover:text-[#1e4fd8]",
                        children: [
                          x.SITE_CONTACT.address.lines[0],
                          (0, t.jsx)("br", {}),
                          x.SITE_CONTACT.address.lines[1],
                        ],
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-1 text-[0.75rem] font-light text-neutral-500",
                        children: x.SITE_CONTACT.address.linesEn.join(", "),
                      }),
                    ],
                  }),
                },
                {
                  key: "hours",
                  icon: c,
                  label: x.SITE_CONTACT.hours.label,
                  detail: x.SITE_CONTACT.hours.detail,
                  content: (0, t.jsx)("p", {
                    className: "text-[1rem] font-light text-neutral-900",
                    children: x.SITE_CONTACT.hours.summary,
                  }),
                },
              ].map((e, a) =>
                (0, t.jsxs)(
                  "div",
                  {
                    "data-cd-card": !0,
                    className: `py-2 ${
                      a > 0 ? "md:border-l md:border-neutral-100 md:pl-8" : ""
                    } ${a < 3 ? "md:pr-8" : ""}`,
                    children: [
                      (0, t.jsx)(e.icon, {
                        className: "mb-4 size-5 text-[#1e4fd8]",
                        strokeWidth: 1.5,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                        children: e.label,
                      }),
                      e.content,
                      (0, t.jsx)("p", {
                        className:
                          "mt-1 text-[0.75rem] font-light text-neutral-500",
                        children: e.detail,
                      }),
                    ],
                  },
                  e.key
                )
              ),
            }),
          }),
        })
      );
    }
    function g() {
      let e = (0, a.useRef)(null),
        [r, n] = (0, a.useState)(!1);
      (0, a.useEffect)(() => {
        if (!e.current) return;
        let t = d.default.context(() => {
          d.default.from("[data-cf-line]", {
            scrollTrigger: {
              trigger: "[data-cf-line]",
              start: "top 85%",
              toggleActions: "play none none none",
            },
            scaleX: 0,
            duration: 1.2,
            ease: "power3.inOut",
            transformOrigin: "left center",
          }),
            d.default.from("[data-cf-label]", {
              scrollTrigger: {
                trigger: "[data-cf-label]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              x: -20,
              duration: 0.7,
              ease: "power3.out",
            }),
            d.default.from("[data-cf-heading]", {
              scrollTrigger: {
                trigger: "[data-cf-heading]",
                start: "top 85%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              y: 50,
              duration: 1,
              ease: "power3.out",
            }),
            d.default.from("[data-cf-desc]", {
              scrollTrigger: {
                trigger: "[data-cf-desc]",
                start: "top 88%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              y: 25,
              duration: 0.8,
              ease: "power3.out",
            }),
            d.default.utils.toArray("[data-cf-field]").forEach((e, t) => {
              d.default.from(e, {
                scrollTrigger: {
                  trigger: e,
                  start: "top 92%",
                  toggleActions: "play none none none",
                },
                opacity: 0,
                y: 25,
                duration: 0.7,
                delay: 0.08 * t,
                ease: "power3.out",
              });
            }),
            d.default.from("[data-cf-submit]", {
              scrollTrigger: {
                trigger: "[data-cf-submit]",
                start: "top 92%",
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
      }, []);
      let [i, o] = (0, a.useState)(!1),
        c = async (e) => {
          e.preventDefault(), o(!0);
          try {
            let t = e.currentTarget,
              a = Object.fromEntries(new FormData(t));
            (
              await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...a, source: "contact" }),
              })
            ).ok && n(!0);
          } catch {
          } finally {
            o(!1);
          }
        };
      return (0, t.jsx)("section", {
        ref: e,
        className: "pb-16 sm:pb-24 md:pb-36",
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-7xl px-5 sm:px-6 md:px-10",
          children: [
            (0, t.jsx)("div", {
              "data-cf-line": !0,
              className: "mb-10 h-px w-full bg-neutral-200 sm:mb-16 md:mb-24",
            }),
            (0, t.jsxs)("div", {
              className: "grid gap-10 sm:gap-16 md:grid-cols-12 md:gap-12",
              children: [
                (0, t.jsxs)("div", {
                  className: "md:col-span-5",
                  children: [
                    (0, t.jsx)("p", {
                      "data-cf-label": !0,
                      className:
                        "mb-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8] sm:mb-6 sm:text-[0.7rem]",
                      children: "— Send a message",
                    }),
                    (0, t.jsxs)("h2", {
                      "data-cf-heading": !0,
                      className:
                        "text-[1.8rem] leading-[1.05] font-light tracking-[-0.02em] text-neutral-900 sm:text-[2rem] md:text-[2.8rem] lg:text-[3.2rem]",
                      children: [
                        "Tell us about",
                        (0, t.jsx)("br", {}),
                        "your",
                        " ",
                        (0, t.jsx)("span", {
                          className: "italic font-extralight text-neutral-400",
                          children: "space.",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      "data-cf-desc": !0,
                      className:
                        "mt-6 max-w-sm text-[0.92rem] leading-relaxed font-light text-neutral-500",
                      children:
                        "Fill out the form and we'll get back to you with a personalised quote — usually within the same business day.",
                    }),
                    (0, t.jsxs)("div", {
                      "data-cf-desc": !0,
                      className: "mt-14 hidden space-y-3 md:block",
                      children: [
                        (0, t.jsx)("p", {
                          className:
                            "text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                          children: "Prefer to talk?",
                        }),
                        (0, t.jsxs)(l.default, {
                          href: x.SITE_CONTACT.phoneMobile.tel,
                          className:
                            "group flex items-center gap-2 text-[1.1rem] font-light text-neutral-900",
                          children: [
                            x.SITE_CONTACT.phoneMobile.display,
                            (0, t.jsx)(s.ArrowUpRight, {
                              className:
                                "size-4 text-neutral-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                            }),
                          ],
                        }),
                        (0, t.jsxs)(l.default, {
                          href: x.SITE_CONTACT.phoneLandline.tel,
                          className:
                            "group flex items-center gap-2 text-[1.1rem] font-light text-neutral-900",
                          children: [
                            x.SITE_CONTACT.phoneLandline.display,
                            (0, t.jsx)(s.ArrowUpRight, {
                              className:
                                "size-4 text-neutral-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1e4fd8]",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "md:col-span-7 md:pt-2",
                  children: r
                    ? (0, t.jsxs)("div", {
                        className:
                          "flex h-full min-h-[400px] flex-col items-center justify-center text-center",
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "mb-4 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-[#1e4fd8]",
                            children: "— Thank you",
                          }),
                          (0, t.jsx)("h3", {
                            className:
                              "text-[1.8rem] leading-[1.05] font-light tracking-[-0.01em] text-neutral-900 md:text-[2.4rem]",
                            children: "Message received.",
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-4 max-w-sm text-[0.9rem] font-light text-neutral-500",
                            children:
                              "We'll get back to you shortly with a personalised quote.",
                          }),
                        ],
                      })
                    : (0, t.jsxs)("form", {
                        onSubmit: c,
                        className: "space-y-8",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "grid gap-8 sm:grid-cols-2",
                            children: [
                              (0, t.jsxs)("div", {
                                "data-cf-field": !0,
                                className: "flex flex-col",
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "name",
                                    className:
                                      "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: "Name",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "name",
                                    name: "name",
                                    type: "text",
                                    required: !0,
                                    placeholder: "Your full name",
                                    className:
                                      "border-b border-neutral-200 bg-transparent py-3 text-[0.95rem] font-light text-neutral-900 outline-none transition-colors placeholder:text-neutral-300 focus:border-[#1e4fd8]",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                "data-cf-field": !0,
                                className: "flex flex-col",
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "email",
                                    className:
                                      "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: "Email",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "email",
                                    name: "email",
                                    type: "email",
                                    required: !0,
                                    placeholder: "you@example.com",
                                    className:
                                      "border-b border-neutral-200 bg-transparent py-3 text-[0.95rem] font-light text-neutral-900 outline-none transition-colors placeholder:text-neutral-300 focus:border-[#1e4fd8]",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid gap-8 sm:grid-cols-2",
                            children: [
                              (0, t.jsxs)("div", {
                                "data-cf-field": !0,
                                className: "flex flex-col",
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "phone",
                                    className:
                                      "mb-2 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-neutral-400",
                                    children: "Phone",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "phone",
                                    name: "phone",
                                    type: "tel",
                                    placeholder: "Optional",
                                    className:
                                      "border-b border-neutral-200 bg-transparent py-3 text-[0.95rem] font-light text-neutral-900 outline-none transition-colors placeholder:text-neutral-300 focus:border-[#1e4fd8]",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                "data-cf-field": !0,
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
                                    className:
                                      "border-b border-neutral-200 bg-transparent py-3 text-[0.95rem] font-light text-neutral-900 outline-none transition-colors focus:border-[#1e4fd8]",
                                    defaultValue: "",
                                    children: [
                                      (0, t.jsx)("option", {
                                        value: "",
                                        disabled: !0,
                                        className: "text-neutral-300",
                                        children: "Select a service",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "window",
                                        children: "Residential Properties",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "carpet",
                                        children: "Commercial & Warehousing",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "deep",
                                        children: "NRI Investment Consulting",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "commercial",
                                        children: "Legal & Paperwork Assistance",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "other",
                                        children: "Other",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            "data-cf-field": !0,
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
                                rows: 4,
                                placeholder:
                                  "Tell us about your space, timeline, and any specific requirements...",
                                className:
                                  "resize-none border-b border-neutral-200 bg-transparent py-3 text-[0.95rem] font-light text-neutral-900 outline-none transition-colors placeholder:text-neutral-300 focus:border-[#1e4fd8]",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("button", {
                            type: "submit",
                            "data-cf-submit": !0,
                            className:
                              "mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e4fd8] px-8 py-4 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1a43b8]",
                            children: [
                              i ? "Sending..." : "Send message",
                              !i &&
                                (0, t.jsx)(s.ArrowUpRight, {
                                  className: "size-4",
                                }),
                            ],
                          }),
                        ],
                      }),
                }),
              ],
            }),
          ],
        }),
      });
    }
    function b() {
      let e = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = d.default.context(() => {
            d.default.from("[data-cftr]", {
              scrollTrigger: {
                trigger: "[data-cftr]",
                start: "top 95%",
                toggleActions: "play none none none",
              },
              opacity: 0,
              y: 15,
              duration: 0.8,
              ease: "power3.out",
            });
          }, e);
          return () => t.revert();
        }, []),
        (0, t.jsx)("section", {
          ref: e,
          children: (0, t.jsx)("div", {
            className: "mx-auto max-w-7xl px-5 pb-10 sm:px-6 sm:pb-12 md:px-10",
            children: (0, t.jsxs)("div", {
              "data-cftr": !0,
              className:
                "flex flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-8 text-[0.72rem] font-light text-neutral-400 md:flex-row md:items-center",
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
                    (0, t.jsx)(l.default, {
                      href: "/services",
                      className:
                        "uppercase tracking-[0.14em] transition-colors hover:text-neutral-900",
                      children: "Services",
                    }),
                    (0, t.jsx)(l.default, {
                      href: "/about",
                      className:
                        "uppercase tracking-[0.14em] transition-colors hover:text-neutral-900",
                      children: "About",
                    }),
                    (0, t.jsx)(l.default, {
                      href: "/",
                      className:
                        "uppercase tracking-[0.14em] transition-colors hover:text-neutral-900",
                      children: "Home",
                    }),
                  ],
                }),
                (0, t.jsx)("p", {
                  className: "tracking-[0.14em] uppercase",
                  children: "Thomas Associates Kerala since 1999",
                }),
              ],
            }),
          }),
        })
      );
    }
    d.default.registerPlugin(m.ScrollTrigger), e.s(["default", () => p], 69139);
  },
]);
