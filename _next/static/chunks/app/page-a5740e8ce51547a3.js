(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    61: (e, a, i) => {
      Promise.resolve().then(i.bind(i, 586));
    },
    406: (e, a, i) => {
      "use strict";
      i.d(a, { $: () => t });
      let t = {
        siteName: "KOBE",
        tokenName: "$KOBE",
        siteDescription: "Kobe the Shiba",
        siteUrl: "https://manyushiba.com/",
        siteImage:
          "https://manyushiba.com/wp-content/uploads/2025/07/cropped-GCVXiwda0AAJvpe-modified-scaled-1.png",
        hash: "0xcomingsoon",
        linkTelegram: "https://t.me/KobeShibaDog",
        linkTwitter: "https://x.com/KobetheShibaETH",
        linkInstagram: "https://www.instagram.com/kobee.shiba",
        linkTiktok: "https://www.tiktok.com/@kobee.shiba",
        linkYoutube: "https://www.youtube.com/@Kobeshiba",
        linkGithub: "https://github.com",
        linkMedium: "https://medium.com",
        linkDexscreener:
          "https://dexscreener.com/ethereum/0xcomingsoon",
        linkDextools:
          "https://dextools.io/app/en/ether/pair-explorer/0xcomingsoon",
        linkUniswap:
          "https://www.sushi.com/ethereum/swap?token0=NATIVE&token1=0xcomingsoon",
        linkCoingecko: "https://www.coingecko.com/en/coins/manyu-2",
        linkCmc: "https://coinmarketcap.com/currencies/manyu-ethereum/",
        linkKucoin: "https://www.kucoin.com/trade/KOBE-USDT",
        linkMexc: "https://www.mexc.com/exchange/MANYU_USDT",
        linkLbank: "https://www.lbank.com/pt-BR/trade/manyu_usdt",
        linkBitmart: "https://www.bitmart.com/trade/en-US?symbol=MANYU_USDT",
        linkXt: "https://www.xt.com/en/trade/manyueth_usdt",
        linkPoloniex: "https://poloniex.com/pt/trade/MANYUETH_USDT",
        linkHotcoin:
          "https://www.hotcoin.com/en_US/trade/exchange/?tradeCode=manyu_usdt",
        linkKcex: "https://www.kcex.com/exchange/MANYUETH_USDT",
        linkBingx: "https://bingx.com/en/spot/MANYUUSDT",
        linkEtherscan:
          "https://etherscan.io/address/0xcomingsoon",
      };
    },
    586: (e, a, i) => {
      "use strict";
      i.r(a), i.d(a, { default: () => J });
      var t = i(5155),
        s = i(6604),
        n = i(8431),
        l = i(2115),
        r = i(3999),
        c = i(7695),
        o = i(5363),
        d = i(3769);
      function m(e) {
        let { as: a = "h1", children: i, className: n = "" } = e,
          m = (0, l.useRef)(null),
          x = (0, l.useRef)(!1),
          p = (0, s.W)(m, {
            once: !0,
            margin: "-10% 0px -10% 0px",
            amount: 0.1,
          });
        return (
          (0, l.useEffect)(() => {
            m.current &&
              !x.current &&
              p &&
              document.fonts.ready.then(() => {
                if (!m.current) return;
                m.current.style.visibility = "visible";
                let { words: e } = (0, d.Ad)(m.current);
                (0, c.i)(
                  e,
                  { opacity: [0, 1], y: [20, 0] },
                  {
                    type: "spring",
                    duration: 1.2,
                    bounce: 0.2,
                    delay: (0, o.y)(0.06),
                  }
                ),
                  (x.current = !0);
              });
          }, [p]),
          (0, t.jsx)(a, {
            ref: m,
            className: (0, r.cn)(n, "font-musashi"),
            style: { visibility: "hidden", display: "inline-block" },
            children: i,
          })
        );
      }
      function x() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsx)("section", {
          id: "about",
          className:
            "relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-4 pb-30 text-center",
          children: (0, t.jsxs)(n.P.div, {
            ref: e,
            initial: { opacity: 0, y: 40 },
            animate: a ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] },
            className: "flex w-full flex-col items-center",
            children: [
              (0, t.jsx)(m, {
                as: "h2",
                className:
                  "mb-6 text-3xl leading-tight font-extrasemibold text-zinc-950 md:text-4xl lg:text-5xl",
                children: "Meet Kobe the Shiba",
              }),
              (0, t.jsx)(n.P.p, {
                initial: { opacity: 0, y: 20 },
                animate: a ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.7, ease: [0.42, 0, 0.58, 1] },
                className:
                  "mb-8 max-w-7xl text-lg text-background md:text-2xl text-justify",
                children:
                  "The most charming four-legged legend to ever grace the blockchain.",
              }),
              (0, t.jsx)(n.P.div, {
                initial: { opacity: 0, y: 30, scale: 0.95 },
                animate: a ? { opacity: 1, y: 0, scale: 1 } : {},
                transition: {
                  duration: 0.8,
                  delay: 0.3,
                  ease: [0.42, 0, 0.58, 1],
                },
                className: "mb-12 w-full max-w-6xl",
                children: (0, t.jsxs)("div", {
                  className:
                    "grid grid-cols-1 gap-6 md:grid-cols-2 bg-background p-6 rounded-2xl box-shadow-lg",
                  children: [
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, x: -30 },
                      animate: a ? { opacity: 1, x: 0 } : {},
                      transition: {
                        duration: 0.7,
                        delay: 0.5,
                        ease: [0.42, 0, 0.58, 1],
                      },
                      className:
                        "relative overflow-hidden rounded-lg shadow-lg",
                      children: (0, t.jsx)("video", {
                        className: "h-auto w-full object-cover",
                        src: "/images/1.mp4",
                        autoPlay: !0,
                        loop: !0,
                        muted: !0,
                        playsInline: !0,
                        controlsList: "nodownload",
                      }),
                    }),
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, x: 30 },
                      animate: a ? { opacity: 1, x: 0 } : {},
                      transition: {
                        duration: 0.7,
                        delay: 0.7,
                        ease: [0.42, 0, 0.58, 1],
                      },
                      className:
                        "relative overflow-hidden rounded-lg shadow-lg",
                      children: (0, t.jsx)("video", {
                        className: "h-auto w-full object-cover",
                        src: " /images/2.mp4",
                        autoPlay: !0,
                        loop: !0,
                        muted: !0,
                        playsInline: !0,
                        controlsList: "nodownload",
                      }),
                    }),
                  ],
                }),
              }),
              (0, t.jsx)(n.P.p, {
                initial: { opacity: 0, y: 20 },
                animate: a ? { opacity: 1, y: 0 } : {},
                transition: {
                  duration: 0.7,
                  delay: 0.9,
                  ease: [0.42, 0, 0.58, 1],
                },
                className:
                  "mb-8 max-w-7xl text-lg md:text-2xl font-background text-background text-justify",
                children:
                  "Born with a big attitude in a tiny body, KOBE isn't just a Shiba; she's a lifestyle, a flex, a walking meme. From lounging in luxury to giving side-eyes that rival your favorite influencers, KOBE has captured hearts on Instagram - and now she's capturing the Ethereum network.",
              }),
              (0, t.jsx)(n.P.p, {
                initial: { opacity: 0, y: 20 },
                animate: a ? { opacity: 1, y: 0 } : {},
                transition: {
                  duration: 0.7,
                  delay: 1.1,
                  ease: [0.42, 0, 0.58, 1],
                },
                className:
                  "mb-8 max-w-7xl text-lg md:text-2xl text-justify text-background",
                children:
                  "$KOBE is more than a memecoin. It's a tribute to the unapologetic confidence, sass, and virality of a pup who lives rent-free in your feed. Every wag, pout, and paw-step of KOBE screams “main character energy” - and that's exactly what this token brings to crypto culture.",
              }),
            ],
          }),
        });
      }
      function p() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsx)("section", {
          id: "chill-relax",
          className:
            "relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-30 text-center",
          children: (0, t.jsxs)(n.P.div, {
            ref: e,
            initial: { opacity: 0, y: 40 },
            animate: a ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] },
            className: "flex w-full flex-col items-center",
            children: [
              (0, t.jsx)(m, {
                as: "h2",
                className:
                  "font-extrasemibold mb-6 text-3xl leading-tight text-zinc-950 md:text-4xl lg:text-5xl",
                children: "Chill and relax with KOBE",
              }),
              (0, t.jsx)(n.P.div, {
                initial: { opacity: 0, y: 30, scale: 0.95 },
                animate: a ? { opacity: 1, y: 0, scale: 1 } : {},
                transition: {
                  duration: 0.8,
                  delay: 0.3,
                  ease: [0.42, 0, 0.58, 1],
                },
                className: "mb-12 w-full max-w-[700px]",
                children: (0, t.jsx)("div", {
                  className: "bg-background box-shadow-lg rounded-2xl p-6",
                  children: (0, t.jsx)(n.P.div, {
                    initial: { opacity: 0, x: 0 },
                    animate: a ? { opacity: 1, x: 0 } : {},
                    transition: {
                      duration: 0.7,
                      delay: 0.5,
                      ease: [0.42, 0, 0.58, 1],
                    },
                    className: "relative overflow-hidden rounded-lg shadow-lg",
                    children: (0, t.jsx)("video", {
                      className: "h-auto w-full object-cover",
                      src: "/images/1.mp4",
                      autoPlay: !0,
                      loop: !0,
                      muted: !0,
                      playsInline: !0,
                      controlsList: "nodownload",
                    }),
                  }),
                }),
              }),
            ],
          }),
        });
      }
      var h = i(7168),
        u = i(7532),
        y = i(4665),
        f = i(406),
        g = i(760),
        b = i(4416),
        j = i(4783),
        w = i(6766),
        v = i(6874),
        N = i.n(v),
        k = i(9911),
        z = i(4315);
      let P = [
        { logo: z.TCj, href: f.$.linkTwitter },
        { logo: k.zyo, href: f.$.linkTelegram },
        { logo: "/images/dexscreener-white.svg", href: f.$.linkDexscreener },
        { logo: "/images/dextools-white.svg", href: f.$.linkDextools },
      ];
      function C() {
        let [e, a] = (0, l.useState)(!1),
          [i, s] = (0, l.useState)(!1),
          [r, c] = (0, l.useState)(!0),
          [o, d] = (0, l.useState)(0);
        return (
          (0, l.useEffect)(() => {
            let e = () => {
              let e = window.scrollY;
              a(e > 20), e > o && e > 80 ? c(!1) : e < o && c(!0), d(e);
            };
            return (
              window.addEventListener("scroll", e),
              () => window.removeEventListener("scroll", e)
            );
          }, [o]),
          (0, t.jsx)(n.P.header, {
            className:
              "fixed top-0 right-0 left-0 z-50 transition-all duration-300 ".concat(
                i
                  ? "bg-background/80 shadow-xl backdrop-blur-2xl"
                  : e
                  ? "bg-background/80 shadow-lg backdrop-blur-xl"
                  : "bg-background shadow-lg backdrop-blur-xl"
              ),
            variants: {
              initial: { y: -100, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              hidden: { y: -100, opacity: 0 },
            },
            initial: "initial",
            animate: r ? "animate" : "hidden",
            transition: { duration: 0.3, ease: "easeInOut" },
            children: (0, t.jsxs)("div", {
              className: "mx-auto max-w-350 px-4 sm:px-6 lg:px-8",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex h-20 items-center justify-between",
                  children: [
                    (0, t.jsx)(n.P.div, {
                      className: "flex items-center space-x-2",
                      whileHover: { scale: 1.05 },
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      },
                      children: (0, t.jsx)(N(), {
                        href: "/",
                        className: "flex items-center space-x-2",
                        children: (0, t.jsxs)("div", {
                          className: "flex items-center gap-4",
                          children: [
                            (0, t.jsx)(w.default, {
                              src: "/images/logo.png",
                              alt: "KOBE Logo",
                              width: 160,
                              height: 60,
                              className:
                                "h-12.5 w-auto drop-shadow-[0px_0px_10px_rgba(255,255,255,0.5)]",
                            }),
                            (0, t.jsxs)("div", {
                              className: "flex flex-col gap-2",
                              children: [
                                (0, t.jsx)(y.E, {
                                  tag: "h1",
                                  className:
                                    "font-musashi drop-shadow-[0px_0px_10px_rgba(255,255,255,0.5)]",
                                  size: "huge-2",
                                  children: "KOBE",
                                }),
                                (0, t.jsx)(y.E, { children: "コービー" }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                    (0, t.jsxs)("nav", {
                      className: "hidden items-center space-x-8 lg:flex",
                      children: [
                        (0, t.jsx)(h.$, {
                          size: "sm",
                          leftIcon: (0, t.jsx)(k.cEG, { className: "size-5" }),
                          asChild: !0,
                          children: (0, t.jsxs)(N(), {
                            href: f.$.linkUniswap,
                            target: "_blank",
                            children: ["Buy ", f.$.tokenName],
                          }),
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex flex-col items-start gap-1",
                          children: [
                            (0, t.jsx)(y.E, {
                              size: "sm",
                              children: "Contract Address",
                            }),
                          ],
                        }),
                        (0, t.jsx)(u.i, {
                          displayText: "Copy CA",
                          size: "sm",
                          variant: "default",
                          className: "text-sm font-semibold",
                        }),
                        (0, t.jsx)("div", {
                          className: "flex items-center space-x-4",
                          children: P.map((e, a) => {
                            let i = "function" == typeof e.logo;
                            return (0, t.jsx)(
                              n.P.div,
                              {
                                whileHover: { scale: 1.1 },
                                whileTap: { scale: 0.95 },
                                children: (0, t.jsx)(N(), {
                                  href: e.href,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className:
                                    "hover:text-primary flex items-center justify-center text-white transition-colors duration-200",
                                  children: i
                                    ? (0, t.jsx)(e.logo, {
                                        className: "h-7 w-7",
                                      })
                                    : (0, t.jsx)(w.default, {
                                        src: e.logo,
                                        alt: "Social media link",
                                        width: 28,
                                        height: 28,
                                        className:
                                          "object-cover brightness-0 invert filter",
                                      }),
                                }),
                              },
                              a
                            );
                          }),
                        }),
                      ],
                    }),
                    (0, t.jsx)(n.P.button, {
                      className:
                        "hover:bg-muted cursor-pointer rounded-lg p-2 transition-colors duration-200 lg:hidden",
                      onClick: () => s(!i),
                      whileTap: { scale: 0.95 },
                      children: i
                        ? (0, t.jsx)(b.A, { className: "h-6 w-6 text-white" })
                        : (0, t.jsx)(j.A, { className: "h-6 w-6 text-white" }),
                    }),
                  ],
                }),
                (0, t.jsx)(g.N, {
                  children:
                    i &&
                    (0, t.jsx)(n.P.div, {
                      className: "overflow-hidden lg:hidden",
                      variants: {
                        closed: { opacity: 0, height: 0 },
                        open: { opacity: 1, height: "auto" },
                      },
                      initial: "closed",
                      animate: "open",
                      exit: "closed",
                      transition: { duration: 0.3, ease: "easeInOut" },
                      children: (0, t.jsxs)("div", {
                        className:
                          "mt-4 flex h-screen flex-col items-center justify-center gap-10 py-6",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex flex-col space-y-3 px-4",
                            children: [
                              (0, t.jsx)(h.$, {
                                leftIcon: (0, t.jsx)(k.v$b, {
                                  className: "size-5",
                                }),
                                asChild: !0,
                                className: "w-full justify-start",
                                children: (0, t.jsx)(N(), {
                                  href: f.$.linkDextools,
                                  target: "_blank",
                                  children: "Live Chart",
                                }),
                              }),
                              (0, t.jsx)(h.$, {
                                leftIcon: (0, t.jsx)(k.cEG, {
                                  className: "size-5",
                                }),
                                asChild: !0,
                                className: "w-full justify-start",
                                children: (0, t.jsxs)(N(), {
                                  href: f.$.linkUniswap,
                                  target: "_blank",
                                  children: ["Buy ", f.$.tokenName],
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "px-4 pt-4",
                            children: [
                              (0, t.jsxs)("div", {
                                className:
                                  "mb-4 flex flex-col items-start gap-1",
                                children: [
                                  (0, t.jsx)(y.E, {
                                    size: "sm",
                                    children: "Contract Address",
                                  }),
                                  (0, t.jsx)(y.E, {
                                    size: "xs",
                                    className: "text-zinc-500",
                                    children: "0x95AF...424ce",
                                  }),
                                ],
                              }),
                              (0, t.jsx)(h.$, {
                                leftIcon: (0, t.jsx)(k.zU_, {
                                  className: "size-5",
                                }),
                                onClick: () => {
                                  navigator.clipboard.writeText(f.$.hash);
                                },
                                className: "w-full justify-start",
                                children: (0, t.jsx)(y.E, {
                                  className: "text-primary",
                                  weight: "semibold",
                                  children: "Copy",
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "px-4 pt-4",
                            children: [
                              (0, t.jsx)(y.E, {
                                size: "sm",
                                className: "mb-3 pb-2 text-zinc-500",
                                children: "Follow us",
                              }),
                              (0, t.jsx)("div", {
                                className: "flex items-center space-x-4",
                                children: P.map((e, a) => {
                                  let i = "function" == typeof e.logo;
                                  return (0, t.jsx)(
                                    n.P.div,
                                    {
                                      whileHover: { scale: 1.1 },
                                      whileTap: { scale: 0.95 },
                                      children: (0, t.jsx)(N(), {
                                        href: e.href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className:
                                          "hover:text-primary flex items-center justify-center text-white transition-colors duration-200",
                                        onClick: () => s(!1),
                                        children: i
                                          ? (0, t.jsx)(e.logo, {
                                              className: "h-7 w-7",
                                            })
                                          : (0, t.jsx)(w.default, {
                                              src: e.logo,
                                              alt: "Social media link",
                                              width: 28,
                                              height: 28,
                                              className:
                                                "object-cover brightness-0 invert filter",
                                            }),
                                      }),
                                    },
                                    a
                                  );
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                }),
              ],
            }),
          })
        );
      }
      function _(e) {
        let { className: a, ...i } = e;
        return (0, t.jsx)("div", {
          "data-slot": "card",
          className: (0, r.cn)(
            "flex max-w-[300px] min-w-[300px] flex-col items-center rounded-lg border border-zinc-700/50 bg-zinc-900 p-6 text-center text-white shadow-[0px_0px_10px_rgba(255,255,255,0.1)] transition-all duration-300 hover:border-zinc-600/70 hover:shadow-[0px_0px_15px_rgba(255,255,255,0.2)]",
            a
          ),
          ...i,
        });
      }
      function $(e) {
        let { className: a, children: i, ...s } = e;
        return (0, t.jsx)("div", {
          "data-slot": "card-icon",
          className: (0, r.cn)("mb-2 text-2xl", a),
          ...s,
          children: i,
        });
      }
      function E(e) {
        let { className: a, ...i } = e;
        return (0, t.jsx)("div", {
          "data-slot": "card-title",
          className: (0, r.cn)("mb-2 font-semibold", a),
          ...i,
        });
      }
      function O(e) {
        let { className: a, ...i } = e;
        return (0, t.jsx)("div", {
          "data-slot": "card-number",
          className: (0, r.cn)("mb-1 text-xl font-bold text-orange-300", a),
          ...i,
        });
      }
      function I(e) {
        let { className: a, ...i } = e;
        return (0, t.jsx)("div", {
          "data-slot": "card-description",
          className: (0, r.cn)("mb-4 text-sm text-gray-300", a),
          ...i,
        });
      }
      function M(e) {
        let { className: a, children: i, ...s } = e;
        return (0, t.jsx)("button", {
          "data-slot": "card-follow",
          className: (0, r.cn)(
            "flex cursor-pointer items-center justify-center gap-1 text-sm text-white transition-colors group-hover:text-orange-300",
            a
          ),
          ...s,
          children: i,
        });
      }
      var A = i(3347);
      let U = [
        { label: "Coingecko", href: f.$.linkCoingecko },
        { label: "CMC", href: f.$.linkCmc },
        {
          label: "Buy $KOBE",
          icon: (0, t.jsx)(k.cEG, { className: "size-5" }),
          href: f.$.linkUniswap,
        },
        {
          label: "$KOBE X COMMUNITY",
          icon: (0, t.jsx)(A.bBb, { className: "size-5" }),
          variant: "primary",
          href: f.$.linkTwitter,
        },
        {
          label: "KUCOIN",
          icon: "/images/kucoin-logo.png",
          variant: "primary",
          href: f.$.linkKucoin,
        },
        { label: "MEXC", icon: "/images/mexc.svg", href: f.$.linkMexc },
        {
          label: "BINGX",
          icon: "/images/bingx-logo.png",
          variant: "primary",
          href: f.$.linkBingx,
        },
        {
          label: "LBANK",
          icon: "/images/lbank.svg",
          variant: "primary",
          href: f.$.linkLbank,
        },
        {
          label: "BITMART",
          icon: "/images/bitmart.svg",
          href: f.$.linkBitmart,
        },
        {
          label: "XT",
          icon: "/images/xt.svg",
          variant: "primary",
          href: f.$.linkXt,
        },
        {
          label: "POLONIEX",
          icon: "/images/poloniex.svg",
          href: f.$.linkPoloniex,
        },
        {
          label: "HOTCOIN",
          icon: "/images/hotcoin.svg",
          variant: "primary",
          href: f.$.linkHotcoin,
        },
        { label: "KCEX", icon: "/images/kcex.svg", href: f.$.linkKcex },
      ];
      function T() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsxs)("section", {
          id: "hero",
          className:
            "relative flex min-h-screen w-full items-center overflow-hidden bg-zinc-900",
          children: [
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 bg-[url('/images/hero-bg.gif')] bg-cover bg-center bg-no-repeat",
            }),
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80",
            }),
            (0, t.jsx)("div", {
              className:
                "absolute bottom-0 h-full w-full bg-gradient-to-t from-black via-transparent to-transparent",
            }),
            (0, t.jsx)("div", {
              className:
                "relative z-20 mx-auto w-full px-6 pt-30 text-center sm:pt-60 md:pt-80 lg:pt-100",
              children: (0, t.jsxs)("div", {
                className: "mx-auto grid max-w-350 grid-cols-1 gap-16 pb-10",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 30, scale: 0.9 },
                        animate: { opacity: 1, y: 0, scale: 1 },
                        transition: {
                          duration: 0.8,
                          delay: 0.2,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(y.E, {
                          tag: "h1",
                          size: "huge-6",
                          weight: "bold",
                          className:
                            "font-musashi mb-4 text-8xl text-white drop-shadow-[0px_0px_10px_rgba(255,255,255,0.5)] sm:text-9xl lg:text-[300px]",
                          children: "KOBE",
                        }),
                      }),
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 20, scale: 0.95 },
                        animate: { opacity: 1, y: 0, scale: 1 },
                        transition: {
                          duration: 0.6,
                          delay: 0.4,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(y.E, {
                          size: "huge-2",
                          className: "text-xl md:text-2xl lg:text-3xl",
                          children:
                            "コービー - The most famous and pampered dog across social media",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)(n.P.div, {
                    ref: e,
                    initial: { opacity: 0, y: 20 },
                    animate: a ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.8, delay: 0.4 },
                    className: "flex flex-col items-center gap-6",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "flex w-full max-w-sm flex-col gap-3 min-[400px]:hidden",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex gap-3",
                            children: [
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 0.4,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[0].variant,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[0].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[0].label,
                                  }),
                                }),
                              }),
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 0.5,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[1].variant,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[1].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[1].label,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsx)(n.P.div, {
                            initial: { opacity: 0, y: 20, scale: 0.8 },
                            animate: a
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0, y: 20, scale: 0.8 },
                            transition: {
                              duration: 0.5,
                              delay: 0.6,
                              ease: "easeOut",
                            },
                            children: (0, t.jsx)(h.$, {
                              variant: U[2].variant,
                              leftIcon: U[2].icon,
                              className: "w-full",
                              asChild: !0,
                              children: (0, t.jsx)("a", {
                                href: U[2].href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: U[2].label,
                              }),
                            }),
                          }),
                          (0, t.jsx)(n.P.div, {
                            initial: { opacity: 0, y: 20, scale: 0.8 },
                            animate: a
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0, y: 20, scale: 0.8 },
                            transition: {
                              duration: 0.5,
                              delay: 0.7,
                              ease: "easeOut",
                            },
                            children: (0, t.jsx)(h.$, {
                              variant: U[3].variant,
                              rightIcon: U[3].icon,
                              className: "w-full",
                              asChild: !0,
                              children: (0, t.jsx)("a", {
                                href: U[3].href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: U[3].label,
                              }),
                            }),
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex gap-3",
                            children: [
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 0.8,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[4].variant,
                                  rightIcon: U[4].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[4].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[4].label,
                                  }),
                                }),
                              }),
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 0.9,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[5].variant,
                                  rightIcon: U[5].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[5].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[5].label,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex gap-3",
                            children: [
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[6].variant,
                                  rightIcon: U[6].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[6].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[6].label,
                                  }),
                                }),
                              }),
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1.1,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[7].variant,
                                  rightIcon: U[7].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[7].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[7].label,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex gap-3",
                            children: [
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1.2,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[8].variant,
                                  rightIcon: U[8].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[8].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[8].label,
                                  }),
                                }),
                              }),
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1.3,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[9].variant,
                                  rightIcon: U[9].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[9].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[9].label,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex gap-3",
                            children: [
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1.4,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[10].variant,
                                  rightIcon: U[10].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[10].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[10].label,
                                  }),
                                }),
                              }),
                              (0, t.jsx)(n.P.div, {
                                initial: { opacity: 0, y: 20, scale: 0.8 },
                                animate: a
                                  ? { opacity: 1, y: 0, scale: 1 }
                                  : { opacity: 0, y: 20, scale: 0.8 },
                                transition: {
                                  duration: 0.5,
                                  delay: 1.5,
                                  ease: "easeOut",
                                },
                                className: "flex-1",
                                children: (0, t.jsx)(h.$, {
                                  variant: U[11].variant,
                                  rightIcon: U[11].icon,
                                  className: "w-full",
                                  asChild: !0,
                                  children: (0, t.jsx)("a", {
                                    href: U[11].href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: U[11].label,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsx)(n.P.div, {
                            initial: { opacity: 0, y: 20, scale: 0.8 },
                            animate: a
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0, y: 20, scale: 0.8 },
                            transition: {
                              duration: 0.5,
                              delay: 1.6,
                              ease: "easeOut",
                            },
                            children: (0, t.jsx)(h.$, {
                              variant: U[12].variant,
                              rightIcon: U[12].icon,
                              className: "w-full",
                              asChild: !0,
                              children: (0, t.jsx)("a", {
                                href: U[12].href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: U[12].label,
                              }),
                            }),
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "hidden flex-wrap justify-center gap-3 min-[400px]:flex",
                        children: U.slice(2, 4).map((e, i) =>
                          (0, t.jsx)(
                            n.P.div,
                            {
                              initial: { opacity: 0, y: 20, scale: 0.8 },
                              animate: a
                                ? { opacity: 1, y: 0, scale: 1 }
                                : { opacity: 0, y: 20, scale: 0.8 },
                              transition: {
                                duration: 0.5,
                                delay: 0.4 + 0.1 * i,
                                ease: "easeOut",
                              },
                              children: (0, t.jsx)(h.$, {
                                variant: e.variant,
                                leftIcon: e.icon,
                                className: "w-fit",
                                asChild: !0,
                                children: (0, t.jsx)("a", {
                                  href: e.href,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  children: e.label,
                                }),
                              }),
                            },
                            i
                          )
                        ),
                      }),
                    ],
                  }),
                  (0, t.jsxs)(n.P.div, {
                    initial: { opacity: 0, y: 30 },
                    animate: a ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
                    transition: { duration: 0.8, delay: 0.8 },
                    className: "flex flex-wrap justify-center gap-10",
                    children: [
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 30, scale: 0.9 },
                        animate: a
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 30, scale: 0.9 },
                        transition: {
                          duration: 0.6,
                          delay: 0.8,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(N(), {
                          href: "https://www.tiktok.com/@kobee.shiba",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group block",
                          children: (0, t.jsxs)(_, {
                            children: [
                              (0, t.jsx)($, {
                                children: (0, t.jsx)(k.kkU, {
                                  className: "size-10",
                                }),
                              }),
                              (0, t.jsx)(E, {
                                children: (0, t.jsx)(y.E, {
                                  tag: "h3",
                                  size: "huge-3",
                                  className: "font-musashi",
                                  children: "TikTok",
                                }),
                              }),
                              (0, t.jsx)(O, { children: "27K+" }),
                              (0, t.jsx)(I, {
                                children: (0, t.jsx)(y.E, {
                                  size: "sm",
                                  children: "Viral spa videos",
                                }),
                              }),
                              (0, t.jsx)(M, { children: "Follow ↗" }),
                            ],
                          }),
                        }),
                      }),
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 30, scale: 0.9 },
                        animate: a
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 30, scale: 0.9 },
                        transition: {
                          duration: 0.6,
                          delay: 0.8 + 0.15,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(N(), {
                          href: "https://www.instagram.com/kobee.shiba",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group block",
                          children: (0, t.jsxs)(_, {
                            children: [
                              (0, t.jsx)($, {
                                children: (0, t.jsx)(k.ao$, {
                                  className: "size-10",
                                }),
                              }),
                              (0, t.jsx)(E, {
                                children: (0, t.jsx)(y.E, {
                                  tag: "h3",
                                  size: "huge-3",
                                  className: "font-musashi",
                                  children: "Instagram",
                                }),
                              }),
                              (0, t.jsx)(O, { children: "20K+" }),
                              (0, t.jsx)(I, {
                                children: (0, t.jsx)(y.E, {
                                  size: "sm",
                                  children: "Daily royal moments",
                                }),
                              }),
                              (0, t.jsxs)(M, {
                                children: [
                                  "Follow ",
                                  (0, t.jsx)(A.bBb, { className: "size-5" }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 30, scale: 0.9 },
                        animate: a
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 30, scale: 0.9 },
                        transition: {
                          duration: 0.6,
                          delay: 1.1,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(N(), {
                          href: "https://www.youtube.com/@Kobeshiba",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group block",
                          children: (0, t.jsxs)(_, {
                            children: [
                              (0, t.jsx)($, {
                                children: (0, t.jsx)(k.Vk6, {
                                  className: "size-10",
                                }),
                              }),
                              (0, t.jsx)(E, {
                                children: (0, t.jsx)(y.E, {
                                  tag: "h3",
                                  size: "huge-3",
                                  className: "font-musashi",
                                  children: "YouTube",
                                }),
                              }),
                              (0, t.jsx)(O, { children: "1.3K+" }),
                              (0, t.jsx)(I, {
                                children: (0, t.jsx)(y.E, {
                                  size: "sm",
                                  children: "Extended spa sessions",
                                }),
                              }),
                              (0, t.jsxs)(M, {
                                children: [
                                  "Follow ",
                                  (0, t.jsx)(A.bBb, { className: "size-5" }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      let S = {
        hidden: { opacity: 0, y: 40, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.7, ease: (0, i(2483).A)(0.42, 0, 0.58, 1) },
        },
      };
      var F = i(8093);
      function Y() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsx)("section", {
          id: "join-community",
          className:
            "relative flex min-h-[600px] w-full items-center justify-center overflow-hidden bg-black py-20",
          children: (0, t.jsx)(n.P.div, {
            ref: e,
            initial: { opacity: 0, y: 40 },
            animate: a ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] },
            className: "relative z-20 w-full max-w-7xl px-6 lg:px-12",
            children: (0, t.jsxs)("div", {
              className: "flex flex-col gap-12",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "flex flex-col justify-center gap-12 lg:grid lg:grid-cols-2 lg:items-center",
                  children: [
                    (0, t.jsxs)(n.P.div, {
                      initial: { opacity: 0, x: -40 },
                      animate: a ? { opacity: 1, x: 0 } : {},
                      transition: {
                        duration: 0.8,
                        delay: 0.2,
                        ease: [0.42, 0, 0.58, 1],
                      },
                      className:
                        "flex flex-col items-center justify-center gap-8 md:items-start md:justify-start",
                      children: [
                        (0, t.jsx)(m, {
                          as: "h2",
                          className:
                            "text-4xl leading-tight text-white md:text-5xl lg:text-6xl",
                          children: "KOBE  Community",
                        }),
                        (0, t.jsx)(y.E, {
                          size: "lg",
                          className: "leading-relaxed",
                          children:
                            "Share stories, discuss $KOBE, and celebrate Shiba heritage",
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "flex flex-wrap justify-center gap-8 md:justify-start",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "flex items-center gap-3",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "flex size-10 items-center justify-center rounded-full bg-white",
                                  children: (0, t.jsx)(F.ccC, {
                                    className: "size-5 text-black",
                                  }),
                                }),
                                (0, t.jsx)(y.E, { children: "Active Members" }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "flex items-center gap-3",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "flex size-10 items-center justify-center rounded-full bg-white",
                                  children: (0, t.jsx)(z.vPW, {
                                    className: "size-5 text-black",
                                  }),
                                }),
                                (0, t.jsx)(y.E, {
                                  children: "Daily Discussions",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)(n.P.div, {
                          initial: "hidden",
                          animate: a ? "visible" : "hidden",
                          variants: S,
                          children: (0, t.jsx)(N(), {
                            href: f.$.linkTelegram,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: (0, t.jsx)(h.$, {
                              asChild: !0,
                              variant: "default",
                              size: "sm",
                              rightIcon: (0, t.jsx)(k.EQc, {}),
                              children: "Join X Community",
                            }),
                          }),
                        }),
                      ],
                    }),
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, x: 40 },
                      animate: a ? { opacity: 1, x: 0 } : {},
                      transition: {
                        duration: 0.8,
                        delay: 0.4,
                        ease: [0.42, 0, 0.58, 1],
                      },
                      className: "flex justify-center lg:justify-end",
                      children: (0, t.jsx)("div", {
                        className: "relative w-full max-w-[550px]",
                        children: (0, t.jsx)("div", {
                          className:
                            "relative overflow-hidden rounded-3xl drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]",
                          children: (0, t.jsx)(w.default, {
                            src: "/images/img1.jpg",
                            alt: "KOBE Community - Shiba Inu dogs",
                            width: 400,
                            height: 600,
                            className: "h-auto w-full object-cover",
                            priority: !0,
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "flex justify-center",
                  children: (0, t.jsx)(y.E, {
                    size: "sm",
                    className: "text-center",
                    children:
                      "Be part of the movement of Kobe the Shiba heritage and building the future with $KOBE",
                  }),
                }),
              ],
            }),
          }),
        });
      }
      var B = i(6440);
      function R(e) {
        let {
          images: a,
          className: i,
          speed: s = 50,
          direction: n = "left",
          pauseOnHover: l = !0,
        } = e;
        return (0, t.jsx)("div", {
          className: (0, r.cn)("w-full py-10", i),
          children: (0, t.jsx)(B.A, {
            speed: s,
            direction: n,
            pauseOnHover: l,
            gradient: !1,
            children: a.map((e, a) =>
              (0, t.jsx)(
                "div",
                {
                  className: "mx-4 flex-shrink-0",
                  children: (0, t.jsx)(w.default, {
                    src: e,
                    alt: "Marquee image ".concat(a + 1),
                    width: 150,
                    height: 150,
                    className: "rounded-lg object-cover",
                  }),
                },
                a
              )
            ),
          }),
        });
      }
      function D() {
        return (0, t.jsx)(R, {
          images: [
            "/images/img1.jpg",
            "/images/img2.jpg",
            "/images/img3.jpg",
            "/images/img4.jpg",
            "/images/img5.jpg",
            "/images/img6.jpg",
            "/images/img8.jpg",
            "/images/img1.jpg",
            "/images/img2.jpg",
            "/images/img3.jpg",
            "/images/img4.jpg",
            "/images/img5.jpg",
            "/images/img6.jpg",
            "/images/img8.jpg",
            "/images/img1.jpg",
            "/images/img2.jpg",
            "/images/img3.jpg",
            "/images/img4.jpg",
            "/images/img5.jpg",
            "/images/img6.jpg",
            "/images/img8.jpg",
            "/images/img1.jpg",
            "/images/img2.jpg",
            "/images/img3.jpg",
            "/images/img4.jpg",
            "/images/img5.jpg",
            "/images/img6.jpg",
            "/images/img8.jpg",
          ],
        });
      }
      var L = i(2057);
      function X(e) {
        let {
            value: a,
            label: i,
            suffix: c = "+",
            className: o,
            delay: d = 0,
          } = e,
          m = (0, l.useRef)(null),
          x = (0, s.W)(m, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsxs)(n.P.div, {
          ref: m,
          initial: { opacity: 0, y: 30, scale: 0.9 },
          animate: x
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 30, scale: 0.9 },
          transition: { duration: 0.6, delay: d, ease: "easeOut" },
          className: (0, r.cn)(
            "max-w-[300px] min-w-[200px] rounded-lg bg-zinc-800 p-6 text-center",
            o
          ),
          children: [
            (0, t.jsxs)("div", {
              className: "mb-2 text-4xl font-bold text-orange-400",
              children: [
                x &&
                  (0, t.jsx)(L.Ay, {
                    end: a,
                    duration: 2,
                    delay: d + 0.2,
                    separator: ",",
                  }),
                c,
              ],
            }),
            (0, t.jsx)("div", {
              className: "text-sm font-medium text-white",
              children: i,
            }),
          ],
        });
      }
      function H() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsxs)("section", {
          id: "kpi-metrics",
          className: "w-full bg-white text-center",
          children: [
            (0, t.jsxs)("div", {
              ref: e,
              className:
                "flex flex-col items-center justify-center gap-6 py-10 md:flex-row",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex items-start gap-2",
                  children: [
                    (0, t.jsxs)(n.P.div, {
                      className: "flex flex-col items-start gap-2",
                      initial: { opacity: 0, y: 20, scale: 0.95 },
                      animate: a
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 20, scale: 0.95 },
                      transition: {
                        duration: 0.6,
                        delay: 0.1,
                        ease: "easeOut",
                      },
                      children: [
                        (0, t.jsx)(y.E, {
                          size: "sm",
                          weight: "semibold",
                          className: "text-background",
                          children: "Contract Address",
                        }),
                      ],
                    }),
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, y: 20, scale: 0.95 },
                      animate: a
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 20, scale: 0.95 },
                      transition: {
                        duration: 0.6,
                        delay: 0.3,
                        ease: "easeOut",
                      },
                      children: (0, t.jsx)(u.i, {
                        displayText: "Copy CA",
                        variant: "primary",
                        className: "text-sm",
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)(n.P.span, {
                  className: "hidden bg-background/50 h-16 w-px md:block",
                  initial: { opacity: 0, scaleY: 0 },
                  animate: a
                    ? { opacity: 1, scaleY: 1 }
                    : { opacity: 0, scaleY: 0 },
                  transition: { duration: 0.6, delay: 0.5, ease: "easeOut" },
                }),
                (0, t.jsx)(n.P.div, {
                  className: "flex items-center gap-2",
                  initial: { opacity: 0, y: 20, scale: 0.95 },
                  animate: a
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 20, scale: 0.95 },
                  transition: { duration: 0.6, delay: 0.7, ease: "easeOut" },
                  children: (0, t.jsx)(h.$, {
                    size: "sm",
                    variant: "primary",
                    leftIcon: (0, t.jsx)(k.cEG, { className: "size-5" }),
                    asChild: !0,
                    children: (0, t.jsxs)(N(), {
                      href: f.$.linkUniswap,
                      target: "_blank",
                      children: ["Buy ", f.$.tokenName],
                    }),
                  }),
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "bg-background",
              children: (0, t.jsx)(D, {}),
            }),
            (0, t.jsxs)("div", {
              className:
                "flex flex-wrap items-center justify-center gap-8 py-20",
              children: [
                (0, t.jsx)(X, {
                  value: 50,
                  label: "Total Followers",
                  suffix: "K+",
                  delay: 0,
                }),
                (0, t.jsx)(X, {
                  value: 850,
                  label: "Video Views",
                  suffix: "K+",
                  delay: 0.2,
                }),
              ],
            }),
          ],
        });
      }
      let K = [
        {
          name: "Xander",
          profileImage: "/images/xander.webp",
          twitterUrl: "https://x.com/ShibaXanders",
        },
        {
          name: "Ragnar",
          profileImage: "/images/ragnar.webp",
          twitterUrl: "https://x.com/RagnarShiba",
        },
        {
          name: "Vet Kusama",
          profileImage: "/images/vet-kusama.webp",
          twitterUrl: void 0,
        },
        {
          name: "Ayah Alfred",
          profileImage: "/images/ayan-alfred.webp",
          twitterUrl: void 0,
        },
        {
          name: "Shayan",
          profileImage: "/images/shayan.webp",
          twitterUrl: "https://x.com/MaestroShayan",
        },
        {
          name: "Ivan Picazo",
          profileImage: "/images/ivan-picazo.webp",
          twitterUrl: "https://x.com/IamIvanPicazo",
        },
        {
          name: "Little Manyu",
          profileImage: "/images/shiba-gio.webp",
          twitterUrl: "https://x.com/KobetheShibaETH",
        },
      ];
      function G() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return (0, t.jsx)("section", {
          id: "partners",
          className:
            "flex w-full flex-col items-center justify-center bg-white py-20 shadow-2xl",
          children: (0, t.jsxs)("div", {
            ref: e,
            className: "w-full max-w-6xl items-center justify-center px-4",
            children: [
              (0, t.jsx)(n.P.div, {
                initial: { opacity: 0, y: 30 },
                animate: a ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.8, ease: "easeOut" },
                className: "mb-16 flex justify-center",
                children: (0, t.jsxs)(n.P.a, {
                  initial: { opacity: 0, scale: 0.9 },
                  animate: a ? { opacity: 1, scale: 1 } : {},
                  transition: { duration: 0.6, delay: 0.2, ease: "easeOut" },
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "flex cursor-pointer items-center gap-3 rounded-full bg-yellow-500 px-8 py-4 transition-colors duration-200 hover:bg-yellow-500",
                  children: [
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, rotate: -10 },
                      animate: a ? { opacity: 1, rotate: 0 } : {},
                      transition: {
                        duration: 0.5,
                        delay: 0.4,
                        ease: "easeOut",
                      },
                      className: "w-10",
                      children: (0, t.jsx)(w.default, {
                        src: "/images/logo-partners.webp",
                        alt: "Shiba Inu Logo",
                        width: 40,
                        height: 40,
                      }),
                    }),
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, x: 20 },
                      animate: a ? { opacity: 1, x: 0 } : {},
                      transition: {
                        duration: 0.6,
                        delay: 0.5,
                        ease: "easeOut",
                      },
                      children: (0, t.jsx)(y.E, {
                        size: "huge-3",
                        className:
                          "font-musashi text-white text-xl text-center sm:text-2xl lg:text-3xl",
                        children: "Partnered with Shiba Inu Team",
                      }),
                    }),
                  ],
                }),
              }),
              (0, t.jsx)(n.P.div, {
                initial: { opacity: 0, y: 30 },
                animate: a ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.8, delay: 0.3, ease: "easeOut" },
                className:
                  "mx-auto flex max-w-4xl flex-wrap justify-center gap-10",
                children: K.map((e, i) =>
                  (0, t.jsxs)(
                    n.P.div,
                    {
                      initial: { opacity: 0, y: 30, scale: 0.9 },
                      animate: a ? { opacity: 1, y: 0, scale: 1 } : {},
                      transition: {
                        duration: 0.6,
                        delay: 0.4 + 0.1 * i,
                        ease: "easeOut",
                      },
                      className: "flex flex-col items-center text-center",
                      children: [
                        (0, t.jsx)(n.P.div, {
                          initial: { opacity: 0, scale: 0.8 },
                          animate: a ? { opacity: 1, scale: 1 } : {},
                          transition: {
                            duration: 0.5,
                            delay: 0.6 + 0.1 * i,
                            ease: "easeOut",
                          },
                          whileHover: { scale: 1.05 },
                          className:
                            "mb-4 h-40 w-40 cursor-pointer overflow-hidden rounded-full border-4 border-white shadow-lg transition-transform duration-700 ease-in",
                          children: (0, t.jsx)(w.default, {
                            src: e.profileImage,
                            alt: e.name,
                            width: 165,
                            height: 165,
                            className: "h-full w-full object-cover",
                          }),
                        }),
                        (0, t.jsx)(n.P.div, {
                          initial: { opacity: 0, y: 15 },
                          animate: a ? { opacity: 1, y: 0 } : {},
                          transition: {
                            duration: 0.5,
                            delay: 0.7 + 0.1 * i,
                            ease: "easeOut",
                          },
                          children: (0, t.jsx)(y.E, {
                            size: "huge-3",
                            className: "font-musashi mb-2 text-zinc-600",
                            children: e.name,
                          }),
                        }),
                        e.twitterUrl &&
                          (0, t.jsxs)(n.P.a, {
                            initial: { opacity: 0, y: 15 },
                            animate: a ? { opacity: 1, y: 0 } : {},
                            transition: {
                              duration: 0.5,
                              delay: 0.8 + 0.1 * i,
                              ease: "easeOut",
                            },
                            whileHover: { scale: 1.05 },
                            href: e.twitterUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className:
                              "flex items-center gap-1 text-zinc-600 transition-colors duration-200 hover:text-blue-500",
                            children: [
                              (0, t.jsx)(y.E, {
                                size: "sm",
                                className: "text-zinc-600",
                                children: "Follow On",
                              }),
                              (0, t.jsx)(z.TCj, {}),
                            ],
                          }),
                      ],
                    },
                    e.name
                  )
                ),
              }),
            ],
          }),
        });
      }
      function W() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" }),
          i = [
            {
              icon: (0, t.jsx)(k.Itl, { className: "size-8.5" }),
              title: "LP locked",
              description:
                "Liquidity tokens permanently removed from circulation, creating a stable trading environment",
            },
            {
              icon: (0, t.jsx)(k.H5e, { className: "size-8.5" }),
              title: "1 Billion Total Supply",
              description:
                "Fixed token supply with no possibility of inflation or additional minting",
            },
            {
              icon: (0, t.jsx)(k.JhU, { className: "size-8.5" }),
              title: "Contract Renounced",
              description:
                "Ownership relinquished, ensuring no single entity can modify the contract",
            },
            {
              icon: (0, t.jsx)(k.KaY, { className: "size-6" }),
              title: "0/0 TAX",
              description:
                "Zero tax on buys and sells, maximizing value for traders and holders",
            },
          ];
        return (0, t.jsxs)("section", {
          id: "tokenomics",
          className: "relative w-full overflow-hidden py-20 text-white",
          children: [
            (0, t.jsx)("div", {
              className: "absolute inset-0 z-0",
              children: (0, t.jsx)("iframe", {
                src: "https://www.youtube.com/embed/ubawKBU4N88?list=PLNZfrta02FkNzrmVbElR5Hc80WJoQ3Zer&autoplay=1&mute=1&loop=1&playlist=ubawKBU4N88&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&version=3&playerapiid=ytplayer",
                className: "h-full w-full scale-150 brightness-50",
                frameBorder: "0",
                allow: "autoplay; encrypted-media",
                allowFullScreen: !0,
              }),
            }),
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-transparent",
            }),
            (0, t.jsxs)("div", {
              ref: e,
              className: "relative z-20 flex flex-col items-center gap-6",
              children: [
                (0, t.jsxs)(n.P.div, {
                  initial: { opacity: 0, y: 30 },
                  animate: a ? { opacity: 1, y: 0 } : {},
                  transition: { duration: 0.8, ease: "easeOut" },
                  className: "mb-16 text-center",
                  children: [
                    (0, t.jsx)(m, {
                      as: "h1",
                      className:
                        "mb-4 text-6xl font-black tracking-tight uppercase md:text-8xl",
                      children: "KOBENOMICS",
                    }),
                    (0, t.jsx)(n.P.div, {
                      initial: { opacity: 0, y: 20 },
                      animate: a ? { opacity: 1, y: 0 } : {},
                      transition: {
                        duration: 0.6,
                        delay: 0.3,
                        ease: "easeOut",
                      },
                      children: (0, t.jsx)(y.E, {
                        size: "xl",
                        className:
                          "mx-auto max-w-2xl text-zinc-300 md:text-2xl",
                        children:
                          "The foundation of $KOBE'S economic model - transparent, fair, and community-focused",
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "flex flex-wrap justify-center gap-4",
                  children: i.map((e, i) =>
                    (0, t.jsx)(
                      n.P.div,
                      {
                        initial: { opacity: 0, y: 30, scale: 0.95 },
                        animate: a ? { opacity: 1, y: 0, scale: 1 } : {},
                        transition: {
                          duration: 0.6,
                          delay: 0.4 + 0.1 * i,
                          ease: "easeOut",
                        },
                        className:
                          "max-w-[320px] border border-white/20 bg-black/30 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-black/40",
                        children: (0, t.jsxs)("div", {
                          className:
                            "flex flex-col items-start justify-start text-left",
                          children: [
                            (0, t.jsx)(n.P.div, {
                              initial: { opacity: 0, scale: 0.8 },
                              animate: a ? { opacity: 1, scale: 1 } : {},
                              transition: {
                                duration: 0.5,
                                delay: 0.6 + 0.1 * i,
                                ease: "easeOut",
                              },
                              className:
                                "mb-4 flex size-18 items-center justify-center rounded-lg bg-white/90 text-black backdrop-blur-sm",
                              children: e.icon,
                            }),
                            (0, t.jsxs)("div", {
                              className:
                                "flex flex-col items-start justify-start gap-2",
                              children: [
                                (0, t.jsx)(n.P.div, {
                                  initial: { opacity: 0, y: 15 },
                                  animate: a ? { opacity: 1, y: 0 } : {},
                                  transition: {
                                    duration: 0.5,
                                    delay: 0.7 + 0.1 * i,
                                    ease: "easeOut",
                                  },
                                  children: (0, t.jsx)(y.E, {
                                    size: "huge",
                                    className:
                                      "font-musashi text-left text-white",
                                    children: e.title,
                                  }),
                                }),
                                (0, t.jsx)(n.P.div, {
                                  initial: { opacity: 0, y: 15 },
                                  animate: a ? { opacity: 1, y: 0 } : {},
                                  transition: {
                                    duration: 0.5,
                                    delay: 0.8 + 0.1 * i,
                                    ease: "easeOut",
                                  },
                                  children: (0, t.jsx)(y.E, {
                                    size: "md",
                                    className: "leading-5! text-zinc-200",
                                    children: e.description,
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      },
                      i
                    )
                  ),
                }),
                (0, t.jsx)(n.P.div, {
                  initial: { opacity: 0, y: 30, scale: 0.95 },
                  animate: a ? { opacity: 1, y: 0, scale: 1 } : {},
                  transition: { duration: 0.6, delay: 0.8, ease: "easeOut" },
                  className:
                    "mx-auto mb-16 max-w-2xl border border-white/20 bg-black/30 p-6 backdrop-blur-md",
                  children: (0, t.jsxs)("div", {
                    className:
                      "flex flex-col items-center justify-center gap-6 text-center",
                    children: [
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 20 },
                        animate: a ? { opacity: 1, y: 0 } : {},
                        transition: {
                          duration: 0.6,
                          delay: 1,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(y.E, {
                          size: "huge-3",
                          className:
                            "font-musashi text-center text-xl text-white sm:text-2xl lg:text-3xl",
                          children: "Contract Address",
                        }),
                      }),
                      (0, t.jsx)(n.P.div, {
                        initial: { opacity: 0, y: 15 },
                        animate: a ? { opacity: 1, y: 0 } : {},
                        transition: {
                          duration: 0.5,
                          delay: 1.1,
                          ease: "easeOut",
                        },
                        children: (0, t.jsx)(y.E, {
                          size: "xs",
                          className:
                            "mb-6 text-center font-mono sm:text-lg lg:text-xl",
                          children:
                            "0xcomingsoon",
                        }),
                      }),
                      (0, t.jsxs)(n.P.div, {
                        initial: { opacity: 0, y: 15 },
                        animate: a ? { opacity: 1, y: 0 } : {},
                        transition: {
                          duration: 0.5,
                          delay: 1.2,
                          ease: "easeOut",
                        },
                        className: "flex justify-center gap-4",
                        children: [
                          (0, t.jsx)(u.i, {}),
                          (0, t.jsx)(N(), {
                            href: f.$.linkEtherscan,
                            target: "_blank",
                            children: (0, t.jsx)(h.$, {
                              size: "sm",
                              leftIcon: (0, t.jsx)(k.EQc, {
                                className: "size-5",
                              }),
                              asChild: !0,
                              className: "group",
                              children: (0, t.jsx)(y.E, {
                                size: "sm",
                                weight: "semibold",
                                className:
                                  "text-background group-hover:text-white",
                                children: "Etherscan",
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, t.jsx)(D, {}),
              ],
            }),
          ],
        });
      }
      function V(e) {
        let {
          images: a,
          className: i,
          speed: s = 40,
          direction: l = "left",
          pauseOnHover: c = !0,
        } = e;
        return (0, t.jsx)(n.P.div, {
          className: (0, r.cn)("w-full py-4 bg-background", i),
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1, ease: "easeOut", staggerChildren: 0.2 },
          children: (0, t.jsx)(B.A, {
            speed: s,
            direction: l,
            pauseOnHover: c,
            gradient: !1,
            children: a.map((e, a) =>
              (0, t.jsx)(
                "div",
                {
                  className: "mx-4 flex-shrink-0",
                  children: (0, t.jsx)(w.default, {
                    src: e,
                    alt: "Marquee image ".concat(a + 1),
                    width: 200,
                    height: 200,
                    className: "rounded-lg object-cover",
                  }),
                },
                a
              )
            ),
          }),
        });
      }
      function Q() {
        return (0, t.jsx)(V, {
          images: [
            "/images/manyu-pfp.png",
            "/images/manyu-pfp (1).png",
            "/images/manyu-pfp (2).png",
            "/images/manyu-pfp (3).png",
            "/images/manyu-pfp (4).png",
            "/images/manyu-pfp (5).png",
            "/images/manyu-pfp (6).png",
            "/images/manyu-pfp (7).png",
            "/images/manyu-pfp (8).png",
            "/images/manyu-pfp (9).png",
            "/images/manyu-pfp (10).png",
            "/images/manyu-pfp (11).png",
            "/images/manyu-pfp (12).png",
            "/images/manyu-pfp (13).png",
            "/images/manyu-pfp (14).png",
            "/images/manyu-pfp (15).png",
            "/images/manyu-pfp (16).png",
            "/images/manyu-pfp (17).png",
            "/images/manyu-pfp (18).png",
            "/images/manyu-pfp (19).png",
            "/images/manyu-pfp (20).png",
            "/images/manyu-pfp (21).png",
            "/images/manyu-pfp (22).png",
            "/images/manyu-pfp (23).png",
            "/images/manyu-pfp (24).png",
            "/images/manyu-pfp (25).png",
            "/images/manyu-pfp (26).png",
            "/images/manyu-pfp (27).png",
            "/images/manyu-pfp (28).png",
            "/images/manyu-pfp (29).png",
            "/images/manyu-pfp (30).png",
            "/images/manyu-pfp (31).png",
            "/images/manyu-pfp (32).png",
            "/images/manyu-pfp (33).png",
            "/images/manyu-pfp (34).png",
            "/images/manyu-pfp (35).png",
            "/images/manyu-pfp (36).png",
            "/images/manyu-pfp (37).png",
            "/images/manyu-pfp (38).png",
            "/images/manyu-pfp (39).png",
          ],
        });
      }
      function q() {
        let e = (0, l.useRef)(null),
          a = (0, s.W)(e, { once: !0, margin: "-10% 0px -10% 0px" });
        return;
      }
      function J() {
        return (0, t.jsxs)("main", {
          className: "min-h-screen bg-black",
          children: [
            (0, t.jsx)(C, {}),
            (0, t.jsxs)("div", {
              className: "pt-20",
              children: [
                (0, t.jsx)(T, {}),
                (0, t.jsx)(H, {}),
                (0, t.jsx)(x, {}),
                (0, t.jsx)(G, {}),
                (0, t.jsx)(W, {}),
                (0, t.jsx)(p, {}),
                (0, t.jsx)(q, {}),
                (0, t.jsx)(Y, {}),
              ],
            }),
          ],
        });
      }
    },
    3999: (e, a, i) => {
      "use strict";
      i.d(a, { cn: () => n });
      var t = i(2596),
        s = i(9688);
      function n() {
        for (var e = arguments.length, a = Array(e), i = 0; i < e; i++)
          a[i] = arguments[i];
        return (0, s.QP)((0, t.$)(a));
      }
    },
    4665: (e, a, i) => {
      "use strict";
      i.d(a, { E: () => l });
      var t = i(5155),
        s = i(3999);
      let n = (0, i(2085).F)("leading-none! text-white p-0", {
          variants: {
            size: {
              xs: "text-xs",
              sm: "text-sm",
              md: "text-base",
              lg: "text-lg",
              xl: "text-xl",
              huge: "text-2xl",
              "huge-2": "text-[28px]",
              "huge-3": "text-4xl",
              "huge-4": "text-6xl",
              "huge-5": "text-8xl",
              "huge-6": "text-9xl",
            },
            weight: {
              regular: "font-normal",
              semibold: "font-semibold",
              bold: "font-bold",
              extraBold: "font-extrabold",
            },
          },
          defaultVariants: { size: "md", weight: "regular" },
        }),
        l = (e) => {
          let {
            size: a,
            weight: i,
            tag: l,
            children: r,
            className: c,
            ...o
          } = e;
          return (0, t.jsx)(null != l ? l : "p", {
            className: (0, s.cn)(n({ size: a, weight: i }), c),
            style: { margin: 0, padding: 0 },
            ...o,
            children: r,
          });
        };
      l.displayName = "Text";
    },
    7168: (e, a, i) => {
      "use strict";
      i.d(a, { $: () => m });
      var t = i(5155),
        s = i(4624),
        n = i(2085),
        l = i(1154),
        r = i(6766),
        c = i(2115),
        o = i(3999);
      let d = (0, n.F)(
          "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 relative overflow-hidden text-decoration-none box-border",
          {
            variants: {
              variant: {
                default:
                  'bg-white text-background border-2 border-background border-white hover:border-white rounded-[300px] after:content-[""] after:absolute after:top-0 after:left-0 after:w-[150%] after:h-full after:bg-background after:transform after:rotate-[-90deg] after:translate-y-[-3em] after:origin-[0_100%] after:transition-all after:duration-400 after:ease-out after:z-[-1] hover:after:rotate-0 hover:after:translate-y-0 hover:text-white transition-colors duration-700',
                primary:
                  'bg-background text-white border-2 border-white border-background hover:border-background rounded-[300px] after:content-[""] after:absolute after:top-0 after:left-0 after:w-[150%] after:h-full after:bg-white after:transform after:rotate-[-90deg] after:translate-y-[-3em] after:origin-[0_100%] after:transition-all after:duration-400 after:ease-out after:z-[-1] hover:after:rotate-0 hover:after:translate-y-0 hover:text-background transition-colors duration-700',
                destructive:
                  "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                outline:
                  "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                secondary:
                  "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
                ghost:
                  "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                link: "text-primary underline-offset-4 hover:underline",
              },
              size: {
                default: "h-12 px-5 py-3 has-[>svg]:px-6 text-xl font-bold",
                sm: "h-9 gap-1.5 px-4 has-[>svg]:px-6 text-xl font-bold",
                lg: "h-14 rounded-md px-8 has-[>svg]:px-6 text-lg",
                icon: "size-9",
              },
            },
            defaultVariants: { variant: "default", size: "default" },
          }
        ),
        m = c.forwardRef((e, a) => {
          let {
              className: i,
              variant: n,
              size: c,
              asChild: m = !1,
              isLoading: x = !1,
              loadingTitle: p = "Carregando...",
              leftIcon: h,
              rightIcon: u,
              children: y,
              ...f
            } = e,
            g = m ? s.DX : "button",
            b = (e, a) =>
              e
                ? "string" == typeof e && (e.startsWith("/") || e.includes("."))
                  ? (0, t.jsx)(r.default, {
                      src: e,
                      alt: "".concat(a, " icon"),
                      width: 20,
                      height: 20,
                      className: "object-contain",
                    })
                  : (0, t.jsx)("span", {
                      className: "flex-shrink-0",
                      children: e,
                    })
                : null;
          return x
            ? (0, t.jsxs)(g, {
                "data-slot": "button",
                className: (0, o.cn)(d({ variant: n, size: c, className: i })),
                ref: a,
                ...f,
                children: [(0, t.jsx)(l.A, { className: "animate-spin" }), p],
              })
            : (0, t.jsx)(g, {
                "data-slot": "button",
                className: (0, o.cn)(d({ variant: n, size: c, className: i })),
                ref: a,
                ...f,
                children: (0, t.jsxs)("span", {
                  className:
                    "relative z-[1] flex items-center justify-center gap-2",
                  children: [
                    b(h, "left"),
                    (0, t.jsx)("span", {
                      className: "flex-shrink-0",
                      children: y,
                    }),
                    b(u, "right"),
                  ],
                }),
              });
        });
      m.displayName = "Button";
    },
    7532: (e, a, i) => {
      "use strict";
      i.d(a, { i: () => o });
      var t = i(5155),
        s = i(7168),
        n = i(3999),
        l = i(406),
        r = i(2115),
        c = i(9911);
      function o(e) {
        let {
            displayText: a,
            className: i,
            size: o = "sm",
            variant: d = "default",
          } = e,
          [m, x] = (0, r.useState)(!1),
          p = l.$.hash,
          h = async () => {
            try {
              await navigator.clipboard.writeText(p),
                x(!0),
                setTimeout(() => x(!1), 2e3);
            } catch (e) {
              console.error("Failed to copy text: ", e);
            }
          };
        return (0, t.jsx)(s.$, {
          size: o,
          variant: d,
          leftIcon: (0, t.jsx)(c.zU_, { className: "size-5" }),
          onClick: h,
          className: (0, n.cn)(i, "font-normal"),
          asChild: !0,
          children: m ? "Copied!" : a || "Copy",
        });
      }
    },
  },
  (e) => {
    var a = (a) => e((e.s = a));
    e.O(0, [711, 204, 760, 446, 743, 838, 441, 684, 358], () => a(61)),
      (_N_E = e.O());
  },
]);
