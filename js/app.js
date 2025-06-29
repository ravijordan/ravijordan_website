!(function (t, e) {
    function n(t) {
        var e = (de[t] = {});
        return (
            K.each(t.split(ee), function (t, n) {
                e[n] = !0;
            }),
            e
        );
    }
    function i(t, n, i) {
        if (i === e && 1 === t.nodeType) {
            var r = "data-" + n.replace(me, "-$1").toLowerCase();
            if (((i = t.getAttribute(r)), "string" == typeof i)) {
                try {
                    i = "true" === i ? !0 : "false" === i ? !1 : "null" === i ? null : +i + "" === i ? +i : ge.test(i) ? K.parseJSON(i) : i;
                } catch (o) {}
                K.data(t, n, i);
            } else i = e;
        }
        return i;
    }
    function r(t) {
        var e;
        for (e in t) if (("data" !== e || !K.isEmptyObject(t[e])) && "toJSON" !== e) return !1;
        return !0;
    }
    function o() {
        return !1;
    }
    function s() {
        return !0;
    }
    function a(t) {
        return !t || !t.parentNode || 11 === t.parentNode.nodeType;
    }
    function l(t, e) {
        do t = t[e];
        while (t && 1 !== t.nodeType);
        return t;
    }
    function c(t, e, n) {
        if (((e = e || 0), K.isFunction(e)))
            return K.grep(t, function (t, i) {
                var r = !!e.call(t, i, t);
                return r === n;
            });
        if (e.nodeType)
            return K.grep(t, function (t) {
                return (t === e) === n;
            });
        if ("string" == typeof e) {
            var i = K.grep(t, function (t) {
                return 1 === t.nodeType;
            });
            if (je.test(e)) return K.filter(e, i, !n);
            e = K.filter(e, i);
        }
        return K.grep(t, function (t) {
            return K.inArray(t, e) >= 0 === n;
        });
    }
    function u(t) {
        var e = He.split("|"),
            n = t.createDocumentFragment();
        if (n.createElement) for (; e.length; ) n.createElement(e.pop());
        return n;
    }
    function h(t, e) {
        return t.getElementsByTagName(e)[0] || t.appendChild(t.ownerDocument.createElement(e));
    }
    function f(t, e) {
        if (1 === e.nodeType && K.hasData(t)) {
            var n,
                i,
                r,
                o = K._data(t),
                s = K._data(e, o),
                a = o.events;
            if (a) {
                delete s.handle, (s.events = {});
                for (n in a) for (i = 0, r = a[n].length; r > i; i++) K.event.add(e, n, a[n][i]);
            }
            s.data && (s.data = K.extend({}, s.data));
        }
    }
    function p(t, e) {
        var n;
        1 === e.nodeType &&
            (e.clearAttributes && e.clearAttributes(),
            e.mergeAttributes && e.mergeAttributes(t),
            (n = e.nodeName.toLowerCase()),
            "object" === n
                ? (e.parentNode && (e.outerHTML = t.outerHTML), K.support.html5Clone && t.innerHTML && !K.trim(e.innerHTML) && (e.innerHTML = t.innerHTML))
                : "input" === n && Ge.test(t.type)
                ? ((e.defaultChecked = e.checked = t.checked), e.value !== t.value && (e.value = t.value))
                : "option" === n
                ? (e.selected = t.defaultSelected)
                : "input" === n || "textarea" === n
                ? (e.defaultValue = t.defaultValue)
                : "script" === n && e.text !== t.text && (e.text = t.text),
            e.removeAttribute(K.expando));
    }
    function d(t) {
        return "undefined" != typeof t.getElementsByTagName ? t.getElementsByTagName("*") : "undefined" != typeof t.querySelectorAll ? t.querySelectorAll("*") : [];
    }
    function g(t) {
        Ge.test(t.type) && (t.defaultChecked = t.checked);
    }
    function m(t, e) {
        if (e in t) return e;
        for (var n = e.charAt(0).toUpperCase() + e.slice(1), i = e, r = yn.length; r--; ) if (((e = yn[r] + n), e in t)) return e;
        return i;
    }
    function v(t, e) {
        return (t = e || t), "none" === K.css(t, "display") || !K.contains(t.ownerDocument, t);
    }
    function y(t, e) {
        for (var n, i, r = [], o = 0, s = t.length; s > o; o++)
            (n = t[o]),
                n.style &&
                    ((r[o] = K._data(n, "olddisplay")),
                    e
                        ? (!r[o] && "none" === n.style.display && (n.style.display = ""), "" === n.style.display && v(n) && (r[o] = K._data(n, "olddisplay", _(n.nodeName))))
                        : ((i = nn(n, "display")), !r[o] && "none" !== i && K._data(n, "olddisplay", i)));
        for (o = 0; s > o; o++) (n = t[o]), n.style && ((e && "none" !== n.style.display && "" !== n.style.display) || (n.style.display = e ? r[o] || "" : "none"));
        return t;
    }
    function b(t, e, n) {
        var i = hn.exec(e);
        return i ? Math.max(0, i[1] - (n || 0)) + (i[2] || "px") : e;
    }
    function x(t, e, n, i) {
        for (var r = n === (i ? "border" : "content") ? 4 : "width" === e ? 1 : 0, o = 0; 4 > r; r += 2)
            "margin" === n && (o += K.css(t, n + vn[r], !0)),
                i
                    ? ("content" === n && (o -= parseFloat(nn(t, "padding" + vn[r])) || 0), "margin" !== n && (o -= parseFloat(nn(t, "border" + vn[r] + "Width")) || 0))
                    : ((o += parseFloat(nn(t, "padding" + vn[r])) || 0), "padding" !== n && (o += parseFloat(nn(t, "border" + vn[r] + "Width")) || 0));
        return o;
    }
    function w(t, e, n) {
        var i = "width" === e ? t.offsetWidth : t.offsetHeight,
            r = !0,
            o = K.support.boxSizing && "border-box" === K.css(t, "boxSizing");
        if (0 >= i || null == i) {
            if (((i = nn(t, e)), (0 > i || null == i) && (i = t.style[e]), fn.test(i))) return i;
            (r = o && (K.support.boxSizingReliable || i === t.style[e])), (i = parseFloat(i) || 0);
        }
        return i + x(t, e, n || (o ? "border" : "content"), r) + "px";
    }
    function _(t) {
        if (dn[t]) return dn[t];
        var e = K("<" + t + ">").appendTo(I.body),
            n = e.css("display");
        return (
            e.remove(),
            ("none" === n || "" === n) &&
                ((rn = I.body.appendChild(rn || K.extend(I.createElement("iframe"), { frameBorder: 0, width: 0, height: 0 }))),
                (on && rn.createElement) || ((on = (rn.contentWindow || rn.contentDocument).document), on.write("<!doctype html><html><body>"), on.close()),
                (e = on.body.appendChild(on.createElement(t))),
                (n = nn(e, "display")),
                I.body.removeChild(rn)),
            (dn[t] = n),
            n
        );
    }
    function k(t, e, n, i) {
        var r;
        if (K.isArray(e))
            K.each(e, function (e, r) {
                n || wn.test(t) ? i(t, r) : k(t + "[" + ("object" == typeof r ? e : "") + "]", r, n, i);
            });
        else if (n || "object" !== K.type(e)) i(t, e);
        else for (r in e) k(t + "[" + r + "]", e[r], n, i);
    }
    function T(t) {
        return function (e, n) {
            "string" != typeof e && ((n = e), (e = "*"));
            var i,
                r,
                o,
                s = e.toLowerCase().split(ee),
                a = 0,
                l = s.length;
            if (K.isFunction(n)) for (; l > a; a++) (i = s[a]), (o = /^\+/.test(i)), o && (i = i.substr(1) || "*"), (r = t[i] = t[i] || []), r[o ? "unshift" : "push"](n);
        };
    }
    function C(t, n, i, r, o, s) {
        (o = o || n.dataTypes[0]), (s = s || {}), (s[o] = !0);
        for (var a, l = t[o], c = 0, u = l ? l.length : 0, h = t === zn; u > c && (h || !a); c++) (a = l[c](n, i, r)), "string" == typeof a && (!h || s[a] ? (a = e) : (n.dataTypes.unshift(a), (a = C(t, n, i, r, a, s))));
        return (h || !a) && !s["*"] && (a = C(t, n, i, r, "*", s)), a;
    }
    function $(t, n) {
        var i,
            r,
            o = K.ajaxSettings.flatOptions || {};
        for (i in n) n[i] !== e && ((o[i] ? t : r || (r = {}))[i] = n[i]);
        r && K.extend(!0, t, r);
    }
    function S(t, n, i) {
        var r,
            o,
            s,
            a,
            l = t.contents,
            c = t.dataTypes,
            u = t.responseFields;
        for (o in u) o in i && (n[u[o]] = i[o]);
        for (; "*" === c[0]; ) c.shift(), r === e && (r = t.mimeType || n.getResponseHeader("content-type"));
        if (r)
            for (o in l)
                if (l[o] && l[o].test(r)) {
                    c.unshift(o);
                    break;
                }
        if (c[0] in i) s = c[0];
        else {
            for (o in i) {
                if (!c[0] || t.converters[o + " " + c[0]]) {
                    s = o;
                    break;
                }
                a || (a = o);
            }
            s = s || a;
        }
        return s ? (s !== c[0] && c.unshift(s), i[s]) : void 0;
    }
    function N(t, e) {
        var n,
            i,
            r,
            o,
            s = t.dataTypes.slice(),
            a = s[0],
            l = {},
            c = 0;
        if ((t.dataFilter && (e = t.dataFilter(e, t.dataType)), s[1])) for (n in t.converters) l[n.toLowerCase()] = t.converters[n];
        for (; (r = s[++c]); )
            if ("*" !== r) {
                if ("*" !== a && a !== r) {
                    if (((n = l[a + " " + r] || l["* " + r]), !n))
                        for (i in l)
                            if (((o = i.split(" ")), o[1] === r && (n = l[a + " " + o[0]] || l["* " + o[0]]))) {
                                n === !0 ? (n = l[i]) : l[i] !== !0 && ((r = o[0]), s.splice(c--, 0, r));
                                break;
                            }
                    if (n !== !0)
                        if (n && t["throws"]) e = n(e);
                        else
                            try {
                                e = n(e);
                            } catch (u) {
                                return { state: "parsererror", error: n ? u : "No conversion from " + a + " to " + r };
                            }
                }
                a = r;
            }
        return { state: "success", data: e };
    }
    function M() {
        try {
            return new t.XMLHttpRequest();
        } catch (e) {}
    }
    function E() {
        try {
            return new t.ActiveXObject("Microsoft.XMLHTTP");
        } catch (e) {}
    }
    function L() {
        return (
            setTimeout(function () {
                Un = e;
            }, 0),
            (Un = K.now())
        );
    }
    function A(t, e) {
        K.each(e, function (e, n) {
            for (var i = (ti[e] || []).concat(ti["*"]), r = 0, o = i.length; o > r; r++) if (i[r].call(t, e, n)) return;
        });
    }
    function P(t, e, n) {
        var i,
            r = 0,
            o = Zn.length,
            s = K.Deferred().always(function () {
                delete a.elem;
            }),
            a = function () {
                for (var e = Un || L(), n = Math.max(0, l.startTime + l.duration - e), i = n / l.duration || 0, r = 1 - i, o = 0, a = l.tweens.length; a > o; o++) l.tweens[o].run(r);
                return s.notifyWith(t, [l, r, n]), 1 > r && a ? n : (s.resolveWith(t, [l]), !1);
            },
            l = s.promise({
                elem: t,
                props: K.extend({}, e),
                opts: K.extend(!0, { specialEasing: {} }, n),
                originalProperties: e,
                originalOptions: n,
                startTime: Un || L(),
                duration: n.duration,
                tweens: [],
                createTween: function (e, n) {
                    var i = K.Tween(t, l.opts, e, n, l.opts.specialEasing[e] || l.opts.easing);
                    return l.tweens.push(i), i;
                },
                stop: function (e) {
                    for (var n = 0, i = e ? l.tweens.length : 0; i > n; n++) l.tweens[n].run(1);
                    return e ? s.resolveWith(t, [l, e]) : s.rejectWith(t, [l, e]), this;
                },
            }),
            c = l.props;
        for (D(c, l.opts.specialEasing); o > r; r++) if ((i = Zn[r].call(l, t, c, l.opts))) return i;
        return (
            A(l, c),
            K.isFunction(l.opts.start) && l.opts.start.call(t, l),
            K.fx.timer(K.extend(a, { anim: l, queue: l.opts.queue, elem: t })),
            l.progress(l.opts.progress).done(l.opts.done, l.opts.complete).fail(l.opts.fail).always(l.opts.always)
        );
    }
    function D(t, e) {
        var n, i, r, o, s;
        for (n in t)
            if (((i = K.camelCase(n)), (r = e[i]), (o = t[n]), K.isArray(o) && ((r = o[1]), (o = t[n] = o[0])), n !== i && ((t[i] = o), delete t[n]), (s = K.cssHooks[i]), s && "expand" in s)) {
                (o = s.expand(o)), delete t[i];
                for (n in o) n in t || ((t[n] = o[n]), (e[n] = r));
            } else e[i] = r;
    }
    function B(t, e, n) {
        var i,
            r,
            o,
            s,
            a,
            l,
            c,
            u,
            h,
            f = this,
            p = t.style,
            d = {},
            g = [],
            m = t.nodeType && v(t);
        n.queue ||
            ((u = K._queueHooks(t, "fx")),
            null == u.unqueued &&
                ((u.unqueued = 0),
                (h = u.empty.fire),
                (u.empty.fire = function () {
                    u.unqueued || h();
                })),
            u.unqueued++,
            f.always(function () {
                f.always(function () {
                    u.unqueued--, K.queue(t, "fx").length || u.empty.fire();
                });
            })),
            1 === t.nodeType &&
                ("height" in e || "width" in e) &&
                ((n.overflow = [p.overflow, p.overflowX, p.overflowY]),
                "inline" === K.css(t, "display") && "none" === K.css(t, "float") && (K.support.inlineBlockNeedsLayout && "inline" !== _(t.nodeName) ? (p.zoom = 1) : (p.display = "inline-block"))),
            n.overflow &&
                ((p.overflow = "hidden"),
                K.support.shrinkWrapBlocks ||
                    f.done(function () {
                        (p.overflow = n.overflow[0]), (p.overflowX = n.overflow[1]), (p.overflowY = n.overflow[2]);
                    }));
        for (i in e)
            if (((o = e[i]), Qn.exec(o))) {
                if ((delete e[i], (l = l || "toggle" === o), o === (m ? "hide" : "show"))) continue;
                g.push(i);
            }
        if ((s = g.length)) {
            (a = K._data(t, "fxshow") || K._data(t, "fxshow", {})),
                "hidden" in a && (m = a.hidden),
                l && (a.hidden = !m),
                m
                    ? K(t).show()
                    : f.done(function () {
                          K(t).hide();
                      }),
                f.done(function () {
                    var e;
                    K.removeData(t, "fxshow", !0);
                    for (e in d) K.style(t, e, d[e]);
                });
            for (i = 0; s > i; i++) (r = g[i]), (c = f.createTween(r, m ? a[r] : 0)), (d[r] = a[r] || K.style(t, r)), r in a || ((a[r] = c.start), m && ((c.end = c.start), (c.start = "width" === r || "height" === r ? 1 : 0)));
        }
    }
    function j(t, e, n, i, r) {
        return new j.prototype.init(t, e, n, i, r);
    }
    function z(t, e) {
        var n,
            i = { height: t },
            r = 0;
        for (e = e ? 1 : 0; 4 > r; r += 2 - e) (n = vn[r]), (i["margin" + n] = i["padding" + n] = t);
        return e && (i.opacity = i.width = t), i;
    }
    function O(t) {
        return K.isWindow(t) ? t : 9 === t.nodeType ? t.defaultView || t.parentWindow : !1;
    }
    var H,
        F,
        I = t.document,
        V = t.location,
        R = t.navigator,
        W = t.jQuery,
        q = t.$,
        X = Array.prototype.push,
        Y = Array.prototype.slice,
        U = Array.prototype.indexOf,
        G = Object.prototype.toString,
        Q = Object.prototype.hasOwnProperty,
        J = String.prototype.trim,
        K = function (t, e) {
            return new K.fn.init(t, e, H);
        },
        Z = /[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,
        te = /\S/,
        ee = /\s+/,
        ne = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
        ie = /^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,
        re = /^<(\w+)\s*\/?>(?:<\/\1>|)$/,
        oe = /^[\],:{}\s]*$/,
        se = /(?:^|:|,)(?:\s*\[)+/g,
        ae = /\\(?:["\\\/bfnrt]|u[\da-fA-F]{4})/g,
        le = /"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
        ce = /^-ms-/,
        ue = /-([\da-z])/gi,
        he = function (t, e) {
            return (e + "").toUpperCase();
        },
        fe = function () {
            I.addEventListener ? (I.removeEventListener("DOMContentLoaded", fe, !1), K.ready()) : "complete" === I.readyState && (I.detachEvent("onreadystatechange", fe), K.ready());
        },
        pe = {};
    (K.fn = K.prototype = {
        constructor: K,
        init: function (t, n, i) {
            var r, o, s;
            if (!t) return this;
            if (t.nodeType) return (this.context = this[0] = t), (this.length = 1), this;
            if ("string" == typeof t) {
                if (((r = "<" === t.charAt(0) && ">" === t.charAt(t.length - 1) && t.length >= 3 ? [null, t, null] : ie.exec(t)), r && (r[1] || !n))) {
                    if (r[1]) return (n = n instanceof K ? n[0] : n), (s = n && n.nodeType ? n.ownerDocument || n : I), (t = K.parseHTML(r[1], s, !0)), re.test(r[1]) && K.isPlainObject(n) && this.attr.call(t, n, !0), K.merge(this, t);
                    if (((o = I.getElementById(r[2])), o && o.parentNode)) {
                        if (o.id !== r[2]) return i.find(t);
                        (this.length = 1), (this[0] = o);
                    }
                    return (this.context = I), (this.selector = t), this;
                }
                return !n || n.jquery ? (n || i).find(t) : this.constructor(n).find(t);
            }
            return K.isFunction(t) ? i.ready(t) : (t.selector !== e && ((this.selector = t.selector), (this.context = t.context)), K.makeArray(t, this));
        },
        selector: "",
        jquery: "1.8.3",
        length: 0,
        size: function () {
            return this.length;
        },
        toArray: function () {
            return Y.call(this);
        },
        get: function (t) {
            return null == t ? this.toArray() : 0 > t ? this[this.length + t] : this[t];
        },
        pushStack: function (t, e, n) {
            var i = K.merge(this.constructor(), t);
            return (i.prevObject = this), (i.context = this.context), "find" === e ? (i.selector = this.selector + (this.selector ? " " : "") + n) : e && (i.selector = this.selector + "." + e + "(" + n + ")"), i;
        },
        each: function (t, e) {
            return K.each(this, t, e);
        },
        ready: function (t) {
            return K.ready.promise().done(t), this;
        },
        eq: function (t) {
            return (t = +t), -1 === t ? this.slice(t) : this.slice(t, t + 1);
        },
        first: function () {
            return this.eq(0);
        },
        last: function () {
            return this.eq(-1);
        },
        slice: function () {
            return this.pushStack(Y.apply(this, arguments), "slice", Y.call(arguments).join(","));
        },
        map: function (t) {
            return this.pushStack(
                K.map(this, function (e, n) {
                    return t.call(e, n, e);
                })
            );
        },
        end: function () {
            return this.prevObject || this.constructor(null);
        },
        push: X,
        sort: [].sort,
        splice: [].splice,
    }),
        (K.fn.init.prototype = K.fn),
        (K.extend = K.fn.extend = function () {
            var t,
                n,
                i,
                r,
                o,
                s,
                a = arguments[0] || {},
                l = 1,
                c = arguments.length,
                u = !1;
            for ("boolean" == typeof a && ((u = a), (a = arguments[1] || {}), (l = 2)), "object" != typeof a && !K.isFunction(a) && (a = {}), c === l && ((a = this), --l); c > l; l++)
                if (null != (t = arguments[l]))
                    for (n in t)
                        (i = a[n]),
                            (r = t[n]),
                            a !== r && (u && r && (K.isPlainObject(r) || (o = K.isArray(r))) ? (o ? ((o = !1), (s = i && K.isArray(i) ? i : [])) : (s = i && K.isPlainObject(i) ? i : {}), (a[n] = K.extend(u, s, r))) : r !== e && (a[n] = r));
            return a;
        }),
        K.extend({
            noConflict: function (e) {
                return t.$ === K && (t.$ = q), e && t.jQuery === K && (t.jQuery = W), K;
            },
            isReady: !1,
            readyWait: 1,
            holdReady: function (t) {
                t ? K.readyWait++ : K.ready(!0);
            },
            ready: function (t) {
                if (t === !0 ? !--K.readyWait : !K.isReady) {
                    if (!I.body) return setTimeout(K.ready, 1);
                    (K.isReady = !0), (t !== !0 && --K.readyWait > 0) || (F.resolveWith(I, [K]), K.fn.trigger && K(I).trigger("ready").off("ready"));
                }
            },
            isFunction: function (t) {
                return "function" === K.type(t);
            },
            isArray:
                Array.isArray ||
                function (t) {
                    return "array" === K.type(t);
                },
            isWindow: function (t) {
                return null != t && t == t.window;
            },
            isNumeric: function (t) {
                return !isNaN(parseFloat(t)) && isFinite(t);
            },
            type: function (t) {
                return null == t ? String(t) : pe[G.call(t)] || "object";
            },
            isPlainObject: function (t) {
                if (!t || "object" !== K.type(t) || t.nodeType || K.isWindow(t)) return !1;
                try {
                    if (t.constructor && !Q.call(t, "constructor") && !Q.call(t.constructor.prototype, "isPrototypeOf")) return !1;
                } catch (n) {
                    return !1;
                }
                var i;
                for (i in t);
                return i === e || Q.call(t, i);
            },
            isEmptyObject: function (t) {
                var e;
                for (e in t) return !1;
                return !0;
            },
            error: function (t) {
                throw new Error(t);
            },
            parseHTML: function (t, e, n) {
                var i;
                return t && "string" == typeof t
                    ? ("boolean" == typeof e && ((n = e), (e = 0)),
                      (e = e || I),
                      (i = re.exec(t)) ? [e.createElement(i[1])] : ((i = K.buildFragment([t], e, n ? null : [])), K.merge([], (i.cacheable ? K.clone(i.fragment) : i.fragment).childNodes)))
                    : null;
            },
            parseJSON: function (e) {
                return e && "string" == typeof e
                    ? ((e = K.trim(e)), t.JSON && t.JSON.parse ? t.JSON.parse(e) : oe.test(e.replace(ae, "@").replace(le, "]").replace(se, "")) ? new Function("return " + e)() : void K.error("Invalid JSON: " + e))
                    : null;
            },
            parseXML: function (n) {
                var i, r;
                if (!n || "string" != typeof n) return null;
                try {
                    t.DOMParser ? ((r = new DOMParser()), (i = r.parseFromString(n, "text/xml"))) : ((i = new ActiveXObject("Microsoft.XMLDOM")), (i.async = "false"), i.loadXML(n));
                } catch (o) {
                    i = e;
                }
                return (!i || !i.documentElement || i.getElementsByTagName("parsererror").length) && K.error("Invalid XML: " + n), i;
            },
            noop: function () {},
            globalEval: function (e) {
                e &&
                    te.test(e) &&
                    (
                        t.execScript ||
                        function (e) {
                            t.eval.call(t, e);
                        }
                    )(e);
            },
            camelCase: function (t) {
                return t.replace(ce, "ms-").replace(ue, he);
            },
            nodeName: function (t, e) {
                return t.nodeName && t.nodeName.toLowerCase() === e.toLowerCase();
            },
            each: function (t, n, i) {
                var r,
                    o = 0,
                    s = t.length,
                    a = s === e || K.isFunction(t);
                if (i)
                    if (a) {
                        for (r in t) if (n.apply(t[r], i) === !1) break;
                    } else for (; s > o && n.apply(t[o++], i) !== !1; );
                else if (a) {
                    for (r in t) if (n.call(t[r], r, t[r]) === !1) break;
                } else for (; s > o && n.call(t[o], o, t[o++]) !== !1; );
                return t;
            },
            trim:
                J && !J.call("﻿ ")
                    ? function (t) {
                          return null == t ? "" : J.call(t);
                      }
                    : function (t) {
                          return null == t ? "" : (t + "").replace(ne, "");
                      },
            makeArray: function (t, e) {
                var n,
                    i = e || [];
                return null != t && ((n = K.type(t)), null == t.length || "string" === n || "function" === n || "regexp" === n || K.isWindow(t) ? X.call(i, t) : K.merge(i, t)), i;
            },
            inArray: function (t, e, n) {
                var i;
                if (e) {
                    if (U) return U.call(e, t, n);
                    for (i = e.length, n = n ? (0 > n ? Math.max(0, i + n) : n) : 0; i > n; n++) if (n in e && e[n] === t) return n;
                }
                return -1;
            },
            merge: function (t, n) {
                var i = n.length,
                    r = t.length,
                    o = 0;
                if ("number" == typeof i) for (; i > o; o++) t[r++] = n[o];
                else for (; n[o] !== e; ) t[r++] = n[o++];
                return (t.length = r), t;
            },
            grep: function (t, e, n) {
                var i,
                    r = [],
                    o = 0,
                    s = t.length;
                for (n = !!n; s > o; o++) (i = !!e(t[o], o)), n !== i && r.push(t[o]);
                return r;
            },
            map: function (t, n, i) {
                var r,
                    o,
                    s = [],
                    a = 0,
                    l = t.length,
                    c = t instanceof K || (l !== e && "number" == typeof l && ((l > 0 && t[0] && t[l - 1]) || 0 === l || K.isArray(t)));
                if (c) for (; l > a; a++) (r = n(t[a], a, i)), null != r && (s[s.length] = r);
                else for (o in t) (r = n(t[o], o, i)), null != r && (s[s.length] = r);
                return s.concat.apply([], s);
            },
            guid: 1,
            proxy: function (t, n) {
                var i, r, o;
                return (
                    "string" == typeof n && ((i = t[n]), (n = t), (t = i)),
                    K.isFunction(t)
                        ? ((r = Y.call(arguments, 2)),
                          (o = function () {
                              return t.apply(n, r.concat(Y.call(arguments)));
                          }),
                          (o.guid = t.guid = t.guid || K.guid++),
                          o)
                        : e
                );
            },
            access: function (t, n, i, r, o, s, a) {
                var l,
                    c = null == i,
                    u = 0,
                    h = t.length;
                if (i && "object" == typeof i) {
                    for (u in i) K.access(t, n, u, i[u], 1, s, r);
                    o = 1;
                } else if (r !== e) {
                    if (
                        ((l = a === e && K.isFunction(r)),
                        c &&
                            (l
                                ? ((l = n),
                                  (n = function (t, e, n) {
                                      return l.call(K(t), n);
                                  }))
                                : (n.call(t, r), (n = null))),
                        n)
                    )
                        for (; h > u; u++) n(t[u], i, l ? r.call(t[u], u, n(t[u], i)) : r, a);
                    o = 1;
                }
                return o ? t : c ? n.call(t) : h ? n(t[0], i) : s;
            },
            now: function () {
                return new Date().getTime();
            },
        }),
        (K.ready.promise = function (e) {
            if (!F)
                if (((F = K.Deferred()), "complete" === I.readyState)) setTimeout(K.ready, 1);
                else if (I.addEventListener) I.addEventListener("DOMContentLoaded", fe, !1), t.addEventListener("load", K.ready, !1);
                else {
                    I.attachEvent("onreadystatechange", fe), t.attachEvent("onload", K.ready);
                    var n = !1;
                    try {
                        n = null == t.frameElement && I.documentElement;
                    } catch (i) {}
                    n &&
                        n.doScroll &&
                        (function r() {
                            if (!K.isReady) {
                                try {
                                    n.doScroll("left");
                                } catch (t) {
                                    return setTimeout(r, 50);
                                }
                                K.ready();
                            }
                        })();
                }
            return F.promise(e);
        }),
        K.each("Boolean Number String Function Array Date RegExp Object".split(" "), function (t, e) {
            pe["[object " + e + "]"] = e.toLowerCase();
        }),
        (H = K(I));
    var de = {};
    (K.Callbacks = function (t) {
        t = "string" == typeof t ? de[t] || n(t) : K.extend({}, t);
        var i,
            r,
            o,
            s,
            a,
            l,
            c = [],
            u = !t.once && [],
            h = function (e) {
                for (i = t.memory && e, r = !0, l = s || 0, s = 0, a = c.length, o = !0; c && a > l; l++)
                    if (c[l].apply(e[0], e[1]) === !1 && t.stopOnFalse) {
                        i = !1;
                        break;
                    }
                (o = !1), c && (u ? u.length && h(u.shift()) : i ? (c = []) : f.disable());
            },
            f = {
                add: function () {
                    if (c) {
                        var e = c.length;
                        !(function n(e) {
                            K.each(e, function (e, i) {
                                var r = K.type(i);
                                "function" === r ? (!t.unique || !f.has(i)) && c.push(i) : i && i.length && "string" !== r && n(i);
                            });
                        })(arguments),
                            o ? (a = c.length) : i && ((s = e), h(i));
                    }
                    return this;
                },
                remove: function () {
                    return (
                        c &&
                            K.each(arguments, function (t, e) {
                                for (var n; (n = K.inArray(e, c, n)) > -1; ) c.splice(n, 1), o && (a >= n && a--, l >= n && l--);
                            }),
                        this
                    );
                },
                has: function (t) {
                    return K.inArray(t, c) > -1;
                },
                empty: function () {
                    return (c = []), this;
                },
                disable: function () {
                    return (c = u = i = e), this;
                },
                disabled: function () {
                    return !c;
                },
                lock: function () {
                    return (u = e), i || f.disable(), this;
                },
                locked: function () {
                    return !u;
                },
                fireWith: function (t, e) {
                    return (e = e || []), (e = [t, e.slice ? e.slice() : e]), c && (!r || u) && (o ? u.push(e) : h(e)), this;
                },
                fire: function () {
                    return f.fireWith(this, arguments), this;
                },
                fired: function () {
                    return !!r;
                },
            };
        return f;
    }),
        K.extend({
            Deferred: function (t) {
                var e = [
                        ["resolve", "done", K.Callbacks("once memory"), "resolved"],
                        ["reject", "fail", K.Callbacks("once memory"), "rejected"],
                        ["notify", "progress", K.Callbacks("memory")],
                    ],
                    n = "pending",
                    i = {
                        state: function () {
                            return n;
                        },
                        always: function () {
                            return r.done(arguments).fail(arguments), this;
                        },
                        then: function () {
                            var t = arguments;
                            return K.Deferred(function (n) {
                                K.each(e, function (e, i) {
                                    var o = i[0],
                                        s = t[e];
                                    r[i[1]](
                                        K.isFunction(s)
                                            ? function () {
                                                  var t = s.apply(this, arguments);
                                                  t && K.isFunction(t.promise) ? t.promise().done(n.resolve).fail(n.reject).progress(n.notify) : n[o + "With"](this === r ? n : this, [t]);
                                              }
                                            : n[o]
                                    );
                                }),
                                    (t = null);
                            }).promise();
                        },
                        promise: function (t) {
                            return null != t ? K.extend(t, i) : i;
                        },
                    },
                    r = {};
                return (
                    (i.pipe = i.then),
                    K.each(e, function (t, o) {
                        var s = o[2],
                            a = o[3];
                        (i[o[1]] = s.add),
                            a &&
                                s.add(
                                    function () {
                                        n = a;
                                    },
                                    e[1 ^ t][2].disable,
                                    e[2][2].lock
                                ),
                            (r[o[0]] = s.fire),
                            (r[o[0] + "With"] = s.fireWith);
                    }),
                    i.promise(r),
                    t && t.call(r, r),
                    r
                );
            },
            when: function (t) {
                var e,
                    n,
                    i,
                    r = 0,
                    o = Y.call(arguments),
                    s = o.length,
                    a = 1 !== s || (t && K.isFunction(t.promise)) ? s : 0,
                    l = 1 === a ? t : K.Deferred(),
                    c = function (t, n, i) {
                        return function (r) {
                            (n[t] = this), (i[t] = arguments.length > 1 ? Y.call(arguments) : r), i === e ? l.notifyWith(n, i) : --a || l.resolveWith(n, i);
                        };
                    };
                if (s > 1) for (e = new Array(s), n = new Array(s), i = new Array(s); s > r; r++) o[r] && K.isFunction(o[r].promise) ? o[r].promise().done(c(r, i, o)).fail(l.reject).progress(c(r, n, e)) : --a;
                return a || l.resolveWith(i, o), l.promise();
            },
        }),
        (K.support = (function () {
            var e,
                n,
                i,
                r,
                o,
                s,
                a,
                l,
                c,
                u,
                h,
                f = I.createElement("div");
            if ((f.setAttribute("className", "t"), (f.innerHTML = "  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>"), (n = f.getElementsByTagName("*")), (i = f.getElementsByTagName("a")[0]), !n || !i || !n.length))
                return {};
            (r = I.createElement("select")),
                (o = r.appendChild(I.createElement("option"))),
                (s = f.getElementsByTagName("input")[0]),
                (i.style.cssText = "top:1px;float:left;opacity:.5"),
                (e = {
                    leadingWhitespace: 3 === f.firstChild.nodeType,
                    tbody: !f.getElementsByTagName("tbody").length,
                    htmlSerialize: !!f.getElementsByTagName("link").length,
                    style: /top/.test(i.getAttribute("style")),
                    hrefNormalized: "/a" === i.getAttribute("href"),
                    opacity: /^0.5/.test(i.style.opacity),
                    cssFloat: !!i.style.cssFloat,
                    checkOn: "on" === s.value,
                    optSelected: o.selected,
                    getSetAttribute: "t" !== f.className,
                    enctype: !!I.createElement("form").enctype,
                    html5Clone: "<:nav></:nav>" !== I.createElement("nav").cloneNode(!0).outerHTML,
                    boxModel: "CSS1Compat" === I.compatMode,
                    submitBubbles: !0,
                    changeBubbles: !0,
                    focusinBubbles: !1,
                    deleteExpando: !0,
                    noCloneEvent: !0,
                    inlineBlockNeedsLayout: !1,
                    shrinkWrapBlocks: !1,
                    reliableMarginRight: !0,
                    boxSizingReliable: !0,
                    pixelPosition: !1,
                }),
                (s.checked = !0),
                (e.noCloneChecked = s.cloneNode(!0).checked),
                (r.disabled = !0),
                (e.optDisabled = !o.disabled);
            try {
                delete f.test;
            } catch (p) {
                e.deleteExpando = !1;
            }
            if (
                (!f.addEventListener &&
                    f.attachEvent &&
                    f.fireEvent &&
                    (f.attachEvent(
                        "onclick",
                        (h = function () {
                            e.noCloneEvent = !1;
                        })
                    ),
                    f.cloneNode(!0).fireEvent("onclick"),
                    f.detachEvent("onclick", h)),
                (s = I.createElement("input")),
                (s.value = "t"),
                s.setAttribute("type", "radio"),
                (e.radioValue = "t" === s.value),
                s.setAttribute("checked", "checked"),
                s.setAttribute("name", "t"),
                f.appendChild(s),
                (a = I.createDocumentFragment()),
                a.appendChild(f.lastChild),
                (e.checkClone = a.cloneNode(!0).cloneNode(!0).lastChild.checked),
                (e.appendChecked = s.checked),
                a.removeChild(s),
                a.appendChild(f),
                f.attachEvent)
            )
                for (c in { submit: !0, change: !0, focusin: !0 }) (l = "on" + c), (u = l in f), u || (f.setAttribute(l, "return;"), (u = "function" == typeof f[l])), (e[c + "Bubbles"] = u);
            return (
                K(function () {
                    var n,
                        i,
                        r,
                        o,
                        s = "padding:0;margin:0;border:0;display:block;overflow:hidden;",
                        a = I.getElementsByTagName("body")[0];
                    a &&
                        ((n = I.createElement("div")),
                        (n.style.cssText = "visibility:hidden;border:0;width:0;height:0;position:static;top:0;margin-top:1px"),
                        a.insertBefore(n, a.firstChild),
                        (i = I.createElement("div")),
                        n.appendChild(i),
                        (i.innerHTML = "<table><tr><td></td><td>t</td></tr></table>"),
                        (r = i.getElementsByTagName("td")),
                        (r[0].style.cssText = "padding:0;margin:0;border:0;display:none"),
                        (u = 0 === r[0].offsetHeight),
                        (r[0].style.display = ""),
                        (r[1].style.display = "none"),
                        (e.reliableHiddenOffsets = u && 0 === r[0].offsetHeight),
                        (i.innerHTML = ""),
                        (i.style.cssText = "box-sizing:border-box;-moz-box-sizing:border-box;-webkit-box-sizing:border-box;padding:1px;border:1px;display:block;width:4px;margin-top:1%;position:absolute;top:1%;"),
                        (e.boxSizing = 4 === i.offsetWidth),
                        (e.doesNotIncludeMarginInBodyOffset = 1 !== a.offsetTop),
                        t.getComputedStyle &&
                            ((e.pixelPosition = "1%" !== (t.getComputedStyle(i, null) || {}).top),
                            (e.boxSizingReliable = "4px" === (t.getComputedStyle(i, null) || { width: "4px" }).width),
                            (o = I.createElement("div")),
                            (o.style.cssText = i.style.cssText = s),
                            (o.style.marginRight = o.style.width = "0"),
                            (i.style.width = "1px"),
                            i.appendChild(o),
                            (e.reliableMarginRight = !parseFloat((t.getComputedStyle(o, null) || {}).marginRight))),
                        "undefined" != typeof i.style.zoom &&
                            ((i.innerHTML = ""),
                            (i.style.cssText = s + "width:1px;padding:1px;display:inline;zoom:1"),
                            (e.inlineBlockNeedsLayout = 3 === i.offsetWidth),
                            (i.style.display = "block"),
                            (i.style.overflow = "visible"),
                            (i.innerHTML = "<div></div>"),
                            (i.firstChild.style.width = "5px"),
                            (e.shrinkWrapBlocks = 3 !== i.offsetWidth),
                            (n.style.zoom = 1)),
                        a.removeChild(n),
                        (n = i = r = o = null));
                }),
                a.removeChild(f),
                (n = i = r = o = s = a = f = null),
                e
            );
        })());
    var ge = /(?:\{[\s\S]*\}|\[[\s\S]*\])$/,
        me = /([A-Z])/g;
    K.extend({
        cache: {},
        deletedIds: [],
        uuid: 0,
        expando: "jQuery" + (K.fn.jquery + Math.random()).replace(/\D/g, ""),
        noData: { embed: !0, object: "clsid:D27CDB6E-AE6D-11cf-96B8-444553540000", applet: !0 },
        hasData: function (t) {
            return (t = t.nodeType ? K.cache[t[K.expando]] : t[K.expando]), !!t && !r(t);
        },
        data: function (t, n, i, r) {
            if (K.acceptData(t)) {
                var o,
                    s,
                    a = K.expando,
                    l = "string" == typeof n,
                    c = t.nodeType,
                    u = c ? K.cache : t,
                    h = c ? t[a] : t[a] && a;
                if ((h && u[h] && (r || u[h].data)) || !l || i !== e)
                    return (
                        h || (c ? (t[a] = h = K.deletedIds.pop() || K.guid++) : (h = a)),
                        u[h] || ((u[h] = {}), c || (u[h].toJSON = K.noop)),
                        ("object" == typeof n || "function" == typeof n) && (r ? (u[h] = K.extend(u[h], n)) : (u[h].data = K.extend(u[h].data, n))),
                        (o = u[h]),
                        r || (o.data || (o.data = {}), (o = o.data)),
                        i !== e && (o[K.camelCase(n)] = i),
                        l ? ((s = o[n]), null == s && (s = o[K.camelCase(n)])) : (s = o),
                        s
                    );
            }
        },
        removeData: function (t, e, n) {
            if (K.acceptData(t)) {
                var i,
                    o,
                    s,
                    a = t.nodeType,
                    l = a ? K.cache : t,
                    c = a ? t[K.expando] : K.expando;
                if (l[c]) {
                    if (e && (i = n ? l[c] : l[c].data)) {
                        K.isArray(e) || (e in i ? (e = [e]) : ((e = K.camelCase(e)), (e = e in i ? [e] : e.split(" "))));
                        for (o = 0, s = e.length; s > o; o++) delete i[e[o]];
                        if (!(n ? r : K.isEmptyObject)(i)) return;
                    }
                    (n || (delete l[c].data, r(l[c]))) && (a ? K.cleanData([t], !0) : K.support.deleteExpando || l != l.window ? delete l[c] : (l[c] = null));
                }
            }
        },
        _data: function (t, e, n) {
            return K.data(t, e, n, !0);
        },
        acceptData: function (t) {
            var e = t.nodeName && K.noData[t.nodeName.toLowerCase()];
            return !e || (e !== !0 && t.getAttribute("classid") === e);
        },
    }),
        K.fn.extend({
            data: function (t, n) {
                var r,
                    o,
                    s,
                    a,
                    l,
                    c = this[0],
                    u = 0,
                    h = null;
                if (t === e) {
                    if (this.length && ((h = K.data(c)), 1 === c.nodeType && !K._data(c, "parsedAttrs"))) {
                        for (s = c.attributes, l = s.length; l > u; u++) (a = s[u].name), a.indexOf("data-") || ((a = K.camelCase(a.substring(5))), i(c, a, h[a]));
                        K._data(c, "parsedAttrs", !0);
                    }
                    return h;
                }
                return "object" == typeof t
                    ? this.each(function () {
                          K.data(this, t);
                      })
                    : ((r = t.split(".", 2)),
                      (r[1] = r[1] ? "." + r[1] : ""),
                      (o = r[1] + "!"),
                      K.access(
                          this,
                          function (n) {
                              return n === e
                                  ? ((h = this.triggerHandler("getData" + o, [r[0]])), h === e && c && ((h = K.data(c, t)), (h = i(c, t, h))), h === e && r[1] ? this.data(r[0]) : h)
                                  : ((r[1] = n),
                                    void this.each(function () {
                                        var e = K(this);
                                        e.triggerHandler("setData" + o, r), K.data(this, t, n), e.triggerHandler("changeData" + o, r);
                                    }));
                          },
                          null,
                          n,
                          arguments.length > 1,
                          null,
                          !1
                      ));
            },
            removeData: function (t) {
                return this.each(function () {
                    K.removeData(this, t);
                });
            },
        }),
        K.extend({
            queue: function (t, e, n) {
                var i;
                return t ? ((e = (e || "fx") + "queue"), (i = K._data(t, e)), n && (!i || K.isArray(n) ? (i = K._data(t, e, K.makeArray(n))) : i.push(n)), i || []) : void 0;
            },
            dequeue: function (t, e) {
                e = e || "fx";
                var n = K.queue(t, e),
                    i = n.length,
                    r = n.shift(),
                    o = K._queueHooks(t, e),
                    s = function () {
                        K.dequeue(t, e);
                    };
                "inprogress" === r && ((r = n.shift()), i--), r && ("fx" === e && n.unshift("inprogress"), delete o.stop, r.call(t, s, o)), !i && o && o.empty.fire();
            },
            _queueHooks: function (t, e) {
                var n = e + "queueHooks";
                return (
                    K._data(t, n) ||
                    K._data(t, n, {
                        empty: K.Callbacks("once memory").add(function () {
                            K.removeData(t, e + "queue", !0), K.removeData(t, n, !0);
                        }),
                    })
                );
            },
        }),
        K.fn.extend({
            queue: function (t, n) {
                var i = 2;
                return (
                    "string" != typeof t && ((n = t), (t = "fx"), i--),
                    arguments.length < i
                        ? K.queue(this[0], t)
                        : n === e
                        ? this
                        : this.each(function () {
                              var e = K.queue(this, t, n);
                              K._queueHooks(this, t), "fx" === t && "inprogress" !== e[0] && K.dequeue(this, t);
                          })
                );
            },
            dequeue: function (t) {
                return this.each(function () {
                    K.dequeue(this, t);
                });
            },
            delay: function (t, e) {
                return (
                    (t = K.fx ? K.fx.speeds[t] || t : t),
                    (e = e || "fx"),
                    this.queue(e, function (e, n) {
                        var i = setTimeout(e, t);
                        n.stop = function () {
                            clearTimeout(i);
                        };
                    })
                );
            },
            clearQueue: function (t) {
                return this.queue(t || "fx", []);
            },
            promise: function (t, n) {
                var i,
                    r = 1,
                    o = K.Deferred(),
                    s = this,
                    a = this.length,
                    l = function () {
                        --r || o.resolveWith(s, [s]);
                    };
                for ("string" != typeof t && ((n = t), (t = e)), t = t || "fx"; a--; ) (i = K._data(s[a], t + "queueHooks")), i && i.empty && (r++, i.empty.add(l));
                return l(), o.promise(n);
            },
        });
    var ve,
        ye,
        be,
        xe = /[\t\r\n]/g,
        we = /\r/g,
        _e = /^(?:button|input)$/i,
        ke = /^(?:button|input|object|select|textarea)$/i,
        Te = /^a(?:rea|)$/i,
        Ce = /^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,
        $e = K.support.getSetAttribute;
    K.fn.extend({
        attr: function (t, e) {
            return K.access(this, K.attr, t, e, arguments.length > 1);
        },
        removeAttr: function (t) {
            return this.each(function () {
                K.removeAttr(this, t);
            });
        },
        prop: function (t, e) {
            return K.access(this, K.prop, t, e, arguments.length > 1);
        },
        removeProp: function (t) {
            return (
                (t = K.propFix[t] || t),
                this.each(function () {
                    try {
                        (this[t] = e), delete this[t];
                    } catch (n) {}
                })
            );
        },
        addClass: function (t) {
            var e, n, i, r, o, s, a;
            if (K.isFunction(t))
                return this.each(function (e) {
                    K(this).addClass(t.call(this, e, this.className));
                });
            if (t && "string" == typeof t)
                for (e = t.split(ee), n = 0, i = this.length; i > n; n++)
                    if (((r = this[n]), 1 === r.nodeType))
                        if (r.className || 1 !== e.length) {
                            for (o = " " + r.className + " ", s = 0, a = e.length; a > s; s++) o.indexOf(" " + e[s] + " ") < 0 && (o += e[s] + " ");
                            r.className = K.trim(o);
                        } else r.className = t;
            return this;
        },
        removeClass: function (t) {
            var n, i, r, o, s, a, l;
            if (K.isFunction(t))
                return this.each(function (e) {
                    K(this).removeClass(t.call(this, e, this.className));
                });
            if ((t && "string" == typeof t) || t === e)
                for (n = (t || "").split(ee), a = 0, l = this.length; l > a; a++)
                    if (((r = this[a]), 1 === r.nodeType && r.className)) {
                        for (i = (" " + r.className + " ").replace(xe, " "), o = 0, s = n.length; s > o; o++) for (; i.indexOf(" " + n[o] + " ") >= 0; ) i = i.replace(" " + n[o] + " ", " ");
                        r.className = t ? K.trim(i) : "";
                    }
            return this;
        },
        toggleClass: function (t, e) {
            var n = typeof t,
                i = "boolean" == typeof e;
            return this.each(
                K.isFunction(t)
                    ? function (n) {
                          K(this).toggleClass(t.call(this, n, this.className, e), e);
                      }
                    : function () {
                          if ("string" === n) for (var r, o = 0, s = K(this), a = e, l = t.split(ee); (r = l[o++]); ) (a = i ? a : !s.hasClass(r)), s[a ? "addClass" : "removeClass"](r);
                          else ("undefined" === n || "boolean" === n) && (this.className && K._data(this, "__className__", this.className), (this.className = this.className || t === !1 ? "" : K._data(this, "__className__") || ""));
                      }
            );
        },
        hasClass: function (t) {
            for (var e = " " + t + " ", n = 0, i = this.length; i > n; n++) if (1 === this[n].nodeType && (" " + this[n].className + " ").replace(xe, " ").indexOf(e) >= 0) return !0;
            return !1;
        },
        val: function (t) {
            var n,
                i,
                r,
                o = this[0];
            {
                if (arguments.length)
                    return (
                        (r = K.isFunction(t)),
                        this.each(function (i) {
                            var o,
                                s = K(this);
                            1 === this.nodeType &&
                                ((o = r ? t.call(this, i, s.val()) : t),
                                null == o
                                    ? (o = "")
                                    : "number" == typeof o
                                    ? (o += "")
                                    : K.isArray(o) &&
                                      (o = K.map(o, function (t) {
                                          return null == t ? "" : t + "";
                                      })),
                                (n = K.valHooks[this.type] || K.valHooks[this.nodeName.toLowerCase()]),
                                (n && "set" in n && n.set(this, o, "value") !== e) || (this.value = o));
                        })
                    );
                if (o) return (n = K.valHooks[o.type] || K.valHooks[o.nodeName.toLowerCase()]), n && "get" in n && (i = n.get(o, "value")) !== e ? i : ((i = o.value), "string" == typeof i ? i.replace(we, "") : null == i ? "" : i);
            }
        },
    }),
        K.extend({
            valHooks: {
                option: {
                    get: function (t) {
                        var e = t.attributes.value;
                        return !e || e.specified ? t.value : t.text;
                    },
                },
                select: {
                    get: function (t) {
                        for (var e, n, i = t.options, r = t.selectedIndex, o = "select-one" === t.type || 0 > r, s = o ? null : [], a = o ? r + 1 : i.length, l = 0 > r ? a : o ? r : 0; a > l; l++)
                            if (((n = i[l]), !((!n.selected && l !== r) || (K.support.optDisabled ? n.disabled : null !== n.getAttribute("disabled")) || (n.parentNode.disabled && K.nodeName(n.parentNode, "optgroup"))))) {
                                if (((e = K(n).val()), o)) return e;
                                s.push(e);
                            }
                        return s;
                    },
                    set: function (t, e) {
                        var n = K.makeArray(e);
                        return (
                            K(t)
                                .find("option")
                                .each(function () {
                                    this.selected = K.inArray(K(this).val(), n) >= 0;
                                }),
                            n.length || (t.selectedIndex = -1),
                            n
                        );
                    },
                },
            },
            attrFn: {},
            attr: function (t, n, i, r) {
                var o,
                    s,
                    a,
                    l = t.nodeType;
                if (t && 3 !== l && 8 !== l && 2 !== l)
                    return r && K.isFunction(K.fn[n])
                        ? K(t)[n](i)
                        : "undefined" == typeof t.getAttribute
                        ? K.prop(t, n, i)
                        : ((a = 1 !== l || !K.isXMLDoc(t)),
                          a && ((n = n.toLowerCase()), (s = K.attrHooks[n] || (Ce.test(n) ? ye : ve))),
                          i !== e
                              ? null === i
                                  ? void K.removeAttr(t, n)
                                  : s && "set" in s && a && (o = s.set(t, i, n)) !== e
                                  ? o
                                  : (t.setAttribute(n, i + ""), i)
                              : s && "get" in s && a && null !== (o = s.get(t, n))
                              ? o
                              : ((o = t.getAttribute(n)), null === o ? e : o));
            },
            removeAttr: function (t, e) {
                var n,
                    i,
                    r,
                    o,
                    s = 0;
                if (e && 1 === t.nodeType) for (i = e.split(ee); s < i.length; s++) (r = i[s]), r && ((n = K.propFix[r] || r), (o = Ce.test(r)), o || K.attr(t, r, ""), t.removeAttribute($e ? r : n), o && n in t && (t[n] = !1));
            },
            attrHooks: {
                type: {
                    set: function (t, e) {
                        if (_e.test(t.nodeName) && t.parentNode) K.error("type property can't be changed");
                        else if (!K.support.radioValue && "radio" === e && K.nodeName(t, "input")) {
                            var n = t.value;
                            return t.setAttribute("type", e), n && (t.value = n), e;
                        }
                    },
                },
                value: {
                    get: function (t, e) {
                        return ve && K.nodeName(t, "button") ? ve.get(t, e) : e in t ? t.value : null;
                    },
                    set: function (t, e, n) {
                        return ve && K.nodeName(t, "button") ? ve.set(t, e, n) : void (t.value = e);
                    },
                },
            },
            propFix: {
                tabindex: "tabIndex",
                readonly: "readOnly",
                for: "htmlFor",
                class: "className",
                maxlength: "maxLength",
                cellspacing: "cellSpacing",
                cellpadding: "cellPadding",
                rowspan: "rowSpan",
                colspan: "colSpan",
                usemap: "useMap",
                frameborder: "frameBorder",
                contenteditable: "contentEditable",
            },
            prop: function (t, n, i) {
                var r,
                    o,
                    s,
                    a = t.nodeType;
                if (t && 3 !== a && 8 !== a && 2 !== a)
                    return (
                        (s = 1 !== a || !K.isXMLDoc(t)),
                        s && ((n = K.propFix[n] || n), (o = K.propHooks[n])),
                        i !== e ? (o && "set" in o && (r = o.set(t, i, n)) !== e ? r : (t[n] = i)) : o && "get" in o && null !== (r = o.get(t, n)) ? r : t[n]
                    );
            },
            propHooks: {
                tabIndex: {
                    get: function (t) {
                        var n = t.getAttributeNode("tabindex");
                        return n && n.specified ? parseInt(n.value, 10) : ke.test(t.nodeName) || (Te.test(t.nodeName) && t.href) ? 0 : e;
                    },
                },
            },
        }),
        (ye = {
            get: function (t, n) {
                var i,
                    r = K.prop(t, n);
                return r === !0 || ("boolean" != typeof r && (i = t.getAttributeNode(n)) && i.nodeValue !== !1) ? n.toLowerCase() : e;
            },
            set: function (t, e, n) {
                var i;
                return e === !1 ? K.removeAttr(t, n) : ((i = K.propFix[n] || n), i in t && (t[i] = !0), t.setAttribute(n, n.toLowerCase())), n;
            },
        }),
        $e ||
            ((be = { name: !0, id: !0, coords: !0 }),
            (ve = K.valHooks.button = {
                get: function (t, n) {
                    var i;
                    return (i = t.getAttributeNode(n)), i && (be[n] ? "" !== i.value : i.specified) ? i.value : e;
                },
                set: function (t, e, n) {
                    var i = t.getAttributeNode(n);
                    return i || ((i = I.createAttribute(n)), t.setAttributeNode(i)), (i.value = e + "");
                },
            }),
            K.each(["width", "height"], function (t, e) {
                K.attrHooks[e] = K.extend(K.attrHooks[e], {
                    set: function (t, n) {
                        return "" === n ? (t.setAttribute(e, "auto"), n) : void 0;
                    },
                });
            }),
            (K.attrHooks.contenteditable = {
                get: ve.get,
                set: function (t, e, n) {
                    "" === e && (e = "false"), ve.set(t, e, n);
                },
            })),
        K.support.hrefNormalized ||
            K.each(["href", "src", "width", "height"], function (t, n) {
                K.attrHooks[n] = K.extend(K.attrHooks[n], {
                    get: function (t) {
                        var i = t.getAttribute(n, 2);
                        return null === i ? e : i;
                    },
                });
            }),
        K.support.style ||
            (K.attrHooks.style = {
                get: function (t) {
                    return t.style.cssText.toLowerCase() || e;
                },
                set: function (t, e) {
                    return (t.style.cssText = e + "");
                },
            }),
        K.support.optSelected ||
            (K.propHooks.selected = K.extend(K.propHooks.selected, {
                get: function (t) {
                    var e = t.parentNode;
                    return e && (e.selectedIndex, e.parentNode && e.parentNode.selectedIndex), null;
                },
            })),
        K.support.enctype || (K.propFix.enctype = "encoding"),
        K.support.checkOn ||
            K.each(["radio", "checkbox"], function () {
                K.valHooks[this] = {
                    get: function (t) {
                        return null === t.getAttribute("value") ? "on" : t.value;
                    },
                };
            }),
        K.each(["radio", "checkbox"], function () {
            K.valHooks[this] = K.extend(K.valHooks[this], {
                set: function (t, e) {
                    return K.isArray(e) ? (t.checked = K.inArray(K(t).val(), e) >= 0) : void 0;
                },
            });
        });
    var Se = /^(?:textarea|input|select)$/i,
        Ne = /^([^\.]*|)(?:\.(.+)|)$/,
        Me = /(?:^|\s)hover(\.\S+|)\b/,
        Ee = /^key/,
        Le = /^(?:mouse|contextmenu)|click/,
        Ae = /^(?:focusinfocus|focusoutblur)$/,
        Pe = function (t) {
            return K.event.special.hover ? t : t.replace(Me, "mouseenter$1 mouseleave$1");
        };
    (K.event = {
        add: function (t, n, i, r, o) {
            var s, a, l, c, u, h, f, p, d, g, m;
            if (3 !== t.nodeType && 8 !== t.nodeType && n && i && (s = K._data(t))) {
                for (
                    i.handler && ((d = i), (i = d.handler), (o = d.selector)),
                        i.guid || (i.guid = K.guid++),
                        l = s.events,
                        l || (s.events = l = {}),
                        a = s.handle,
                        a ||
                            ((s.handle = a = function (t) {
                                return "undefined" == typeof K || (t && K.event.triggered === t.type) ? e : K.event.dispatch.apply(a.elem, arguments);
                            }),
                            (a.elem = t)),
                        n = K.trim(Pe(n)).split(" "),
                        c = 0;
                    c < n.length;
                    c++
                )
                    (u = Ne.exec(n[c]) || []),
                        (h = u[1]),
                        (f = (u[2] || "").split(".").sort()),
                        (m = K.event.special[h] || {}),
                        (h = (o ? m.delegateType : m.bindType) || h),
                        (m = K.event.special[h] || {}),
                        (p = K.extend({ type: h, origType: u[1], data: r, handler: i, guid: i.guid, selector: o, needsContext: o && K.expr.match.needsContext.test(o), namespace: f.join(".") }, d)),
                        (g = l[h]),
                        g || ((g = l[h] = []), (g.delegateCount = 0), (m.setup && m.setup.call(t, r, f, a) !== !1) || (t.addEventListener ? t.addEventListener(h, a, !1) : t.attachEvent && t.attachEvent("on" + h, a))),
                        m.add && (m.add.call(t, p), p.handler.guid || (p.handler.guid = i.guid)),
                        o ? g.splice(g.delegateCount++, 0, p) : g.push(p),
                        (K.event.global[h] = !0);
                t = null;
            }
        },
        global: {},
        remove: function (t, e, n, i, r) {
            var o,
                s,
                a,
                l,
                c,
                u,
                h,
                f,
                p,
                d,
                g,
                m = K.hasData(t) && K._data(t);
            if (m && (f = m.events)) {
                for (e = K.trim(Pe(e || "")).split(" "), o = 0; o < e.length; o++)
                    if (((s = Ne.exec(e[o]) || []), (a = l = s[1]), (c = s[2]), a)) {
                        for (
                            p = K.event.special[a] || {}, a = (i ? p.delegateType : p.bindType) || a, d = f[a] || [], u = d.length, c = c ? new RegExp("(^|\\.)" + c.split(".").sort().join("\\.(?:.*\\.|)") + "(\\.|$)") : null, h = 0;
                            h < d.length;
                            h++
                        )
                            (g = d[h]),
                                !(
                                    (!r && l !== g.origType) ||
                                    (n && n.guid !== g.guid) ||
                                    (c && !c.test(g.namespace)) ||
                                    (i && i !== g.selector && ("**" !== i || !g.selector)) ||
                                    (d.splice(h--, 1), g.selector && d.delegateCount--, !p.remove || !p.remove.call(t, g))
                                );
                        0 === d.length && u !== d.length && ((!p.teardown || p.teardown.call(t, c, m.handle) === !1) && K.removeEvent(t, a, m.handle), delete f[a]);
                    } else for (a in f) K.event.remove(t, a + e[o], n, i, !0);
                K.isEmptyObject(f) && (delete m.handle, K.removeData(t, "events", !0));
            }
        },
        customEvent: { getData: !0, setData: !0, changeData: !0 },
        trigger: function (n, i, r, o) {
            if (!r || (3 !== r.nodeType && 8 !== r.nodeType)) {
                var s,
                    a,
                    l,
                    c,
                    u,
                    h,
                    f,
                    p,
                    d,
                    g,
                    m = n.type || n,
                    v = [];
                if (Ae.test(m + K.event.triggered)) return;
                if ((m.indexOf("!") >= 0 && ((m = m.slice(0, -1)), (a = !0)), m.indexOf(".") >= 0 && ((v = m.split(".")), (m = v.shift()), v.sort()), (!r || K.event.customEvent[m]) && !K.event.global[m])) return;
                if (
                    ((n = "object" == typeof n ? (n[K.expando] ? n : new K.Event(m, n)) : new K.Event(m)),
                    (n.type = m),
                    (n.isTrigger = !0),
                    (n.exclusive = a),
                    (n.namespace = v.join(".")),
                    (n.namespace_re = n.namespace ? new RegExp("(^|\\.)" + v.join("\\.(?:.*\\.|)") + "(\\.|$)") : null),
                    (h = m.indexOf(":") < 0 ? "on" + m : ""),
                    !r)
                ) {
                    s = K.cache;
                    for (l in s) s[l].events && s[l].events[m] && K.event.trigger(n, i, s[l].handle.elem, !0);
                    return;
                }
                if (((n.result = e), n.target || (n.target = r), (i = null != i ? K.makeArray(i) : []), i.unshift(n), (f = K.event.special[m] || {}), f.trigger && f.trigger.apply(r, i) === !1)) return;
                if (((d = [[r, f.bindType || m]]), !o && !f.noBubble && !K.isWindow(r))) {
                    for (g = f.delegateType || m, c = Ae.test(g + m) ? r : r.parentNode, u = r; c; c = c.parentNode) d.push([c, g]), (u = c);
                    u === (r.ownerDocument || I) && d.push([u.defaultView || u.parentWindow || t, g]);
                }
                for (l = 0; l < d.length && !n.isPropagationStopped(); l++)
                    (c = d[l][0]), (n.type = d[l][1]), (p = (K._data(c, "events") || {})[n.type] && K._data(c, "handle")), p && p.apply(c, i), (p = h && c[h]), p && K.acceptData(c) && p.apply && p.apply(c, i) === !1 && n.preventDefault();
                return (
                    (n.type = m),
                    !(
                        o ||
                        n.isDefaultPrevented() ||
                        (f._default && f._default.apply(r.ownerDocument, i) !== !1) ||
                        ("click" === m && K.nodeName(r, "a")) ||
                        !K.acceptData(r) ||
                        !h ||
                        !r[m] ||
                        (("focus" === m || "blur" === m) && 0 === n.target.offsetWidth) ||
                        K.isWindow(r) ||
                        ((u = r[h]), u && (r[h] = null), (K.event.triggered = m), r[m](), (K.event.triggered = e), !u || !(r[h] = u))
                    ),
                    n.result
                );
            }
        },
        dispatch: function (n) {
            n = K.event.fix(n || t.event);
            var i,
                r,
                o,
                s,
                a,
                l,
                c,
                u,
                h,
                f = (K._data(this, "events") || {})[n.type] || [],
                p = f.delegateCount,
                d = Y.call(arguments),
                g = !n.exclusive && !n.namespace,
                m = K.event.special[n.type] || {},
                v = [];
            if (((d[0] = n), (n.delegateTarget = this), !m.preDispatch || m.preDispatch.call(this, n) !== !1)) {
                if (p && (!n.button || "click" !== n.type))
                    for (o = n.target; o != this; o = o.parentNode || this)
                        if (o.disabled !== !0 || "click" !== n.type) {
                            for (a = {}, c = [], i = 0; p > i; i++) (u = f[i]), (h = u.selector), a[h] === e && (a[h] = u.needsContext ? K(h, this).index(o) >= 0 : K.find(h, this, null, [o]).length), a[h] && c.push(u);
                            c.length && v.push({ elem: o, matches: c });
                        }
                for (f.length > p && v.push({ elem: this, matches: f.slice(p) }), i = 0; i < v.length && !n.isPropagationStopped(); i++)
                    for (l = v[i], n.currentTarget = l.elem, r = 0; r < l.matches.length && !n.isImmediatePropagationStopped(); r++)
                        (u = l.matches[r]),
                            (g || (!n.namespace && !u.namespace) || (n.namespace_re && n.namespace_re.test(u.namespace))) &&
                                ((n.data = u.data), (n.handleObj = u), (s = ((K.event.special[u.origType] || {}).handle || u.handler).apply(l.elem, d)), s !== e && ((n.result = s), s === !1 && (n.preventDefault(), n.stopPropagation())));
                return m.postDispatch && m.postDispatch.call(this, n), n.result;
            }
        },
        props: "attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),
        fixHooks: {},
        keyHooks: {
            props: "char charCode key keyCode".split(" "),
            filter: function (t, e) {
                return null == t.which && (t.which = null != e.charCode ? e.charCode : e.keyCode), t;
            },
        },
        mouseHooks: {
            props: "button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
            filter: function (t, n) {
                var i,
                    r,
                    o,
                    s = n.button,
                    a = n.fromElement;
                return (
                    null == t.pageX &&
                        null != n.clientX &&
                        ((i = t.target.ownerDocument || I),
                        (r = i.documentElement),
                        (o = i.body),
                        (t.pageX = n.clientX + ((r && r.scrollLeft) || (o && o.scrollLeft) || 0) - ((r && r.clientLeft) || (o && o.clientLeft) || 0)),
                        (t.pageY = n.clientY + ((r && r.scrollTop) || (o && o.scrollTop) || 0) - ((r && r.clientTop) || (o && o.clientTop) || 0))),
                    !t.relatedTarget && a && (t.relatedTarget = a === t.target ? n.toElement : a),
                    !t.which && s !== e && (t.which = 1 & s ? 1 : 2 & s ? 3 : 4 & s ? 2 : 0),
                    t
                );
            },
        },
        fix: function (t) {
            if (t[K.expando]) return t;
            var e,
                n,
                i = t,
                r = K.event.fixHooks[t.type] || {},
                o = r.props ? this.props.concat(r.props) : this.props;
            for (t = K.Event(i), e = o.length; e; ) (n = o[--e]), (t[n] = i[n]);
            return t.target || (t.target = i.srcElement || I), 3 === t.target.nodeType && (t.target = t.target.parentNode), (t.metaKey = !!t.metaKey), r.filter ? r.filter(t, i) : t;
        },
        special: {
            load: { noBubble: !0 },
            focus: { delegateType: "focusin" },
            blur: { delegateType: "focusout" },
            beforeunload: {
                setup: function (t, e, n) {
                    K.isWindow(this) && (this.onbeforeunload = n);
                },
                teardown: function (t, e) {
                    this.onbeforeunload === e && (this.onbeforeunload = null);
                },
            },
        },
        simulate: function (t, e, n, i) {
            var r = K.extend(new K.Event(), n, { type: t, isSimulated: !0, originalEvent: {} });
            i ? K.event.trigger(r, null, e) : K.event.dispatch.call(e, r), r.isDefaultPrevented() && n.preventDefault();
        },
    }),
        (K.event.handle = K.event.dispatch),
        (K.removeEvent = I.removeEventListener
            ? function (t, e, n) {
                  t.removeEventListener && t.removeEventListener(e, n, !1);
              }
            : function (t, e, n) {
                  var i = "on" + e;
                  t.detachEvent && ("undefined" == typeof t[i] && (t[i] = null), t.detachEvent(i, n));
              }),
        (K.Event = function (t, e) {
            return this instanceof K.Event
                ? (t && t.type ? ((this.originalEvent = t), (this.type = t.type), (this.isDefaultPrevented = t.defaultPrevented || t.returnValue === !1 || (t.getPreventDefault && t.getPreventDefault()) ? s : o)) : (this.type = t),
                  e && K.extend(this, e),
                  (this.timeStamp = (t && t.timeStamp) || K.now()),
                  (this[K.expando] = !0),
                  void 0)
                : new K.Event(t, e);
        }),
        (K.Event.prototype = {
            preventDefault: function () {
                this.isDefaultPrevented = s;
                var t = this.originalEvent;
                t && (t.preventDefault ? t.preventDefault() : (t.returnValue = !1));
            },
            stopPropagation: function () {
                this.isPropagationStopped = s;
                var t = this.originalEvent;
                t && (t.stopPropagation && t.stopPropagation(), (t.cancelBubble = !0));
            },
            stopImmediatePropagation: function () {
                (this.isImmediatePropagationStopped = s), this.stopPropagation();
            },
            isDefaultPrevented: o,
            isPropagationStopped: o,
            isImmediatePropagationStopped: o,
        }),
        K.each({ mouseenter: "mouseover", mouseleave: "mouseout" }, function (t, e) {
            K.event.special[t] = {
                delegateType: e,
                bindType: e,
                handle: function (t) {
                    {
                        var n,
                            i = this,
                            r = t.relatedTarget,
                            o = t.handleObj;
                        o.selector;
                    }
                    return (!r || (r !== i && !K.contains(i, r))) && ((t.type = o.origType), (n = o.handler.apply(this, arguments)), (t.type = e)), n;
                },
            };
        }),
        K.support.submitBubbles ||
            (K.event.special.submit = {
                setup: function () {
                    return K.nodeName(this, "form")
                        ? !1
                        : void K.event.add(this, "click._submit keypress._submit", function (t) {
                              var n = t.target,
                                  i = K.nodeName(n, "input") || K.nodeName(n, "button") ? n.form : e;
                              i &&
                                  !K._data(i, "_submit_attached") &&
                                  (K.event.add(i, "submit._submit", function (t) {
                                      t._submit_bubble = !0;
                                  }),
                                  K._data(i, "_submit_attached", !0));
                          });
                },
                postDispatch: function (t) {
                    t._submit_bubble && (delete t._submit_bubble, this.parentNode && !t.isTrigger && K.event.simulate("submit", this.parentNode, t, !0));
                },
                teardown: function () {
                    return K.nodeName(this, "form") ? !1 : void K.event.remove(this, "._submit");
                },
            }),
        K.support.changeBubbles ||
            (K.event.special.change = {
                setup: function () {
                    return Se.test(this.nodeName)
                        ? (("checkbox" === this.type || "radio" === this.type) &&
                              (K.event.add(this, "propertychange._change", function (t) {
                                  "checked" === t.originalEvent.propertyName && (this._just_changed = !0);
                              }),
                              K.event.add(this, "click._change", function (t) {
                                  this._just_changed && !t.isTrigger && (this._just_changed = !1), K.event.simulate("change", this, t, !0);
                              })),
                          !1)
                        : void K.event.add(this, "beforeactivate._change", function (t) {
                              var e = t.target;
                              Se.test(e.nodeName) &&
                                  !K._data(e, "_change_attached") &&
                                  (K.event.add(e, "change._change", function (t) {
                                      this.parentNode && !t.isSimulated && !t.isTrigger && K.event.simulate("change", this.parentNode, t, !0);
                                  }),
                                  K._data(e, "_change_attached", !0));
                          });
                },
                handle: function (t) {
                    var e = t.target;
                    return this !== e || t.isSimulated || t.isTrigger || ("radio" !== e.type && "checkbox" !== e.type) ? t.handleObj.handler.apply(this, arguments) : void 0;
                },
                teardown: function () {
                    return K.event.remove(this, "._change"), !Se.test(this.nodeName);
                },
            }),
        K.support.focusinBubbles ||
            K.each({ focus: "focusin", blur: "focusout" }, function (t, e) {
                var n = 0,
                    i = function (t) {
                        K.event.simulate(e, t.target, K.event.fix(t), !0);
                    };
                K.event.special[e] = {
                    setup: function () {
                        0 === n++ && I.addEventListener(t, i, !0);
                    },
                    teardown: function () {
                        0 === --n && I.removeEventListener(t, i, !0);
                    },
                };
            }),
        K.fn.extend({
            on: function (t, n, i, r, s) {
                var a, l;
                if ("object" == typeof t) {
                    "string" != typeof n && ((i = i || n), (n = e));
                    for (l in t) this.on(l, n, i, t[l], s);
                    return this;
                }
                if ((null == i && null == r ? ((r = n), (i = n = e)) : null == r && ("string" == typeof n ? ((r = i), (i = e)) : ((r = i), (i = n), (n = e))), r === !1)) r = o;
                else if (!r) return this;
                return (
                    1 === s &&
                        ((a = r),
                        (r = function (t) {
                            return K().off(t), a.apply(this, arguments);
                        }),
                        (r.guid = a.guid || (a.guid = K.guid++))),
                    this.each(function () {
                        K.event.add(this, t, r, i, n);
                    })
                );
            },
            one: function (t, e, n, i) {
                return this.on(t, e, n, i, 1);
            },
            off: function (t, n, i) {
                var r, s;
                if (t && t.preventDefault && t.handleObj) return (r = t.handleObj), K(t.delegateTarget).off(r.namespace ? r.origType + "." + r.namespace : r.origType, r.selector, r.handler), this;
                if ("object" == typeof t) {
                    for (s in t) this.off(s, n, t[s]);
                    return this;
                }
                return (
                    (n === !1 || "function" == typeof n) && ((i = n), (n = e)),
                    i === !1 && (i = o),
                    this.each(function () {
                        K.event.remove(this, t, i, n);
                    })
                );
            },
            bind: function (t, e, n) {
                return this.on(t, null, e, n);
            },
            unbind: function (t, e) {
                return this.off(t, null, e);
            },
            live: function (t, e, n) {
                return K(this.context).on(t, this.selector, e, n), this;
            },
            die: function (t, e) {
                return K(this.context).off(t, this.selector || "**", e), this;
            },
            delegate: function (t, e, n, i) {
                return this.on(e, t, n, i);
            },
            undelegate: function (t, e, n) {
                return 1 === arguments.length ? this.off(t, "**") : this.off(e, t || "**", n);
            },
            trigger: function (t, e) {
                return this.each(function () {
                    K.event.trigger(t, e, this);
                });
            },
            triggerHandler: function (t, e) {
                return this[0] ? K.event.trigger(t, e, this[0], !0) : void 0;
            },
            toggle: function (t) {
                var e = arguments,
                    n = t.guid || K.guid++,
                    i = 0,
                    r = function (n) {
                        var r = (K._data(this, "lastToggle" + t.guid) || 0) % i;
                        return K._data(this, "lastToggle" + t.guid, r + 1), n.preventDefault(), e[r].apply(this, arguments) || !1;
                    };
                for (r.guid = n; i < e.length; ) e[i++].guid = n;
                return this.click(r);
            },
            hover: function (t, e) {
                return this.mouseenter(t).mouseleave(e || t);
            },
        }),
        K.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "), function (
            t,
            e
        ) {
            (K.fn[e] = function (t, n) {
                return null == n && ((n = t), (t = null)), arguments.length > 0 ? this.on(e, null, t, n) : this.trigger(e);
            }),
                Ee.test(e) && (K.event.fixHooks[e] = K.event.keyHooks),
                Le.test(e) && (K.event.fixHooks[e] = K.event.mouseHooks);
        }),
        (function (t, e) {
            function n(t, e, n, i) {
                (n = n || []), (e = e || L);
                var r,
                    o,
                    s,
                    a,
                    l = e.nodeType;
                if (!t || "string" != typeof t) return n;
                if (1 !== l && 9 !== l) return [];
                if (((s = w(e)), !s && !i && (r = ne.exec(t))))
                    if ((a = r[1])) {
                        if (9 === l) {
                            if (((o = e.getElementById(a)), !o || !o.parentNode)) return n;
                            if (o.id === a) return n.push(o), n;
                        } else if (e.ownerDocument && (o = e.ownerDocument.getElementById(a)) && _(e, o) && o.id === a) return n.push(o), n;
                    } else {
                        if (r[2]) return j.apply(n, z.call(e.getElementsByTagName(t), 0)), n;
                        if ((a = r[3]) && fe && e.getElementsByClassName) return j.apply(n, z.call(e.getElementsByClassName(a), 0)), n;
                    }
                return g(t.replace(J, "$1"), e, n, i, s);
            }
            function i(t) {
                return function (e) {
                    var n = e.nodeName.toLowerCase();
                    return "input" === n && e.type === t;
                };
            }
            function r(t) {
                return function (e) {
                    var n = e.nodeName.toLowerCase();
                    return ("input" === n || "button" === n) && e.type === t;
                };
            }
            function o(t) {
                return H(function (e) {
                    return (
                        (e = +e),
                        H(function (n, i) {
                            for (var r, o = t([], n.length, e), s = o.length; s--; ) n[(r = o[s])] && (n[r] = !(i[r] = n[r]));
                        })
                    );
                });
            }
            function s(t, e, n) {
                if (t === e) return n;
                for (var i = t.nextSibling; i; ) {
                    if (i === e) return -1;
                    i = i.nextSibling;
                }
                return 1;
            }
            function a(t, e) {
                var i,
                    r,
                    o,
                    s,
                    a,
                    l,
                    c,
                    u = V[M][t + " "];
                if (u) return e ? 0 : u.slice(0);
                for (a = t, l = [], c = b.preFilter; a; ) {
                    (!i || (r = Z.exec(a))) && (r && (a = a.slice(r[0].length) || a), l.push((o = []))), (i = !1), (r = te.exec(a)) && (o.push((i = new E(r.shift()))), (a = a.slice(i.length)), (i.type = r[0].replace(J, " ")));
                    for (s in b.filter) (r = ae[s].exec(a)) && (!c[s] || (r = c[s](r))) && (o.push((i = new E(r.shift()))), (a = a.slice(i.length)), (i.type = s), (i.matches = r));
                    if (!i) break;
                }
                return e ? a.length : a ? n.error(t) : V(t, l).slice(0);
            }
            function l(t, e, n) {
                var i = e.dir,
                    r = n && "parentNode" === e.dir,
                    o = D++;
                return e.first
                    ? function (e, n, o) {
                          for (; (e = e[i]); ) if (r || 1 === e.nodeType) return t(e, n, o);
                      }
                    : function (e, n, s) {
                          if (s) {
                              for (; (e = e[i]); ) if ((r || 1 === e.nodeType) && t(e, n, s)) return e;
                          } else
                              for (var a, l = P + " " + o + " ", c = l + v; (e = e[i]); )
                                  if (r || 1 === e.nodeType) {
                                      if ((a = e[M]) === c) return e.sizset;
                                      if ("string" == typeof a && 0 === a.indexOf(l)) {
                                          if (e.sizset) return e;
                                      } else {
                                          if (((e[M] = c), t(e, n, s))) return (e.sizset = !0), e;
                                          e.sizset = !1;
                                      }
                                  }
                      };
            }
            function c(t) {
                return t.length > 1
                    ? function (e, n, i) {
                          for (var r = t.length; r--; ) if (!t[r](e, n, i)) return !1;
                          return !0;
                      }
                    : t[0];
            }
            function u(t, e, n, i, r) {
                for (var o, s = [], a = 0, l = t.length, c = null != e; l > a; a++) (o = t[a]) && (!n || n(o, i, r)) && (s.push(o), c && e.push(a));
                return s;
            }
            function h(t, e, n, i, r, o) {
                return (
                    i && !i[M] && (i = h(i)),
                    r && !r[M] && (r = h(r, o)),
                    H(function (o, s, a, l) {
                        var c,
                            h,
                            f,
                            p = [],
                            g = [],
                            m = s.length,
                            v = o || d(e || "*", a.nodeType ? [a] : a, []),
                            y = !t || (!o && e) ? v : u(v, p, t, a, l),
                            b = n ? (r || (o ? t : m || i) ? [] : s) : y;
                        if ((n && n(y, b, a, l), i)) for (c = u(b, g), i(c, [], a, l), h = c.length; h--; ) (f = c[h]) && (b[g[h]] = !(y[g[h]] = f));
                        if (o) {
                            if (r || t) {
                                if (r) {
                                    for (c = [], h = b.length; h--; ) (f = b[h]) && c.push((y[h] = f));
                                    r(null, (b = []), c, l);
                                }
                                for (h = b.length; h--; ) (f = b[h]) && (c = r ? O.call(o, f) : p[h]) > -1 && (o[c] = !(s[c] = f));
                            }
                        } else (b = u(b === s ? b.splice(m, b.length) : b)), r ? r(null, s, b, l) : j.apply(s, b);
                    })
                );
            }
            function f(t) {
                for (
                    var e,
                        n,
                        i,
                        r = t.length,
                        o = b.relative[t[0].type],
                        s = o || b.relative[" "],
                        a = o ? 1 : 0,
                        u = l(
                            function (t) {
                                return t === e;
                            },
                            s,
                            !0
                        ),
                        p = l(
                            function (t) {
                                return O.call(e, t) > -1;
                            },
                            s,
                            !0
                        ),
                        d = [
                            function (t, n, i) {
                                return (!o && (i || n !== $)) || ((e = n).nodeType ? u(t, n, i) : p(t, n, i));
                            },
                        ];
                    r > a;
                    a++
                )
                    if ((n = b.relative[t[a].type])) d = [l(c(d), n)];
                    else {
                        if (((n = b.filter[t[a].type].apply(null, t[a].matches)), n[M])) {
                            for (i = ++a; r > i && !b.relative[t[i].type]; i++);
                            return h(
                                a > 1 && c(d),
                                a > 1 &&
                                    t
                                        .slice(0, a - 1)
                                        .join("")
                                        .replace(J, "$1"),
                                n,
                                i > a && f(t.slice(a, i)),
                                r > i && f((t = t.slice(i))),
                                r > i && t.join("")
                            );
                        }
                        d.push(n);
                    }
                return c(d);
            }
            function p(t, e) {
                var i = e.length > 0,
                    r = t.length > 0,
                    o = function (s, a, l, c, h) {
                        var f,
                            p,
                            d,
                            g = [],
                            m = 0,
                            y = "0",
                            x = s && [],
                            w = null != h,
                            _ = $,
                            k = s || (r && b.find.TAG("*", (h && a.parentNode) || a)),
                            T = (P += null == _ ? 1 : Math.E);
                        for (w && (($ = a !== L && a), (v = o.el)); null != (f = k[y]); y++) {
                            if (r && f) {
                                for (p = 0; (d = t[p]); p++)
                                    if (d(f, a, l)) {
                                        c.push(f);
                                        break;
                                    }
                                w && ((P = T), (v = ++o.el));
                            }
                            i && ((f = !d && f) && m--, s && x.push(f));
                        }
                        if (((m += y), i && y !== m)) {
                            for (p = 0; (d = e[p]); p++) d(x, g, a, l);
                            if (s) {
                                if (m > 0) for (; y--; ) !x[y] && !g[y] && (g[y] = B.call(c));
                                g = u(g);
                            }
                            j.apply(c, g), w && !s && g.length > 0 && m + e.length > 1 && n.uniqueSort(c);
                        }
                        return w && ((P = T), ($ = _)), x;
                    };
                return (o.el = 0), i ? H(o) : o;
            }
            function d(t, e, i) {
                for (var r = 0, o = e.length; o > r; r++) n(t, e[r], i);
                return i;
            }
            function g(t, e, n, i, r) {
                {
                    var o,
                        s,
                        l,
                        c,
                        u,
                        h = a(t);
                    h.length;
                }
                if (!i && 1 === h.length) {
                    if (((s = h[0] = h[0].slice(0)), s.length > 2 && "ID" === (l = s[0]).type && 9 === e.nodeType && !r && b.relative[s[1].type])) {
                        if (((e = b.find.ID(l.matches[0].replace(se, ""), e, r)[0]), !e)) return n;
                        t = t.slice(s.shift().length);
                    }
                    for (o = ae.POS.test(t) ? -1 : s.length - 1; o >= 0 && ((l = s[o]), !b.relative[(c = l.type)]); o--)
                        if ((u = b.find[c]) && (i = u(l.matches[0].replace(se, ""), (ie.test(s[0].type) && e.parentNode) || e, r))) {
                            if ((s.splice(o, 1), (t = i.length && s.join("")), !t)) return j.apply(n, z.call(i, 0)), n;
                            break;
                        }
                }
                return k(t, h)(i, e, r, n, ie.test(t)), n;
            }
            function m() {}
            var v,
                y,
                b,
                x,
                w,
                _,
                k,
                T,
                C,
                $,
                S = !0,
                N = "undefined",
                M = ("sizcache" + Math.random()).replace(".", ""),
                E = String,
                L = t.document,
                A = L.documentElement,
                P = 0,
                D = 0,
                B = [].pop,
                j = [].push,
                z = [].slice,
                O =
                    [].indexOf ||
                    function (t) {
                        for (var e = 0, n = this.length; n > e; e++) if (this[e] === t) return e;
                        return -1;
                    },
                H = function (t, e) {
                    return (t[M] = null == e || e), t;
                },
                F = function () {
                    var t = {},
                        e = [];
                    return H(function (n, i) {
                        return e.push(n) > b.cacheLength && delete t[e.shift()], (t[n + " "] = i);
                    }, t);
                },
                I = F(),
                V = F(),
                R = F(),
                W = "[\\x20\\t\\r\\n\\f]",
                q = "(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+",
                X = q.replace("w", "w#"),
                Y = "([*^$|!~]?=)",
                U = "\\[" + W + "*(" + q + ")" + W + "*(?:" + Y + W + "*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|(" + X + ")|)|)" + W + "*\\]",
                G = ":(" + q + ")(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:" + U + ")|[^:]|\\\\.)*|.*))\\)|)",
                Q = ":(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + W + "*((?:-\\d)?\\d*)" + W + "*\\)|)(?=[^-]|$)",
                J = new RegExp("^" + W + "+|((?:^|[^\\\\])(?:\\\\.)*)" + W + "+$", "g"),
                Z = new RegExp("^" + W + "*," + W + "*"),
                te = new RegExp("^" + W + "*([\\x20\\t\\r\\n\\f>+~])" + W + "*"),
                ee = new RegExp(G),
                ne = /^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,
                ie = /[\x20\t\r\n\f]*[+~]/,
                re = /h\d/i,
                oe = /input|select|textarea|button/i,
                se = /\\(?!\\)/g,
                ae = {
                    ID: new RegExp("^#(" + q + ")"),
                    CLASS: new RegExp("^\\.(" + q + ")"),
                    NAME: new RegExp("^\\[name=['\"]?(" + q + ")['\"]?\\]"),
                    TAG: new RegExp("^(" + q.replace("w", "w*") + ")"),
                    ATTR: new RegExp("^" + U),
                    PSEUDO: new RegExp("^" + G),
                    POS: new RegExp(Q, "i"),
                    CHILD: new RegExp("^:(only|nth|first|last)-child(?:\\(" + W + "*(even|odd|(([+-]|)(\\d*)n|)" + W + "*(?:([+-]|)" + W + "*(\\d+)|))" + W + "*\\)|)", "i"),
                    needsContext: new RegExp("^" + W + "*[>+~]|" + Q, "i"),
                },
                le = function (t) {
                    var e = L.createElement("div");
                    try {
                        return t(e);
                    } catch (n) {
                        return !1;
                    } finally {
                        e = null;
                    }
                },
                ce = le(function (t) {
                    return t.appendChild(L.createComment("")), !t.getElementsByTagName("*").length;
                }),
                ue = le(function (t) {
                    return (t.innerHTML = "<a href='#'></a>"), t.firstChild && typeof t.firstChild.getAttribute !== N && "#" === t.firstChild.getAttribute("href");
                }),
                he = le(function (t) {
                    t.innerHTML = "<select></select>";
                    var e = typeof t.lastChild.getAttribute("multiple");
                    return "boolean" !== e && "string" !== e;
                }),
                fe = le(function (t) {
                    return (
                        (t.innerHTML = "<div class='hidden e'></div><div class='hidden'></div>"),
                        t.getElementsByClassName && t.getElementsByClassName("e").length ? ((t.lastChild.className = "e"), 2 === t.getElementsByClassName("e").length) : !1
                    );
                }),
                pe = le(function (t) {
                    (t.id = M + 0), (t.innerHTML = "<a name='" + M + "'></a><div name='" + M + "'></div>"), A.insertBefore(t, A.firstChild);
                    var e = L.getElementsByName && L.getElementsByName(M).length === 2 + L.getElementsByName(M + 0).length;
                    return (y = !L.getElementById(M)), A.removeChild(t), e;
                });
            try {
                z.call(A.childNodes, 0)[0].nodeType;
            } catch (de) {
                z = function (t) {
                    for (var e, n = []; (e = this[t]); t++) n.push(e);
                    return n;
                };
            }
            (n.matches = function (t, e) {
                return n(t, null, null, e);
            }),
                (n.matchesSelector = function (t, e) {
                    return n(e, null, null, [t]).length > 0;
                }),
                (x = n.getText = function (t) {
                    var e,
                        n = "",
                        i = 0,
                        r = t.nodeType;
                    if (r) {
                        if (1 === r || 9 === r || 11 === r) {
                            if ("string" == typeof t.textContent) return t.textContent;
                            for (t = t.firstChild; t; t = t.nextSibling) n += x(t);
                        } else if (3 === r || 4 === r) return t.nodeValue;
                    } else for (; (e = t[i]); i++) n += x(e);
                    return n;
                }),
                (w = n.isXML = function (t) {
                    var e = t && (t.ownerDocument || t).documentElement;
                    return e ? "HTML" !== e.nodeName : !1;
                }),
                (_ = n.contains = A.contains
                    ? function (t, e) {
                          var n = 9 === t.nodeType ? t.documentElement : t,
                              i = e && e.parentNode;
                          return t === i || !!(i && 1 === i.nodeType && n.contains && n.contains(i));
                      }
                    : A.compareDocumentPosition
                    ? function (t, e) {
                          return e && !!(16 & t.compareDocumentPosition(e));
                      }
                    : function (t, e) {
                          for (; (e = e.parentNode); ) if (e === t) return !0;
                          return !1;
                      }),
                (n.attr = function (t, e) {
                    var n,
                        i = w(t);
                    return i || (e = e.toLowerCase()), (n = b.attrHandle[e]) ? n(t) : i || he ? t.getAttribute(e) : ((n = t.getAttributeNode(e)), n ? ("boolean" == typeof t[e] ? (t[e] ? e : null) : n.specified ? n.value : null) : null);
                }),
                (b = n.selectors = {
                    cacheLength: 50,
                    createPseudo: H,
                    match: ae,
                    attrHandle: ue
                        ? {}
                        : {
                              href: function (t) {
                                  return t.getAttribute("href", 2);
                              },
                              type: function (t) {
                                  return t.getAttribute("type");
                              },
                          },
                    find: {
                        ID: y
                            ? function (t, e, n) {
                                  if (typeof e.getElementById !== N && !n) {
                                      var i = e.getElementById(t);
                                      return i && i.parentNode ? [i] : [];
                                  }
                              }
                            : function (t, n, i) {
                                  if (typeof n.getElementById !== N && !i) {
                                      var r = n.getElementById(t);
                                      return r ? (r.id === t || (typeof r.getAttributeNode !== N && r.getAttributeNode("id").value === t) ? [r] : e) : [];
                                  }
                              },
                        TAG: ce
                            ? function (t, e) {
                                  return typeof e.getElementsByTagName !== N ? e.getElementsByTagName(t) : void 0;
                              }
                            : function (t, e) {
                                  var n = e.getElementsByTagName(t);
                                  if ("*" === t) {
                                      for (var i, r = [], o = 0; (i = n[o]); o++) 1 === i.nodeType && r.push(i);
                                      return r;
                                  }
                                  return n;
                              },
                        NAME:
                            pe &&
                            function (t, e) {
                                return typeof e.getElementsByName !== N ? e.getElementsByName(name) : void 0;
                            },
                        CLASS:
                            fe &&
                            function (t, e, n) {
                                return typeof e.getElementsByClassName === N || n ? void 0 : e.getElementsByClassName(t);
                            },
                    },
                    relative: { ">": { dir: "parentNode", first: !0 }, " ": { dir: "parentNode" }, "+": { dir: "previousSibling", first: !0 }, "~": { dir: "previousSibling" } },
                    preFilter: {
                        ATTR: function (t) {
                            return (t[1] = t[1].replace(se, "")), (t[3] = (t[4] || t[5] || "").replace(se, "")), "~=" === t[2] && (t[3] = " " + t[3] + " "), t.slice(0, 4);
                        },
                        CHILD: function (t) {
                            return (
                                (t[1] = t[1].toLowerCase()),
                                "nth" === t[1] ? (t[2] || n.error(t[0]), (t[3] = +(t[3] ? t[4] + (t[5] || 1) : 2 * ("even" === t[2] || "odd" === t[2]))), (t[4] = +(t[6] + t[7] || "odd" === t[2]))) : t[2] && n.error(t[0]),
                                t
                            );
                        },
                        PSEUDO: function (t) {
                            var e, n;
                            return ae.CHILD.test(t[0])
                                ? null
                                : (t[3] ? (t[2] = t[3]) : (e = t[4]) && (ee.test(e) && (n = a(e, !0)) && (n = e.indexOf(")", e.length - n) - e.length) && ((e = e.slice(0, n)), (t[0] = t[0].slice(0, n))), (t[2] = e)), t.slice(0, 3));
                        },
                    },
                    filter: {
                        ID: y
                            ? function (t) {
                                  return (
                                      (t = t.replace(se, "")),
                                      function (e) {
                                          return e.getAttribute("id") === t;
                                      }
                                  );
                              }
                            : function (t) {
                                  return (
                                      (t = t.replace(se, "")),
                                      function (e) {
                                          var n = typeof e.getAttributeNode !== N && e.getAttributeNode("id");
                                          return n && n.value === t;
                                      }
                                  );
                              },
                        TAG: function (t) {
                            return "*" === t
                                ? function () {
                                      return !0;
                                  }
                                : ((t = t.replace(se, "").toLowerCase()),
                                  function (e) {
                                      return e.nodeName && e.nodeName.toLowerCase() === t;
                                  });
                        },
                        CLASS: function (t) {
                            var e = I[M][t + " "];
                            return (
                                e ||
                                ((e = new RegExp("(^|" + W + ")" + t + "(" + W + "|$)")) &&
                                    I(t, function (t) {
                                        return e.test(t.className || (typeof t.getAttribute !== N && t.getAttribute("class")) || "");
                                    }))
                            );
                        },
                        ATTR: function (t, e, i) {
                            return function (r) {
                                var o = n.attr(r, t);
                                return null == o
                                    ? "!=" === e
                                    : e
                                    ? ((o += ""),
                                      "=" === e
                                          ? o === i
                                          : "!=" === e
                                          ? o !== i
                                          : "^=" === e
                                          ? i && 0 === o.indexOf(i)
                                          : "*=" === e
                                          ? i && o.indexOf(i) > -1
                                          : "$=" === e
                                          ? i && o.substr(o.length - i.length) === i
                                          : "~=" === e
                                          ? (" " + o + " ").indexOf(i) > -1
                                          : "|=" === e
                                          ? o === i || o.substr(0, i.length + 1) === i + "-"
                                          : !1)
                                    : !0;
                            };
                        },
                        CHILD: function (t, e, n, i) {
                            return "nth" === t
                                ? function (t) {
                                      var e,
                                          r,
                                          o = t.parentNode;
                                      if (1 === n && 0 === i) return !0;
                                      if (o) for (r = 0, e = o.firstChild; e && (1 !== e.nodeType || (r++, t !== e)); e = e.nextSibling);
                                      return (r -= i), r === n || (r % n === 0 && r / n >= 0);
                                  }
                                : function (e) {
                                      var n = e;
                                      switch (t) {
                                          case "only":
                                          case "first":
                                              for (; (n = n.previousSibling); ) if (1 === n.nodeType) return !1;
                                              if ("first" === t) return !0;
                                              n = e;
                                          case "last":
                                              for (; (n = n.nextSibling); ) if (1 === n.nodeType) return !1;
                                              return !0;
                                      }
                                  };
                        },
                        PSEUDO: function (t, e) {
                            var i,
                                r = b.pseudos[t] || b.setFilters[t.toLowerCase()] || n.error("unsupported pseudo: " + t);
                            return r[M]
                                ? r(e)
                                : r.length > 1
                                ? ((i = [t, t, "", e]),
                                  b.setFilters.hasOwnProperty(t.toLowerCase())
                                      ? H(function (t, n) {
                                            for (var i, o = r(t, e), s = o.length; s--; ) (i = O.call(t, o[s])), (t[i] = !(n[i] = o[s]));
                                        })
                                      : function (t) {
                                            return r(t, 0, i);
                                        })
                                : r;
                        },
                    },
                    pseudos: {
                        not: H(function (t) {
                            var e = [],
                                n = [],
                                i = k(t.replace(J, "$1"));
                            return i[M]
                                ? H(function (t, e, n, r) {
                                      for (var o, s = i(t, null, r, []), a = t.length; a--; ) (o = s[a]) && (t[a] = !(e[a] = o));
                                  })
                                : function (t, r, o) {
                                      return (e[0] = t), i(e, null, o, n), !n.pop();
                                  };
                        }),
                        has: H(function (t) {
                            return function (e) {
                                return n(t, e).length > 0;
                            };
                        }),
                        contains: H(function (t) {
                            return function (e) {
                                return (e.textContent || e.innerText || x(e)).indexOf(t) > -1;
                            };
                        }),
                        enabled: function (t) {
                            return t.disabled === !1;
                        },
                        disabled: function (t) {
                            return t.disabled === !0;
                        },
                        checked: function (t) {
                            var e = t.nodeName.toLowerCase();
                            return ("input" === e && !!t.checked) || ("option" === e && !!t.selected);
                        },
                        selected: function (t) {
                            return t.parentNode && t.parentNode.selectedIndex, t.selected === !0;
                        },
                        parent: function (t) {
                            return !b.pseudos.empty(t);
                        },
                        empty: function (t) {
                            var e;
                            for (t = t.firstChild; t; ) {
                                if (t.nodeName > "@" || 3 === (e = t.nodeType) || 4 === e) return !1;
                                t = t.nextSibling;
                            }
                            return !0;
                        },
                        header: function (t) {
                            return re.test(t.nodeName);
                        },
                        text: function (t) {
                            var e, n;
                            return "input" === t.nodeName.toLowerCase() && "text" === (e = t.type) && (null == (n = t.getAttribute("type")) || n.toLowerCase() === e);
                        },
                        radio: i("radio"),
                        checkbox: i("checkbox"),
                        file: i("file"),
                        password: i("password"),
                        image: i("image"),
                        submit: r("submit"),
                        reset: r("reset"),
                        button: function (t) {
                            var e = t.nodeName.toLowerCase();
                            return ("input" === e && "button" === t.type) || "button" === e;
                        },
                        input: function (t) {
                            return oe.test(t.nodeName);
                        },
                        focus: function (t) {
                            var e = t.ownerDocument;
                            return t === e.activeElement && (!e.hasFocus || e.hasFocus()) && !!(t.type || t.href || ~t.tabIndex);
                        },
                        active: function (t) {
                            return t === t.ownerDocument.activeElement;
                        },
                        first: o(function () {
                            return [0];
                        }),
                        last: o(function (t, e) {
                            return [e - 1];
                        }),
                        eq: o(function (t, e, n) {
                            return [0 > n ? n + e : n];
                        }),
                        even: o(function (t, e) {
                            for (var n = 0; e > n; n += 2) t.push(n);
                            return t;
                        }),
                        odd: o(function (t, e) {
                            for (var n = 1; e > n; n += 2) t.push(n);
                            return t;
                        }),
                        lt: o(function (t, e, n) {
                            for (var i = 0 > n ? n + e : n; --i >= 0; ) t.push(i);
                            return t;
                        }),
                        gt: o(function (t, e, n) {
                            for (var i = 0 > n ? n + e : n; ++i < e; ) t.push(i);
                            return t;
                        }),
                    },
                }),
                (T = A.compareDocumentPosition
                    ? function (t, e) {
                          return t === e ? ((C = !0), 0) : (t.compareDocumentPosition && e.compareDocumentPosition ? 4 & t.compareDocumentPosition(e) : t.compareDocumentPosition) ? -1 : 1;
                      }
                    : function (t, e) {
                          if (t === e) return (C = !0), 0;
                          if (t.sourceIndex && e.sourceIndex) return t.sourceIndex - e.sourceIndex;
                          var n,
                              i,
                              r = [],
                              o = [],
                              a = t.parentNode,
                              l = e.parentNode,
                              c = a;
                          if (a === l) return s(t, e);
                          if (!a) return -1;
                          if (!l) return 1;
                          for (; c; ) r.unshift(c), (c = c.parentNode);
                          for (c = l; c; ) o.unshift(c), (c = c.parentNode);
                          (n = r.length), (i = o.length);
                          for (var u = 0; n > u && i > u; u++) if (r[u] !== o[u]) return s(r[u], o[u]);
                          return u === n ? s(t, o[u], -1) : s(r[u], e, 1);
                      }),
                [0, 0].sort(T),
                (S = !C),
                (n.uniqueSort = function (t) {
                    var e,
                        n = [],
                        i = 1,
                        r = 0;
                    if (((C = S), t.sort(T), C)) {
                        for (; (e = t[i]); i++) e === t[i - 1] && (r = n.push(i));
                        for (; r--; ) t.splice(n[r], 1);
                    }
                    return t;
                }),
                (n.error = function (t) {
                    throw new Error("Syntax error, unrecognized expression: " + t);
                }),
                (k = n.compile = function (t, e) {
                    var n,
                        i = [],
                        r = [],
                        o = R[M][t + " "];
                    if (!o) {
                        for (e || (e = a(t)), n = e.length; n--; ) (o = f(e[n])), o[M] ? i.push(o) : r.push(o);
                        o = R(t, p(r, i));
                    }
                    return o;
                }),
                L.querySelectorAll &&
                    (function () {
                        var t,
                            e = g,
                            i = /'|\\/g,
                            r = /\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,
                            o = [":focus"],
                            s = [":active"],
                            l = A.matchesSelector || A.mozMatchesSelector || A.webkitMatchesSelector || A.oMatchesSelector || A.msMatchesSelector;
                        le(function (t) {
                            (t.innerHTML = "<select><option selected=''></option></select>"),
                                t.querySelectorAll("[selected]").length || o.push("\\[" + W + "*(?:checked|disabled|ismap|multiple|readonly|selected|value)"),
                                t.querySelectorAll(":checked").length || o.push(":checked");
                        }),
                            le(function (t) {
                                (t.innerHTML = "<p test=''></p>"),
                                    t.querySelectorAll("[test^='']").length && o.push("[*^$]=" + W + "*(?:\"\"|'')"),
                                    (t.innerHTML = "<input type='hidden'/>"),
                                    t.querySelectorAll(":enabled").length || o.push(":enabled", ":disabled");
                            }),
                            (o = new RegExp(o.join("|"))),
                            (g = function (t, n, r, s, l) {
                                if (!s && !l && !o.test(t)) {
                                    var c,
                                        u,
                                        h = !0,
                                        f = M,
                                        p = n,
                                        d = 9 === n.nodeType && t;
                                    if (1 === n.nodeType && "object" !== n.nodeName.toLowerCase()) {
                                        for (c = a(t), (h = n.getAttribute("id")) ? (f = h.replace(i, "\\$&")) : n.setAttribute("id", f), f = "[id='" + f + "'] ", u = c.length; u--; ) c[u] = f + c[u].join("");
                                        (p = (ie.test(t) && n.parentNode) || n), (d = c.join(","));
                                    }
                                    if (d)
                                        try {
                                            return j.apply(r, z.call(p.querySelectorAll(d), 0)), r;
                                        } catch (g) {
                                        } finally {
                                            h || n.removeAttribute("id");
                                        }
                                }
                                return e(t, n, r, s, l);
                            }),
                            l &&
                                (le(function (e) {
                                    t = l.call(e, "div");
                                    try {
                                        l.call(e, "[test!='']:sizzle"), s.push("!=", G);
                                    } catch (n) {}
                                }),
                                (s = new RegExp(s.join("|"))),
                                (n.matchesSelector = function (e, i) {
                                    if (((i = i.replace(r, "='$1']")), !w(e) && !s.test(i) && !o.test(i)))
                                        try {
                                            var a = l.call(e, i);
                                            if (a || t || (e.document && 11 !== e.document.nodeType)) return a;
                                        } catch (c) {}
                                    return n(i, null, null, [e]).length > 0;
                                }));
                    })(),
                (b.pseudos.nth = b.pseudos.eq),
                (b.filters = m.prototype = b.pseudos),
                (b.setFilters = new m()),
                (n.attr = K.attr),
                (K.find = n),
                (K.expr = n.selectors),
                (K.expr[":"] = K.expr.pseudos),
                (K.unique = n.uniqueSort),
                (K.text = n.getText),
                (K.isXMLDoc = n.isXML),
                (K.contains = n.contains);
        })(t);
    var De = /Until$/,
        Be = /^(?:parents|prev(?:Until|All))/,
        je = /^.[^:#\[\.,]*$/,
        ze = K.expr.match.needsContext,
        Oe = { children: !0, contents: !0, next: !0, prev: !0 };
    K.fn.extend({
        find: function (t) {
            var e,
                n,
                i,
                r,
                o,
                s,
                a = this;
            if ("string" != typeof t)
                return K(t).filter(function () {
                    for (e = 0, n = a.length; n > e; e++) if (K.contains(a[e], this)) return !0;
                });
            for (s = this.pushStack("", "find", t), e = 0, n = this.length; n > e; e++)
                if (((i = s.length), K.find(t, this[e], s), e > 0))
                    for (r = i; r < s.length; r++)
                        for (o = 0; i > o; o++)
                            if (s[o] === s[r]) {
                                s.splice(r--, 1);
                                break;
                            }
            return s;
        },
        has: function (t) {
            var e,
                n = K(t, this),
                i = n.length;
            return this.filter(function () {
                for (e = 0; i > e; e++) if (K.contains(this, n[e])) return !0;
            });
        },
        not: function (t) {
            return this.pushStack(c(this, t, !1), "not", t);
        },
        filter: function (t) {
            return this.pushStack(c(this, t, !0), "filter", t);
        },
        is: function (t) {
            return !!t && ("string" == typeof t ? (ze.test(t) ? K(t, this.context).index(this[0]) >= 0 : K.filter(t, this).length > 0) : this.filter(t).length > 0);
        },
        closest: function (t, e) {
            for (var n, i = 0, r = this.length, o = [], s = ze.test(t) || "string" != typeof t ? K(t, e || this.context) : 0; r > i; i++)
                for (n = this[i]; n && n.ownerDocument && n !== e && 11 !== n.nodeType; ) {
                    if (s ? s.index(n) > -1 : K.find.matchesSelector(n, t)) {
                        o.push(n);
                        break;
                    }
                    n = n.parentNode;
                }
            return (o = o.length > 1 ? K.unique(o) : o), this.pushStack(o, "closest", t);
        },
        index: function (t) {
            return t ? ("string" == typeof t ? K.inArray(this[0], K(t)) : K.inArray(t.jquery ? t[0] : t, this)) : this[0] && this[0].parentNode ? this.prevAll().length : -1;
        },
        add: function (t, e) {
            var n = "string" == typeof t ? K(t, e) : K.makeArray(t && t.nodeType ? [t] : t),
                i = K.merge(this.get(), n);
            return this.pushStack(a(n[0]) || a(i[0]) ? i : K.unique(i));
        },
        addBack: function (t) {
            return this.add(null == t ? this.prevObject : this.prevObject.filter(t));
        },
    }),
        (K.fn.andSelf = K.fn.addBack),
        K.each(
            {
                parent: function (t) {
                    var e = t.parentNode;
                    return e && 11 !== e.nodeType ? e : null;
                },
                parents: function (t) {
                    return K.dir(t, "parentNode");
                },
                parentsUntil: function (t, e, n) {
                    return K.dir(t, "parentNode", n);
                },
                next: function (t) {
                    return l(t, "nextSibling");
                },
                prev: function (t) {
                    return l(t, "previousSibling");
                },
                nextAll: function (t) {
                    return K.dir(t, "nextSibling");
                },
                prevAll: function (t) {
                    return K.dir(t, "previousSibling");
                },
                nextUntil: function (t, e, n) {
                    return K.dir(t, "nextSibling", n);
                },
                prevUntil: function (t, e, n) {
                    return K.dir(t, "previousSibling", n);
                },
                siblings: function (t) {
                    return K.sibling((t.parentNode || {}).firstChild, t);
                },
                children: function (t) {
                    return K.sibling(t.firstChild);
                },
                contents: function (t) {
                    return K.nodeName(t, "iframe") ? t.contentDocument || t.contentWindow.document : K.merge([], t.childNodes);
                },
            },
            function (t, e) {
                K.fn[t] = function (n, i) {
                    var r = K.map(this, e, n);
                    return (
                        De.test(t) || (i = n),
                        i && "string" == typeof i && (r = K.filter(i, r)),
                        (r = this.length > 1 && !Oe[t] ? K.unique(r) : r),
                        this.length > 1 && Be.test(t) && (r = r.reverse()),
                        this.pushStack(r, t, Y.call(arguments).join(","))
                    );
                };
            }
        ),
        K.extend({
            filter: function (t, e, n) {
                return n && (t = ":not(" + t + ")"), 1 === e.length ? (K.find.matchesSelector(e[0], t) ? [e[0]] : []) : K.find.matches(t, e);
            },
            dir: function (t, n, i) {
                for (var r = [], o = t[n]; o && 9 !== o.nodeType && (i === e || 1 !== o.nodeType || !K(o).is(i)); ) 1 === o.nodeType && r.push(o), (o = o[n]);
                return r;
            },
            sibling: function (t, e) {
                for (var n = []; t; t = t.nextSibling) 1 === t.nodeType && t !== e && n.push(t);
                return n;
            },
        });
    var He = "abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",
        Fe = / jQuery\d+="(?:null|\d+)"/g,
        Ie = /^\s+/,
        Ve = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,
        Re = /<([\w:]+)/,
        We = /<tbody/i,
        qe = /<|&#?\w+;/,
        Xe = /<(?:script|style|link)/i,
        Ye = /<(?:script|object|embed|option|style)/i,
        Ue = new RegExp("<(?:" + He + ")[\\s/>]", "i"),
        Ge = /^(?:checkbox|radio)$/,
        Qe = /checked\s*(?:[^=]|=\s*.checked.)/i,
        Je = /\/(java|ecma)script/i,
        Ke = /^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{2}>\s*$/g,
        Ze = {
            option: [1, "<select multiple='multiple'>", "</select>"],
            legend: [1, "<fieldset>", "</fieldset>"],
            thead: [1, "<table>", "</table>"],
            tr: [2, "<table><tbody>", "</tbody></table>"],
            td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
            col: [2, "<table><tbody></tbody><colgroup>", "</colgroup></table>"],
            area: [1, "<map>", "</map>"],
            _default: [0, "", ""],
        },
        tn = u(I),
        en = tn.appendChild(I.createElement("div"));
    (Ze.optgroup = Ze.option),
        (Ze.tbody = Ze.tfoot = Ze.colgroup = Ze.caption = Ze.thead),
        (Ze.th = Ze.td),
        K.support.htmlSerialize || (Ze._default = [1, "X<div>", "</div>"]),
        K.fn.extend({
            text: function (t) {
                return K.access(
                    this,
                    function (t) {
                        return t === e ? K.text(this) : this.empty().append(((this[0] && this[0].ownerDocument) || I).createTextNode(t));
                    },
                    null,
                    t,
                    arguments.length
                );
            },
            wrapAll: function (t) {
                if (K.isFunction(t))
                    return this.each(function (e) {
                        K(this).wrapAll(t.call(this, e));
                    });
                if (this[0]) {
                    var e = K(t, this[0].ownerDocument).eq(0).clone(!0);
                    this[0].parentNode && e.insertBefore(this[0]),
                        e
                            .map(function () {
                                for (var t = this; t.firstChild && 1 === t.firstChild.nodeType; ) t = t.firstChild;
                                return t;
                            })
                            .append(this);
                }
                return this;
            },
            wrapInner: function (t) {
                return this.each(
                    K.isFunction(t)
                        ? function (e) {
                              K(this).wrapInner(t.call(this, e));
                          }
                        : function () {
                              var e = K(this),
                                  n = e.contents();
                              n.length ? n.wrapAll(t) : e.append(t);
                          }
                );
            },
            wrap: function (t) {
                var e = K.isFunction(t);
                return this.each(function (n) {
                    K(this).wrapAll(e ? t.call(this, n) : t);
                });
            },
            unwrap: function () {
                return this.parent()
                    .each(function () {
                        K.nodeName(this, "body") || K(this).replaceWith(this.childNodes);
                    })
                    .end();
            },
            append: function () {
                return this.domManip(arguments, !0, function (t) {
                    (1 === this.nodeType || 11 === this.nodeType) && this.appendChild(t);
                });
            },
            prepend: function () {
                return this.domManip(arguments, !0, function (t) {
                    (1 === this.nodeType || 11 === this.nodeType) && this.insertBefore(t, this.firstChild);
                });
            },
            before: function () {
                if (!a(this[0]))
                    return this.domManip(arguments, !1, function (t) {
                        this.parentNode.insertBefore(t, this);
                    });
                if (arguments.length) {
                    var t = K.clean(arguments);
                    return this.pushStack(K.merge(t, this), "before", this.selector);
                }
            },
            after: function () {
                if (!a(this[0]))
                    return this.domManip(arguments, !1, function (t) {
                        this.parentNode.insertBefore(t, this.nextSibling);
                    });
                if (arguments.length) {
                    var t = K.clean(arguments);
                    return this.pushStack(K.merge(this, t), "after", this.selector);
                }
            },
            remove: function (t, e) {
                for (var n, i = 0; null != (n = this[i]); i++) (!t || K.filter(t, [n]).length) && (!e && 1 === n.nodeType && (K.cleanData(n.getElementsByTagName("*")), K.cleanData([n])), n.parentNode && n.parentNode.removeChild(n));
                return this;
            },
            empty: function () {
                for (var t, e = 0; null != (t = this[e]); e++) for (1 === t.nodeType && K.cleanData(t.getElementsByTagName("*")); t.firstChild; ) t.removeChild(t.firstChild);
                return this;
            },
            clone: function (t, e) {
                return (
                    (t = null == t ? !1 : t),
                    (e = null == e ? t : e),
                    this.map(function () {
                        return K.clone(this, t, e);
                    })
                );
            },
            html: function (t) {
                return K.access(
                    this,
                    function (t) {
                        var n = this[0] || {},
                            i = 0,
                            r = this.length;
                        if (t === e) return 1 === n.nodeType ? n.innerHTML.replace(Fe, "") : e;
                        if (!("string" != typeof t || Xe.test(t) || (!K.support.htmlSerialize && Ue.test(t)) || (!K.support.leadingWhitespace && Ie.test(t)) || Ze[(Re.exec(t) || ["", ""])[1].toLowerCase()])) {
                            t = t.replace(Ve, "<$1></$2>");
                            try {
                                for (; r > i; i++) (n = this[i] || {}), 1 === n.nodeType && (K.cleanData(n.getElementsByTagName("*")), (n.innerHTML = t));
                                n = 0;
                            } catch (o) {}
                        }
                        n && this.empty().append(t);
                    },
                    null,
                    t,
                    arguments.length
                );
            },
            replaceWith: function (t) {
                return a(this[0])
                    ? this.length
                        ? this.pushStack(K(K.isFunction(t) ? t() : t), "replaceWith", t)
                        : this
                    : K.isFunction(t)
                    ? this.each(function (e) {
                          var n = K(this),
                              i = n.html();
                          n.replaceWith(t.call(this, e, i));
                      })
                    : ("string" != typeof t && (t = K(t).detach()),
                      this.each(function () {
                          var e = this.nextSibling,
                              n = this.parentNode;
                          K(this).remove(), e ? K(e).before(t) : K(n).append(t);
                      }));
            },
            detach: function (t) {
                return this.remove(t, !0);
            },
            domManip: function (t, n, i) {
                t = [].concat.apply([], t);
                var r,
                    o,
                    s,
                    a,
                    l = 0,
                    c = t[0],
                    u = [],
                    f = this.length;
                if (!K.support.checkClone && f > 1 && "string" == typeof c && Qe.test(c))
                    return this.each(function () {
                        K(this).domManip(t, n, i);
                    });
                if (K.isFunction(c))
                    return this.each(function (r) {
                        var o = K(this);
                        (t[0] = c.call(this, r, n ? o.html() : e)), o.domManip(t, n, i);
                    });
                if (this[0]) {
                    if (((r = K.buildFragment(t, this, u)), (s = r.fragment), (o = s.firstChild), 1 === s.childNodes.length && (s = o), o))
                        for (n = n && K.nodeName(o, "tr"), a = r.cacheable || f - 1; f > l; l++) i.call(n && K.nodeName(this[l], "table") ? h(this[l], "tbody") : this[l], l === a ? s : K.clone(s, !0, !0));
                    (s = o = null),
                        u.length &&
                            K.each(u, function (t, e) {
                                e.src
                                    ? K.ajax
                                        ? K.ajax({ url: e.src, type: "GET", dataType: "script", async: !1, global: !1, throws: !0 })
                                        : K.error("no ajax")
                                    : K.globalEval((e.text || e.textContent || e.innerHTML || "").replace(Ke, "")),
                                    e.parentNode && e.parentNode.removeChild(e);
                            });
                }
                return this;
            },
        }),
        (K.buildFragment = function (t, n, i) {
            var r,
                o,
                s,
                a = t[0];
            return (
                (n = n || I),
                (n = (!n.nodeType && n[0]) || n),
                (n = n.ownerDocument || n),
                1 === t.length &&
                    "string" == typeof a &&
                    a.length < 512 &&
                    n === I &&
                    "<" === a.charAt(0) &&
                    !Ye.test(a) &&
                    (K.support.checkClone || !Qe.test(a)) &&
                    (K.support.html5Clone || !Ue.test(a)) &&
                    ((o = !0), (r = K.fragments[a]), (s = r !== e)),
                r || ((r = n.createDocumentFragment()), K.clean(t, n, r, i), o && (K.fragments[a] = s && r)),
                { fragment: r, cacheable: o }
            );
        }),
        (K.fragments = {}),
        K.each({ appendTo: "append", prependTo: "prepend", insertBefore: "before", insertAfter: "after", replaceAll: "replaceWith" }, function (t, e) {
            K.fn[t] = function (n) {
                var i,
                    r = 0,
                    o = [],
                    s = K(n),
                    a = s.length,
                    l = 1 === this.length && this[0].parentNode;
                if ((null == l || (l && 11 === l.nodeType && 1 === l.childNodes.length)) && 1 === a) return s[e](this[0]), this;
                for (; a > r; r++) (i = (r > 0 ? this.clone(!0) : this).get()), K(s[r])[e](i), (o = o.concat(i));
                return this.pushStack(o, t, s.selector);
            };
        }),
        K.extend({
            clone: function (t, e, n) {
                var i, r, o, s;
                if (
                    (K.support.html5Clone || K.isXMLDoc(t) || !Ue.test("<" + t.nodeName + ">") ? (s = t.cloneNode(!0)) : ((en.innerHTML = t.outerHTML), en.removeChild((s = en.firstChild))),
                    !((K.support.noCloneEvent && K.support.noCloneChecked) || (1 !== t.nodeType && 11 !== t.nodeType) || K.isXMLDoc(t)))
                )
                    for (p(t, s), i = d(t), r = d(s), o = 0; i[o]; ++o) r[o] && p(i[o], r[o]);
                if (e && (f(t, s), n)) for (i = d(t), r = d(s), o = 0; i[o]; ++o) f(i[o], r[o]);
                return (i = r = null), s;
            },
            clean: function (t, e, n, i) {
                var r,
                    o,
                    s,
                    a,
                    l,
                    c,
                    h,
                    f,
                    p,
                    d,
                    m,
                    v = e === I && tn,
                    y = [];
                for ((e && "undefined" != typeof e.createDocumentFragment) || (e = I), r = 0; null != (s = t[r]); r++)
                    if (("number" == typeof s && (s += ""), s)) {
                        if ("string" == typeof s)
                            if (qe.test(s)) {
                                for (
                                    v = v || u(e),
                                        h = e.createElement("div"),
                                        v.appendChild(h),
                                        s = s.replace(Ve, "<$1></$2>"),
                                        a = (Re.exec(s) || ["", ""])[1].toLowerCase(),
                                        l = Ze[a] || Ze._default,
                                        c = l[0],
                                        h.innerHTML = l[1] + s + l[2];
                                    c--;

                                )
                                    h = h.lastChild;
                                if (!K.support.tbody)
                                    for (f = We.test(s), p = "table" !== a || f ? ("<table>" !== l[1] || f ? [] : h.childNodes) : h.firstChild && h.firstChild.childNodes, o = p.length - 1; o >= 0; --o)
                                        K.nodeName(p[o], "tbody") && !p[o].childNodes.length && p[o].parentNode.removeChild(p[o]);
                                !K.support.leadingWhitespace && Ie.test(s) && h.insertBefore(e.createTextNode(Ie.exec(s)[0]), h.firstChild), (s = h.childNodes), h.parentNode.removeChild(h);
                            } else s = e.createTextNode(s);
                        s.nodeType ? y.push(s) : K.merge(y, s);
                    }
                if ((h && (s = h = v = null), !K.support.appendChecked)) for (r = 0; null != (s = y[r]); r++) K.nodeName(s, "input") ? g(s) : "undefined" != typeof s.getElementsByTagName && K.grep(s.getElementsByTagName("input"), g);
                if (n)
                    for (
                        d = function (t) {
                            return !t.type || Je.test(t.type) ? (i ? i.push(t.parentNode ? t.parentNode.removeChild(t) : t) : n.appendChild(t)) : void 0;
                        },
                            r = 0;
                        null != (s = y[r]);
                        r++
                    )
                        (K.nodeName(s, "script") && d(s)) ||
                            (n.appendChild(s), "undefined" != typeof s.getElementsByTagName && ((m = K.grep(K.merge([], s.getElementsByTagName("script")), d)), y.splice.apply(y, [r + 1, 0].concat(m)), (r += m.length)));
                return y;
            },
            cleanData: function (t, e) {
                for (var n, i, r, o, s = 0, a = K.expando, l = K.cache, c = K.support.deleteExpando, u = K.event.special; null != (r = t[s]); s++)
                    if ((e || K.acceptData(r)) && ((i = r[a]), (n = i && l[i]))) {
                        if (n.events) for (o in n.events) u[o] ? K.event.remove(r, o) : K.removeEvent(r, o, n.handle);
                        l[i] && (delete l[i], c ? delete r[a] : r.removeAttribute ? r.removeAttribute(a) : (r[a] = null), K.deletedIds.push(i));
                    }
            },
        }),
        (function () {
            var t, e;
            (K.uaMatch = function (t) {
                t = t.toLowerCase();
                var e =
                    /(chrome)[ \/]([\w.]+)/.exec(t) ||
                    /(webkit)[ \/]([\w.]+)/.exec(t) ||
                    /(opera)(?:.*version|)[ \/]([\w.]+)/.exec(t) ||
                    /(msie) ([\w.]+)/.exec(t) ||
                    (t.indexOf("compatible") < 0 && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(t)) ||
                    [];
                return { browser: e[1] || "", version: e[2] || "0" };
            }),
                (t = K.uaMatch(R.userAgent)),
                (e = {}),
                t.browser && ((e[t.browser] = !0), (e.version = t.version)),
                e.chrome ? (e.webkit = !0) : e.webkit && (e.safari = !0),
                (K.browser = e),
                (K.sub = function () {
                    function t(e, n) {
                        return new t.fn.init(e, n);
                    }
                    K.extend(!0, t, this),
                        (t.superclass = this),
                        (t.fn = t.prototype = this()),
                        (t.fn.constructor = t),
                        (t.sub = this.sub),
                        (t.fn.init = function (n, i) {
                            return i && i instanceof K && !(i instanceof t) && (i = t(i)), K.fn.init.call(this, n, i, e);
                        }),
                        (t.fn.init.prototype = t.fn);
                    var e = t(I);
                    return t;
                });
        })();
    var nn,
        rn,
        on,
        sn = /alpha\([^)]*\)/i,
        an = /opacity=([^)]*)/,
        ln = /^(top|right|bottom|left)$/,
        cn = /^(none|table(?!-c[ea]).+)/,
        un = /^margin/,
        hn = new RegExp("^(" + Z + ")(.*)$", "i"),
        fn = new RegExp("^(" + Z + ")(?!px)[a-z%]+$", "i"),
        pn = new RegExp("^([-+])=(" + Z + ")", "i"),
        dn = { BODY: "block" },
        gn = { position: "absolute", visibility: "hidden", display: "block" },
        mn = { letterSpacing: 0, fontWeight: 400 },
        vn = ["Top", "Right", "Bottom", "Left"],
        yn = ["Webkit", "O", "Moz", "ms"],
        bn = K.fn.toggle;
    K.fn.extend({
        css: function (t, n) {
            return K.access(
                this,
                function (t, n, i) {
                    return i !== e ? K.style(t, n, i) : K.css(t, n);
                },
                t,
                n,
                arguments.length > 1
            );
        },
        show: function () {
            return y(this, !0);
        },
        hide: function () {
            return y(this);
        },
        toggle: function (t, e) {
            var n = "boolean" == typeof t;
            return K.isFunction(t) && K.isFunction(e)
                ? bn.apply(this, arguments)
                : this.each(function () {
                      (n ? t : v(this)) ? K(this).show() : K(this).hide();
                  });
        },
    }),
        K.extend({
            cssHooks: {
                opacity: {
                    get: function (t, e) {
                        if (e) {
                            var n = nn(t, "opacity");
                            return "" === n ? "1" : n;
                        }
                    },
                },
            },
            cssNumber: { fillOpacity: !0, fontWeight: !0, lineHeight: !0, opacity: !0, orphans: !0, widows: !0, zIndex: !0, zoom: !0 },
            cssProps: { float: K.support.cssFloat ? "cssFloat" : "styleFloat" },
            style: function (t, n, i, r) {
                if (t && 3 !== t.nodeType && 8 !== t.nodeType && t.style) {
                    var o,
                        s,
                        a,
                        l = K.camelCase(n),
                        c = t.style;
                    if (((n = K.cssProps[l] || (K.cssProps[l] = m(c, l))), (a = K.cssHooks[n] || K.cssHooks[l]), i === e)) return a && "get" in a && (o = a.get(t, !1, r)) !== e ? o : c[n];
                    if (
                        ((s = typeof i),
                        "string" === s && (o = pn.exec(i)) && ((i = (o[1] + 1) * o[2] + parseFloat(K.css(t, n))), (s = "number")),
                        !(null == i || ("number" === s && isNaN(i)) || ("number" === s && !K.cssNumber[l] && (i += "px"), a && "set" in a && (i = a.set(t, i, r)) === e)))
                    )
                        try {
                            c[n] = i;
                        } catch (u) {}
                }
            },
            css: function (t, n, i, r) {
                var o,
                    s,
                    a,
                    l = K.camelCase(n);
                return (
                    (n = K.cssProps[l] || (K.cssProps[l] = m(t.style, l))),
                    (a = K.cssHooks[n] || K.cssHooks[l]),
                    a && "get" in a && (o = a.get(t, !0, r)),
                    o === e && (o = nn(t, n)),
                    "normal" === o && n in mn && (o = mn[n]),
                    i || r !== e ? ((s = parseFloat(o)), i || K.isNumeric(s) ? s || 0 : o) : o
                );
            },
            swap: function (t, e, n) {
                var i,
                    r,
                    o = {};
                for (r in e) (o[r] = t.style[r]), (t.style[r] = e[r]);
                i = n.call(t);
                for (r in e) t.style[r] = o[r];
                return i;
            },
        }),
        t.getComputedStyle
            ? (nn = function (e, n) {
                  var i,
                      r,
                      o,
                      s,
                      a = t.getComputedStyle(e, null),
                      l = e.style;
                  return (
                      a &&
                          ((i = a.getPropertyValue(n) || a[n]),
                          "" === i && !K.contains(e.ownerDocument, e) && (i = K.style(e, n)),
                          fn.test(i) && un.test(n) && ((r = l.width), (o = l.minWidth), (s = l.maxWidth), (l.minWidth = l.maxWidth = l.width = i), (i = a.width), (l.width = r), (l.minWidth = o), (l.maxWidth = s))),
                      i
                  );
              })
            : I.documentElement.currentStyle &&
              (nn = function (t, e) {
                  var n,
                      i,
                      r = t.currentStyle && t.currentStyle[e],
                      o = t.style;
                  return (
                      null == r && o && o[e] && (r = o[e]),
                      fn.test(r) &&
                          !ln.test(e) &&
                          ((n = o.left),
                          (i = t.runtimeStyle && t.runtimeStyle.left),
                          i && (t.runtimeStyle.left = t.currentStyle.left),
                          (o.left = "fontSize" === e ? "1em" : r),
                          (r = o.pixelLeft + "px"),
                          (o.left = n),
                          i && (t.runtimeStyle.left = i)),
                      "" === r ? "auto" : r
                  );
              }),
        K.each(["height", "width"], function (t, e) {
            K.cssHooks[e] = {
                get: function (t, n, i) {
                    return n
                        ? 0 === t.offsetWidth && cn.test(nn(t, "display"))
                            ? K.swap(t, gn, function () {
                                  return w(t, e, i);
                              })
                            : w(t, e, i)
                        : void 0;
                },
                set: function (t, n, i) {
                    return b(t, n, i ? x(t, e, i, K.support.boxSizing && "border-box" === K.css(t, "boxSizing")) : 0);
                },
            };
        }),
        K.support.opacity ||
            (K.cssHooks.opacity = {
                get: function (t, e) {
                    return an.test((e && t.currentStyle ? t.currentStyle.filter : t.style.filter) || "") ? 0.01 * parseFloat(RegExp.$1) + "" : e ? "1" : "";
                },
                set: function (t, e) {
                    var n = t.style,
                        i = t.currentStyle,
                        r = K.isNumeric(e) ? "alpha(opacity=" + 100 * e + ")" : "",
                        o = (i && i.filter) || n.filter || "";
                    (n.zoom = 1), (e >= 1 && "" === K.trim(o.replace(sn, "")) && n.removeAttribute && (n.removeAttribute("filter"), i && !i.filter)) || (n.filter = sn.test(o) ? o.replace(sn, r) : o + " " + r);
                },
            }),
        K(function () {
            K.support.reliableMarginRight ||
                (K.cssHooks.marginRight = {
                    get: function (t, e) {
                        return K.swap(t, { display: "inline-block" }, function () {
                            return e ? nn(t, "marginRight") : void 0;
                        });
                    },
                }),
                !K.support.pixelPosition &&
                    K.fn.position &&
                    K.each(["top", "left"], function (t, e) {
                        K.cssHooks[e] = {
                            get: function (t, n) {
                                if (n) {
                                    var i = nn(t, e);
                                    return fn.test(i) ? K(t).position()[e] + "px" : i;
                                }
                            },
                        };
                    });
        }),
        K.expr &&
            K.expr.filters &&
            ((K.expr.filters.hidden = function (t) {
                return (0 === t.offsetWidth && 0 === t.offsetHeight) || (!K.support.reliableHiddenOffsets && "none" === ((t.style && t.style.display) || nn(t, "display")));
            }),
            (K.expr.filters.visible = function (t) {
                return !K.expr.filters.hidden(t);
            })),
        K.each({ margin: "", padding: "", border: "Width" }, function (t, e) {
            (K.cssHooks[t + e] = {
                expand: function (n) {
                    var i,
                        r = "string" == typeof n ? n.split(" ") : [n],
                        o = {};
                    for (i = 0; 4 > i; i++) o[t + vn[i] + e] = r[i] || r[i - 2] || r[0];
                    return o;
                },
            }),
                un.test(t) || (K.cssHooks[t + e].set = b);
        });
    var xn = /%20/g,
        wn = /\[\]$/,
        _n = /\r?\n/g,
        kn = /^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
        Tn = /^(?:select|textarea)/i;
    K.fn.extend({
        serialize: function () {
            return K.param(this.serializeArray());
        },
        serializeArray: function () {
            return this.map(function () {
                return this.elements ? K.makeArray(this.elements) : this;
            })
                .filter(function () {
                    return this.name && !this.disabled && (this.checked || Tn.test(this.nodeName) || kn.test(this.type));
                })
                .map(function (t, e) {
                    var n = K(this).val();
                    return null == n
                        ? null
                        : K.isArray(n)
                        ? K.map(n, function (t) {
                              return { name: e.name, value: t.replace(_n, "\r\n") };
                          })
                        : { name: e.name, value: n.replace(_n, "\r\n") };
                })
                .get();
        },
    }),
        (K.param = function (t, n) {
            var i,
                r = [],
                o = function (t, e) {
                    (e = K.isFunction(e) ? e() : null == e ? "" : e), (r[r.length] = encodeURIComponent(t) + "=" + encodeURIComponent(e));
                };
            if ((n === e && (n = K.ajaxSettings && K.ajaxSettings.traditional), K.isArray(t) || (t.jquery && !K.isPlainObject(t))))
                K.each(t, function () {
                    o(this.name, this.value);
                });
            else for (i in t) k(i, t[i], n, o);
            return r.join("&").replace(xn, "+");
        });
    var Cn,
        $n,
        Sn = /#.*$/,
        Nn = /^(.*?):[ \t]*([^\r\n]*)\r?$/gm,
        Mn = /^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/,
        En = /^(?:GET|HEAD)$/,
        Ln = /^\/\//,
        An = /\?/,
        Pn = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
        Dn = /([?&])_=[^&]*/,
        Bn = /^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,
        jn = K.fn.load,
        zn = {},
        On = {},
        Hn = ["*/"] + ["*"];
    try {
        $n = V.href;
    } catch (Fn) {
        ($n = I.createElement("a")), ($n.href = ""), ($n = $n.href);
    }
    (Cn = Bn.exec($n.toLowerCase()) || []),
        (K.fn.load = function (t, n, i) {
            if ("string" != typeof t && jn) return jn.apply(this, arguments);
            if (!this.length) return this;
            var r,
                o,
                s,
                a = this,
                l = t.indexOf(" ");
            return (
                l >= 0 && ((r = t.slice(l, t.length)), (t = t.slice(0, l))),
                K.isFunction(n) ? ((i = n), (n = e)) : n && "object" == typeof n && (o = "POST"),
                K.ajax({
                    url: t,
                    type: o,
                    dataType: "html",
                    data: n,
                    complete: function (t, e) {
                        i && a.each(i, s || [t.responseText, e, t]);
                    },
                }).done(function (t) {
                    (s = arguments), a.html(r ? K("<div>").append(t.replace(Pn, "")).find(r) : t);
                }),
                this
            );
        }),
        K.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "), function (t, e) {
            K.fn[e] = function (t) {
                return this.on(e, t);
            };
        }),
        K.each(["get", "post"], function (t, n) {
            K[n] = function (t, i, r, o) {
                return K.isFunction(i) && ((o = o || r), (r = i), (i = e)), K.ajax({ type: n, url: t, data: i, success: r, dataType: o });
            };
        }),
        K.extend({
            getScript: function (t, n) {
                return K.get(t, e, n, "script");
            },
            getJSON: function (t, e, n) {
                return K.get(t, e, n, "json");
            },
            ajaxSetup: function (t, e) {
                return e ? $(t, K.ajaxSettings) : ((e = t), (t = K.ajaxSettings)), $(t, e), t;
            },
            ajaxSettings: {
                url: $n,
                isLocal: Mn.test(Cn[1]),
                global: !0,
                type: "GET",
                contentType: "application/x-www-form-urlencoded; charset=UTF-8",
                processData: !0,
                async: !0,
                accepts: { xml: "application/xml, text/xml", html: "text/html", text: "text/plain", json: "application/json, text/javascript", "*": Hn },
                contents: { xml: /xml/, html: /html/, json: /json/ },
                responseFields: { xml: "responseXML", text: "responseText" },
                converters: { "* text": t.String, "text html": !0, "text json": K.parseJSON, "text xml": K.parseXML },
                flatOptions: { context: !0, url: !0 },
            },
            ajaxPrefilter: T(zn),
            ajaxTransport: T(On),
            ajax: function (t, n) {
                function i(t, n, i, s) {
                    var c,
                        h,
                        y,
                        b,
                        w,
                        k = n;
                    2 !== x &&
                        ((x = 2),
                        l && clearTimeout(l),
                        (a = e),
                        (o = s || ""),
                        (_.readyState = t > 0 ? 4 : 0),
                        i && (b = S(f, _, i)),
                        (t >= 200 && 300 > t) || 304 === t
                            ? (f.ifModified && ((w = _.getResponseHeader("Last-Modified")), w && (K.lastModified[r] = w), (w = _.getResponseHeader("Etag")), w && (K.etag[r] = w)),
                              304 === t ? ((k = "notmodified"), (c = !0)) : ((c = N(f, b)), (k = c.state), (h = c.data), (y = c.error), (c = !y)))
                            : ((y = k), (!k || t) && ((k = "error"), 0 > t && (t = 0))),
                        (_.status = t),
                        (_.statusText = (n || k) + ""),
                        c ? g.resolveWith(p, [h, k, _]) : g.rejectWith(p, [_, k, y]),
                        _.statusCode(v),
                        (v = e),
                        u && d.trigger("ajax" + (c ? "Success" : "Error"), [_, f, c ? h : y]),
                        m.fireWith(p, [_, k]),
                        u && (d.trigger("ajaxComplete", [_, f]), --K.active || K.event.trigger("ajaxStop")));
                }
                "object" == typeof t && ((n = t), (t = e)), (n = n || {});
                var r,
                    o,
                    s,
                    a,
                    l,
                    c,
                    u,
                    h,
                    f = K.ajaxSetup({}, n),
                    p = f.context || f,
                    d = p !== f && (p.nodeType || p instanceof K) ? K(p) : K.event,
                    g = K.Deferred(),
                    m = K.Callbacks("once memory"),
                    v = f.statusCode || {},
                    y = {},
                    b = {},
                    x = 0,
                    w = "canceled",
                    _ = {
                        readyState: 0,
                        setRequestHeader: function (t, e) {
                            if (!x) {
                                var n = t.toLowerCase();
                                (t = b[n] = b[n] || t), (y[t] = e);
                            }
                            return this;
                        },
                        getAllResponseHeaders: function () {
                            return 2 === x ? o : null;
                        },
                        getResponseHeader: function (t) {
                            var n;
                            if (2 === x) {
                                if (!s) for (s = {}; (n = Nn.exec(o)); ) s[n[1].toLowerCase()] = n[2];
                                n = s[t.toLowerCase()];
                            }
                            return n === e ? null : n;
                        },
                        overrideMimeType: function (t) {
                            return x || (f.mimeType = t), this;
                        },
                        abort: function (t) {
                            return (t = t || w), a && a.abort(t), i(0, t), this;
                        },
                    };
                if (
                    (g.promise(_),
                    (_.success = _.done),
                    (_.error = _.fail),
                    (_.complete = m.add),
                    (_.statusCode = function (t) {
                        if (t) {
                            var e;
                            if (2 > x) for (e in t) v[e] = [v[e], t[e]];
                            else (e = t[_.status]), _.always(e);
                        }
                        return this;
                    }),
                    (f.url = ((t || f.url) + "").replace(Sn, "").replace(Ln, Cn[1] + "//")),
                    (f.dataTypes = K.trim(f.dataType || "*")
                        .toLowerCase()
                        .split(ee)),
                    null == f.crossDomain && ((c = Bn.exec(f.url.toLowerCase())), (f.crossDomain = !(!c || (c[1] === Cn[1] && c[2] === Cn[2] && (c[3] || ("http:" === c[1] ? 80 : 443)) == (Cn[3] || ("http:" === Cn[1] ? 80 : 443)))))),
                    f.data && f.processData && "string" != typeof f.data && (f.data = K.param(f.data, f.traditional)),
                    C(zn, f, n, _),
                    2 === x)
                )
                    return _;
                if (
                    ((u = f.global),
                    (f.type = f.type.toUpperCase()),
                    (f.hasContent = !En.test(f.type)),
                    u && 0 === K.active++ && K.event.trigger("ajaxStart"),
                    !f.hasContent && (f.data && ((f.url += (An.test(f.url) ? "&" : "?") + f.data), delete f.data), (r = f.url), f.cache === !1))
                ) {
                    var k = K.now(),
                        T = f.url.replace(Dn, "$1_=" + k);
                    f.url = T + (T === f.url ? (An.test(f.url) ? "&" : "?") + "_=" + k : "");
                }
                ((f.data && f.hasContent && f.contentType !== !1) || n.contentType) && _.setRequestHeader("Content-Type", f.contentType),
                    f.ifModified && ((r = r || f.url), K.lastModified[r] && _.setRequestHeader("If-Modified-Since", K.lastModified[r]), K.etag[r] && _.setRequestHeader("If-None-Match", K.etag[r])),
                    _.setRequestHeader("Accept", f.dataTypes[0] && f.accepts[f.dataTypes[0]] ? f.accepts[f.dataTypes[0]] + ("*" !== f.dataTypes[0] ? ", " + Hn + "; q=0.01" : "") : f.accepts["*"]);
                for (h in f.headers) _.setRequestHeader(h, f.headers[h]);
                if (!f.beforeSend || (f.beforeSend.call(p, _, f) !== !1 && 2 !== x)) {
                    w = "abort";
                    for (h in { success: 1, error: 1, complete: 1 }) _[h](f[h]);
                    if ((a = C(On, f, n, _))) {
                        (_.readyState = 1),
                            u && d.trigger("ajaxSend", [_, f]),
                            f.async &&
                                f.timeout > 0 &&
                                (l = setTimeout(function () {
                                    _.abort("timeout");
                                }, f.timeout));
                        try {
                            (x = 1), a.send(y, i);
                        } catch ($) {
                            if (!(2 > x)) throw $;
                            i(-1, $);
                        }
                    } else i(-1, "No Transport");
                    return _;
                }
                return _.abort();
            },
            active: 0,
            lastModified: {},
            etag: {},
        });
    var In = [],
        Vn = /\?/,
        Rn = /(=)\?(?=&|$)|\?\?/,
        Wn = K.now();
    K.ajaxSetup({
        jsonp: "callback",
        jsonpCallback: function () {
            var t = In.pop() || K.expando + "_" + Wn++;
            return (this[t] = !0), t;
        },
    }),
        K.ajaxPrefilter("json jsonp", function (n, i, r) {
            var o,
                s,
                a,
                l = n.data,
                c = n.url,
                u = n.jsonp !== !1,
                h = u && Rn.test(c),
                f = u && !h && "string" == typeof l && !(n.contentType || "").indexOf("application/x-www-form-urlencoded") && Rn.test(l);
            return "jsonp" === n.dataTypes[0] || h || f
                ? ((o = n.jsonpCallback = K.isFunction(n.jsonpCallback) ? n.jsonpCallback() : n.jsonpCallback),
                  (s = t[o]),
                  h ? (n.url = c.replace(Rn, "$1" + o)) : f ? (n.data = l.replace(Rn, "$1" + o)) : u && (n.url += (Vn.test(c) ? "&" : "?") + n.jsonp + "=" + o),
                  (n.converters["script json"] = function () {
                      return a || K.error(o + " was not called"), a[0];
                  }),
                  (n.dataTypes[0] = "json"),
                  (t[o] = function () {
                      a = arguments;
                  }),
                  r.always(function () {
                      (t[o] = s), n[o] && ((n.jsonpCallback = i.jsonpCallback), In.push(o)), a && K.isFunction(s) && s(a[0]), (a = s = e);
                  }),
                  "script")
                : void 0;
        }),
        K.ajaxSetup({
            accepts: { script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript" },
            contents: { script: /javascript|ecmascript/ },
            converters: {
                "text script": function (t) {
                    return K.globalEval(t), t;
                },
            },
        }),
        K.ajaxPrefilter("script", function (t) {
            t.cache === e && (t.cache = !1), t.crossDomain && ((t.type = "GET"), (t.global = !1));
        }),
        K.ajaxTransport("script", function (t) {
            if (t.crossDomain) {
                var n,
                    i = I.head || I.getElementsByTagName("head")[0] || I.documentElement;
                return {
                    send: function (r, o) {
                        (n = I.createElement("script")),
                            (n.async = "async"),
                            t.scriptCharset && (n.charset = t.scriptCharset),
                            (n.src = t.url),
                            (n.onload = n.onreadystatechange = function (t, r) {
                                (r || !n.readyState || /loaded|complete/.test(n.readyState)) && ((n.onload = n.onreadystatechange = null), i && n.parentNode && i.removeChild(n), (n = e), r || o(200, "success"));
                            }),
                            i.insertBefore(n, i.firstChild);
                    },
                    abort: function () {
                        n && n.onload(0, 1);
                    },
                };
            }
        });
    var qn,
        Xn = t.ActiveXObject
            ? function () {
                  for (var t in qn) qn[t](0, 1);
              }
            : !1,
        Yn = 0;
    (K.ajaxSettings.xhr = t.ActiveXObject
        ? function () {
              return (!this.isLocal && M()) || E();
          }
        : M),
        (function (t) {
            K.extend(K.support, { ajax: !!t, cors: !!t && "withCredentials" in t });
        })(K.ajaxSettings.xhr()),
        K.support.ajax &&
            K.ajaxTransport(function (n) {
                if (!n.crossDomain || K.support.cors) {
                    var i;
                    return {
                        send: function (r, o) {
                            var s,
                                a,
                                l = n.xhr();
                            if ((n.username ? l.open(n.type, n.url, n.async, n.username, n.password) : l.open(n.type, n.url, n.async), n.xhrFields)) for (a in n.xhrFields) l[a] = n.xhrFields[a];
                            n.mimeType && l.overrideMimeType && l.overrideMimeType(n.mimeType), !n.crossDomain && !r["X-Requested-With"] && (r["X-Requested-With"] = "XMLHttpRequest");
                            try {
                                for (a in r) l.setRequestHeader(a, r[a]);
                            } catch (c) {}
                            l.send((n.hasContent && n.data) || null),
                                (i = function (t, r) {
                                    var a, c, u, h, f;
                                    try {
                                        if (i && (r || 4 === l.readyState))
                                            if (((i = e), s && ((l.onreadystatechange = K.noop), Xn && delete qn[s]), r)) 4 !== l.readyState && l.abort();
                                            else {
                                                (a = l.status), (u = l.getAllResponseHeaders()), (h = {}), (f = l.responseXML), f && f.documentElement && (h.xml = f);
                                                try {
                                                    h.text = l.responseText;
                                                } catch (p) {}
                                                try {
                                                    c = l.statusText;
                                                } catch (p) {
                                                    c = "";
                                                }
                                                a || !n.isLocal || n.crossDomain ? 1223 === a && (a = 204) : (a = h.text ? 200 : 404);
                                            }
                                    } catch (d) {
                                        r || o(-1, d);
                                    }
                                    h && o(a, c, h, u);
                                }),
                                n.async ? (4 === l.readyState ? setTimeout(i, 0) : ((s = ++Yn), Xn && (qn || ((qn = {}), K(t).unload(Xn)), (qn[s] = i)), (l.onreadystatechange = i))) : i();
                        },
                        abort: function () {
                            i && i(0, 1);
                        },
                    };
                }
            });
    var Un,
        Gn,
        Qn = /^(?:toggle|show|hide)$/,
        Jn = new RegExp("^(?:([-+])=|)(" + Z + ")([a-z%]*)$", "i"),
        Kn = /queueHooks$/,
        Zn = [B],
        ti = {
            "*": [
                function (t, e) {
                    var n,
                        i,
                        r = this.createTween(t, e),
                        o = Jn.exec(e),
                        s = r.cur(),
                        a = +s || 0,
                        l = 1,
                        c = 20;
                    if (o) {
                        if (((n = +o[2]), (i = o[3] || (K.cssNumber[t] ? "" : "px")), "px" !== i && a)) {
                            a = K.css(r.elem, t, !0) || n || 1;
                            do (l = l || ".5"), (a /= l), K.style(r.elem, t, a + i);
                            while (l !== (l = r.cur() / s) && 1 !== l && --c);
                        }
                        (r.unit = i), (r.start = a), (r.end = o[1] ? a + (o[1] + 1) * n : n);
                    }
                    return r;
                },
            ],
        };
    (K.Animation = K.extend(P, {
        tweener: function (t, e) {
            K.isFunction(t) ? ((e = t), (t = ["*"])) : (t = t.split(" "));
            for (var n, i = 0, r = t.length; r > i; i++) (n = t[i]), (ti[n] = ti[n] || []), ti[n].unshift(e);
        },
        prefilter: function (t, e) {
            e ? Zn.unshift(t) : Zn.push(t);
        },
    })),
        (K.Tween = j),
        (j.prototype = {
            constructor: j,
            init: function (t, e, n, i, r, o) {
                (this.elem = t), (this.prop = n), (this.easing = r || "swing"), (this.options = e), (this.start = this.now = this.cur()), (this.end = i), (this.unit = o || (K.cssNumber[n] ? "" : "px"));
            },
            cur: function () {
                var t = j.propHooks[this.prop];
                return t && t.get ? t.get(this) : j.propHooks._default.get(this);
            },
            run: function (t) {
                var e,
                    n = j.propHooks[this.prop];
                return (
                    (this.pos = e = this.options.duration ? K.easing[this.easing](t, this.options.duration * t, 0, 1, this.options.duration) : t),
                    (this.now = (this.end - this.start) * e + this.start),
                    this.options.step && this.options.step.call(this.elem, this.now, this),
                    n && n.set ? n.set(this) : j.propHooks._default.set(this),
                    this
                );
            },
        }),
        (j.prototype.init.prototype = j.prototype),
        (j.propHooks = {
            _default: {
                get: function (t) {
                    var e;
                    return null == t.elem[t.prop] || (t.elem.style && null != t.elem.style[t.prop]) ? ((e = K.css(t.elem, t.prop, !1, "")), e && "auto" !== e ? e : 0) : t.elem[t.prop];
                },
                set: function (t) {
                    K.fx.step[t.prop] ? K.fx.step[t.prop](t) : t.elem.style && (null != t.elem.style[K.cssProps[t.prop]] || K.cssHooks[t.prop]) ? K.style(t.elem, t.prop, t.now + t.unit) : (t.elem[t.prop] = t.now);
                },
            },
        }),
        (j.propHooks.scrollTop = j.propHooks.scrollLeft = {
            set: function (t) {
                t.elem.nodeType && t.elem.parentNode && (t.elem[t.prop] = t.now);
            },
        }),
        K.each(["toggle", "show", "hide"], function (t, e) {
            var n = K.fn[e];
            K.fn[e] = function (i, r, o) {
                return null == i || "boolean" == typeof i || (!t && K.isFunction(i) && K.isFunction(r)) ? n.apply(this, arguments) : this.animate(z(e, !0), i, r, o);
            };
        }),
        K.fn.extend({
            fadeTo: function (t, e, n, i) {
                return this.filter(v).css("opacity", 0).show().end().animate({ opacity: e }, t, n, i);
            },
            animate: function (t, e, n, i) {
                var r = K.isEmptyObject(t),
                    o = K.speed(e, n, i),
                    s = function () {
                        var e = P(this, K.extend({}, t), o);
                        r && e.stop(!0);
                    };
                return r || o.queue === !1 ? this.each(s) : this.queue(o.queue, s);
            },
            stop: function (t, n, i) {
                var r = function (t) {
                    var e = t.stop;
                    delete t.stop, e(i);
                };
                return (
                    "string" != typeof t && ((i = n), (n = t), (t = e)),
                    n && t !== !1 && this.queue(t || "fx", []),
                    this.each(function () {
                        var e = !0,
                            n = null != t && t + "queueHooks",
                            o = K.timers,
                            s = K._data(this);
                        if (n) s[n] && s[n].stop && r(s[n]);
                        else for (n in s) s[n] && s[n].stop && Kn.test(n) && r(s[n]);
                        for (n = o.length; n--; ) o[n].elem === this && (null == t || o[n].queue === t) && (o[n].anim.stop(i), (e = !1), o.splice(n, 1));
                        (e || !i) && K.dequeue(this, t);
                    })
                );
            },
        }),
        K.each({ slideDown: z("show"), slideUp: z("hide"), slideToggle: z("toggle"), fadeIn: { opacity: "show" }, fadeOut: { opacity: "hide" }, fadeToggle: { opacity: "toggle" } }, function (t, e) {
            K.fn[t] = function (t, n, i) {
                return this.animate(e, t, n, i);
            };
        }),
        (K.speed = function (t, e, n) {
            var i = t && "object" == typeof t ? K.extend({}, t) : { complete: n || (!n && e) || (K.isFunction(t) && t), duration: t, easing: (n && e) || (e && !K.isFunction(e) && e) };
            return (
                (i.duration = K.fx.off ? 0 : "number" == typeof i.duration ? i.duration : i.duration in K.fx.speeds ? K.fx.speeds[i.duration] : K.fx.speeds._default),
                (null == i.queue || i.queue === !0) && (i.queue = "fx"),
                (i.old = i.complete),
                (i.complete = function () {
                    K.isFunction(i.old) && i.old.call(this), i.queue && K.dequeue(this, i.queue);
                }),
                i
            );
        }),
        (K.easing = {
            linear: function (t) {
                return t;
            },
            swing: function (t) {
                return 0.5 - Math.cos(t * Math.PI) / 2;
            },
        }),
        (K.timers = []),
        (K.fx = j.prototype.init),
        (K.fx.tick = function () {
            var t,
                n = K.timers,
                i = 0;
            for (Un = K.now(); i < n.length; i++) (t = n[i]), !t() && n[i] === t && n.splice(i--, 1);
            n.length || K.fx.stop(), (Un = e);
        }),
        (K.fx.timer = function (t) {
            t() && K.timers.push(t) && !Gn && (Gn = setInterval(K.fx.tick, K.fx.interval));
        }),
        (K.fx.interval = 13),
        (K.fx.stop = function () {
            clearInterval(Gn), (Gn = null);
        }),
        (K.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
        (K.fx.step = {}),
        K.expr &&
            K.expr.filters &&
            (K.expr.filters.animated = function (t) {
                return K.grep(K.timers, function (e) {
                    return t === e.elem;
                }).length;
            });
    var ei = /^(?:body|html)$/i;
    (K.fn.offset = function (t) {
        if (arguments.length)
            return t === e
                ? this
                : this.each(function (e) {
                      K.offset.setOffset(this, t, e);
                  });
        var n,
            i,
            r,
            o,
            s,
            a,
            l,
            c = { top: 0, left: 0 },
            u = this[0],
            h = u && u.ownerDocument;
        if (h)
            return (i = h.body) === u
                ? K.offset.bodyOffset(u)
                : ((n = h.documentElement),
                  K.contains(n, u)
                      ? ("undefined" != typeof u.getBoundingClientRect && (c = u.getBoundingClientRect()),
                        (r = O(h)),
                        (o = n.clientTop || i.clientTop || 0),
                        (s = n.clientLeft || i.clientLeft || 0),
                        (a = r.pageYOffset || n.scrollTop),
                        (l = r.pageXOffset || n.scrollLeft),
                        { top: c.top + a - o, left: c.left + l - s })
                      : c);
    }),
        (K.offset = {
            bodyOffset: function (t) {
                var e = t.offsetTop,
                    n = t.offsetLeft;
                return K.support.doesNotIncludeMarginInBodyOffset && ((e += parseFloat(K.css(t, "marginTop")) || 0), (n += parseFloat(K.css(t, "marginLeft")) || 0)), { top: e, left: n };
            },
            setOffset: function (t, e, n) {
                var i = K.css(t, "position");
                "static" === i && (t.style.position = "relative");
                var r,
                    o,
                    s = K(t),
                    a = s.offset(),
                    l = K.css(t, "top"),
                    c = K.css(t, "left"),
                    u = ("absolute" === i || "fixed" === i) && K.inArray("auto", [l, c]) > -1,
                    h = {},
                    f = {};
                u ? ((f = s.position()), (r = f.top), (o = f.left)) : ((r = parseFloat(l) || 0), (o = parseFloat(c) || 0)),
                    K.isFunction(e) && (e = e.call(t, n, a)),
                    null != e.top && (h.top = e.top - a.top + r),
                    null != e.left && (h.left = e.left - a.left + o),
                    "using" in e ? e.using.call(t, h) : s.css(h);
            },
        }),
        K.fn.extend({
            position: function () {
                if (this[0]) {
                    var t = this[0],
                        e = this.offsetParent(),
                        n = this.offset(),
                        i = ei.test(e[0].nodeName) ? { top: 0, left: 0 } : e.offset();
                    return (
                        (n.top -= parseFloat(K.css(t, "marginTop")) || 0),
                        (n.left -= parseFloat(K.css(t, "marginLeft")) || 0),
                        (i.top += parseFloat(K.css(e[0], "borderTopWidth")) || 0),
                        (i.left += parseFloat(K.css(e[0], "borderLeftWidth")) || 0),
                        { top: n.top - i.top, left: n.left - i.left }
                    );
                }
            },
            offsetParent: function () {
                return this.map(function () {
                    for (var t = this.offsetParent || I.body; t && !ei.test(t.nodeName) && "static" === K.css(t, "position"); ) t = t.offsetParent;
                    return t || I.body;
                });
            },
        }),
        K.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (t, n) {
            var i = /Y/.test(n);
            K.fn[t] = function (r) {
                return K.access(
                    this,
                    function (t, r, o) {
                        var s = O(t);
                        return o === e ? (s ? (n in s ? s[n] : s.document.documentElement[r]) : t[r]) : void (s ? s.scrollTo(i ? K(s).scrollLeft() : o, i ? o : K(s).scrollTop()) : (t[r] = o));
                    },
                    t,
                    r,
                    arguments.length,
                    null
                );
            };
        }),
        K.each({ Height: "height", Width: "width" }, function (t, n) {
            K.each({ padding: "inner" + t, content: n, "": "outer" + t }, function (i, r) {
                K.fn[r] = function (r, o) {
                    var s = arguments.length && (i || "boolean" != typeof r),
                        a = i || (r === !0 || o === !0 ? "margin" : "border");
                    return K.access(
                        this,
                        function (n, i, r) {
                            var o;
                            return K.isWindow(n)
                                ? n.document.documentElement["client" + t]
                                : 9 === n.nodeType
                                ? ((o = n.documentElement), Math.max(n.body["scroll" + t], o["scroll" + t], n.body["offset" + t], o["offset" + t], o["client" + t]))
                                : r === e
                                ? K.css(n, i, r, a)
                                : K.style(n, i, r, a);
                        },
                        n,
                        s ? r : e,
                        s,
                        null
                    );
                };
            });
        }),
        (t.jQuery = t.$ = K),
        "function" == typeof define &&
            define.amd &&
            define.amd.jQuery &&
            define("jquery", [], function () {
                return K;
            });
})(window),
    (function (t, e) {
        function n(e, n) {
            var r,
                o,
                s,
                a = e.nodeName.toLowerCase();
            return "area" === a
                ? ((r = e.parentNode), (o = r.name), e.href && o && "map" === r.nodeName.toLowerCase() ? ((s = t("img[usemap=#" + o + "]")[0]), !!s && i(s)) : !1)
                : (/input|select|textarea|button|object/.test(a) ? !e.disabled : "a" === a ? e.href || n : n) && i(e);
        }
        function i(e) {
            return (
                t.expr.filters.visible(e) &&
                !t(e)
                    .parents()
                    .addBack()
                    .filter(function () {
                        return "hidden" === t.css(this, "visibility");
                    }).length
            );
        }
        var r = 0,
            o = /^ui-id-\d+$/;
        (t.ui = t.ui || {}),
            t.extend(t.ui, {
                version: "1.10.4",
                keyCode: {
                    BACKSPACE: 8,
                    COMMA: 188,
                    DELETE: 46,
                    DOWN: 40,
                    END: 35,
                    ENTER: 13,
                    ESCAPE: 27,
                    HOME: 36,
                    LEFT: 37,
                    NUMPAD_ADD: 107,
                    NUMPAD_DECIMAL: 110,
                    NUMPAD_DIVIDE: 111,
                    NUMPAD_ENTER: 108,
                    NUMPAD_MULTIPLY: 106,
                    NUMPAD_SUBTRACT: 109,
                    PAGE_DOWN: 34,
                    PAGE_UP: 33,
                    PERIOD: 190,
                    RIGHT: 39,
                    SPACE: 32,
                    TAB: 9,
                    UP: 38,
                },
            }),
            t.fn.extend({
                focus: (function (e) {
                    return function (n, i) {
                        return "number" == typeof n
                            ? this.each(function () {
                                  var e = this;
                                  setTimeout(function () {
                                      t(e).focus(), i && i.call(e);
                                  }, n);
                              })
                            : e.apply(this, arguments);
                    };
                })(t.fn.focus),
                scrollParent: function () {
                    var e;
                    return (
                        (e =
                            (t.ui.ie && /(static|relative)/.test(this.css("position"))) || /absolute/.test(this.css("position"))
                                ? this.parents()
                                      .filter(function () {
                                          return /(relative|absolute|fixed)/.test(t.css(this, "position")) && /(auto|scroll)/.test(t.css(this, "overflow") + t.css(this, "overflow-y") + t.css(this, "overflow-x"));
                                      })
                                      .eq(0)
                                : this.parents()
                                      .filter(function () {
                                          return /(auto|scroll)/.test(t.css(this, "overflow") + t.css(this, "overflow-y") + t.css(this, "overflow-x"));
                                      })
                                      .eq(0)),
                        /fixed/.test(this.css("position")) || !e.length ? t(document) : e
                    );
                },
                zIndex: function (n) {
                    if (n !== e) return this.css("zIndex", n);
                    if (this.length)
                        for (var i, r, o = t(this[0]); o.length && o[0] !== document; ) {
                            if (((i = o.css("position")), ("absolute" === i || "relative" === i || "fixed" === i) && ((r = parseInt(o.css("zIndex"), 10)), !isNaN(r) && 0 !== r))) return r;
                            o = o.parent();
                        }
                    return 0;
                },
                uniqueId: function () {
                    return this.each(function () {
                        this.id || (this.id = "ui-id-" + ++r);
                    });
                },
                removeUniqueId: function () {
                    return this.each(function () {
                        o.test(this.id) && t(this).removeAttr("id");
                    });
                },
            }),
            t.extend(t.expr[":"], {
                data: t.expr.createPseudo
                    ? t.expr.createPseudo(function (e) {
                          return function (n) {
                              return !!t.data(n, e);
                          };
                      })
                    : function (e, n, i) {
                          return !!t.data(e, i[3]);
                      },
                focusable: function (e) {
                    return n(e, !isNaN(t.attr(e, "tabindex")));
                },
                tabbable: function (e) {
                    var i = t.attr(e, "tabindex"),
                        r = isNaN(i);
                    return (r || i >= 0) && n(e, !r);
                },
            }),
            t("<a>").outerWidth(1).jquery ||
                t.each(["Width", "Height"], function (n, i) {
                    function r(e, n, i, r) {
                        return (
                            t.each(o, function () {
                                (n -= parseFloat(t.css(e, "padding" + this)) || 0), i && (n -= parseFloat(t.css(e, "border" + this + "Width")) || 0), r && (n -= parseFloat(t.css(e, "margin" + this)) || 0);
                            }),
                            n
                        );
                    }
                    var o = "Width" === i ? ["Left", "Right"] : ["Top", "Bottom"],
                        s = i.toLowerCase(),
                        a = { innerWidth: t.fn.innerWidth, innerHeight: t.fn.innerHeight, outerWidth: t.fn.outerWidth, outerHeight: t.fn.outerHeight };
                    (t.fn["inner" + i] = function (n) {
                        return n === e
                            ? a["inner" + i].call(this)
                            : this.each(function () {
                                  t(this).css(s, r(this, n) + "px");
                              });
                    }),
                        (t.fn["outer" + i] = function (e, n) {
                            return "number" != typeof e
                                ? a["outer" + i].call(this, e)
                                : this.each(function () {
                                      t(this).css(s, r(this, e, !0, n) + "px");
                                  });
                        });
                }),
            t.fn.addBack ||
                (t.fn.addBack = function (t) {
                    return this.add(null == t ? this.prevObject : this.prevObject.filter(t));
                }),
            t("<a>").data("a-b", "a").removeData("a-b").data("a-b") &&
                (t.fn.removeData = (function (e) {
                    return function (n) {
                        return arguments.length ? e.call(this, t.camelCase(n)) : e.call(this);
                    };
                })(t.fn.removeData)),
            (t.ui.ie = !!/msie [\w.]+/.exec(navigator.userAgent.toLowerCase())),
            (t.support.selectstart = "onselectstart" in document.createElement("div")),
            t.fn.extend({
                disableSelection: function () {
                    return this.bind((t.support.selectstart ? "selectstart" : "mousedown") + ".ui-disableSelection", function (t) {
                        t.preventDefault();
                    });
                },
                enableSelection: function () {
                    return this.unbind(".ui-disableSelection");
                },
            }),
            t.extend(t.ui, {
                plugin: {
                    add: function (e, n, i) {
                        var r,
                            o = t.ui[e].prototype;
                        for (r in i) (o.plugins[r] = o.plugins[r] || []), o.plugins[r].push([n, i[r]]);
                    },
                    call: function (t, e, n) {
                        var i,
                            r = t.plugins[e];
                        if (r && t.element[0].parentNode && 11 !== t.element[0].parentNode.nodeType) for (i = 0; r.length > i; i++) t.options[r[i][0]] && r[i][1].apply(t.element, n);
                    },
                },
                hasScroll: function (e, n) {
                    if ("hidden" === t(e).css("overflow")) return !1;
                    var i = n && "left" === n ? "scrollLeft" : "scrollTop",
                        r = !1;
                    return e[i] > 0 ? !0 : ((e[i] = 1), (r = e[i] > 0), (e[i] = 0), r);
                },
            });
    })(jQuery),
    (function (t, e) {
        var n = 0,
            i = Array.prototype.slice,
            r = t.cleanData;
        (t.cleanData = function (e) {
            for (var n, i = 0; null != (n = e[i]); i++)
                try {
                    t(n).triggerHandler("remove");
                } catch (o) {}
            r(e);
        }),
            (t.widget = function (n, i, r) {
                var o,
                    s,
                    a,
                    l,
                    c = {},
                    u = n.split(".")[0];
                (n = n.split(".")[1]),
                    (o = u + "-" + n),
                    r || ((r = i), (i = t.Widget)),
                    (t.expr[":"][o.toLowerCase()] = function (e) {
                        return !!t.data(e, o);
                    }),
                    (t[u] = t[u] || {}),
                    (s = t[u][n]),
                    (a = t[u][n] = function (t, n) {
                        return this._createWidget ? (arguments.length && this._createWidget(t, n), e) : new a(t, n);
                    }),
                    t.extend(a, s, { version: r.version, _proto: t.extend({}, r), _childConstructors: [] }),
                    (l = new i()),
                    (l.options = t.widget.extend({}, l.options)),
                    t.each(r, function (n, r) {
                        return t.isFunction(r)
                            ? ((c[n] = (function () {
                                  var t = function () {
                                          return i.prototype[n].apply(this, arguments);
                                      },
                                      e = function (t) {
                                          return i.prototype[n].apply(this, t);
                                      };
                                  return function () {
                                      var n,
                                          i = this._super,
                                          o = this._superApply;
                                      return (this._super = t), (this._superApply = e), (n = r.apply(this, arguments)), (this._super = i), (this._superApply = o), n;
                                  };
                              })()),
                              e)
                            : ((c[n] = r), e);
                    }),
                    (a.prototype = t.widget.extend(l, { widgetEventPrefix: s ? l.widgetEventPrefix || n : n }, c, { constructor: a, namespace: u, widgetName: n, widgetFullName: o })),
                    s
                        ? (t.each(s._childConstructors, function (e, n) {
                              var i = n.prototype;
                              t.widget(i.namespace + "." + i.widgetName, a, n._proto);
                          }),
                          delete s._childConstructors)
                        : i._childConstructors.push(a),
                    t.widget.bridge(n, a);
            }),
            (t.widget.extend = function (n) {
                for (var r, o, s = i.call(arguments, 1), a = 0, l = s.length; l > a; a++)
                    for (r in s[a]) (o = s[a][r]), s[a].hasOwnProperty(r) && o !== e && (n[r] = t.isPlainObject(o) ? (t.isPlainObject(n[r]) ? t.widget.extend({}, n[r], o) : t.widget.extend({}, o)) : o);
                return n;
            }),
            (t.widget.bridge = function (n, r) {
                var o = r.prototype.widgetFullName || n;
                t.fn[n] = function (s) {
                    var a = "string" == typeof s,
                        l = i.call(arguments, 1),
                        c = this;
                    return (
                        (s = !a && l.length ? t.widget.extend.apply(null, [s].concat(l)) : s),
                        this.each(
                            a
                                ? function () {
                                      var i,
                                          r = t.data(this, o);
                                      return r
                                          ? t.isFunction(r[s]) && "_" !== s.charAt(0)
                                              ? ((i = r[s].apply(r, l)), i !== r && i !== e ? ((c = i && i.jquery ? c.pushStack(i.get()) : i), !1) : e)
                                              : t.error("no such method '" + s + "' for " + n + " widget instance")
                                          : t.error("cannot call methods on " + n + " prior to initialization; attempted to call method '" + s + "'");
                                  }
                                : function () {
                                      var e = t.data(this, o);
                                      e ? e.option(s || {})._init() : t.data(this, o, new r(s, this));
                                  }
                        ),
                        c
                    );
                };
            }),
            (t.Widget = function () {}),
            (t.Widget._childConstructors = []),
            (t.Widget.prototype = {
                widgetName: "widget",
                widgetEventPrefix: "",
                defaultElement: "<div>",
                options: { disabled: !1, create: null },
                _createWidget: function (e, i) {
                    (i = t(i || this.defaultElement || this)[0]),
                        (this.element = t(i)),
                        (this.uuid = n++),
                        (this.eventNamespace = "." + this.widgetName + this.uuid),
                        (this.options = t.widget.extend({}, this.options, this._getCreateOptions(), e)),
                        (this.bindings = t()),
                        (this.hoverable = t()),
                        (this.focusable = t()),
                        i !== this &&
                            (t.data(i, this.widgetFullName, this),
                            this._on(!0, this.element, {
                                remove: function (t) {
                                    t.target === i && this.destroy();
                                },
                            }),
                            (this.document = t(i.style ? i.ownerDocument : i.document || i)),
                            (this.window = t(this.document[0].defaultView || this.document[0].parentWindow))),
                        this._create(),
                        this._trigger("create", null, this._getCreateEventData()),
                        this._init();
                },
                _getCreateOptions: t.noop,
                _getCreateEventData: t.noop,
                _create: t.noop,
                _init: t.noop,
                destroy: function () {
                    this._destroy(),
                        this.element.unbind(this.eventNamespace).removeData(this.widgetName).removeData(this.widgetFullName).removeData(t.camelCase(this.widgetFullName)),
                        this.widget()
                            .unbind(this.eventNamespace)
                            .removeAttr("aria-disabled")
                            .removeClass(this.widgetFullName + "-disabled ui-state-disabled"),
                        this.bindings.unbind(this.eventNamespace),
                        this.hoverable.removeClass("ui-state-hover"),
                        this.focusable.removeClass("ui-state-focus");
                },
                _destroy: t.noop,
                widget: function () {
                    return this.element;
                },
                option: function (n, i) {
                    var r,
                        o,
                        s,
                        a = n;
                    if (0 === arguments.length) return t.widget.extend({}, this.options);
                    if ("string" == typeof n)
                        if (((a = {}), (r = n.split(".")), (n = r.shift()), r.length)) {
                            for (o = a[n] = t.widget.extend({}, this.options[n]), s = 0; r.length - 1 > s; s++) (o[r[s]] = o[r[s]] || {}), (o = o[r[s]]);
                            if (((n = r.pop()), 1 === arguments.length)) return o[n] === e ? null : o[n];
                            o[n] = i;
                        } else {
                            if (1 === arguments.length) return this.options[n] === e ? null : this.options[n];
                            a[n] = i;
                        }
                    return this._setOptions(a), this;
                },
                _setOptions: function (t) {
                    var e;
                    for (e in t) this._setOption(e, t[e]);
                    return this;
                },
                _setOption: function (t, e) {
                    return (
                        (this.options[t] = e),
                        "disabled" === t &&
                            (this.widget()
                                .toggleClass(this.widgetFullName + "-disabled ui-state-disabled", !!e)
                                .attr("aria-disabled", e),
                            this.hoverable.removeClass("ui-state-hover"),
                            this.focusable.removeClass("ui-state-focus")),
                        this
                    );
                },
                enable: function () {
                    return this._setOption("disabled", !1);
                },
                disable: function () {
                    return this._setOption("disabled", !0);
                },
                _on: function (n, i, r) {
                    var o,
                        s = this;
                    "boolean" != typeof n && ((r = i), (i = n), (n = !1)),
                        r ? ((i = o = t(i)), (this.bindings = this.bindings.add(i))) : ((r = i), (i = this.element), (o = this.widget())),
                        t.each(r, function (r, a) {
                            function l() {
                                return n || (s.options.disabled !== !0 && !t(this).hasClass("ui-state-disabled")) ? ("string" == typeof a ? s[a] : a).apply(s, arguments) : e;
                            }
                            "string" != typeof a && (l.guid = a.guid = a.guid || l.guid || t.guid++);
                            var c = r.match(/^(\w+)\s*(.*)$/),
                                u = c[1] + s.eventNamespace,
                                h = c[2];
                            h ? o.delegate(h, u, l) : i.bind(u, l);
                        });
                },
                _off: function (t, e) {
                    (e = (e || "").split(" ").join(this.eventNamespace + " ") + this.eventNamespace), t.unbind(e).undelegate(e);
                },
                _delay: function (t, e) {
                    function n() {
                        return ("string" == typeof t ? i[t] : t).apply(i, arguments);
                    }
                    var i = this;
                    return setTimeout(n, e || 0);
                },
                _hoverable: function (e) {
                    (this.hoverable = this.hoverable.add(e)),
                        this._on(e, {
                            mouseenter: function (e) {
                                t(e.currentTarget).addClass("ui-state-hover");
                            },
                            mouseleave: function (e) {
                                t(e.currentTarget).removeClass("ui-state-hover");
                            },
                        });
                },
                _focusable: function (e) {
                    (this.focusable = this.focusable.add(e)),
                        this._on(e, {
                            focusin: function (e) {
                                t(e.currentTarget).addClass("ui-state-focus");
                            },
                            focusout: function (e) {
                                t(e.currentTarget).removeClass("ui-state-focus");
                            },
                        });
                },
                _trigger: function (e, n, i) {
                    var r,
                        o,
                        s = this.options[e];
                    if (((i = i || {}), (n = t.Event(n)), (n.type = (e === this.widgetEventPrefix ? e : this.widgetEventPrefix + e).toLowerCase()), (n.target = this.element[0]), (o = n.originalEvent))) for (r in o) r in n || (n[r] = o[r]);
                    return this.element.trigger(n, i), !((t.isFunction(s) && s.apply(this.element[0], [n].concat(i)) === !1) || n.isDefaultPrevented());
                },
            }),
            t.each({ show: "fadeIn", hide: "fadeOut" }, function (e, n) {
                t.Widget.prototype["_" + e] = function (i, r, o) {
                    "string" == typeof r && (r = { effect: r });
                    var s,
                        a = r ? (r === !0 || "number" == typeof r ? n : r.effect || n) : e;
                    (r = r || {}),
                        "number" == typeof r && (r = { duration: r }),
                        (s = !t.isEmptyObject(r)),
                        (r.complete = o),
                        r.delay && i.delay(r.delay),
                        s && t.effects && t.effects.effect[a]
                            ? i[e](r)
                            : a !== e && i[a]
                            ? i[a](r.duration, r.easing, o)
                            : i.queue(function (n) {
                                  t(this)[e](), o && o.call(i[0]), n();
                              });
                };
            });
    })(jQuery),
    (function (t) {
        var e = !1;
        t(document).mouseup(function () {
            e = !1;
        }),
            t.widget("ui.mouse", {
                version: "1.10.4",
                options: { cancel: "input,textarea,button,select,option", distance: 1, delay: 0 },
                _mouseInit: function () {
                    var e = this;
                    this.element
                        .bind("mousedown." + this.widgetName, function (t) {
                            return e._mouseDown(t);
                        })
                        .bind("click." + this.widgetName, function (n) {
                            return !0 === t.data(n.target, e.widgetName + ".preventClickEvent") ? (t.removeData(n.target, e.widgetName + ".preventClickEvent"), n.stopImmediatePropagation(), !1) : void 0;
                        }),
                        (this.started = !1);
                },
                _mouseDestroy: function () {
                    this.element.unbind("." + this.widgetName),
                        this._mouseMoveDelegate &&
                            t(document)
                                .unbind("mousemove." + this.widgetName, this._mouseMoveDelegate)
                                .unbind("mouseup." + this.widgetName, this._mouseUpDelegate);
                },
                _mouseDown: function (n) {
                    if (!e) {
                        this._mouseStarted && this._mouseUp(n), (this._mouseDownEvent = n);
                        var i = this,
                            r = 1 === n.which,
                            o = "string" == typeof this.options.cancel && n.target.nodeName ? t(n.target).closest(this.options.cancel).length : !1;
                        return r && !o && this._mouseCapture(n)
                            ? ((this.mouseDelayMet = !this.options.delay),
                              this.mouseDelayMet ||
                                  (this._mouseDelayTimer = setTimeout(function () {
                                      i.mouseDelayMet = !0;
                                  }, this.options.delay)),
                              this._mouseDistanceMet(n) && this._mouseDelayMet(n) && ((this._mouseStarted = this._mouseStart(n) !== !1), !this._mouseStarted)
                                  ? (n.preventDefault(), !0)
                                  : (!0 === t.data(n.target, this.widgetName + ".preventClickEvent") && t.removeData(n.target, this.widgetName + ".preventClickEvent"),
                                    (this._mouseMoveDelegate = function (t) {
                                        return i._mouseMove(t);
                                    }),
                                    (this._mouseUpDelegate = function (t) {
                                        return i._mouseUp(t);
                                    }),
                                    t(document)
                                        .bind("mousemove." + this.widgetName, this._mouseMoveDelegate)
                                        .bind("mouseup." + this.widgetName, this._mouseUpDelegate),
                                    n.preventDefault(),
                                    (e = !0),
                                    !0))
                            : !0;
                    }
                },
                _mouseMove: function (e) {
                    return t.ui.ie && (!document.documentMode || 9 > document.documentMode) && !e.button
                        ? this._mouseUp(e)
                        : this._mouseStarted
                        ? (this._mouseDrag(e), e.preventDefault())
                        : (this._mouseDistanceMet(e) && this._mouseDelayMet(e) && ((this._mouseStarted = this._mouseStart(this._mouseDownEvent, e) !== !1), this._mouseStarted ? this._mouseDrag(e) : this._mouseUp(e)), !this._mouseStarted);
                },
                _mouseUp: function (e) {
                    return (
                        t(document)
                            .unbind("mousemove." + this.widgetName, this._mouseMoveDelegate)
                            .unbind("mouseup." + this.widgetName, this._mouseUpDelegate),
                        this._mouseStarted && ((this._mouseStarted = !1), e.target === this._mouseDownEvent.target && t.data(e.target, this.widgetName + ".preventClickEvent", !0), this._mouseStop(e)),
                        !1
                    );
                },
                _mouseDistanceMet: function (t) {
                    return Math.max(Math.abs(this._mouseDownEvent.pageX - t.pageX), Math.abs(this._mouseDownEvent.pageY - t.pageY)) >= this.options.distance;
                },
                _mouseDelayMet: function () {
                    return this.mouseDelayMet;
                },
                _mouseStart: function () {},
                _mouseDrag: function () {},
                _mouseStop: function () {},
                _mouseCapture: function () {
                    return !0;
                },
            });
    })(jQuery),
    (function (t) {
        t.widget("ui.draggable", t.ui.mouse, {
            version: "1.10.4",
            widgetEventPrefix: "drag",
            options: {
                addClasses: !0,
                appendTo: "parent",
                axis: !1,
                connectToSortable: !1,
                containment: !1,
                cursor: "auto",
                cursorAt: !1,
                grid: !1,
                handle: !1,
                helper: "original",
                iframeFix: !1,
                opacity: !1,
                refreshPositions: !1,
                revert: !1,
                revertDuration: 500,
                scope: "default",
                scroll: !0,
                scrollSensitivity: 20,
                scrollSpeed: 20,
                snap: !1,
                snapMode: "both",
                snapTolerance: 20,
                stack: !1,
                zIndex: !1,
                drag: null,
                start: null,
                stop: null,
            },
            _create: function () {
                "original" !== this.options.helper || /^(?:r|a|f)/.test(this.element.css("position")) || (this.element[0].style.position = "relative"),
                    this.options.addClasses && this.element.addClass("ui-draggable"),
                    this.options.disabled && this.element.addClass("ui-draggable-disabled"),
                    this._mouseInit();
            },
            _destroy: function () {
                this.element.removeClass("ui-draggable ui-draggable-dragging ui-draggable-disabled"), this._mouseDestroy();
            },
            _mouseCapture: function (e) {
                var n = this.options;
                return this.helper || n.disabled || t(e.target).closest(".ui-resizable-handle").length > 0
                    ? !1
                    : ((this.handle = this._getHandle(e)),
                      this.handle
                          ? (t(n.iframeFix === !0 ? "iframe" : n.iframeFix).each(function () {
                                t("<div class='ui-draggable-iframeFix' style='background: #fff;'></div>")
                                    .css({ width: this.offsetWidth + "px", height: this.offsetHeight + "px", position: "absolute", opacity: "0.001", zIndex: 1e3 })
                                    .css(t(this).offset())
                                    .appendTo("body");
                            }),
                            !0)
                          : !1);
            },
            _mouseStart: function (e) {
                var n = this.options;
                return (
                    (this.helper = this._createHelper(e)),
                    this.helper.addClass("ui-draggable-dragging"),
                    this._cacheHelperProportions(),
                    t.ui.ddmanager && (t.ui.ddmanager.current = this),
                    this._cacheMargins(),
                    (this.cssPosition = this.helper.css("position")),
                    (this.scrollParent = this.helper.scrollParent()),
                    (this.offsetParent = this.helper.offsetParent()),
                    (this.offsetParentCssPosition = this.offsetParent.css("position")),
                    (this.offset = this.positionAbs = this.element.offset()),
                    (this.offset = { top: this.offset.top - this.margins.top, left: this.offset.left - this.margins.left }),
                    (this.offset.scroll = !1),
                    t.extend(this.offset, { click: { left: e.pageX - this.offset.left, top: e.pageY - this.offset.top }, parent: this._getParentOffset(), relative: this._getRelativeOffset() }),
                    (this.originalPosition = this.position = this._generatePosition(e)),
                    (this.originalPageX = e.pageX),
                    (this.originalPageY = e.pageY),
                    n.cursorAt && this._adjustOffsetFromHelper(n.cursorAt),
                    this._setContainment(),
                    this._trigger("start", e) === !1
                        ? (this._clear(), !1)
                        : (this._cacheHelperProportions(), t.ui.ddmanager && !n.dropBehaviour && t.ui.ddmanager.prepareOffsets(this, e), this._mouseDrag(e, !0), t.ui.ddmanager && t.ui.ddmanager.dragStart(this, e), !0)
                );
            },
            _mouseDrag: function (e, n) {
                if (("fixed" === this.offsetParentCssPosition && (this.offset.parent = this._getParentOffset()), (this.position = this._generatePosition(e)), (this.positionAbs = this._convertPositionTo("absolute")), !n)) {
                    var i = this._uiHash();
                    if (this._trigger("drag", e, i) === !1) return this._mouseUp({}), !1;
                    this.position = i.position;
                }
                return (
                    (this.options.axis && "y" === this.options.axis) || (this.helper[0].style.left = this.position.left + "px"),
                    (this.options.axis && "x" === this.options.axis) || (this.helper[0].style.top = this.position.top + "px"),
                    t.ui.ddmanager && t.ui.ddmanager.drag(this, e),
                    !1
                );
            },
            _mouseStop: function (e) {
                var n = this,
                    i = !1;
                return (
                    t.ui.ddmanager && !this.options.dropBehaviour && (i = t.ui.ddmanager.drop(this, e)),
                    this.dropped && ((i = this.dropped), (this.dropped = !1)),
                    "original" !== this.options.helper || t.contains(this.element[0].ownerDocument, this.element[0])
                        ? (("invalid" === this.options.revert && !i) || ("valid" === this.options.revert && i) || this.options.revert === !0 || (t.isFunction(this.options.revert) && this.options.revert.call(this.element, i))
                              ? t(this.helper).animate(this.originalPosition, parseInt(this.options.revertDuration, 10), function () {
                                    n._trigger("stop", e) !== !1 && n._clear();
                                })
                              : this._trigger("stop", e) !== !1 && this._clear(),
                          !1)
                        : !1
                );
            },
            _mouseUp: function (e) {
                return (
                    t("div.ui-draggable-iframeFix").each(function () {
                        this.parentNode.removeChild(this);
                    }),
                    t.ui.ddmanager && t.ui.ddmanager.dragStop(this, e),
                    t.ui.mouse.prototype._mouseUp.call(this, e)
                );
            },
            cancel: function () {
                return this.helper.is(".ui-draggable-dragging") ? this._mouseUp({}) : this._clear(), this;
            },
            _getHandle: function (e) {
                return this.options.handle ? !!t(e.target).closest(this.element.find(this.options.handle)).length : !0;
            },
            _createHelper: function (e) {
                var n = this.options,
                    i = t.isFunction(n.helper) ? t(n.helper.apply(this.element[0], [e])) : "clone" === n.helper ? this.element.clone().removeAttr("id") : this.element;
                return i.parents("body").length || i.appendTo("parent" === n.appendTo ? this.element[0].parentNode : n.appendTo), i[0] === this.element[0] || /(fixed|absolute)/.test(i.css("position")) || i.css("position", "absolute"), i;
            },
            _adjustOffsetFromHelper: function (e) {
                "string" == typeof e && (e = e.split(" ")),
                    t.isArray(e) && (e = { left: +e[0], top: +e[1] || 0 }),
                    "left" in e && (this.offset.click.left = e.left + this.margins.left),
                    "right" in e && (this.offset.click.left = this.helperProportions.width - e.right + this.margins.left),
                    "top" in e && (this.offset.click.top = e.top + this.margins.top),
                    "bottom" in e && (this.offset.click.top = this.helperProportions.height - e.bottom + this.margins.top);
            },
            _getParentOffset: function () {
                var e = this.offsetParent.offset();
                return (
                    "absolute" === this.cssPosition && this.scrollParent[0] !== document && t.contains(this.scrollParent[0], this.offsetParent[0]) && ((e.left += this.scrollParent.scrollLeft()), (e.top += this.scrollParent.scrollTop())),
                    (this.offsetParent[0] === document.body || (this.offsetParent[0].tagName && "html" === this.offsetParent[0].tagName.toLowerCase() && t.ui.ie)) && (e = { top: 0, left: 0 }),
                    { top: e.top + (parseInt(this.offsetParent.css("borderTopWidth"), 10) || 0), left: e.left + (parseInt(this.offsetParent.css("borderLeftWidth"), 10) || 0) }
                );
            },
            _getRelativeOffset: function () {
                if ("relative" === this.cssPosition) {
                    var t = this.element.position();
                    return { top: t.top - (parseInt(this.helper.css("top"), 10) || 0) + this.scrollParent.scrollTop(), left: t.left - (parseInt(this.helper.css("left"), 10) || 0) + this.scrollParent.scrollLeft() };
                }
                return { top: 0, left: 0 };
            },
            _cacheMargins: function () {
                this.margins = {
                    left: parseInt(this.element.css("marginLeft"), 10) || 0,
                    top: parseInt(this.element.css("marginTop"), 10) || 0,
                    right: parseInt(this.element.css("marginRight"), 10) || 0,
                    bottom: parseInt(this.element.css("marginBottom"), 10) || 0,
                };
            },
            _cacheHelperProportions: function () {
                this.helperProportions = { width: this.helper.outerWidth(), height: this.helper.outerHeight() };
            },
            _setContainment: function () {
                var e,
                    n,
                    i,
                    r = this.options;
                return r.containment
                    ? "window" === r.containment
                        ? void (this.containment = [
                              t(window).scrollLeft() - this.offset.relative.left - this.offset.parent.left,
                              t(window).scrollTop() - this.offset.relative.top - this.offset.parent.top,
                              t(window).scrollLeft() + t(window).width() - this.helperProportions.width - this.margins.left,
                              t(window).scrollTop() + (t(window).height() || document.body.parentNode.scrollHeight) - this.helperProportions.height - this.margins.top,
                          ])
                        : "document" === r.containment
                        ? void (this.containment = [
                              0,
                              0,
                              t(document).width() - this.helperProportions.width - this.margins.left,
                              (t(document).height() || document.body.parentNode.scrollHeight) - this.helperProportions.height - this.margins.top,
                          ])
                        : r.containment.constructor === Array
                        ? void (this.containment = r.containment)
                        : ("parent" === r.containment && (r.containment = this.helper[0].parentNode),
                          (n = t(r.containment)),
                          (i = n[0]),
                          void (
                              i &&
                              ((e = "hidden" !== n.css("overflow")),
                              (this.containment = [
                                  (parseInt(n.css("borderLeftWidth"), 10) || 0) + (parseInt(n.css("paddingLeft"), 10) || 0),
                                  (parseInt(n.css("borderTopWidth"), 10) || 0) + (parseInt(n.css("paddingTop"), 10) || 0),
                                  (e ? Math.max(i.scrollWidth, i.offsetWidth) : i.offsetWidth) -
                                      (parseInt(n.css("borderRightWidth"), 10) || 0) -
                                      (parseInt(n.css("paddingRight"), 10) || 0) -
                                      this.helperProportions.width -
                                      this.margins.left -
                                      this.margins.right,
                                  (e ? Math.max(i.scrollHeight, i.offsetHeight) : i.offsetHeight) -
                                      (parseInt(n.css("borderBottomWidth"), 10) || 0) -
                                      (parseInt(n.css("paddingBottom"), 10) || 0) -
                                      this.helperProportions.height -
                                      this.margins.top -
                                      this.margins.bottom,
                              ]),
                              (this.relative_container = n))
                          ))
                    : void (this.containment = null);
            },
            _convertPositionTo: function (e, n) {
                n || (n = this.position);
                var i = "absolute" === e ? 1 : -1,
                    r = "absolute" !== this.cssPosition || (this.scrollParent[0] !== document && t.contains(this.scrollParent[0], this.offsetParent[0])) ? this.scrollParent : this.offsetParent;
                return (
                    this.offset.scroll || (this.offset.scroll = { top: r.scrollTop(), left: r.scrollLeft() }),
                    {
                        top: n.top + this.offset.relative.top * i + this.offset.parent.top * i - ("fixed" === this.cssPosition ? -this.scrollParent.scrollTop() : this.offset.scroll.top) * i,
                        left: n.left + this.offset.relative.left * i + this.offset.parent.left * i - ("fixed" === this.cssPosition ? -this.scrollParent.scrollLeft() : this.offset.scroll.left) * i,
                    }
                );
            },
            _generatePosition: function (e) {
                var n,
                    i,
                    r,
                    o,
                    s = this.options,
                    a = "absolute" !== this.cssPosition || (this.scrollParent[0] !== document && t.contains(this.scrollParent[0], this.offsetParent[0])) ? this.scrollParent : this.offsetParent,
                    l = e.pageX,
                    c = e.pageY;
                return (
                    this.offset.scroll || (this.offset.scroll = { top: a.scrollTop(), left: a.scrollLeft() }),
                    this.originalPosition &&
                        (this.containment &&
                            (this.relative_container
                                ? ((i = this.relative_container.offset()), (n = [this.containment[0] + i.left, this.containment[1] + i.top, this.containment[2] + i.left, this.containment[3] + i.top]))
                                : (n = this.containment),
                            e.pageX - this.offset.click.left < n[0] && (l = n[0] + this.offset.click.left),
                            e.pageY - this.offset.click.top < n[1] && (c = n[1] + this.offset.click.top),
                            e.pageX - this.offset.click.left > n[2] && (l = n[2] + this.offset.click.left),
                            e.pageY - this.offset.click.top > n[3] && (c = n[3] + this.offset.click.top)),
                        s.grid &&
                            ((r = s.grid[1] ? this.originalPageY + Math.round((c - this.originalPageY) / s.grid[1]) * s.grid[1] : this.originalPageY),
                            (c = n ? (r - this.offset.click.top >= n[1] || r - this.offset.click.top > n[3] ? r : r - this.offset.click.top >= n[1] ? r - s.grid[1] : r + s.grid[1]) : r),
                            (o = s.grid[0] ? this.originalPageX + Math.round((l - this.originalPageX) / s.grid[0]) * s.grid[0] : this.originalPageX),
                            (l = n ? (o - this.offset.click.left >= n[0] || o - this.offset.click.left > n[2] ? o : o - this.offset.click.left >= n[0] ? o - s.grid[0] : o + s.grid[0]) : o))),
                    {
                        top: c - this.offset.click.top - this.offset.relative.top - this.offset.parent.top + ("fixed" === this.cssPosition ? -this.scrollParent.scrollTop() : this.offset.scroll.top),
                        left: l - this.offset.click.left - this.offset.relative.left - this.offset.parent.left + ("fixed" === this.cssPosition ? -this.scrollParent.scrollLeft() : this.offset.scroll.left),
                    }
                );
            },
            _clear: function () {
                this.helper.removeClass("ui-draggable-dragging"), this.helper[0] === this.element[0] || this.cancelHelperRemoval || this.helper.remove(), (this.helper = null), (this.cancelHelperRemoval = !1);
            },
            _trigger: function (e, n, i) {
                return (i = i || this._uiHash()), t.ui.plugin.call(this, e, [n, i]), "drag" === e && (this.positionAbs = this._convertPositionTo("absolute")), t.Widget.prototype._trigger.call(this, e, n, i);
            },
            plugins: {},
            _uiHash: function () {
                return { helper: this.helper, position: this.position, originalPosition: this.originalPosition, offset: this.positionAbs };
            },
        }),
            t.ui.plugin.add("draggable", "connectToSortable", {
                start: function (e, n) {
                    var i = t(this).data("ui-draggable"),
                        r = i.options,
                        o = t.extend({}, n, { item: i.element });
                    (i.sortables = []),
                        t(r.connectToSortable).each(function () {
                            var n = t.data(this, "ui-sortable");
                            n && !n.options.disabled && (i.sortables.push({ instance: n, shouldRevert: n.options.revert }), n.refreshPositions(), n._trigger("activate", e, o));
                        });
                },
                stop: function (e, n) {
                    var i = t(this).data("ui-draggable"),
                        r = t.extend({}, n, { item: i.element });
                    t.each(i.sortables, function () {
                        this.instance.isOver
                            ? ((this.instance.isOver = 0),
                              (i.cancelHelperRemoval = !0),
                              (this.instance.cancelHelperRemoval = !1),
                              this.shouldRevert && (this.instance.options.revert = this.shouldRevert),
                              this.instance._mouseStop(e),
                              (this.instance.options.helper = this.instance.options._helper),
                              "original" === i.options.helper && this.instance.currentItem.css({ top: "auto", left: "auto" }))
                            : ((this.instance.cancelHelperRemoval = !1), this.instance._trigger("deactivate", e, r));
                    });
                },
                drag: function (e, n) {
                    var i = t(this).data("ui-draggable"),
                        r = this;
                    t.each(i.sortables, function () {
                        var o = !1,
                            s = this;
                        (this.instance.positionAbs = i.positionAbs),
                            (this.instance.helperProportions = i.helperProportions),
                            (this.instance.offset.click = i.offset.click),
                            this.instance._intersectsWith(this.instance.containerCache) &&
                                ((o = !0),
                                t.each(i.sortables, function () {
                                    return (
                                        (this.instance.positionAbs = i.positionAbs),
                                        (this.instance.helperProportions = i.helperProportions),
                                        (this.instance.offset.click = i.offset.click),
                                        this !== s && this.instance._intersectsWith(this.instance.containerCache) && t.contains(s.instance.element[0], this.instance.element[0]) && (o = !1),
                                        o
                                    );
                                })),
                            o
                                ? (this.instance.isOver ||
                                      ((this.instance.isOver = 1),
                                      (this.instance.currentItem = t(r).clone().removeAttr("id").appendTo(this.instance.element).data("ui-sortable-item", !0)),
                                      (this.instance.options._helper = this.instance.options.helper),
                                      (this.instance.options.helper = function () {
                                          return n.helper[0];
                                      }),
                                      (e.target = this.instance.currentItem[0]),
                                      this.instance._mouseCapture(e, !0),
                                      this.instance._mouseStart(e, !0, !0),
                                      (this.instance.offset.click.top = i.offset.click.top),
                                      (this.instance.offset.click.left = i.offset.click.left),
                                      (this.instance.offset.parent.left -= i.offset.parent.left - this.instance.offset.parent.left),
                                      (this.instance.offset.parent.top -= i.offset.parent.top - this.instance.offset.parent.top),
                                      i._trigger("toSortable", e),
                                      (i.dropped = this.instance.element),
                                      (i.currentItem = i.element),
                                      (this.instance.fromOutside = i)),
                                  this.instance.currentItem && this.instance._mouseDrag(e))
                                : this.instance.isOver &&
                                  ((this.instance.isOver = 0),
                                  (this.instance.cancelHelperRemoval = !0),
                                  (this.instance.options.revert = !1),
                                  this.instance._trigger("out", e, this.instance._uiHash(this.instance)),
                                  this.instance._mouseStop(e, !0),
                                  (this.instance.options.helper = this.instance.options._helper),
                                  this.instance.currentItem.remove(),
                                  this.instance.placeholder && this.instance.placeholder.remove(),
                                  i._trigger("fromSortable", e),
                                  (i.dropped = !1));
                    });
                },
            }),
            t.ui.plugin.add("draggable", "cursor", {
                start: function () {
                    var e = t("body"),
                        n = t(this).data("ui-draggable").options;
                    e.css("cursor") && (n._cursor = e.css("cursor")), e.css("cursor", n.cursor);
                },
                stop: function () {
                    var e = t(this).data("ui-draggable").options;
                    e._cursor && t("body").css("cursor", e._cursor);
                },
            }),
            t.ui.plugin.add("draggable", "opacity", {
                start: function (e, n) {
                    var i = t(n.helper),
                        r = t(this).data("ui-draggable").options;
                    i.css("opacity") && (r._opacity = i.css("opacity")), i.css("opacity", r.opacity);
                },
                stop: function (e, n) {
                    var i = t(this).data("ui-draggable").options;
                    i._opacity && t(n.helper).css("opacity", i._opacity);
                },
            }),
            t.ui.plugin.add("draggable", "scroll", {
                start: function () {
                    var e = t(this).data("ui-draggable");
                    e.scrollParent[0] !== document && "HTML" !== e.scrollParent[0].tagName && (e.overflowOffset = e.scrollParent.offset());
                },
                drag: function (e) {
                    var n = t(this).data("ui-draggable"),
                        i = n.options,
                        r = !1;
                    n.scrollParent[0] !== document && "HTML" !== n.scrollParent[0].tagName
                        ? ((i.axis && "x" === i.axis) ||
                              (n.overflowOffset.top + n.scrollParent[0].offsetHeight - e.pageY < i.scrollSensitivity
                                  ? (n.scrollParent[0].scrollTop = r = n.scrollParent[0].scrollTop + i.scrollSpeed)
                                  : e.pageY - n.overflowOffset.top < i.scrollSensitivity && (n.scrollParent[0].scrollTop = r = n.scrollParent[0].scrollTop - i.scrollSpeed)),
                          (i.axis && "y" === i.axis) ||
                              (n.overflowOffset.left + n.scrollParent[0].offsetWidth - e.pageX < i.scrollSensitivity
                                  ? (n.scrollParent[0].scrollLeft = r = n.scrollParent[0].scrollLeft + i.scrollSpeed)
                                  : e.pageX - n.overflowOffset.left < i.scrollSensitivity && (n.scrollParent[0].scrollLeft = r = n.scrollParent[0].scrollLeft - i.scrollSpeed)))
                        : ((i.axis && "x" === i.axis) ||
                              (e.pageY - t(document).scrollTop() < i.scrollSensitivity
                                  ? (r = t(document).scrollTop(t(document).scrollTop() - i.scrollSpeed))
                                  : t(window).height() - (e.pageY - t(document).scrollTop()) < i.scrollSensitivity && (r = t(document).scrollTop(t(document).scrollTop() + i.scrollSpeed))),
                          (i.axis && "y" === i.axis) ||
                              (e.pageX - t(document).scrollLeft() < i.scrollSensitivity
                                  ? (r = t(document).scrollLeft(t(document).scrollLeft() - i.scrollSpeed))
                                  : t(window).width() - (e.pageX - t(document).scrollLeft()) < i.scrollSensitivity && (r = t(document).scrollLeft(t(document).scrollLeft() + i.scrollSpeed)))),
                        r !== !1 && t.ui.ddmanager && !i.dropBehaviour && t.ui.ddmanager.prepareOffsets(n, e);
                },
            }),
            t.ui.plugin.add("draggable", "snap", {
                start: function () {
                    var e = t(this).data("ui-draggable"),
                        n = e.options;
                    (e.snapElements = []),
                        t(n.snap.constructor !== String ? n.snap.items || ":data(ui-draggable)" : n.snap).each(function () {
                            var n = t(this),
                                i = n.offset();
                            this !== e.element[0] && e.snapElements.push({ item: this, width: n.outerWidth(), height: n.outerHeight(), top: i.top, left: i.left });
                        });
                },
                drag: function (e, n) {
                    var i,
                        r,
                        o,
                        s,
                        a,
                        l,
                        c,
                        u,
                        h,
                        f,
                        p = t(this).data("ui-draggable"),
                        d = p.options,
                        g = d.snapTolerance,
                        m = n.offset.left,
                        v = m + p.helperProportions.width,
                        y = n.offset.top,
                        b = y + p.helperProportions.height;
                    for (h = p.snapElements.length - 1; h >= 0; h--)
                        (a = p.snapElements[h].left),
                            (l = a + p.snapElements[h].width),
                            (c = p.snapElements[h].top),
                            (u = c + p.snapElements[h].height),
                            a - g > v || m > l + g || c - g > b || y > u + g || !t.contains(p.snapElements[h].item.ownerDocument, p.snapElements[h].item)
                                ? (p.snapElements[h].snapping && p.options.snap.release && p.options.snap.release.call(p.element, e, t.extend(p._uiHash(), { snapItem: p.snapElements[h].item })), (p.snapElements[h].snapping = !1))
                                : ("inner" !== d.snapMode &&
                                      ((i = g >= Math.abs(c - b)),
                                      (r = g >= Math.abs(u - y)),
                                      (o = g >= Math.abs(a - v)),
                                      (s = g >= Math.abs(l - m)),
                                      i && (n.position.top = p._convertPositionTo("relative", { top: c - p.helperProportions.height, left: 0 }).top - p.margins.top),
                                      r && (n.position.top = p._convertPositionTo("relative", { top: u, left: 0 }).top - p.margins.top),
                                      o && (n.position.left = p._convertPositionTo("relative", { top: 0, left: a - p.helperProportions.width }).left - p.margins.left),
                                      s && (n.position.left = p._convertPositionTo("relative", { top: 0, left: l }).left - p.margins.left)),
                                  (f = i || r || o || s),
                                  "outer" !== d.snapMode &&
                                      ((i = g >= Math.abs(c - y)),
                                      (r = g >= Math.abs(u - b)),
                                      (o = g >= Math.abs(a - m)),
                                      (s = g >= Math.abs(l - v)),
                                      i && (n.position.top = p._convertPositionTo("relative", { top: c, left: 0 }).top - p.margins.top),
                                      r && (n.position.top = p._convertPositionTo("relative", { top: u - p.helperProportions.height, left: 0 }).top - p.margins.top),
                                      o && (n.position.left = p._convertPositionTo("relative", { top: 0, left: a }).left - p.margins.left),
                                      s && (n.position.left = p._convertPositionTo("relative", { top: 0, left: l - p.helperProportions.width }).left - p.margins.left)),
                                  !p.snapElements[h].snapping && (i || r || o || s || f) && p.options.snap.snap && p.options.snap.snap.call(p.element, e, t.extend(p._uiHash(), { snapItem: p.snapElements[h].item })),
                                  (p.snapElements[h].snapping = i || r || o || s || f));
                },
            }),
            t.ui.plugin.add("draggable", "stack", {
                start: function () {
                    var e,
                        n = this.data("ui-draggable").options,
                        i = t.makeArray(t(n.stack)).sort(function (e, n) {
                            return (parseInt(t(e).css("zIndex"), 10) || 0) - (parseInt(t(n).css("zIndex"), 10) || 0);
                        });
                    i.length &&
                        ((e = parseInt(t(i[0]).css("zIndex"), 10) || 0),
                        t(i).each(function (n) {
                            t(this).css("zIndex", e + n);
                        }),
                        this.css("zIndex", e + i.length));
                },
            }),
            t.ui.plugin.add("draggable", "zIndex", {
                start: function (e, n) {
                    var i = t(n.helper),
                        r = t(this).data("ui-draggable").options;
                    i.css("zIndex") && (r._zIndex = i.css("zIndex")), i.css("zIndex", r.zIndex);
                },
                stop: function (e, n) {
                    var i = t(this).data("ui-draggable").options;
                    i._zIndex && t(n.helper).css("zIndex", i._zIndex);
                },
            });
    })(jQuery),
    !(function (t) {
        "function" == typeof define && define.amd ? define(["jquery"], t) : "object" == typeof exports ? (module.exports = t) : t(jQuery);
    })(function (t) {
        function e(e) {
            var s = e || window.event,
                a = l.call(arguments, 1),
                c = 0,
                h = 0,
                f = 0,
                p = 0,
                d = 0,
                g = 0;
            if (
                ((e = t.event.fix(s)),
                (e.type = "mousewheel"),
                "detail" in s && (f = -1 * s.detail),
                "wheelDelta" in s && (f = s.wheelDelta),
                "wheelDeltaY" in s && (f = s.wheelDeltaY),
                "wheelDeltaX" in s && (h = -1 * s.wheelDeltaX),
                "axis" in s && s.axis === s.HORIZONTAL_AXIS && ((h = -1 * f), (f = 0)),
                (c = 0 === f ? h : f),
                "deltaY" in s && ((f = -1 * s.deltaY), (c = f)),
                "deltaX" in s && ((h = s.deltaX), 0 === f && (c = -1 * h)),
                0 !== f || 0 !== h)
            ) {
                if (1 === s.deltaMode) {
                    var m = t.data(this, "mousewheel-line-height");
                    (c *= m), (f *= m), (h *= m);
                } else if (2 === s.deltaMode) {
                    var v = t.data(this, "mousewheel-page-height");
                    (c *= v), (f *= v), (h *= v);
                }
                if (
                    ((p = Math.max(Math.abs(f), Math.abs(h))),
                    (!o || o > p) && ((o = p), i(s, p) && (o /= 40)),
                    i(s, p) && ((c /= 40), (h /= 40), (f /= 40)),
                    (c = Math[c >= 1 ? "floor" : "ceil"](c / o)),
                    (h = Math[h >= 1 ? "floor" : "ceil"](h / o)),
                    (f = Math[f >= 1 ? "floor" : "ceil"](f / o)),
                    u.settings.normalizeOffset && this.getBoundingClientRect)
                ) {
                    var y = this.getBoundingClientRect();
                    (d = e.clientX - y.left), (g = e.clientY - y.top);
                }
                return (
                    (e.deltaX = h),
                    (e.deltaY = f),
                    (e.deltaFactor = o),
                    (e.offsetX = d),
                    (e.offsetY = g),
                    (e.deltaMode = 0),
                    a.unshift(e, c, h, f),
                    r && clearTimeout(r),
                    (r = setTimeout(n, 200)),
                    (t.event.dispatch || t.event.handle).apply(this, a)
                );
            }
        }
        function n() {
            o = null;
        }
        function i(t, e) {
            return u.settings.adjustOldDeltas && "mousewheel" === t.type && e % 120 === 0;
        }
        var r,
            o,
            s = ["wheel", "mousewheel", "DOMMouseScroll", "MozMousePixelScroll"],
            a = "onwheel" in document || document.documentMode >= 9 ? ["wheel"] : ["mousewheel", "DomMouseScroll", "MozMousePixelScroll"],
            l = Array.prototype.slice;
        if (t.event.fixHooks) for (var c = s.length; c; ) t.event.fixHooks[s[--c]] = t.event.mouseHooks;
        var u = (t.event.special.mousewheel = {
            version: "3.1.11",
            setup: function () {
                if (this.addEventListener) for (var n = a.length; n; ) this.addEventListener(a[--n], e, !1);
                else this.onmousewheel = e;
                t.data(this, "mousewheel-line-height", u.getLineHeight(this)), t.data(this, "mousewheel-page-height", u.getPageHeight(this));
            },
            teardown: function () {
                if (this.removeEventListener) for (var n = a.length; n; ) this.removeEventListener(a[--n], e, !1);
                else this.onmousewheel = null;
                t.removeData(this, "mousewheel-line-height"), t.removeData(this, "mousewheel-page-height");
            },
            getLineHeight: function (e) {
                var n = t(e)["offsetParent" in t.fn ? "offsetParent" : "parent"]();
                return n.length || (n = t("body")), parseInt(n.css("fontSize"), 10);
            },
            getPageHeight: function (e) {
                return t(e).height();
            },
            settings: { adjustOldDeltas: !0, normalizeOffset: !0 },
        });
        t.fn.extend({
            mousewheel: function (t) {
                return t ? this.bind("mousewheel", t) : this.trigger("mousewheel");
            },
            unmousewheel: function (t) {
                return this.unbind("mousewheel", t);
            },
        });
    }),
    (function (t) {
        function e(t) {
            if (t in h.style) return t;
            var e = ["Moz", "Webkit", "O", "ms"],
                n = t.charAt(0).toUpperCase() + t.substr(1);
            if (t in h.style) return t;
            for (var i = 0; i < e.length; ++i) {
                var r = e[i] + n;
                if (r in h.style) return r;
            }
        }
        function n() {
            return (h.style[f.transform] = ""), (h.style[f.transform] = "rotateY(90deg)"), "" !== h.style[f.transform];
        }
        function i(t) {
            return "string" == typeof t && this.parse(t), this;
        }
        function r(t, e, n) {
            e === !0 ? t.queue(n) : e ? t.queue(e, n) : n();
        }
        function o(e) {
            var n = [];
            return (
                t.each(e, function (e) {
                    (e = t.camelCase(e)), (e = t.transit.propertyMap[e] || t.cssProps[e] || e), (e = l(e)), -1 === t.inArray(e, n) && n.push(e);
                }),
                n
            );
        }
        function s(e, n, i, r) {
            var s = o(e);
            t.cssEase[i] && (i = t.cssEase[i]);
            var a = "" + u(n) + " " + i;
            parseInt(r, 10) > 0 && (a += " " + u(r));
            var l = [];
            return (
                t.each(s, function (t, e) {
                    l.push(e + " " + a);
                }),
                l.join(", ")
            );
        }
        function a(e, n) {
            n || (t.cssNumber[e] = !0),
                (t.transit.propertyMap[e] = f.transform),
                (t.cssHooks[e] = {
                    get: function (n) {
                        var i = t(n).css("transit:transform");
                        return i.get(e);
                    },
                    set: function (n, i) {
                        var r = t(n).css("transit:transform");
                        r.setFromString(e, i), t(n).css({ "transit:transform": r });
                    },
                });
        }
        function l(t) {
            return t.replace(/([A-Z])/g, function (t) {
                return "-" + t.toLowerCase();
            });
        }
        function c(t, e) {
            return "string" != typeof t || t.match(/^[\-0-9\.]+$/) ? "" + t + e : t;
        }
        function u(e) {
            var n = e;
            return t.fx.speeds[n] && (n = t.fx.speeds[n]), c(n, "ms");
        }
        t.transit = {
            version: "0.9.9",
            propertyMap: { marginLeft: "margin", marginRight: "margin", marginBottom: "margin", marginTop: "margin", paddingLeft: "padding", paddingRight: "padding", paddingBottom: "padding", paddingTop: "padding" },
            enabled: !0,
            useTransitionEnd: !1,
        };
        var h = document.createElement("div"),
            f = {},
            p = navigator.userAgent.toLowerCase().indexOf("chrome") > -1;
        (f.transition = e("transition")), (f.transitionDelay = e("transitionDelay")), (f.transform = e("transform")), (f.transformOrigin = e("transformOrigin")), (f.transform3d = n());
        var d = { transition: "transitionEnd", MozTransition: "transitionend", OTransition: "oTransitionEnd", WebkitTransition: "webkitTransitionEnd", msTransition: "MSTransitionEnd" },
            g = (f.transitionEnd = d[f.transition] || null);
        for (var m in f) f.hasOwnProperty(m) && "undefined" == typeof t.support[m] && (t.support[m] = f[m]);
        (h = null),
            (t.cssEase = {
                _default: "ease",
                in: "ease-in",
                out: "ease-out",
                "in-out": "ease-in-out",
                snap: "cubic-bezier(0,1,.5,1)",
                easeOutCubic: "cubic-bezier(.215,.61,.355,1)",
                easeInOutCubic: "cubic-bezier(.645,.045,.355,1)",
                easeInCirc: "cubic-bezier(.6,.04,.98,.335)",
                easeOutCirc: "cubic-bezier(.075,.82,.165,1)",
                easeInOutCirc: "cubic-bezier(.785,.135,.15,.86)",
                easeInExpo: "cubic-bezier(.95,.05,.795,.035)",
                easeOutExpo: "cubic-bezier(.19,1,.22,1)",
                easeInOutExpo: "cubic-bezier(1,0,0,1)",
                easeInQuad: "cubic-bezier(.55,.085,.68,.53)",
                easeOutQuad: "cubic-bezier(.25,.46,.45,.94)",
                easeInOutQuad: "cubic-bezier(.455,.03,.515,.955)",
                easeInQuart: "cubic-bezier(.895,.03,.685,.22)",
                easeOutQuart: "cubic-bezier(.165,.84,.44,1)",
                easeInOutQuart: "cubic-bezier(.77,0,.175,1)",
                easeInQuint: "cubic-bezier(.755,.05,.855,.06)",
                easeOutQuint: "cubic-bezier(.23,1,.32,1)",
                easeInOutQuint: "cubic-bezier(.86,0,.07,1)",
                easeInSine: "cubic-bezier(.47,0,.745,.715)",
                easeOutSine: "cubic-bezier(.39,.575,.565,1)",
                easeInOutSine: "cubic-bezier(.445,.05,.55,.95)",
                easeInBack: "cubic-bezier(.6,-.28,.735,.045)",
                easeOutBack: "cubic-bezier(.175, .885,.32,1.275)",
                easeInOutBack: "cubic-bezier(.68,-.55,.265,1.55)",
            }),
            (t.cssHooks["transit:transform"] = {
                get: function (e) {
                    return t(e).data("transform") || new i();
                },
                set: function (e, n) {
                    var r = n;
                    r instanceof i || (r = new i(r)), (e.style[f.transform] = "WebkitTransform" !== f.transform || p ? r.toString() : r.toString(!0)), t(e).data("transform", r);
                },
            }),
            (t.cssHooks.transform = { set: t.cssHooks["transit:transform"].set }),
            t.fn.jquery < "1.8" &&
                ((t.cssHooks.transformOrigin = {
                    get: function (t) {
                        return t.style[f.transformOrigin];
                    },
                    set: function (t, e) {
                        t.style[f.transformOrigin] = e;
                    },
                }),
                (t.cssHooks.transition = {
                    get: function (t) {
                        return t.style[f.transition];
                    },
                    set: function (t, e) {
                        t.style[f.transition] = e;
                    },
                })),
            a("scale"),
            a("translate"),
            a("rotate"),
            a("rotateX"),
            a("rotateY"),
            a("rotate3d"),
            a("perspective"),
            a("skewX"),
            a("skewY"),
            a("x", !0),
            a("y", !0),
            (i.prototype = {
                setFromString: function (t, e) {
                    var n = "string" == typeof e ? e.split(",") : e.constructor === Array ? e : [e];
                    n.unshift(t), i.prototype.set.apply(this, n);
                },
                set: function (t) {
                    var e = Array.prototype.slice.apply(arguments, [1]);
                    this.setter[t] ? this.setter[t].apply(this, e) : (this[t] = e.join(","));
                },
                get: function (t) {
                    return this.getter[t] ? this.getter[t].apply(this) : this[t] || 0;
                },
                setter: {
                    rotate: function (t) {
                        this.rotate = c(t, "deg");
                    },
                    rotateX: function (t) {
                        this.rotateX = c(t, "deg");
                    },
                    rotateY: function (t) {
                        this.rotateY = c(t, "deg");
                    },
                    scale: function (t, e) {
                        void 0 === e && (e = t), (this.scale = t + "," + e);
                    },
                    skewX: function (t) {
                        this.skewX = c(t, "deg");
                    },
                    skewY: function (t) {
                        this.skewY = c(t, "deg");
                    },
                    perspective: function (t) {
                        this.perspective = c(t, "px");
                    },
                    x: function (t) {
                        this.set("translate", t, null);
                    },
                    y: function (t) {
                        this.set("translate", null, t);
                    },
                    translate: function (t, e) {
                        void 0 === this._translateX && (this._translateX = 0),
                            void 0 === this._translateY && (this._translateY = 0),
                            null !== t && void 0 !== t && (this._translateX = c(t, "px")),
                            null !== e && void 0 !== e && (this._translateY = c(e, "px")),
                            (this.translate = this._translateX + "," + this._translateY);
                    },
                },
                getter: {
                    x: function () {
                        return this._translateX || 0;
                    },
                    y: function () {
                        return this._translateY || 0;
                    },
                    scale: function () {
                        var t = (this.scale || "1,1").split(",");
                        return t[0] && (t[0] = parseFloat(t[0])), t[1] && (t[1] = parseFloat(t[1])), t[0] === t[1] ? t[0] : t;
                    },
                    rotate3d: function () {
                        for (var t = (this.rotate3d || "0,0,0,0deg").split(","), e = 0; 3 >= e; ++e) t[e] && (t[e] = parseFloat(t[e]));
                        return t[3] && (t[3] = c(t[3], "deg")), t;
                    },
                },
                parse: function (t) {
                    var e = this;
                    t.replace(/([a-zA-Z0-9]+)\((.*?)\)/g, function (t, n, i) {
                        e.setFromString(n, i);
                    });
                },
                toString: function (t) {
                    var e = [];
                    for (var n in this)
                        if (this.hasOwnProperty(n)) {
                            if (!f.transform3d && ("rotateX" === n || "rotateY" === n || "perspective" === n || "transformOrigin" === n)) continue;
                            "_" !== n[0] && e.push(t && "scale" === n ? n + "3d(" + this[n] + ",1)" : t && "translate" === n ? n + "3d(" + this[n] + ",0)" : n + "(" + this[n] + ")");
                        }
                    return e.join(" ");
                },
            }),
            (t.fn.transition = t.fn.transit = function (e, n, i, o) {
                var a = this,
                    l = 0,
                    c = !0;
                "function" == typeof n && ((o = n), (n = void 0)),
                    "function" == typeof i && ((o = i), (i = void 0)),
                    "undefined" != typeof e.easing && ((i = e.easing), delete e.easing),
                    "undefined" != typeof e.duration && ((n = e.duration), delete e.duration),
                    "undefined" != typeof e.complete && ((o = e.complete), delete e.complete),
                    "undefined" != typeof e.queue && ((c = e.queue), delete e.queue),
                    "undefined" != typeof e.delay && ((l = e.delay), delete e.delay),
                    "undefined" == typeof n && (n = t.fx.speeds._default),
                    "undefined" == typeof i && (i = t.cssEase._default),
                    (n = u(n));
                var h = s(e, n, i, l),
                    p = t.transit.enabled && f.transition,
                    d = p ? parseInt(n, 10) + parseInt(l, 10) : 0;
                if (0 === d) {
                    var m = function (t) {
                        a.css(e), o && o.apply(a), t && t();
                    };
                    return r(a, c, m), a;
                }
                var v = {},
                    y = function (n) {
                        var i = !1,
                            r = function () {
                                i && a.unbind(g, r),
                                    d > 0 &&
                                        a.each(function () {
                                            this.style[f.transition] = v[this] || null;
                                        }),
                                    "function" == typeof o && o.apply(a),
                                    "function" == typeof n && n();
                            };
                        d > 0 && g && t.transit.useTransitionEnd ? ((i = !0), a.bind(g, r)) : window.setTimeout(r, d),
                            a.each(function () {
                                d > 0 && (this.style[f.transition] = h), t(this).css(e);
                            });
                    },
                    b = function (t) {
                        this.offsetWidth, y(t);
                    };
                return r(a, c, b), this;
            }),
            (t.transit.getTransitionValue = s);
    })(jQuery),
    (function (t, e, n) {
        var r = {
                init: function (e) {
                    return this.each(function () {
                        var n = t(this),
                            i = n.data("lazyLinePainter");
                        if ((n.addClass("lazy-line"), !i)) {
                            var i = t.extend(
                                    { width: null, height: null, strokeWidth: 2, strokeColor: "#000", strokeCap: "round", strokeJoin: "round", strokeOpacity: 1, strokeDash: null, onComplete: null, delay: null, overrideKey: null },
                                    e
                                ),
                                r = null === i.overrideKey ? n.attr("id").replace("#", "") : i.overrideKey,
                                o = i.svgData[r].dimensions.width,
                                s = i.svgData[r].dimensions.height;
                            (i.svgData = i.svgData[r].strokepath),
                                null === i.width && (i.width = o),
                                null === i.height && (i.height = s),
                                (r = n.attr("id")),
                                (o = new Raphael(r, o, s)),
                                n.data("lazyLinePainter", {
                                    svgData: i.svgData,
                                    width: i.width,
                                    height: i.height,
                                    strokeWidth: i.strokeWidth,
                                    strokeColor: i.strokeColor,
                                    strokeCap: i.strokeCap,
                                    strokeJoin: i.strokeJoin,
                                    strokeOpacity: i.strokeOpacity,
                                    strokeDash: i.strokeDash,
                                    onComplete: i.onComplete,
                                    delay: i.delay,
                                    overrideKey: i.overrideKey,
                                    paper: o,
                                    count: 1,
                                    complete: !1,
                                    playhead: 0,
                                    setTimeOutHandler: [],
                                });
                        }
                    });
                },
                paint: function () {
                    return this.each(function () {
                        var e = t(this),
                            n = e.data("lazyLinePainter"),
                            i = function () {
                                e.css({ width: n.width, height: n.height }),
                                    t.each(n.svgData, function (t, i) {
                                        var r = n.paper.path(i.path);
                                        r.attr({ stroke: "none", "stroke-width": n.strokeWidth, "fill-opacity": 0 });
                                        var a = setTimeout(function () {
                                            s({
                                                count: n.count,
                                                canvas: n.paper,
                                                pathstr: r,
                                                duration: i.duration,
                                                attr: o(n, i),
                                                callback: function () {
                                                    n.setTimeOutHandler.splice(n.count, 1), n.count++, n.svgData.length + 1 == n.count && ((n.complete = !0), null !== n.onComplete && n.onComplete.call(e));
                                                },
                                            });
                                        }, n.playhead);
                                        (n.playhead += i.duration), n.setTimeOutHandler.push(a);
                                    });
                            };
                        null === n.delay ? i() : setTimeout(i, n.delay);
                    });
                },
                erase: function () {
                    return this.each(function () {
                        var e = t(this);
                        for (e.find("svg").empty(), d = e.data("lazyLinePainter"), i = 0; i < d.setTimeOutHandler.length; i++) clearTimeout(d.setTimeOutHandler[i]);
                        (d.playhead = 0), (d.count = 0), (d.complete = !1);
                    });
                },
                destroy: function () {
                    return this.each(function () {
                        var e = t(this);
                        e.data("lazyLinePainter"), e.removeData("lazyLinePainter"), e.remove();
                    });
                },
                stamp: function () {
                    return this.each(function () {
                        var e = t(this),
                            n = e.data("lazyLinePainter"),
                            r = function () {
                                for (e.css({ width: n.width, height: n.height }), i = 0; i < n.svgData.length; i++) n.paper.path(n.svgData[i].path).attr(o(n, n.svgData[i]));
                            };
                        null === n.delay ? r() : setTimeout(r, n.delay);
                    });
                },
            },
            o = function (t, e) {
                return {
                    stroke: e.strokeColor ? e.strokeColor : t.strokeColor,
                    "fill-opacity": 0,
                    "stroke-dasharray": e.strokeDash ? e.strokeDash : t.strokeDash,
                    "stroke-opacity": e.strokeOpacity ? e.strokeOpacity : t.strokeOpacity,
                    "stroke-width": e.strokeWidth ? e.strokeWidth : t.strokeWidth,
                    "stroke-linecap": e.strokeCap ? e.strokeCap : t.strokeCap,
                    "stroke-linejoin": e.strokeJoin ? e.strokeJoin : t.strokeJoin,
                };
            },
            s = function (t) {
                var e,
                    i = t.canvas,
                    r = t.pathstr,
                    o = t.duration,
                    s = t.attr,
                    a = t.callback;
                e = "string" == typeof r ? i.path(r).attr({ stroke: "none", fill: "none" }) : r;
                var l = i.path(e.getSubpath(0, 1)).attr(s),
                    c = e.getTotalLength(e);
                e.getPointAtLength(0);
                var u = new Date().getTime(),
                    h = setInterval(function () {
                        var t = new Date().getTime() - u,
                            i = e.getSubpath(0, (t / o) * c);
                        (s.path = i), l.animate(s, 25), t >= o && (clearInterval(h), a !== n && a(), e.remove());
                    }, 25);
            };
        t.fn.lazylinepainter = function (t) {
            return r[t] ? r[t].apply(this, Array.prototype.slice.call(arguments, 1)) : "object" != typeof t && t ? void 0 : r.init.apply(this, arguments);
        };
    })(jQuery, window),
    (function (t) {
        var e,
            n,
            i = {},
            r = document,
            o = window,
            s = r.documentElement,
            a = t.expando;
        (t.event.special.inview = {
            add: function (e) {
                i[e.guid + "-" + this[a]] = { data: e, $element: t(this) };
            },
            remove: function (t) {
                try {
                    delete i[t.guid + "-" + this[a]];
                } catch (e) {}
            },
        }),
            t(o).bind("scroll resize", function () {
                e = n = null;
            }),
            !s.addEventListener &&
                s.attachEvent &&
                s.attachEvent("onfocusin", function () {
                    n = null;
                }),
            setInterval(function () {
                var a,
                    l = t(),
                    c = 0;
                if (
                    (t.each(i, function (t, e) {
                        var n = e.data.selector,
                            i = e.$element;
                        l = l.add(n ? i.find(n) : i);
                    }),
                    (a = l.length))
                ) {
                    var u;
                    if (!(u = e)) {
                        var h = { height: o.innerHeight, width: o.innerWidth };
                        h.height || (!(u = r.compatMode) && t.support.boxModel) || ((u = "CSS1Compat" === u ? s : r.body), (h = { height: u.clientHeight, width: u.clientWidth })), (u = h);
                    }
                    for (e = u, n = n || { top: o.pageYOffset || s.scrollTop || r.body.scrollTop, left: o.pageXOffset || s.scrollLeft || r.body.scrollLeft }; a > c; c++)
                        if (t.contains(s, l[c])) {
                            u = t(l[c]);
                            var f = u.height(),
                                p = u.width(),
                                d = u.offset(),
                                h = u.data("inview");
                            if (!n || !e) break;
                            d.top + f > n.top && d.top < n.top + e.height && d.left + p > n.left && d.left < n.left + e.width
                                ? ((p = n.left > d.left ? "right" : n.left + e.width < d.left + p ? "left" : "both"),
                                  (f = n.top > d.top ? "bottom" : n.top + e.height < d.top + f ? "top" : "both"),
                                  (d = p + "-" + f),
                                  (!h || h !== d) && u.data("inview", d).trigger("inview", [!0, p, f]))
                                : h && u.data("inview", !1).trigger("inview", [!1]);
                        }
                }
            }, 250);
    })(jQuery),
    (function (t) {
        var e,
            n,
            i = "0.3.4",
            r = "hasOwnProperty",
            o = /[\.\/]/,
            s = "*",
            a = function () {},
            l = function (t, e) {
                return t - e;
            },
            c = { n: {} },
            u = function (t, i) {
                var r,
                    o = n,
                    s = Array.prototype.slice.call(arguments, 2),
                    a = u.listeners(t),
                    c = 0,
                    h = [],
                    f = {},
                    p = [],
                    d = e;
                (e = t), (n = 0);
                for (var g = 0, m = a.length; m > g; g++) "zIndex" in a[g] && (h.push(a[g].zIndex), a[g].zIndex < 0 && (f[a[g].zIndex] = a[g]));
                for (h.sort(l); h[c] < 0; ) if (((r = f[h[c++]]), p.push(r.apply(i, s)), n)) return (n = o), p;
                for (g = 0; m > g; g++)
                    if (((r = a[g]), "zIndex" in r))
                        if (r.zIndex == h[c]) {
                            if ((p.push(r.apply(i, s)), n)) break;
                            do if ((c++, (r = f[h[c]]), r && p.push(r.apply(i, s)), n)) break;
                            while (r);
                        } else f[r.zIndex] = r;
                    else if ((p.push(r.apply(i, s)), n)) break;
                return (n = o), (e = d), p.length ? p : null;
            };
        (u.listeners = function (t) {
            var e,
                n,
                i,
                r,
                a,
                l,
                u,
                h,
                f = t.split(o),
                p = c,
                d = [p],
                g = [];
            for (r = 0, a = f.length; a > r; r++) {
                for (h = [], l = 0, u = d.length; u > l; l++) for (p = d[l].n, n = [p[f[r]], p[s]], i = 2; i--; ) (e = n[i]), e && (h.push(e), (g = g.concat(e.f || [])));
                d = h;
            }
            return g;
        }),
            (u.on = function (t, e) {
                for (var n = t.split(o), i = c, r = 0, s = n.length; s > r; r++) (i = i.n), !i[n[r]] && (i[n[r]] = { n: {} }), (i = i[n[r]]);
                for (i.f = i.f || [], r = 0, s = i.f.length; s > r; r++) if (i.f[r] == e) return a;
                return (
                    i.f.push(e),
                    function (t) {
                        +t == +t && (e.zIndex = +t);
                    }
                );
            }),
            (u.stop = function () {
                n = 1;
            }),
            (u.nt = function (t) {
                return t ? new RegExp("(?:\\.|\\/|^)" + t + "(?:\\.|\\/|$)").test(e) : e;
            }),
            (u.off = u.unbind = function (t, e) {
                var n,
                    i,
                    a,
                    l,
                    u,
                    h,
                    f,
                    p = t.split(o),
                    d = [c];
                for (l = 0, u = p.length; u > l; l++)
                    for (h = 0; h < d.length; h += a.length - 2) {
                        if (((a = [h, 1]), (n = d[h].n), p[l] != s)) n[p[l]] && a.push(n[p[l]]);
                        else for (i in n) n[r](i) && a.push(n[i]);
                        d.splice.apply(d, a);
                    }
                for (l = 0, u = d.length; u > l; l++)
                    for (n = d[l]; n.n; ) {
                        if (e) {
                            if (n.f) {
                                for (h = 0, f = n.f.length; f > h; h++)
                                    if (n.f[h] == e) {
                                        n.f.splice(h, 1);
                                        break;
                                    }
                                !n.f.length && delete n.f;
                            }
                            for (i in n.n)
                                if (n.n[r](i) && n.n[i].f) {
                                    var g = n.n[i].f;
                                    for (h = 0, f = g.length; f > h; h++)
                                        if (g[h] == e) {
                                            g.splice(h, 1);
                                            break;
                                        }
                                    !g.length && delete n.n[i].f;
                                }
                        } else {
                            delete n.f;
                            for (i in n.n) n.n[r](i) && n.n[i].f && delete n.n[i].f;
                        }
                        n = n.n;
                    }
            }),
            (u.once = function (t, e) {
                var n = function () {
                    var i = e.apply(this, arguments);
                    return u.unbind(t, n), i;
                };
                return u.on(t, n);
            }),
            (u.version = i),
            (u.toString = function () {
                return "You are running Eve " + i;
            }),
            "undefined" != typeof module && module.exports
                ? (module.exports = u)
                : "undefined" != typeof define
                ? define("eve", [], function () {
                      return u;
                  })
                : (t.eve = u);
    })(this),
    (function () {
        function t(t) {
            for (var e = 0; e < sn.length; e++) sn[e].el.paper == t && sn.splice(e--, 1);
        }
        function e(t, e, n, r, s, a) {
            n = J(n);
            var l,
                c,
                u,
                h,
                f,
                p,
                d = t.ms,
                g = {},
                m = {},
                y = {};
            if (r)
                for (w = 0, _ = sn.length; _ > w; w++) {
                    var b = sn[w];
                    if (b.el.id == e.id && b.anim == t) {
                        b.percent != n ? (sn.splice(w, 1), (u = 1)) : (c = b), e.attr(b.totalOrigin);
                        break;
                    }
                }
            else r = +m;
            for (var w = 0, _ = t.percents.length; _ > w; w++) {
                if (t.percents[w] == n || t.percents[w] > r * t.top) {
                    (n = t.percents[w]), (f = t.percents[w - 1] || 0), (d = (d / t.top) * (n - f)), (h = t.percents[w + 1]), (l = t.anim[n]);
                    break;
                }
                r && e.attr(t.anim[t.percents[w]]);
            }
            if (l) {
                if (c) (c.initstatus = r), (c.start = new Date() - c.ms * r);
                else {
                    for (var T in l)
                        if (l[k](T) && (ee[k](T) || e.paper.customAttributes[k](T)))
                            switch (((g[T] = e.attr(T)), null == g[T] && (g[T] = te[T]), (m[T] = l[T]), ee[T])) {
                                case R:
                                    y[T] = (m[T] - g[T]) / d;
                                    break;
                                case "colour":
                                    g[T] = v.getRGB(g[T]);
                                    var C = v.getRGB(m[T]);
                                    y[T] = { r: (C.r - g[T].r) / d, g: (C.g - g[T].g) / d, b: (C.b - g[T].b) / d };
                                    break;
                                case "path":
                                    var $ = De(g[T], m[T]),
                                        S = $[1];
                                    for (g[T] = $[0], y[T] = [], w = 0, _ = g[T].length; _ > w; w++) {
                                        y[T][w] = [0];
                                        for (var M = 1, E = g[T][w].length; E > M; M++) y[T][w][M] = (S[w][M] - g[T][w][M]) / d;
                                    }
                                    break;
                                case "transform":
                                    var L = e._,
                                        D = He(L[T], m[T]);
                                    if (D)
                                        for (g[T] = D.from, m[T] = D.to, y[T] = [], y[T].real = !0, w = 0, _ = g[T].length; _ > w; w++)
                                            for (y[T][w] = [g[T][w][0]], M = 1, E = g[T][w].length; E > M; M++) y[T][w][M] = (m[T][w][M] - g[T][w][M]) / d;
                                    else {
                                        var B = e.matrix || new o(),
                                            j = {
                                                _: { transform: L.transform },
                                                getBBox: function () {
                                                    return e.getBBox(1);
                                                },
                                            };
                                        (g[T] = [B.a, B.b, B.c, B.d, B.e, B.f]),
                                            ze(j, m[T]),
                                            (m[T] = j._.transform),
                                            (y[T] = [(j.matrix.a - B.a) / d, (j.matrix.b - B.b) / d, (j.matrix.c - B.c) / d, (j.matrix.d - B.d) / d, (j.matrix.e - B.e) / d, (j.matrix.f - B.f) / d]);
                                    }
                                    break;
                                case "csv":
                                    var z = A(l[T])[P](x),
                                        O = A(g[T])[P](x);
                                    if ("clip-rect" == T) for (g[T] = O, y[T] = [], w = O.length; w--; ) y[T][w] = (z[w] - g[T][w]) / d;
                                    m[T] = z;
                                    break;
                                default:
                                    for (z = [][N](l[T]), O = [][N](g[T]), y[T] = [], w = e.paper.customAttributes[T].length; w--; ) y[T][w] = ((z[w] || 0) - (O[w] || 0)) / d;
                            }
                    var H = l.easing,
                        F = v.easing_formulas[H];
                    if (!F)
                        if (((F = A(H).match(G)), F && 5 == F.length)) {
                            var I = F;
                            F = function (t) {
                                return i(t, +I[1], +I[2], +I[3], +I[4], d);
                            };
                        } else F = he;
                    if (
                        ((p = l.start || t.start || +new Date()),
                        (b = {
                            anim: t,
                            percent: n,
                            timestamp: p,
                            start: p + (t.del || 0),
                            status: 0,
                            initstatus: r || 0,
                            stop: !1,
                            ms: d,
                            easing: F,
                            from: g,
                            diff: y,
                            to: m,
                            el: e,
                            callback: l.callback,
                            prev: f,
                            next: h,
                            repeat: a || t.times,
                            origin: e.attr(),
                            totalOrigin: s,
                        }),
                        sn.push(b),
                        r && !c && !u && ((b.stop = !0), (b.start = new Date() - d * r), 1 == sn.length))
                    )
                        return ln();
                    u && (b.start = new Date() - b.ms * r), 1 == sn.length && an(ln);
                }
                eve("raphael.anim.start." + e.id, e, t);
            }
        }
        function n(t, e) {
            var n = [],
                i = {};
            if (((this.ms = e), (this.times = 1), t)) {
                for (var r in t) t[k](r) && ((i[J(r)] = t[r]), n.push(J(r)));
                n.sort(ce);
            }
            (this.anim = i), (this.top = n[n.length - 1]), (this.percents = n);
        }
        function i(t, e, n, i, r, o) {
            function s(t, e) {
                var n, i, r, o, s, a;
                for (r = t, a = 0; 8 > a; a++) {
                    if (((o = l(r) - t), F(o) < e)) return r;
                    if (((s = (3 * h * r + 2 * u) * r + c), F(s) < 1e-6)) break;
                    r -= o / s;
                }
                if (((n = 0), (i = 1), (r = t), n > r)) return n;
                if (r > i) return i;
                for (; i > n; ) {
                    if (((o = l(r)), F(o - t) < e)) return r;
                    t > o ? (n = r) : (i = r), (r = (i - n) / 2 + n);
                }
                return r;
            }
            function a(t, e) {
                var n = s(t, e);
                return ((d * n + p) * n + f) * n;
            }
            function l(t) {
                return ((h * t + u) * t + c) * t;
            }
            var c = 3 * e,
                u = 3 * (i - e) - c,
                h = 1 - c - u,
                f = 3 * n,
                p = 3 * (r - n) - f,
                d = 1 - f - p;
            return a(t, 1 / (200 * o));
        }
        function r() {
            return this.x + L + this.y + L + this.width + " × " + this.height;
        }
        function o(t, e, n, i, r, o) {
            null != t ? ((this.a = +t), (this.b = +e), (this.c = +n), (this.d = +i), (this.e = +r), (this.f = +o)) : ((this.a = 1), (this.b = 0), (this.c = 0), (this.d = 1), (this.e = 0), (this.f = 0));
        }
        function s(t, e, n) {
            (t = v._path2curve(t)), (e = v._path2curve(e));
            for (var i, r, o, s, l, c, u, h, f, p, d = n ? 0 : [], g = 0, m = t.length; m > g; g++) {
                var y = t[g];
                if ("M" == y[0]) (i = l = y[1]), (r = c = y[2]);
                else {
                    "C" == y[0] ? ((f = [i, r].concat(y.slice(1))), (i = f[6]), (r = f[7])) : ((f = [i, r, i, r, l, c, l, c]), (i = l), (r = c));
                    for (var b = 0, x = e.length; x > b; b++) {
                        var w = e[b];
                        if ("M" == w[0]) (o = u = w[1]), (s = h = w[2]);
                        else {
                            "C" == w[0] ? ((p = [o, s].concat(w.slice(1))), (o = p[6]), (s = p[7])) : ((p = [o, s, o, s, u, h, u, h]), (o = u), (s = h));
                            var _ = a(f, p, n);
                            if (n) d += _;
                            else {
                                for (var k = 0, T = _.length; T > k; k++) (_[k].segment1 = g), (_[k].segment2 = b), (_[k].bez1 = f), (_[k].bez2 = p);
                                d = d.concat(_);
                            }
                        }
                    }
                }
            }
            return d;
        }
        function a(t, e, n) {
            var i = v.bezierBBox(t),
                r = v.bezierBBox(e);
            if (!v.isBBoxIntersect(i, r)) return n ? 0 : [];
            for (var o = u.apply(0, t), s = u.apply(0, e), a = ~~(o / 5), c = ~~(s / 5), h = [], f = [], p = {}, d = n ? 0 : [], g = 0; a + 1 > g; g++) {
                var m = v.findDotsAtSegment.apply(v, t.concat(g / a));
                h.push({ x: m.x, y: m.y, t: g / a });
            }
            for (g = 0; c + 1 > g; g++) (m = v.findDotsAtSegment.apply(v, e.concat(g / c))), f.push({ x: m.x, y: m.y, t: g / c });
            for (g = 0; a > g; g++)
                for (var y = 0; c > y; y++) {
                    var b = h[g],
                        x = h[g + 1],
                        w = f[y],
                        _ = f[y + 1],
                        k = F(x.x - b.x) < 0.001 ? "y" : "x",
                        T = F(_.x - w.x) < 0.001 ? "y" : "x",
                        C = l(b.x, b.y, x.x, x.y, w.x, w.y, _.x, _.y);
                    if (C) {
                        if (p[C.x.toFixed(4)] == C.y.toFixed(4)) continue;
                        p[C.x.toFixed(4)] = C.y.toFixed(4);
                        var $ = b.t + F((C[k] - b[k]) / (x[k] - b[k])) * (x.t - b.t),
                            S = w.t + F((C[T] - w[T]) / (_[T] - w[T])) * (_.t - w.t);
                        $ >= 0 && 1 >= $ && S >= 0 && 1 >= S && (n ? d++ : d.push({ x: C.x, y: C.y, t1: $, t2: S }));
                    }
                }
            return d;
        }
        function l(t, e, n, i, r, o, s, a) {
            if (!(O(t, n) < H(r, s) || H(t, n) > O(r, s) || O(e, i) < H(o, a) || H(e, i) > O(o, a))) {
                var l = (t * i - e * n) * (r - s) - (t - n) * (r * a - o * s),
                    c = (t * i - e * n) * (o - a) - (e - i) * (r * a - o * s),
                    u = (t - n) * (o - a) - (e - i) * (r - s);
                if (!u) return;
                var h = l / u,
                    f = c / u,
                    p = +h.toFixed(2),
                    d = +f.toFixed(2);
                if (p < +H(t, n).toFixed(2) || p > +O(t, n).toFixed(2) || p < +H(r, s).toFixed(2) || p > +O(r, s).toFixed(2) || d < +H(e, i).toFixed(2) || d > +O(e, i).toFixed(2) || d < +H(o, a).toFixed(2) || d > +O(o, a).toFixed(2))
                    return;
                return { x: h, y: f };
            }
        }
        function c(t, e, n, i, r, o, s, a, l) {
            if (!(0 > l || u(t, e, n, i, r, o, s, a) < l)) {
                var c,
                    h = 1,
                    f = h / 2,
                    p = h - f,
                    d = 0.01;
                for (c = u(t, e, n, i, r, o, s, a, p); F(c - l) > d; ) (f /= 2), (p += (l > c ? 1 : -1) * f), (c = u(t, e, n, i, r, o, s, a, p));
                return p;
            }
        }
        function u(t, e, n, i, r, o, s, a, l) {
            null == l && (l = 1), (l = l > 1 ? 1 : 0 > l ? 0 : l);
            for (
                var c = l / 2,
                    u = 12,
                    f = [-0.1252, 0.1252, -0.3678, 0.3678, -0.5873, 0.5873, -0.7699, 0.7699, -0.9041, 0.9041, -0.9816, 0.9816],
                    p = [0.2491, 0.2491, 0.2335, 0.2335, 0.2032, 0.2032, 0.1601, 0.1601, 0.1069, 0.1069, 0.0472, 0.0472],
                    d = 0,
                    g = 0;
                u > g;
                g++
            ) {
                var m = c * f[g] + c,
                    v = h(m, t, n, r, s),
                    y = h(m, e, i, o, a),
                    b = v * v + y * y;
                d += p[g] * z.sqrt(b);
            }
            return c * d;
        }
        function h(t, e, n, i, r) {
            var o = -3 * e + 9 * n - 9 * i + 3 * r,
                s = t * o + 6 * e - 12 * n + 6 * i;
            return t * s - 3 * e + 3 * n;
        }
        function f(t, e) {
            for (var n = [], i = 0, r = t.length; r - 2 * !e > i; i += 2) {
                var o = [
                    { x: +t[i - 2], y: +t[i - 1] },
                    { x: +t[i], y: +t[i + 1] },
                    { x: +t[i + 2], y: +t[i + 3] },
                    { x: +t[i + 4], y: +t[i + 5] },
                ];
                e
                    ? i
                        ? r - 4 == i
                            ? (o[3] = { x: +t[0], y: +t[1] })
                            : r - 2 == i && ((o[2] = { x: +t[0], y: +t[1] }), (o[3] = { x: +t[2], y: +t[3] }))
                        : (o[0] = { x: +t[r - 2], y: +t[r - 1] })
                    : r - 4 == i
                    ? (o[3] = o[2])
                    : i || (o[0] = { x: +t[i], y: +t[i + 1] }),
                    n.push(["C", (-o[0].x + 6 * o[1].x + o[2].x) / 6, (-o[0].y + 6 * o[1].y + o[2].y) / 6, (o[1].x + 6 * o[2].x - o[3].x) / 6, (o[1].y + 6 * o[2].y - o[3].y) / 6, o[2].x, o[2].y]);
            }
            return n;
        }
        function p() {
            return this.hex;
        }
        function d(t, e, n) {
            function i() {
                var r = Array.prototype.slice.call(arguments, 0),
                    o = r.join("␀"),
                    s = (i.cache = i.cache || {}),
                    a = (i.count = i.count || []);
                return s[k](o) ? (g(a, o), n ? n(s[o]) : s[o]) : (a.length >= 1e3 && delete s[a.shift()], a.push(o), (s[o] = t[S](e, r)), n ? n(s[o]) : s[o]);
            }
            return i;
        }
        function g(t, e) {
            for (var n = 0, i = t.length; i > n; n++) if (t[n] === e) return t.push(t.splice(n, 1)[0]);
        }
        function m(t) {
            if (Object(t) !== t) return t;
            var e = new t.constructor();
            for (var n in t) t[k](n) && (e[n] = m(t[n]));
            return e;
        }
        function v(t) {
            if (v.is(t, "function")) return y ? t() : eve.on("raphael.DOMload", t);
            if (v.is(t, q)) return v._engine.create[S](v, t.splice(0, 3 + v.is(t[0], R))).add(t);
            var e = Array.prototype.slice.call(arguments, 0);
            if (v.is(e[e.length - 1], "function")) {
                var n = e.pop();
                return y
                    ? n.call(v._engine.create[S](v, e))
                    : eve.on("raphael.DOMload", function () {
                          n.call(v._engine.create[S](v, e));
                      });
            }
            return v._engine.create[S](v, arguments);
        }
        (v.version = "2.1.0"), (v.eve = eve);
        var y,
            b,
            x = /[, ]+/,
            w = { circle: 1, rect: 1, path: 1, ellipse: 1, text: 1, image: 1 },
            _ = /\{(\d+)\}/g,
            k = "hasOwnProperty",
            T = { doc: document, win: window },
            C = { was: Object.prototype[k].call(T.win, "Raphael"), is: T.win.Raphael },
            $ = function () {
                this.ca = this.customAttributes = {};
            },
            S = "apply",
            N = "concat",
            M = "createTouch" in T.doc,
            E = "",
            L = " ",
            A = String,
            P = "split",
            D = "click dblclick mousedown mousemove mouseout mouseover mouseup touchstart touchmove touchend touchcancel"[P](L),
            B = { mousedown: "touchstart", mousemove: "touchmove", mouseup: "touchend" },
            j = A.prototype.toLowerCase,
            z = Math,
            O = z.max,
            H = z.min,
            F = z.abs,
            I = z.pow,
            V = z.PI,
            R = "number",
            W = "string",
            q = "array",
            X = Object.prototype.toString,
            Y =
                ((v._ISURL = /^url\(['"]?([^\)]+?)['"]?\)$/i),
                /^\s*((#[a-f\d]{6})|(#[a-f\d]{3})|rgba?\(\s*([\d\.]+%?\s*,\s*[\d\.]+%?\s*,\s*[\d\.]+%?(?:\s*,\s*[\d\.]+%?)?)\s*\)|hsba?\(\s*([\d\.]+(?:deg|\xb0|%)?\s*,\s*[\d\.]+%?\s*,\s*[\d\.]+(?:%?\s*,\s*[\d\.]+)?)%?\s*\)|hsla?\(\s*([\d\.]+(?:deg|\xb0|%)?\s*,\s*[\d\.]+%?\s*,\s*[\d\.]+(?:%?\s*,\s*[\d\.]+)?)%?\s*\))\s*$/i),
            U = { NaN: 1, Infinity: 1, "-Infinity": 1 },
            G = /^(?:cubic-)?bezier\(([^,]+),([^,]+),([^,]+),([^\)]+)\)/,
            Q = z.round,
            J = parseFloat,
            K = parseInt,
            Z = A.prototype.toUpperCase,
            te = (v._availableAttrs = {
                "arrow-end": "none",
                "arrow-start": "none",
                blur: 0,
                "clip-rect": "0 0 1e9 1e9",
                cursor: "default",
                cx: 0,
                cy: 0,
                fill: "#fff",
                "fill-opacity": 1,
                font: '10px "Arial"',
                "font-family": '"Arial"',
                "font-size": "10",
                "font-style": "normal",
                "font-weight": 400,
                gradient: 0,
                height: 0,
                href: "http://raphaeljs.com/",
                "letter-spacing": 0,
                opacity: 1,
                path: "M0,0",
                r: 0,
                rx: 0,
                ry: 0,
                src: "",
                stroke: "#000",
                "stroke-dasharray": "",
                "stroke-linecap": "butt",
                "stroke-linejoin": "butt",
                "stroke-miterlimit": 0,
                "stroke-opacity": 1,
                "stroke-width": 1,
                target: "_blank",
                "text-anchor": "middle",
                title: "Raphael",
                transform: "",
                width: 0,
                x: 0,
                y: 0,
            }),
            ee = (v._availableAnimAttrs = {
                blur: R,
                "clip-rect": "csv",
                cx: R,
                cy: R,
                fill: "colour",
                "fill-opacity": R,
                "font-size": R,
                height: R,
                opacity: R,
                path: "path",
                r: R,
                rx: R,
                ry: R,
                stroke: "colour",
                "stroke-opacity": R,
                "stroke-width": R,
                transform: "transform",
                width: R,
                x: R,
                y: R,
            }),
            ne = /[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*/,
            ie = { hs: 1, rg: 1 },
            re = /,?([achlmqrstvxz]),?/gi,
            oe = /([achlmrqstvz])[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029,]*((-?\d*\.?\d*(?:e[\-+]?\d+)?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*)+)/gi,
            se = /([rstm])[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029,]*((-?\d*\.?\d*(?:e[\-+]?\d+)?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*)+)/gi,
            ae = /(-?\d*\.?\d*(?:e[\-+]?\d+)?)[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*/gi,
            le =
                ((v._radial_gradient = /^r(?:\(([^,]+?)[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*([^\)]+?)\))?/),
                {}),
            ce = function (t, e) {
                return J(t) - J(e);
            },
            ue = function () {},
            he = function (t) {
                return t;
            },
            fe = (v._rectPath = function (t, e, n, i, r) {
                return r
                    ? [
                          ["M", t + r, e],
                          ["l", n - 2 * r, 0],
                          ["a", r, r, 0, 0, 1, r, r],
                          ["l", 0, i - 2 * r],
                          ["a", r, r, 0, 0, 1, -r, r],
                          ["l", 2 * r - n, 0],
                          ["a", r, r, 0, 0, 1, -r, -r],
                          ["l", 0, 2 * r - i],
                          ["a", r, r, 0, 0, 1, r, -r],
                          ["z"],
                      ]
                    : [["M", t, e], ["l", n, 0], ["l", 0, i], ["l", -n, 0], ["z"]];
            }),
            pe = function (t, e, n, i) {
                return null == i && (i = n), [["M", t, e], ["m", 0, -i], ["a", n, i, 0, 1, 1, 0, 2 * i], ["a", n, i, 0, 1, 1, 0, -2 * i], ["z"]];
            },
            de = (v._getPath = {
                path: function (t) {
                    return t.attr("path");
                },
                circle: function (t) {
                    var e = t.attrs;
                    return pe(e.cx, e.cy, e.r);
                },
                ellipse: function (t) {
                    var e = t.attrs;
                    return pe(e.cx, e.cy, e.rx, e.ry);
                },
                rect: function (t) {
                    var e = t.attrs;
                    return fe(e.x, e.y, e.width, e.height, e.r);
                },
                image: function (t) {
                    var e = t.attrs;
                    return fe(e.x, e.y, e.width, e.height);
                },
                text: function (t) {
                    var e = t._getBBox();
                    return fe(e.x, e.y, e.width, e.height);
                },
            }),
            ge = (v.mapPath = function (t, e) {
                if (!e) return t;
                var n, i, r, o, s, a, l;
                for (t = De(t), r = 0, s = t.length; s > r; r++) for (l = t[r], o = 1, a = l.length; a > o; o += 2) (n = e.x(l[o], l[o + 1])), (i = e.y(l[o], l[o + 1])), (l[o] = n), (l[o + 1] = i);
                return t;
            });
        if (((v._g = T), (v.type = T.win.SVGAngle || T.doc.implementation.hasFeature("http://www.w3.org/TR/SVG11/feature#BasicStructure", "1.1") ? "SVG" : "VML"), "VML" == v.type)) {
            var me,
                ve = T.doc.createElement("div");
            if (((ve.innerHTML = '<v:shape adj="1"/>'), (me = ve.firstChild), (me.style.behavior = "url(#default#VML)"), !me || "object" != typeof me.adj)) return (v.type = E);
            ve = null;
        }
        (v.svg = !(v.vml = "VML" == v.type)),
            (v._Paper = $),
            (v.fn = b = $.prototype = v.prototype),
            (v._id = 0),
            (v._oid = 0),
            (v.is = function (t, e) {
                return (
                    (e = j.call(e)),
                    "finite" == e
                        ? !U[k](+t)
                        : "array" == e
                        ? t instanceof Array
                        : ("null" == e && null === t) || (e == typeof t && null !== t) || ("object" == e && t === Object(t)) || ("array" == e && Array.isArray && Array.isArray(t)) || X.call(t).slice(8, -1).toLowerCase() == e
                );
            }),
            (v.angle = function (t, e, n, i, r, o) {
                if (null == r) {
                    var s = t - n,
                        a = e - i;
                    return s || a ? (180 + (180 * z.atan2(-a, -s)) / V + 360) % 360 : 0;
                }
                return v.angle(t, e, r, o) - v.angle(n, i, r, o);
            }),
            (v.rad = function (t) {
                return ((t % 360) * V) / 180;
            }),
            (v.deg = function (t) {
                return ((180 * t) / V) % 360;
            }),
            (v.snapTo = function (t, e, n) {
                if (((n = v.is(n, "finite") ? n : 10), v.is(t, q))) {
                    for (var i = t.length; i--; ) if (F(t[i] - e) <= n) return t[i];
                } else {
                    t = +t;
                    var r = e % t;
                    if (n > r) return e - r;
                    if (r > t - n) return e - r + t;
                }
                return e;
            });
        v.createUUID = (function (t, e) {
            return function () {
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(t, e).toUpperCase();
            };
        })(/[xy]/g, function (t) {
            var e = (16 * z.random()) | 0,
                n = "x" == t ? e : (3 & e) | 8;
            return n.toString(16);
        });
        v.setWindow = function (t) {
            eve("raphael.setWindow", v, T.win, t), (T.win = t), (T.doc = T.win.document), v._engine.initWin && v._engine.initWin(T.win);
        };
        var ye = function (t) {
                if (v.vml) {
                    var e,
                        n = /^\s+|\s+$/g;
                    try {
                        var i = new ActiveXObject("htmlfile");
                        i.write("<body>"), i.close(), (e = i.body);
                    } catch (r) {
                        e = createPopup().document.body;
                    }
                    var o = e.createTextRange();
                    ye = d(function (t) {
                        try {
                            e.style.color = A(t).replace(n, E);
                            var i = o.queryCommandValue("ForeColor");
                            return (i = ((255 & i) << 16) | (65280 & i) | ((16711680 & i) >>> 16)), "#" + ("000000" + i.toString(16)).slice(-6);
                        } catch (r) {
                            return "none";
                        }
                    });
                } else {
                    var s = T.doc.createElement("i");
                    (s.title = "Raphaël Colour Picker"),
                        (s.style.display = "none"),
                        T.doc.body.appendChild(s),
                        (ye = d(function (t) {
                            return (s.style.color = t), T.doc.defaultView.getComputedStyle(s, E).getPropertyValue("color");
                        }));
                }
                return ye(t);
            },
            be = function () {
                return "hsb(" + [this.h, this.s, this.b] + ")";
            },
            xe = function () {
                return "hsl(" + [this.h, this.s, this.l] + ")";
            },
            we = function () {
                return this.hex;
            },
            _e = function (t, e, n) {
                if ((null == e && v.is(t, "object") && "r" in t && "g" in t && "b" in t && ((n = t.b), (e = t.g), (t = t.r)), null == e && v.is(t, W))) {
                    var i = v.getRGB(t);
                    (t = i.r), (e = i.g), (n = i.b);
                }
                return (t > 1 || e > 1 || n > 1) && ((t /= 255), (e /= 255), (n /= 255)), [t, e, n];
            },
            ke = function (t, e, n, i) {
                (t *= 255), (e *= 255), (n *= 255);
                var r = { r: t, g: e, b: n, hex: v.rgb(t, e, n), toString: we };
                return v.is(i, "finite") && (r.opacity = i), r;
            };
        (v.color = function (t) {
            var e;
            return (
                v.is(t, "object") && "h" in t && "s" in t && "b" in t
                    ? ((e = v.hsb2rgb(t)), (t.r = e.r), (t.g = e.g), (t.b = e.b), (t.hex = e.hex))
                    : v.is(t, "object") && "h" in t && "s" in t && "l" in t
                    ? ((e = v.hsl2rgb(t)), (t.r = e.r), (t.g = e.g), (t.b = e.b), (t.hex = e.hex))
                    : (v.is(t, "string") && (t = v.getRGB(t)),
                      v.is(t, "object") && "r" in t && "g" in t && "b" in t
                          ? ((e = v.rgb2hsl(t)), (t.h = e.h), (t.s = e.s), (t.l = e.l), (e = v.rgb2hsb(t)), (t.v = e.b))
                          : ((t = { hex: "none" }), (t.r = t.g = t.b = t.h = t.s = t.v = t.l = -1))),
                (t.toString = we),
                t
            );
        }),
            (v.hsb2rgb = function (t, e, n, i) {
                this.is(t, "object") && "h" in t && "s" in t && "b" in t && ((n = t.b), (e = t.s), (t = t.h), (i = t.o)), (t *= 360);
                var r, o, s, a, l;
                return (t = (t % 360) / 60), (l = n * e), (a = l * (1 - F((t % 2) - 1))), (r = o = s = n - l), (t = ~~t), (r += [l, a, 0, 0, a, l][t]), (o += [a, l, l, a, 0, 0][t]), (s += [0, 0, a, l, l, a][t]), ke(r, o, s, i);
            }),
            (v.hsl2rgb = function (t, e, n, i) {
                this.is(t, "object") && "h" in t && "s" in t && "l" in t && ((n = t.l), (e = t.s), (t = t.h)), (t > 1 || e > 1 || n > 1) && ((t /= 360), (e /= 100), (n /= 100)), (t *= 360);
                var r, o, s, a, l;
                return (
                    (t = (t % 360) / 60),
                    (l = 2 * e * (0.5 > n ? n : 1 - n)),
                    (a = l * (1 - F((t % 2) - 1))),
                    (r = o = s = n - l / 2),
                    (t = ~~t),
                    (r += [l, a, 0, 0, a, l][t]),
                    (o += [a, l, l, a, 0, 0][t]),
                    (s += [0, 0, a, l, l, a][t]),
                    ke(r, o, s, i)
                );
            }),
            (v.rgb2hsb = function (t, e, n) {
                (n = _e(t, e, n)), (t = n[0]), (e = n[1]), (n = n[2]);
                var i, r, o, s;
                return (
                    (o = O(t, e, n)),
                    (s = o - H(t, e, n)),
                    (i = 0 == s ? null : o == t ? (e - n) / s : o == e ? (n - t) / s + 2 : (t - e) / s + 4),
                    (i = (((i + 360) % 6) * 60) / 360),
                    (r = 0 == s ? 0 : s / o),
                    { h: i, s: r, b: o, toString: be }
                );
            }),
            (v.rgb2hsl = function (t, e, n) {
                (n = _e(t, e, n)), (t = n[0]), (e = n[1]), (n = n[2]);
                var i, r, o, s, a, l;
                return (
                    (s = O(t, e, n)),
                    (a = H(t, e, n)),
                    (l = s - a),
                    (i = 0 == l ? null : s == t ? (e - n) / l : s == e ? (n - t) / l + 2 : (t - e) / l + 4),
                    (i = (((i + 360) % 6) * 60) / 360),
                    (o = (s + a) / 2),
                    (r = 0 == l ? 0 : 0.5 > o ? l / (2 * o) : l / (2 - 2 * o)),
                    { h: i, s: r, l: o, toString: xe }
                );
            }),
            (v._path2string = function () {
                return this.join(",").replace(re, "$1");
            });
        v._preload = function (t, e) {
            var n = T.doc.createElement("img");
            (n.style.cssText = "position:absolute;left:-9999em;top:-9999em"),
                (n.onload = function () {
                    e.call(this), (this.onload = null), T.doc.body.removeChild(this);
                }),
                (n.onerror = function () {
                    T.doc.body.removeChild(this);
                }),
                T.doc.body.appendChild(n),
                (n.src = t);
        };
        (v.getRGB = d(function (t) {
            if (!t || (t = A(t)).indexOf("-") + 1) return { r: -1, g: -1, b: -1, hex: "none", error: 1, toString: p };
            if ("none" == t) return { r: -1, g: -1, b: -1, hex: "none", toString: p };
            !ie[k](t.toLowerCase().substring(0, 2)) && "#" != t.charAt() && (t = ye(t));
            var e,
                n,
                i,
                r,
                o,
                s,
                a = t.match(Y);
            return a
                ? (a[2] && ((i = K(a[2].substring(5), 16)), (n = K(a[2].substring(3, 5), 16)), (e = K(a[2].substring(1, 3), 16))),
                  a[3] && ((i = K((o = a[3].charAt(3)) + o, 16)), (n = K((o = a[3].charAt(2)) + o, 16)), (e = K((o = a[3].charAt(1)) + o, 16))),
                  a[4] &&
                      ((s = a[4][P](ne)),
                      (e = J(s[0])),
                      "%" == s[0].slice(-1) && (e *= 2.55),
                      (n = J(s[1])),
                      "%" == s[1].slice(-1) && (n *= 2.55),
                      (i = J(s[2])),
                      "%" == s[2].slice(-1) && (i *= 2.55),
                      "rgba" == a[1].toLowerCase().slice(0, 4) && (r = J(s[3])),
                      s[3] && "%" == s[3].slice(-1) && (r /= 100)),
                  a[5]
                      ? ((s = a[5][P](ne)),
                        (e = J(s[0])),
                        "%" == s[0].slice(-1) && (e *= 2.55),
                        (n = J(s[1])),
                        "%" == s[1].slice(-1) && (n *= 2.55),
                        (i = J(s[2])),
                        "%" == s[2].slice(-1) && (i *= 2.55),
                        ("deg" == s[0].slice(-3) || "°" == s[0].slice(-1)) && (e /= 360),
                        "hsba" == a[1].toLowerCase().slice(0, 4) && (r = J(s[3])),
                        s[3] && "%" == s[3].slice(-1) && (r /= 100),
                        v.hsb2rgb(e, n, i, r))
                      : a[6]
                      ? ((s = a[6][P](ne)),
                        (e = J(s[0])),
                        "%" == s[0].slice(-1) && (e *= 2.55),
                        (n = J(s[1])),
                        "%" == s[1].slice(-1) && (n *= 2.55),
                        (i = J(s[2])),
                        "%" == s[2].slice(-1) && (i *= 2.55),
                        ("deg" == s[0].slice(-3) || "°" == s[0].slice(-1)) && (e /= 360),
                        "hsla" == a[1].toLowerCase().slice(0, 4) && (r = J(s[3])),
                        s[3] && "%" == s[3].slice(-1) && (r /= 100),
                        v.hsl2rgb(e, n, i, r))
                      : ((a = { r: e, g: n, b: i, toString: p }), (a.hex = "#" + (16777216 | i | (n << 8) | (e << 16)).toString(16).slice(1)), v.is(r, "finite") && (a.opacity = r), a))
                : { r: -1, g: -1, b: -1, hex: "none", error: 1, toString: p };
        }, v)),
            (v.hsb = d(function (t, e, n) {
                return v.hsb2rgb(t, e, n).hex;
            })),
            (v.hsl = d(function (t, e, n) {
                return v.hsl2rgb(t, e, n).hex;
            })),
            (v.rgb = d(function (t, e, n) {
                return "#" + (16777216 | n | (e << 8) | (t << 16)).toString(16).slice(1);
            })),
            (v.getColor = function (t) {
                var e = (this.getColor.start = this.getColor.start || { h: 0, s: 1, b: t || 0.75 }),
                    n = this.hsb2rgb(e.h, e.s, e.b);
                return (e.h += 0.075), e.h > 1 && ((e.h = 0), (e.s -= 0.2), e.s <= 0 && (this.getColor.start = { h: 0, s: 1, b: e.b })), n.hex;
            }),
            (v.getColor.reset = function () {
                delete this.start;
            }),
            (v.parsePathString = function (t) {
                if (!t) return null;
                var e = Te(t);
                if (e.arr) return $e(e.arr);
                var n = { a: 7, c: 6, h: 1, l: 2, m: 2, r: 4, q: 4, s: 4, t: 2, v: 1, z: 0 },
                    i = [];
                return (
                    v.is(t, q) && v.is(t[0], q) && (i = $e(t)),
                    i.length ||
                        A(t).replace(oe, function (t, e, r) {
                            var o = [],
                                s = e.toLowerCase();
                            if (
                                (r.replace(ae, function (t, e) {
                                    e && o.push(+e);
                                }),
                                "m" == s && o.length > 2 && (i.push([e][N](o.splice(0, 2))), (s = "l"), (e = "m" == e ? "l" : "L")),
                                "r" == s)
                            )
                                i.push([e][N](o));
                            else for (; o.length >= n[s] && (i.push([e][N](o.splice(0, n[s]))), n[s]); );
                        }),
                    (i.toString = v._path2string),
                    (e.arr = $e(i)),
                    i
                );
            }),
            (v.parseTransformString = d(function (t) {
                if (!t) return null;
                var e = [];
                return (
                    v.is(t, q) && v.is(t[0], q) && (e = $e(t)),
                    e.length ||
                        A(t).replace(se, function (t, n, i) {
                            {
                                var r = [];
                                j.call(n);
                            }
                            i.replace(ae, function (t, e) {
                                e && r.push(+e);
                            }),
                                e.push([n][N](r));
                        }),
                    (e.toString = v._path2string),
                    e
                );
            }));
        var Te = function (t) {
            var e = (Te.ps = Te.ps || {});
            return (
                e[t] ? (e[t].sleep = 100) : (e[t] = { sleep: 100 }),
                setTimeout(function () {
                    for (var n in e) e[k](n) && n != t && (e[n].sleep--, !e[n].sleep && delete e[n]);
                }),
                e[t]
            );
        };
        (v.findDotsAtSegment = function (t, e, n, i, r, o, s, a, l) {
            var c = 1 - l,
                u = I(c, 3),
                h = I(c, 2),
                f = l * l,
                p = f * l,
                d = u * t + 3 * h * l * n + 3 * c * l * l * r + p * s,
                g = u * e + 3 * h * l * i + 3 * c * l * l * o + p * a,
                m = t + 2 * l * (n - t) + f * (r - 2 * n + t),
                v = e + 2 * l * (i - e) + f * (o - 2 * i + e),
                y = n + 2 * l * (r - n) + f * (s - 2 * r + n),
                b = i + 2 * l * (o - i) + f * (a - 2 * o + i),
                x = c * t + l * n,
                w = c * e + l * i,
                _ = c * r + l * s,
                k = c * o + l * a,
                T = 90 - (180 * z.atan2(m - y, v - b)) / V;
            return (m > y || b > v) && (T += 180), { x: d, y: g, m: { x: m, y: v }, n: { x: y, y: b }, start: { x: x, y: w }, end: { x: _, y: k }, alpha: T };
        }),
            (v.bezierBBox = function (t, e, n, i, r, o, s, a) {
                v.is(t, "array") || (t = [t, e, n, i, r, o, s, a]);
                var l = Pe.apply(null, t);
                return { x: l.min.x, y: l.min.y, x2: l.max.x, y2: l.max.y, width: l.max.x - l.min.x, height: l.max.y - l.min.y };
            }),
            (v.isPointInsideBBox = function (t, e, n) {
                return e >= t.x && e <= t.x2 && n >= t.y && n <= t.y2;
            }),
            (v.isBBoxIntersect = function (t, e) {
                var n = v.isPointInsideBBox;
                return (
                    n(e, t.x, t.y) ||
                    n(e, t.x2, t.y) ||
                    n(e, t.x, t.y2) ||
                    n(e, t.x2, t.y2) ||
                    n(t, e.x, e.y) ||
                    n(t, e.x2, e.y) ||
                    n(t, e.x, e.y2) ||
                    n(t, e.x2, e.y2) ||
                    (((t.x < e.x2 && t.x > e.x) || (e.x < t.x2 && e.x > t.x)) && ((t.y < e.y2 && t.y > e.y) || (e.y < t.y2 && e.y > t.y)))
                );
            }),
            (v.pathIntersection = function (t, e) {
                return s(t, e);
            }),
            (v.pathIntersectionNumber = function (t, e) {
                return s(t, e, 1);
            }),
            (v.isPointInsidePath = function (t, e, n) {
                var i = v.pathBBox(t);
                return (
                    v.isPointInsideBBox(i, e, n) &&
                    s(
                        t,
                        [
                            ["M", e, n],
                            ["H", i.x2 + 10],
                        ],
                        1
                    ) %
                        2 ==
                        1
                );
            }),
            (v._removedFactory = function (t) {
                return function () {
                    eve("raphael.log", null, "Raphaël: you are calling to method “" + t + "” of removed object", t);
                };
            });
        var Ce = (v.pathBBox = function (t) {
                var e = Te(t);
                if (e.bbox) return e.bbox;
                if (!t) return { x: 0, y: 0, width: 0, height: 0, x2: 0, y2: 0 };
                t = De(t);
                for (var n, i = 0, r = 0, o = [], s = [], a = 0, l = t.length; l > a; a++)
                    if (((n = t[a]), "M" == n[0])) (i = n[1]), (r = n[2]), o.push(i), s.push(r);
                    else {
                        var c = Pe(i, r, n[1], n[2], n[3], n[4], n[5], n[6]);
                        (o = o[N](c.min.x, c.max.x)), (s = s[N](c.min.y, c.max.y)), (i = n[5]), (r = n[6]);
                    }
                var u = H[S](0, o),
                    h = H[S](0, s),
                    f = O[S](0, o),
                    p = O[S](0, s),
                    d = { x: u, y: h, x2: f, y2: p, width: f - u, height: p - h };
                return (e.bbox = m(d)), d;
            }),
            $e = function (t) {
                var e = m(t);
                return (e.toString = v._path2string), e;
            },
            Se = (v._pathToRelative = function (t) {
                var e = Te(t);
                if (e.rel) return $e(e.rel);
                (v.is(t, q) && v.is(t && t[0], q)) || (t = v.parsePathString(t));
                var n = [],
                    i = 0,
                    r = 0,
                    o = 0,
                    s = 0,
                    a = 0;
                "M" == t[0][0] && ((i = t[0][1]), (r = t[0][2]), (o = i), (s = r), a++, n.push(["M", i, r]));
                for (var l = a, c = t.length; c > l; l++) {
                    var u = (n[l] = []),
                        h = t[l];
                    if (h[0] != j.call(h[0]))
                        switch (((u[0] = j.call(h[0])), u[0])) {
                            case "a":
                                (u[1] = h[1]), (u[2] = h[2]), (u[3] = h[3]), (u[4] = h[4]), (u[5] = h[5]), (u[6] = +(h[6] - i).toFixed(3)), (u[7] = +(h[7] - r).toFixed(3));
                                break;
                            case "v":
                                u[1] = +(h[1] - r).toFixed(3);
                                break;
                            case "m":
                                (o = h[1]), (s = h[2]);
                            default:
                                for (var f = 1, p = h.length; p > f; f++) u[f] = +(h[f] - (f % 2 ? i : r)).toFixed(3);
                        }
                    else {
                        (u = n[l] = []), "m" == h[0] && ((o = h[1] + i), (s = h[2] + r));
                        for (var d = 0, g = h.length; g > d; d++) n[l][d] = h[d];
                    }
                    var m = n[l].length;
                    switch (n[l][0]) {
                        case "z":
                            (i = o), (r = s);
                            break;
                        case "h":
                            i += +n[l][m - 1];
                            break;
                        case "v":
                            r += +n[l][m - 1];
                            break;
                        default:
                            (i += +n[l][m - 2]), (r += +n[l][m - 1]);
                    }
                }
                return (n.toString = v._path2string), (e.rel = $e(n)), n;
            }),
            Ne = (v._pathToAbsolute = function (t) {
                var e = Te(t);
                if (e.abs) return $e(e.abs);
                if (((v.is(t, q) && v.is(t && t[0], q)) || (t = v.parsePathString(t)), !t || !t.length)) return [["M", 0, 0]];
                var n = [],
                    i = 0,
                    r = 0,
                    o = 0,
                    s = 0,
                    a = 0;
                "M" == t[0][0] && ((i = +t[0][1]), (r = +t[0][2]), (o = i), (s = r), a++, (n[0] = ["M", i, r]));
                for (var l, c, u = 3 == t.length && "M" == t[0][0] && "R" == t[1][0].toUpperCase() && "Z" == t[2][0].toUpperCase(), h = a, p = t.length; p > h; h++) {
                    if ((n.push((l = [])), (c = t[h]), c[0] != Z.call(c[0])))
                        switch (((l[0] = Z.call(c[0])), l[0])) {
                            case "A":
                                (l[1] = c[1]), (l[2] = c[2]), (l[3] = c[3]), (l[4] = c[4]), (l[5] = c[5]), (l[6] = +(c[6] + i)), (l[7] = +(c[7] + r));
                                break;
                            case "V":
                                l[1] = +c[1] + r;
                                break;
                            case "H":
                                l[1] = +c[1] + i;
                                break;
                            case "R":
                                for (var d = [i, r][N](c.slice(1)), g = 2, m = d.length; m > g; g++) (d[g] = +d[g] + i), (d[++g] = +d[g] + r);
                                n.pop(), (n = n[N](f(d, u)));
                                break;
                            case "M":
                                (o = +c[1] + i), (s = +c[2] + r);
                            default:
                                for (g = 1, m = c.length; m > g; g++) l[g] = +c[g] + (g % 2 ? i : r);
                        }
                    else if ("R" == c[0]) (d = [i, r][N](c.slice(1))), n.pop(), (n = n[N](f(d, u))), (l = ["R"][N](c.slice(-2)));
                    else for (var y = 0, b = c.length; b > y; y++) l[y] = c[y];
                    switch (l[0]) {
                        case "Z":
                            (i = o), (r = s);
                            break;
                        case "H":
                            i = l[1];
                            break;
                        case "V":
                            r = l[1];
                            break;
                        case "M":
                            (o = l[l.length - 2]), (s = l[l.length - 1]);
                        default:
                            (i = l[l.length - 2]), (r = l[l.length - 1]);
                    }
                }
                return (n.toString = v._path2string), (e.abs = $e(n)), n;
            }),
            Me = function (t, e, n, i) {
                return [t, e, n, i, n, i];
            },
            Ee = function (t, e, n, i, r, o) {
                var s = 1 / 3,
                    a = 2 / 3;
                return [s * t + a * n, s * e + a * i, s * r + a * n, s * o + a * i, r, o];
            },
            Le = function (t, e, n, i, r, o, s, a, l, c) {
                var u,
                    h = (120 * V) / 180,
                    f = (V / 180) * (+r || 0),
                    p = [],
                    g = d(function (t, e, n) {
                        var i = t * z.cos(n) - e * z.sin(n),
                            r = t * z.sin(n) + e * z.cos(n);
                        return { x: i, y: r };
                    });
                if (c) (T = c[0]), (C = c[1]), (_ = c[2]), (k = c[3]);
                else {
                    (u = g(t, e, -f)), (t = u.x), (e = u.y), (u = g(a, l, -f)), (a = u.x), (l = u.y);
                    var m = (z.cos((V / 180) * r), z.sin((V / 180) * r), (t - a) / 2),
                        v = (e - l) / 2,
                        y = (m * m) / (n * n) + (v * v) / (i * i);
                    y > 1 && ((y = z.sqrt(y)), (n = y * n), (i = y * i));
                    var b = n * n,
                        x = i * i,
                        w = (o == s ? -1 : 1) * z.sqrt(F((b * x - b * v * v - x * m * m) / (b * v * v + x * m * m))),
                        _ = (w * n * v) / i + (t + a) / 2,
                        k = (w * -i * m) / n + (e + l) / 2,
                        T = z.asin(((e - k) / i).toFixed(9)),
                        C = z.asin(((l - k) / i).toFixed(9));
                    (T = _ > t ? V - T : T), (C = _ > a ? V - C : C), 0 > T && (T = 2 * V + T), 0 > C && (C = 2 * V + C), s && T > C && (T -= 2 * V), !s && C > T && (C -= 2 * V);
                }
                var $ = C - T;
                if (F($) > h) {
                    var S = C,
                        M = a,
                        E = l;
                    (C = T + h * (s && C > T ? 1 : -1)), (a = _ + n * z.cos(C)), (l = k + i * z.sin(C)), (p = Le(a, l, n, i, r, 0, s, M, E, [C, S, _, k]));
                }
                $ = C - T;
                var L = z.cos(T),
                    A = z.sin(T),
                    D = z.cos(C),
                    B = z.sin(C),
                    j = z.tan($ / 4),
                    O = (4 / 3) * n * j,
                    H = (4 / 3) * i * j,
                    I = [t, e],
                    R = [t + O * A, e - H * L],
                    W = [a + O * B, l - H * D],
                    q = [a, l];
                if (((R[0] = 2 * I[0] - R[0]), (R[1] = 2 * I[1] - R[1]), c)) return [R, W, q][N](p);
                p = [R, W, q][N](p).join()[P](",");
                for (var X = [], Y = 0, U = p.length; U > Y; Y++) X[Y] = Y % 2 ? g(p[Y - 1], p[Y], f).y : g(p[Y], p[Y + 1], f).x;
                return X;
            },
            Ae = function (t, e, n, i, r, o, s, a, l) {
                var c = 1 - l;
                return { x: I(c, 3) * t + 3 * I(c, 2) * l * n + 3 * c * l * l * r + I(l, 3) * s, y: I(c, 3) * e + 3 * I(c, 2) * l * i + 3 * c * l * l * o + I(l, 3) * a };
            },
            Pe = d(function (t, e, n, i, r, o, s, a) {
                var l,
                    c = r - 2 * n + t - (s - 2 * r + n),
                    u = 2 * (n - t) - 2 * (r - n),
                    h = t - n,
                    f = (-u + z.sqrt(u * u - 4 * c * h)) / 2 / c,
                    p = (-u - z.sqrt(u * u - 4 * c * h)) / 2 / c,
                    d = [e, a],
                    g = [t, s];
                return (
                    F(f) > "1e12" && (f = 0.5),
                    F(p) > "1e12" && (p = 0.5),
                    f > 0 && 1 > f && ((l = Ae(t, e, n, i, r, o, s, a, f)), g.push(l.x), d.push(l.y)),
                    p > 0 && 1 > p && ((l = Ae(t, e, n, i, r, o, s, a, p)), g.push(l.x), d.push(l.y)),
                    (c = o - 2 * i + e - (a - 2 * o + i)),
                    (u = 2 * (i - e) - 2 * (o - i)),
                    (h = e - i),
                    (f = (-u + z.sqrt(u * u - 4 * c * h)) / 2 / c),
                    (p = (-u - z.sqrt(u * u - 4 * c * h)) / 2 / c),
                    F(f) > "1e12" && (f = 0.5),
                    F(p) > "1e12" && (p = 0.5),
                    f > 0 && 1 > f && ((l = Ae(t, e, n, i, r, o, s, a, f)), g.push(l.x), d.push(l.y)),
                    p > 0 && 1 > p && ((l = Ae(t, e, n, i, r, o, s, a, p)), g.push(l.x), d.push(l.y)),
                    { min: { x: H[S](0, g), y: H[S](0, d) }, max: { x: O[S](0, g), y: O[S](0, d) } }
                );
            }),
            De = (v._path2curve = d(
                function (t, e) {
                    var n = !e && Te(t);
                    if (!e && n.curve) return $e(n.curve);
                    for (
                        var i = Ne(t),
                            r = e && Ne(e),
                            o = { x: 0, y: 0, bx: 0, by: 0, X: 0, Y: 0, qx: null, qy: null },
                            s = { x: 0, y: 0, bx: 0, by: 0, X: 0, Y: 0, qx: null, qy: null },
                            a = function (t, e) {
                                var n, i;
                                if (!t) return ["C", e.x, e.y, e.x, e.y, e.x, e.y];
                                switch ((!(t[0] in { T: 1, Q: 1 }) && (e.qx = e.qy = null), t[0])) {
                                    case "M":
                                        (e.X = t[1]), (e.Y = t[2]);
                                        break;
                                    case "A":
                                        t = ["C"][N](Le[S](0, [e.x, e.y][N](t.slice(1))));
                                        break;
                                    case "S":
                                        (n = e.x + (e.x - (e.bx || e.x))), (i = e.y + (e.y - (e.by || e.y))), (t = ["C", n, i][N](t.slice(1)));
                                        break;
                                    case "T":
                                        (e.qx = e.x + (e.x - (e.qx || e.x))), (e.qy = e.y + (e.y - (e.qy || e.y))), (t = ["C"][N](Ee(e.x, e.y, e.qx, e.qy, t[1], t[2])));
                                        break;
                                    case "Q":
                                        (e.qx = t[1]), (e.qy = t[2]), (t = ["C"][N](Ee(e.x, e.y, t[1], t[2], t[3], t[4])));
                                        break;
                                    case "L":
                                        t = ["C"][N](Me(e.x, e.y, t[1], t[2]));
                                        break;
                                    case "H":
                                        t = ["C"][N](Me(e.x, e.y, t[1], e.y));
                                        break;
                                    case "V":
                                        t = ["C"][N](Me(e.x, e.y, e.x, t[1]));
                                        break;
                                    case "Z":
                                        t = ["C"][N](Me(e.x, e.y, e.X, e.Y));
                                }
                                return t;
                            },
                            l = function (t, e) {
                                if (t[e].length > 7) {
                                    t[e].shift();
                                    for (var n = t[e]; n.length; ) t.splice(e++, 0, ["C"][N](n.splice(0, 6)));
                                    t.splice(e, 1), (h = O(i.length, (r && r.length) || 0));
                                }
                            },
                            c = function (t, e, n, o, s) {
                                t && e && "M" == t[s][0] && "M" != e[s][0] && (e.splice(s, 0, ["M", o.x, o.y]), (n.bx = 0), (n.by = 0), (n.x = t[s][1]), (n.y = t[s][2]), (h = O(i.length, (r && r.length) || 0)));
                            },
                            u = 0,
                            h = O(i.length, (r && r.length) || 0);
                        h > u;
                        u++
                    ) {
                        (i[u] = a(i[u], o)), l(i, u), r && (r[u] = a(r[u], s)), r && l(r, u), c(i, r, o, s, u), c(r, i, s, o, u);
                        var f = i[u],
                            p = r && r[u],
                            d = f.length,
                            g = r && p.length;
                        (o.x = f[d - 2]), (o.y = f[d - 1]), (o.bx = J(f[d - 4]) || o.x), (o.by = J(f[d - 3]) || o.y), (s.bx = r && (J(p[g - 4]) || s.x)), (s.by = r && (J(p[g - 3]) || s.y)), (s.x = r && p[g - 2]), (s.y = r && p[g - 1]);
                    }
                    return r || (n.curve = $e(i)), r ? [i, r] : i;
                },
                null,
                $e
            )),
            Be =
                ((v._parseDots = d(function (t) {
                    for (var e = [], n = 0, i = t.length; i > n; n++) {
                        var r = {},
                            o = t[n].match(/^([^:]*):?([\d\.]*)/);
                        if (((r.color = v.getRGB(o[1])), r.color.error)) return null;
                        (r.color = r.color.hex), o[2] && (r.offset = o[2] + "%"), e.push(r);
                    }
                    for (n = 1, i = e.length - 1; i > n; n++)
                        if (!e[n].offset) {
                            for (var s = J(e[n - 1].offset || 0), a = 0, l = n + 1; i > l; l++)
                                if (e[l].offset) {
                                    a = e[l].offset;
                                    break;
                                }
                            a || ((a = 100), (l = i)), (a = J(a));
                            for (var c = (a - s) / (l - n + 1); l > n; n++) (s += c), (e[n].offset = s + "%");
                        }
                    return e;
                })),
                (v._tear = function (t, e) {
                    t == e.top && (e.top = t.prev), t == e.bottom && (e.bottom = t.next), t.next && (t.next.prev = t.prev), t.prev && (t.prev.next = t.next);
                })),
            je =
                ((v._tofront = function (t, e) {
                    e.top !== t && (Be(t, e), (t.next = null), (t.prev = e.top), (e.top.next = t), (e.top = t));
                }),
                (v._toback = function (t, e) {
                    e.bottom !== t && (Be(t, e), (t.next = e.bottom), (t.prev = null), (e.bottom.prev = t), (e.bottom = t));
                }),
                (v._insertafter = function (t, e, n) {
                    Be(t, n), e == n.top && (n.top = t), e.next && (e.next.prev = t), (t.next = e.next), (t.prev = e), (e.next = t);
                }),
                (v._insertbefore = function (t, e, n) {
                    Be(t, n), e == n.bottom && (n.bottom = t), e.prev && (e.prev.next = t), (t.prev = e.prev), (e.prev = t), (t.next = e);
                }),
                (v.toMatrix = function (t, e) {
                    var n = Ce(t),
                        i = {
                            _: { transform: E },
                            getBBox: function () {
                                return n;
                            },
                        };
                    return ze(i, e), i.matrix;
                })),
            ze =
                ((v.transformPath = function (t, e) {
                    return ge(t, je(t, e));
                }),
                (v._extractTransform = function (t, e) {
                    if (null == e) return t._.transform;
                    e = A(e).replace(/\.{3}|\u2026/g, t._.transform || E);
                    var n = v.parseTransformString(e),
                        i = 0,
                        r = 0,
                        s = 0,
                        a = 1,
                        l = 1,
                        c = t._,
                        u = new o();
                    if (((c.transform = n || []), n))
                        for (var h = 0, f = n.length; f > h; h++) {
                            var p,
                                d,
                                g,
                                m,
                                y,
                                b = n[h],
                                x = b.length,
                                w = A(b[0]).toLowerCase(),
                                _ = b[0] != w,
                                k = _ ? u.invert() : 0;
                            "t" == w && 3 == x
                                ? _
                                    ? ((p = k.x(0, 0)), (d = k.y(0, 0)), (g = k.x(b[1], b[2])), (m = k.y(b[1], b[2])), u.translate(g - p, m - d))
                                    : u.translate(b[1], b[2])
                                : "r" == w
                                ? 2 == x
                                    ? ((y = y || t.getBBox(1)), u.rotate(b[1], y.x + y.width / 2, y.y + y.height / 2), (i += b[1]))
                                    : 4 == x && (_ ? ((g = k.x(b[2], b[3])), (m = k.y(b[2], b[3])), u.rotate(b[1], g, m)) : u.rotate(b[1], b[2], b[3]), (i += b[1]))
                                : "s" == w
                                ? 2 == x || 3 == x
                                    ? ((y = y || t.getBBox(1)), u.scale(b[1], b[x - 1], y.x + y.width / 2, y.y + y.height / 2), (a *= b[1]), (l *= b[x - 1]))
                                    : 5 == x && (_ ? ((g = k.x(b[3], b[4])), (m = k.y(b[3], b[4])), u.scale(b[1], b[2], g, m)) : u.scale(b[1], b[2], b[3], b[4]), (a *= b[1]), (l *= b[2]))
                                : "m" == w && 7 == x && u.add(b[1], b[2], b[3], b[4], b[5], b[6]),
                                (c.dirtyT = 1),
                                (t.matrix = u);
                        }
                    (t.matrix = u), (c.sx = a), (c.sy = l), (c.deg = i), (c.dx = r = u.e), (c.dy = s = u.f), 1 == a && 1 == l && !i && c.bbox ? ((c.bbox.x += +r), (c.bbox.y += +s)) : (c.dirtyT = 1);
                })),
            Oe = function (t) {
                var e = t[0];
                switch (e.toLowerCase()) {
                    case "t":
                        return [e, 0, 0];
                    case "m":
                        return [e, 1, 0, 0, 1, 0, 0];
                    case "r":
                        return 4 == t.length ? [e, 0, t[2], t[3]] : [e, 0];
                    case "s":
                        return 5 == t.length ? [e, 1, 1, t[3], t[4]] : 3 == t.length ? [e, 1, 1] : [e, 1];
                }
            },
            He = (v._equaliseTransform = function (t, e) {
                (e = A(e).replace(/\.{3}|\u2026/g, t)), (t = v.parseTransformString(t) || []), (e = v.parseTransformString(e) || []);
                for (var n, i, r, o, s = O(t.length, e.length), a = [], l = [], c = 0; s > c; c++) {
                    if (((r = t[c] || Oe(e[c])), (o = e[c] || Oe(r)), r[0] != o[0] || ("r" == r[0].toLowerCase() && (r[2] != o[2] || r[3] != o[3])) || ("s" == r[0].toLowerCase() && (r[3] != o[3] || r[4] != o[4])))) return;
                    for (a[c] = [], l[c] = [], n = 0, i = O(r.length, o.length); i > n; n++) n in r && (a[c][n] = r[n]), n in o && (l[c][n] = o[n]);
                }
                return { from: a, to: l };
            });
        (v._getContainer = function (t, e, n, i) {
            var r;
            return (
                (r = null != i || v.is(t, "object") ? t : T.doc.getElementById(t)),
                null != r
                    ? r.tagName
                        ? null == e
                            ? { container: r, width: r.style.pixelWidth || r.offsetWidth, height: r.style.pixelHeight || r.offsetHeight }
                            : { container: r, width: e, height: n }
                        : { container: 1, x: t, y: e, width: n, height: i }
                    : void 0
            );
        }),
            (v.pathToRelative = Se),
            (v._engine = {}),
            (v.path2curve = De),
            (v.matrix = function (t, e, n, i, r, s) {
                return new o(t, e, n, i, r, s);
            }),
            (function (t) {
                function e(t) {
                    var e = z.sqrt(n(t));
                    t[0] && (t[0] /= e), t[1] && (t[1] /= e);
                }
                function n(t) {
                    return t[0] * t[0] + t[1] * t[1];
                }
                (t.add = function (t, e, n, i, r, s) {
                    var a,
                        l,
                        c,
                        u,
                        h = [[], [], []],
                        f = [
                            [this.a, this.c, this.e],
                            [this.b, this.d, this.f],
                            [0, 0, 1],
                        ],
                        p = [
                            [t, n, r],
                            [e, i, s],
                            [0, 0, 1],
                        ];
                    for (
                        t &&
                            t instanceof o &&
                            (p = [
                                [t.a, t.c, t.e],
                                [t.b, t.d, t.f],
                                [0, 0, 1],
                            ]),
                            a = 0;
                        3 > a;
                        a++
                    )
                        for (l = 0; 3 > l; l++) {
                            for (u = 0, c = 0; 3 > c; c++) u += f[a][c] * p[c][l];
                            h[a][l] = u;
                        }
                    (this.a = h[0][0]), (this.b = h[1][0]), (this.c = h[0][1]), (this.d = h[1][1]), (this.e = h[0][2]), (this.f = h[1][2]);
                }),
                    (t.invert = function () {
                        var t = this,
                            e = t.a * t.d - t.b * t.c;
                        return new o(t.d / e, -t.b / e, -t.c / e, t.a / e, (t.c * t.f - t.d * t.e) / e, (t.b * t.e - t.a * t.f) / e);
                    }),
                    (t.clone = function () {
                        return new o(this.a, this.b, this.c, this.d, this.e, this.f);
                    }),
                    (t.translate = function (t, e) {
                        this.add(1, 0, 0, 1, t, e);
                    }),
                    (t.scale = function (t, e, n, i) {
                        null == e && (e = t), (n || i) && this.add(1, 0, 0, 1, n, i), this.add(t, 0, 0, e, 0, 0), (n || i) && this.add(1, 0, 0, 1, -n, -i);
                    }),
                    (t.rotate = function (t, e, n) {
                        (t = v.rad(t)), (e = e || 0), (n = n || 0);
                        var i = +z.cos(t).toFixed(9),
                            r = +z.sin(t).toFixed(9);
                        this.add(i, r, -r, i, e, n), this.add(1, 0, 0, 1, -e, -n);
                    }),
                    (t.x = function (t, e) {
                        return t * this.a + e * this.c + this.e;
                    }),
                    (t.y = function (t, e) {
                        return t * this.b + e * this.d + this.f;
                    }),
                    (t.get = function (t) {
                        return +this[A.fromCharCode(97 + t)].toFixed(4);
                    }),
                    (t.toString = function () {
                        return v.svg ? "matrix(" + [this.get(0), this.get(1), this.get(2), this.get(3), this.get(4), this.get(5)].join() + ")" : [this.get(0), this.get(2), this.get(1), this.get(3), 0, 0].join();
                    }),
                    (t.toFilter = function () {
                        return (
                            "progid:DXImageTransform.Microsoft.Matrix(M11=" +
                            this.get(0) +
                            ", M12=" +
                            this.get(2) +
                            ", M21=" +
                            this.get(1) +
                            ", M22=" +
                            this.get(3) +
                            ", Dx=" +
                            this.get(4) +
                            ", Dy=" +
                            this.get(5) +
                            ", sizingmethod='auto expand')"
                        );
                    }),
                    (t.offset = function () {
                        return [this.e.toFixed(4), this.f.toFixed(4)];
                    }),
                    (t.split = function () {
                        var t = {};
                        (t.dx = this.e), (t.dy = this.f);
                        var i = [
                            [this.a, this.c],
                            [this.b, this.d],
                        ];
                        (t.scalex = z.sqrt(n(i[0]))),
                            e(i[0]),
                            (t.shear = i[0][0] * i[1][0] + i[0][1] * i[1][1]),
                            (i[1] = [i[1][0] - i[0][0] * t.shear, i[1][1] - i[0][1] * t.shear]),
                            (t.scaley = z.sqrt(n(i[1]))),
                            e(i[1]),
                            (t.shear /= t.scaley);
                        var r = -i[0][1],
                            o = i[1][1];
                        return (
                            0 > o ? ((t.rotate = v.deg(z.acos(o))), 0 > r && (t.rotate = 360 - t.rotate)) : (t.rotate = v.deg(z.asin(r))),
                            (t.isSimple = !(+t.shear.toFixed(9) || (t.scalex.toFixed(9) != t.scaley.toFixed(9) && t.rotate))),
                            (t.isSuperSimple = !+t.shear.toFixed(9) && t.scalex.toFixed(9) == t.scaley.toFixed(9) && !t.rotate),
                            (t.noRotation = !+t.shear.toFixed(9) && !t.rotate),
                            t
                        );
                    }),
                    (t.toTransformString = function (t) {
                        var e = t || this[P]();
                        return e.isSimple
                            ? ((e.scalex = +e.scalex.toFixed(4)),
                              (e.scaley = +e.scaley.toFixed(4)),
                              (e.rotate = +e.rotate.toFixed(4)),
                              (e.dx || e.dy ? "t" + [e.dx, e.dy] : E) + (1 != e.scalex || 1 != e.scaley ? "s" + [e.scalex, e.scaley, 0, 0] : E) + (e.rotate ? "r" + [e.rotate, 0, 0] : E))
                            : "m" + [this.get(0), this.get(1), this.get(2), this.get(3), this.get(4), this.get(5)];
                    });
            })(o.prototype);
        var Fe = navigator.userAgent.match(/Version\/(.*?)\s/) || navigator.userAgent.match(/Chrome\/(\d+)/);
        b.safari =
            ("Apple Computer, Inc." == navigator.vendor && ((Fe && Fe[1] < 4) || "iP" == navigator.platform.slice(0, 2))) || ("Google Inc." == navigator.vendor && Fe && Fe[1] < 8)
                ? function () {
                      var t = this.rect(-99, -99, this.width + 99, this.height + 99).attr({ stroke: "none" });
                      setTimeout(function () {
                          t.remove();
                      });
                  }
                : ue;
        for (
            var Ie = function () {
                    this.returnValue = !1;
                },
                Ve = function () {
                    return this.originalEvent.preventDefault();
                },
                Re = function () {
                    this.cancelBubble = !0;
                },
                We = function () {
                    return this.originalEvent.stopPropagation();
                },
                qe = (function () {
                    return T.doc.addEventListener
                        ? function (t, e, n, i) {
                              var r = M && B[e] ? B[e] : e,
                                  o = function (r) {
                                      var o = T.doc.documentElement.scrollTop || T.doc.body.scrollTop,
                                          s = T.doc.documentElement.scrollLeft || T.doc.body.scrollLeft,
                                          a = r.clientX + s,
                                          l = r.clientY + o;
                                      if (M && B[k](e))
                                          for (var c = 0, u = r.targetTouches && r.targetTouches.length; u > c; c++)
                                              if (r.targetTouches[c].target == t) {
                                                  var h = r;
                                                  (r = r.targetTouches[c]), (r.originalEvent = h), (r.preventDefault = Ve), (r.stopPropagation = We);
                                                  break;
                                              }
                                      return n.call(i, r, a, l);
                                  };
                              return (
                                  t.addEventListener(r, o, !1),
                                  function () {
                                      return t.removeEventListener(r, o, !1), !0;
                                  }
                              );
                          }
                        : T.doc.attachEvent
                        ? function (t, e, n, i) {
                              var r = function (t) {
                                  t = t || T.win.event;
                                  var e = T.doc.documentElement.scrollTop || T.doc.body.scrollTop,
                                      r = T.doc.documentElement.scrollLeft || T.doc.body.scrollLeft,
                                      o = t.clientX + r,
                                      s = t.clientY + e;
                                  return (t.preventDefault = t.preventDefault || Ie), (t.stopPropagation = t.stopPropagation || Re), n.call(i, t, o, s);
                              };
                              t.attachEvent("on" + e, r);
                              var o = function () {
                                  return t.detachEvent("on" + e, r), !0;
                              };
                              return o;
                          }
                        : void 0;
                })(),
                Xe = [],
                Ye = function (t) {
                    for (var e, n = t.clientX, i = t.clientY, r = T.doc.documentElement.scrollTop || T.doc.body.scrollTop, o = T.doc.documentElement.scrollLeft || T.doc.body.scrollLeft, s = Xe.length; s--; ) {
                        if (((e = Xe[s]), M)) {
                            for (var a, l = t.touches.length; l--; )
                                if (((a = t.touches[l]), a.identifier == e.el._drag.id)) {
                                    (n = a.clientX), (i = a.clientY), (t.originalEvent ? t.originalEvent : t).preventDefault();
                                    break;
                                }
                        } else t.preventDefault();
                        var c,
                            u = e.el.node,
                            h = u.nextSibling,
                            f = u.parentNode,
                            p = u.style.display;
                        T.win.opera && f.removeChild(u),
                            (u.style.display = "none"),
                            (c = e.el.paper.getElementByPoint(n, i)),
                            (u.style.display = p),
                            T.win.opera && (h ? f.insertBefore(u, h) : f.appendChild(u)),
                            c && eve("raphael.drag.over." + e.el.id, e.el, c),
                            (n += o),
                            (i += r),
                            eve("raphael.drag.move." + e.el.id, e.move_scope || e.el, n - e.el._drag.x, i - e.el._drag.y, n, i, t);
                    }
                },
                Ue = function (t) {
                    v.unmousemove(Ye).unmouseup(Ue);
                    for (var e, n = Xe.length; n--; ) (e = Xe[n]), (e.el._drag = {}), eve("raphael.drag.end." + e.el.id, e.end_scope || e.start_scope || e.move_scope || e.el, t);
                    Xe = [];
                },
                Ge = (v.el = {}),
                Qe = D.length;
            Qe--;

        )
            (function (t) {
                (v[t] = Ge[t] = function (e, n) {
                    return v.is(e, "function") && ((this.events = this.events || []), this.events.push({ name: t, f: e, unbind: qe(this.shape || this.node || T.doc, t, e, n || this) })), this;
                }),
                    (v["un" + t] = Ge["un" + t] = function (e) {
                        for (var n = this.events || [], i = n.length; i--; ) if (n[i].name == t && n[i].f == e) return n[i].unbind(), n.splice(i, 1), !n.length && delete this.events, this;
                        return this;
                    });
            })(D[Qe]);
        (Ge.data = function (t, e) {
            var n = (le[this.id] = le[this.id] || {});
            if (1 == arguments.length) {
                if (v.is(t, "object")) {
                    for (var i in t) t[k](i) && this.data(i, t[i]);
                    return this;
                }
                return eve("raphael.data.get." + this.id, this, n[t], t), n[t];
            }
            return (n[t] = e), eve("raphael.data.set." + this.id, this, e, t), this;
        }),
            (Ge.removeData = function (t) {
                return null == t ? (le[this.id] = {}) : le[this.id] && delete le[this.id][t], this;
            }),
            (Ge.hover = function (t, e, n, i) {
                return this.mouseover(t, n).mouseout(e, i || n);
            }),
            (Ge.unhover = function (t, e) {
                return this.unmouseover(t).unmouseout(e);
            });
        var Je = [];
        (Ge.drag = function (t, e, n, i, r, o) {
            function s(s) {
                (s.originalEvent || s).preventDefault();
                var a = T.doc.documentElement.scrollTop || T.doc.body.scrollTop,
                    l = T.doc.documentElement.scrollLeft || T.doc.body.scrollLeft;
                (this._drag.x = s.clientX + l),
                    (this._drag.y = s.clientY + a),
                    (this._drag.id = s.identifier),
                    !Xe.length && v.mousemove(Ye).mouseup(Ue),
                    Xe.push({ el: this, move_scope: i, start_scope: r, end_scope: o }),
                    e && eve.on("raphael.drag.start." + this.id, e),
                    t && eve.on("raphael.drag.move." + this.id, t),
                    n && eve.on("raphael.drag.end." + this.id, n),
                    eve("raphael.drag.start." + this.id, r || i || this, s.clientX + l, s.clientY + a, s);
            }
            return (this._drag = {}), Je.push({ el: this, start: s }), this.mousedown(s), this;
        }),
            (Ge.onDragOver = function (t) {
                t ? eve.on("raphael.drag.over." + this.id, t) : eve.unbind("raphael.drag.over." + this.id);
            }),
            (Ge.undrag = function () {
                for (var t = Je.length; t--; ) Je[t].el == this && (this.unmousedown(Je[t].start), Je.splice(t, 1), eve.unbind("raphael.drag.*." + this.id));
                !Je.length && v.unmousemove(Ye).unmouseup(Ue);
            }),
            (b.circle = function (t, e, n) {
                var i = v._engine.circle(this, t || 0, e || 0, n || 0);
                return this.__set__ && this.__set__.push(i), i;
            }),
            (b.rect = function (t, e, n, i, r) {
                var o = v._engine.rect(this, t || 0, e || 0, n || 0, i || 0, r || 0);
                return this.__set__ && this.__set__.push(o), o;
            }),
            (b.ellipse = function (t, e, n, i) {
                var r = v._engine.ellipse(this, t || 0, e || 0, n || 0, i || 0);
                return this.__set__ && this.__set__.push(r), r;
            }),
            (b.path = function (t) {
                t && !v.is(t, W) && !v.is(t[0], q) && (t += E);
                var e = v._engine.path(v.format[S](v, arguments), this);
                return this.__set__ && this.__set__.push(e), e;
            }),
            (b.image = function (t, e, n, i, r) {
                var o = v._engine.image(this, t || "about:blank", e || 0, n || 0, i || 0, r || 0);
                return this.__set__ && this.__set__.push(o), o;
            }),
            (b.text = function (t, e, n) {
                var i = v._engine.text(this, t || 0, e || 0, A(n));
                return this.__set__ && this.__set__.push(i), i;
            }),
            (b.set = function (t) {
                !v.is(t, "array") && (t = Array.prototype.splice.call(arguments, 0, arguments.length));
                var e = new un(t);
                return this.__set__ && this.__set__.push(e), e;
            }),
            (b.setStart = function (t) {
                this.__set__ = t || this.set();
            }),
            (b.setFinish = function () {
                var t = this.__set__;
                return delete this.__set__, t;
            }),
            (b.setSize = function (t, e) {
                return v._engine.setSize.call(this, t, e);
            }),
            (b.setViewBox = function (t, e, n, i, r) {
                return v._engine.setViewBox.call(this, t, e, n, i, r);
            }),
            (b.top = b.bottom = null),
            (b.raphael = v);
        var Ke = function (t) {
            var e = t.getBoundingClientRect(),
                n = t.ownerDocument,
                i = n.body,
                r = n.documentElement,
                o = r.clientTop || i.clientTop || 0,
                s = r.clientLeft || i.clientLeft || 0,
                a = e.top + (T.win.pageYOffset || r.scrollTop || i.scrollTop) - o,
                l = e.left + (T.win.pageXOffset || r.scrollLeft || i.scrollLeft) - s;
            return { y: a, x: l };
        };
        (b.getElementByPoint = function (t, e) {
            var n = this,
                i = n.canvas,
                r = T.doc.elementFromPoint(t, e);
            if (T.win.opera && "svg" == r.tagName) {
                var o = Ke(i),
                    s = i.createSVGRect();
                (s.x = t - o.x), (s.y = e - o.y), (s.width = s.height = 1);
                var a = i.getIntersectionList(s, null);
                a.length && (r = a[a.length - 1]);
            }
            if (!r) return null;
            for (; r.parentNode && r != i.parentNode && !r.raphael; ) r = r.parentNode;
            return r == n.canvas.parentNode && (r = i), (r = r && r.raphael ? n.getById(r.raphaelid) : null);
        }),
            (b.getById = function (t) {
                for (var e = this.bottom; e; ) {
                    if (e.id == t) return e;
                    e = e.next;
                }
                return null;
            }),
            (b.forEach = function (t, e) {
                for (var n = this.bottom; n; ) {
                    if (t.call(e, n) === !1) return this;
                    n = n.next;
                }
                return this;
            }),
            (b.getElementsByPoint = function (t, e) {
                var n = this.set();
                return (
                    this.forEach(function (i) {
                        i.isPointInside(t, e) && n.push(i);
                    }),
                    n
                );
            }),
            (Ge.isPointInside = function (t, e) {
                var n = (this.realPath = this.realPath || de[this.type](this));
                return v.isPointInsidePath(n, t, e);
            }),
            (Ge.getBBox = function (t) {
                if (this.removed) return {};
                var e = this._;
                return t
                    ? ((e.dirty || !e.bboxwt) && ((this.realPath = de[this.type](this)), (e.bboxwt = Ce(this.realPath)), (e.bboxwt.toString = r), (e.dirty = 0)), e.bboxwt)
                    : ((e.dirty || e.dirtyT || !e.bbox) &&
                          ((e.dirty || !this.realPath) && ((e.bboxwt = 0), (this.realPath = de[this.type](this))), (e.bbox = Ce(ge(this.realPath, this.matrix))), (e.bbox.toString = r), (e.dirty = e.dirtyT = 0)),
                      e.bbox);
            }),
            (Ge.clone = function () {
                if (this.removed) return null;
                var t = this.paper[this.type]().attr(this.attr());
                return this.__set__ && this.__set__.push(t), t;
            }),
            (Ge.glow = function (t) {
                if ("text" == this.type) return null;
                t = t || {};
                var e = { width: (t.width || 10) + (+this.attr("stroke-width") || 1), fill: t.fill || !1, opacity: t.opacity || 0.5, offsetx: t.offsetx || 0, offsety: t.offsety || 0, color: t.color || "#000" },
                    n = e.width / 2,
                    i = this.paper,
                    r = i.set(),
                    o = this.realPath || de[this.type](this);
                o = this.matrix ? ge(o, this.matrix) : o;
                for (var s = 1; n + 1 > s; s++)
                    r.push(i.path(o).attr({ stroke: e.color, fill: e.fill ? e.color : "none", "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-width": +((e.width / n) * s).toFixed(3), opacity: +(e.opacity / n).toFixed(3) }));
                return r.insertBefore(this).translate(e.offsetx, e.offsety);
            });
        var Ze = function (t, e, n, i, r, o, s, a, l) {
                return null == l ? u(t, e, n, i, r, o, s, a) : v.findDotsAtSegment(t, e, n, i, r, o, s, a, c(t, e, n, i, r, o, s, a, l));
            },
            tn = function (t, e) {
                return function (n, i, r) {
                    n = De(n);
                    for (var o, s, a, l, c, u = "", h = {}, f = 0, p = 0, d = n.length; d > p; p++) {
                        if (((a = n[p]), "M" == a[0])) (o = +a[1]), (s = +a[2]);
                        else {
                            if (((l = Ze(o, s, a[1], a[2], a[3], a[4], a[5], a[6])), f + l > i)) {
                                if (e && !h.start) {
                                    if (((c = Ze(o, s, a[1], a[2], a[3], a[4], a[5], a[6], i - f)), (u += ["C" + c.start.x, c.start.y, c.m.x, c.m.y, c.x, c.y]), r)) return u;
                                    (h.start = u), (u = ["M" + c.x, c.y + "C" + c.n.x, c.n.y, c.end.x, c.end.y, a[5], a[6]].join()), (f += l), (o = +a[5]), (s = +a[6]);
                                    continue;
                                }
                                if (!t && !e) return (c = Ze(o, s, a[1], a[2], a[3], a[4], a[5], a[6], i - f)), { x: c.x, y: c.y, alpha: c.alpha };
                            }
                            (f += l), (o = +a[5]), (s = +a[6]);
                        }
                        u += a.shift() + a;
                    }
                    return (h.end = u), (c = t ? f : e ? h : v.findDotsAtSegment(o, s, a[0], a[1], a[2], a[3], a[4], a[5], 1)), c.alpha && (c = { x: c.x, y: c.y, alpha: c.alpha }), c;
                };
            },
            en = tn(1),
            nn = tn(),
            rn = tn(0, 1);
        (v.getTotalLength = en),
            (v.getPointAtLength = nn),
            (v.getSubpath = function (t, e, n) {
                if (this.getTotalLength(t) - n < 1e-6) return rn(t, e).end;
                var i = rn(t, n, 1);
                return e ? rn(i, e).end : i;
            }),
            (Ge.getTotalLength = function () {
                return "path" == this.type ? (this.node.getTotalLength ? this.node.getTotalLength() : en(this.attrs.path)) : void 0;
            }),
            (Ge.getPointAtLength = function (t) {
                return "path" == this.type ? nn(this.attrs.path, t) : void 0;
            }),
            (Ge.getSubpath = function (t, e) {
                return "path" == this.type ? v.getSubpath(this.attrs.path, t, e) : void 0;
            });
        var on = (v.easing_formulas = {
            linear: function (t) {
                return t;
            },
            "<": function (t) {
                return I(t, 1.7);
            },
            ">": function (t) {
                return I(t, 0.48);
            },
            "<>": function (t) {
                var e = 0.48 - t / 1.04,
                    n = z.sqrt(0.1734 + e * e),
                    i = n - e,
                    r = I(F(i), 1 / 3) * (0 > i ? -1 : 1),
                    o = -n - e,
                    s = I(F(o), 1 / 3) * (0 > o ? -1 : 1),
                    a = r + s + 0.5;
                return 3 * (1 - a) * a * a + a * a * a;
            },
            backIn: function (t) {
                var e = 1.70158;
                return t * t * ((e + 1) * t - e);
            },
            backOut: function (t) {
                t -= 1;
                var e = 1.70158;
                return t * t * ((e + 1) * t + e) + 1;
            },
            elastic: function (t) {
                return t == !!t ? t : I(2, -10 * t) * z.sin((2 * (t - 0.075) * V) / 0.3) + 1;
            },
            bounce: function (t) {
                var e,
                    n = 7.5625,
                    i = 2.75;
                return 1 / i > t ? (e = n * t * t) : 2 / i > t ? ((t -= 1.5 / i), (e = n * t * t + 0.75)) : 2.5 / i > t ? ((t -= 2.25 / i), (e = n * t * t + 0.9375)) : ((t -= 2.625 / i), (e = n * t * t + 0.984375)), e;
            },
        });
        (on.easeIn = on["ease-in"] = on["<"]), (on.easeOut = on["ease-out"] = on[">"]), (on.easeInOut = on["ease-in-out"] = on["<>"]), (on["back-in"] = on.backIn), (on["back-out"] = on.backOut);
        var sn = [],
            an =
                window.requestAnimationFrame ||
                window.webkitRequestAnimationFrame ||
                window.mozRequestAnimationFrame ||
                window.oRequestAnimationFrame ||
                window.msRequestAnimationFrame ||
                function (t) {
                    setTimeout(t, 16);
                },
            ln = function () {
                for (var t = +new Date(), n = 0; n < sn.length; n++) {
                    var i = sn[n];
                    if (!i.el.removed && !i.paused) {
                        var r,
                            o,
                            s = t - i.start,
                            a = i.ms,
                            l = i.easing,
                            c = i.from,
                            u = i.diff,
                            h = i.to,
                            f = (i.t, i.el),
                            p = {},
                            d = {};
                        if (
                            (i.initstatus
                                ? ((s = ((i.initstatus * i.anim.top - i.prev) / (i.percent - i.prev)) * a), (i.status = i.initstatus), delete i.initstatus, i.stop && sn.splice(n--, 1))
                                : (i.status = (i.prev + (i.percent - i.prev) * (s / a)) / i.anim.top),
                            !(0 > s))
                        )
                            if (a > s) {
                                var g = l(s / a);
                                for (var m in c)
                                    if (c[k](m)) {
                                        switch (ee[m]) {
                                            case R:
                                                r = +c[m] + g * a * u[m];
                                                break;
                                            case "colour":
                                                r = "rgb(" + [cn(Q(c[m].r + g * a * u[m].r)), cn(Q(c[m].g + g * a * u[m].g)), cn(Q(c[m].b + g * a * u[m].b))].join(",") + ")";
                                                break;
                                            case "path":
                                                r = [];
                                                for (var y = 0, b = c[m].length; b > y; y++) {
                                                    r[y] = [c[m][y][0]];
                                                    for (var x = 1, w = c[m][y].length; w > x; x++) r[y][x] = +c[m][y][x] + g * a * u[m][y][x];
                                                    r[y] = r[y].join(L);
                                                }
                                                r = r.join(L);
                                                break;
                                            case "transform":
                                                if (u[m].real) for (r = [], y = 0, b = c[m].length; b > y; y++) for (r[y] = [c[m][y][0]], x = 1, w = c[m][y].length; w > x; x++) r[y][x] = c[m][y][x] + g * a * u[m][y][x];
                                                else {
                                                    var _ = function (t) {
                                                        return +c[m][t] + g * a * u[m][t];
                                                    };
                                                    r = [["m", _(0), _(1), _(2), _(3), _(4), _(5)]];
                                                }
                                                break;
                                            case "csv":
                                                if ("clip-rect" == m) for (r = [], y = 4; y--; ) r[y] = +c[m][y] + g * a * u[m][y];
                                                break;
                                            default:
                                                var T = [][N](c[m]);
                                                for (r = [], y = f.paper.customAttributes[m].length; y--; ) r[y] = +T[y] + g * a * u[m][y];
                                        }
                                        p[m] = r;
                                    }
                                f.attr(p),
                                    (function (t, e, n) {
                                        setTimeout(function () {
                                            eve("raphael.anim.frame." + t, e, n);
                                        });
                                    })(f.id, f, i.anim);
                            } else {
                                if (
                                    ((function (t, e, n) {
                                        setTimeout(function () {
                                            eve("raphael.anim.frame." + e.id, e, n), eve("raphael.anim.finish." + e.id, e, n), v.is(t, "function") && t.call(e);
                                        });
                                    })(i.callback, f, i.anim),
                                    f.attr(h),
                                    sn.splice(n--, 1),
                                    i.repeat > 1 && !i.next)
                                ) {
                                    for (o in h) h[k](o) && (d[o] = i.totalOrigin[o]);
                                    i.el.attr(d), e(i.anim, i.el, i.anim.percents[0], null, i.totalOrigin, i.repeat - 1);
                                }
                                i.next && !i.stop && e(i.anim, i.el, i.next, null, i.totalOrigin, i.repeat);
                            }
                    }
                }
                v.svg && f && f.paper && f.paper.safari(), sn.length && an(ln);
            },
            cn = function (t) {
                return t > 255 ? 255 : 0 > t ? 0 : t;
            };
        (Ge.animateWith = function (t, i, r, o, s, a) {
            var l = this;
            if (l.removed) return a && a.call(l), l;
            var c = r instanceof n ? r : v.animation(r, o, s, a);
            e(c, l, c.percents[0], null, l.attr());
            for (var u = 0, h = sn.length; h > u; u++)
                if (sn[u].anim == i && sn[u].el == t) {
                    sn[h - 1].start = sn[u].start;
                    break;
                }
            return l;
        }),
            (Ge.onAnimation = function (t) {
                return t ? eve.on("raphael.anim.frame." + this.id, t) : eve.unbind("raphael.anim.frame." + this.id), this;
            }),
            (n.prototype.delay = function (t) {
                var e = new n(this.anim, this.ms);
                return (e.times = this.times), (e.del = +t || 0), e;
            }),
            (n.prototype.repeat = function (t) {
                var e = new n(this.anim, this.ms);
                return (e.del = this.del), (e.times = z.floor(O(t, 0)) || 1), e;
            }),
            (v.animation = function (t, e, i, r) {
                if (t instanceof n) return t;
                (v.is(i, "function") || !i) && ((r = r || i || null), (i = null)), (t = Object(t)), (e = +e || 0);
                var o,
                    s,
                    a = {};
                for (s in t) t[k](s) && J(s) != s && J(s) + "%" != s && ((o = !0), (a[s] = t[s]));
                return o ? (i && (a.easing = i), r && (a.callback = r), new n({ 100: a }, e)) : new n(t, e);
            }),
            (Ge.animate = function (t, i, r, o) {
                var s = this;
                if (s.removed) return o && o.call(s), s;
                var a = t instanceof n ? t : v.animation(t, i, r, o);
                return e(a, s, a.percents[0], null, s.attr()), s;
            }),
            (Ge.setTime = function (t, e) {
                return t && null != e && this.status(t, H(e, t.ms) / t.ms), this;
            }),
            (Ge.status = function (t, n) {
                var i,
                    r,
                    o = [],
                    s = 0;
                if (null != n) return e(t, this, -1, H(n, 1)), this;
                for (i = sn.length; i > s; s++)
                    if (((r = sn[s]), r.el.id == this.id && (!t || r.anim == t))) {
                        if (t) return r.status;
                        o.push({ anim: r.anim, status: r.status });
                    }
                return t ? 0 : o;
            }),
            (Ge.pause = function (t) {
                for (var e = 0; e < sn.length; e++) sn[e].el.id == this.id && (!t || sn[e].anim == t) && eve("raphael.anim.pause." + this.id, this, sn[e].anim) !== !1 && (sn[e].paused = !0);
                return this;
            }),
            (Ge.resume = function (t) {
                for (var e = 0; e < sn.length; e++)
                    if (sn[e].el.id == this.id && (!t || sn[e].anim == t)) {
                        var n = sn[e];
                        eve("raphael.anim.resume." + this.id, this, n.anim) !== !1 && (delete n.paused, this.status(n.anim, n.status));
                    }
                return this;
            }),
            (Ge.stop = function (t) {
                for (var e = 0; e < sn.length; e++) sn[e].el.id == this.id && (!t || sn[e].anim == t) && eve("raphael.anim.stop." + this.id, this, sn[e].anim) !== !1 && sn.splice(e--, 1);
                return this;
            }),
            eve.on("raphael.remove", t),
            eve.on("raphael.clear", t),
            (Ge.toString = function () {
                return "Raphaël’s object";
            });
        var un = function (t) {
                if (((this.items = []), (this.length = 0), (this.type = "set"), t))
                    for (var e = 0, n = t.length; n > e; e++) t[e] && (t[e].constructor == Ge.constructor || t[e].constructor == un) && ((this[this.items.length] = this.items[this.items.length] = t[e]), this.length++);
            },
            hn = un.prototype;
        (hn.push = function () {
            for (var t, e, n = 0, i = arguments.length; i > n; n++) (t = arguments[n]), t && (t.constructor == Ge.constructor || t.constructor == un) && ((e = this.items.length), (this[e] = this.items[e] = t), this.length++);
            return this;
        }),
            (hn.pop = function () {
                return this.length && delete this[this.length--], this.items.pop();
            }),
            (hn.forEach = function (t, e) {
                for (var n = 0, i = this.items.length; i > n; n++) if (t.call(e, this.items[n], n) === !1) return this;
                return this;
            });
        for (var fn in Ge)
            Ge[k](fn) &&
                (hn[fn] = (function (t) {
                    return function () {
                        var e = arguments;
                        return this.forEach(function (n) {
                            n[t][S](n, e);
                        });
                    };
                })(fn));
        (hn.attr = function (t, e) {
            if (t && v.is(t, q) && v.is(t[0], "object")) for (var n = 0, i = t.length; i > n; n++) this.items[n].attr(t[n]);
            else for (var r = 0, o = this.items.length; o > r; r++) this.items[r].attr(t, e);
            return this;
        }),
            (hn.clear = function () {
                for (; this.length; ) this.pop();
            }),
            (hn.splice = function (t, e) {
                (t = 0 > t ? O(this.length + t, 0) : t), (e = O(0, H(this.length - t, e)));
                var n,
                    i = [],
                    r = [],
                    o = [];
                for (n = 2; n < arguments.length; n++) o.push(arguments[n]);
                for (n = 0; e > n; n++) r.push(this[t + n]);
                for (; n < this.length - t; n++) i.push(this[t + n]);
                var s = o.length;
                for (n = 0; n < s + i.length; n++) this.items[t + n] = this[t + n] = s > n ? o[n] : i[n - s];
                for (n = this.items.length = this.length -= e - s; this[n]; ) delete this[n++];
                return new un(r);
            }),
            (hn.exclude = function (t) {
                for (var e = 0, n = this.length; n > e; e++) if (this[e] == t) return this.splice(e, 1), !0;
            }),
            (hn.animate = function (t, e, n, i) {
                (v.is(n, "function") || !n) && (i = n || null);
                var r,
                    o,
                    s = this.items.length,
                    a = s,
                    l = this;
                if (!s) return this;
                i &&
                    (o = function () {
                        !--s && i.call(l);
                    }),
                    (n = v.is(n, W) ? n : o);
                var c = v.animation(t, e, n, o);
                for (r = this.items[--a].animate(c); a--; ) this.items[a] && !this.items[a].removed && this.items[a].animateWith(r, c, c);
                return this;
            }),
            (hn.insertAfter = function (t) {
                for (var e = this.items.length; e--; ) this.items[e].insertAfter(t);
                return this;
            }),
            (hn.getBBox = function () {
                for (var t = [], e = [], n = [], i = [], r = this.items.length; r--; )
                    if (!this.items[r].removed) {
                        var o = this.items[r].getBBox();
                        t.push(o.x), e.push(o.y), n.push(o.x + o.width), i.push(o.y + o.height);
                    }
                return (t = H[S](0, t)), (e = H[S](0, e)), (n = O[S](0, n)), (i = O[S](0, i)), { x: t, y: e, x2: n, y2: i, width: n - t, height: i - e };
            }),
            (hn.clone = function (t) {
                t = new un();
                for (var e = 0, n = this.items.length; n > e; e++) t.push(this.items[e].clone());
                return t;
            }),
            (hn.toString = function () {
                return "Raphaël‘s set";
            }),
            (v.registerFont = function (t) {
                if (!t.face) return t;
                this.fonts = this.fonts || {};
                var e = { w: t.w, face: {}, glyphs: {} },
                    n = t.face["font-family"];
                for (var i in t.face) t.face[k](i) && (e.face[i] = t.face[i]);
                if ((this.fonts[n] ? this.fonts[n].push(e) : (this.fonts[n] = [e]), !t.svg)) {
                    e.face["units-per-em"] = K(t.face["units-per-em"], 10);
                    for (var r in t.glyphs)
                        if (t.glyphs[k](r)) {
                            var o = t.glyphs[r];
                            if (
                                ((e.glyphs[r] = {
                                    w: o.w,
                                    k: {},
                                    d:
                                        o.d &&
                                        "M" +
                                            o.d.replace(/[mlcxtrv]/g, function (t) {
                                                return { l: "L", c: "C", x: "z", t: "m", r: "l", v: "c" }[t] || "M";
                                            }) +
                                            "z",
                                }),
                                o.k)
                            )
                                for (var s in o.k) o[k](s) && (e.glyphs[r].k[s] = o.k[s]);
                        }
                }
                return t;
            }),
            (b.getFont = function (t, e, n, i) {
                if (((i = i || "normal"), (n = n || "normal"), (e = +e || { normal: 400, bold: 700, lighter: 300, bolder: 800 }[e] || 400), v.fonts)) {
                    var r = v.fonts[t];
                    if (!r) {
                        var o = new RegExp("(^|\\s)" + t.replace(/[^\w\d\s+!~.:_-]/g, E) + "(\\s|$)", "i");
                        for (var s in v.fonts)
                            if (v.fonts[k](s) && o.test(s)) {
                                r = v.fonts[s];
                                break;
                            }
                    }
                    var a;
                    if (r) for (var l = 0, c = r.length; c > l && ((a = r[l]), a.face["font-weight"] != e || (a.face["font-style"] != n && a.face["font-style"]) || a.face["font-stretch"] != i); l++);
                    return a;
                }
            }),
            (b.print = function (t, e, n, i, r, o, s) {
                (o = o || "middle"), (s = O(H(s || 0, 1), -1));
                var a,
                    l = A(n)[P](E),
                    c = 0,
                    u = 0,
                    h = E;
                if ((v.is(i, n) && (i = this.getFont(i)), i)) {
                    a = (r || 16) / i.face["units-per-em"];
                    for (var f = i.face.bbox[P](x), p = +f[0], d = f[3] - f[1], g = 0, m = +f[1] + ("baseline" == o ? d + +i.face.descent : d / 2), y = 0, b = l.length; b > y; y++) {
                        if ("\n" == l[y]) (c = 0), (_ = 0), (u = 0), (g += d);
                        else {
                            var w = (u && i.glyphs[l[y - 1]]) || {},
                                _ = i.glyphs[l[y]];
                            (c += u ? (w.w || i.w) + ((w.k && w.k[l[y]]) || 0) + i.w * s : 0), (u = 1);
                        }
                        _ && _.d && (h += v.transformPath(_.d, ["t", c * a, g * a, "s", a, a, p, m, "t", (t - p) / a, (e - m) / a]));
                    }
                }
                return this.path(h).attr({ fill: "#000", stroke: "none" });
            }),
            (b.add = function (t) {
                if (v.is(t, "array")) for (var e, n = this.set(), i = 0, r = t.length; r > i; i++) (e = t[i] || {}), w[k](e.type) && n.push(this[e.type]().attr(e));
                return n;
            }),
            (v.format = function (t, e) {
                var n = v.is(e, q) ? [0][N](e) : arguments;
                return (
                    t &&
                        v.is(t, W) &&
                        n.length - 1 &&
                        (t = t.replace(_, function (t, e) {
                            return null == n[++e] ? E : n[e];
                        })),
                    t || E
                );
            }),
            (v.fullfill = (function () {
                var t = /\{([^\}]+)\}/g,
                    e = /(?:(?:^|\.)(.+?)(?=\[|\.|$|\()|\[('|")(.+?)\2\])(\(\))?/g,
                    n = function (t, n, i) {
                        var r = i;
                        return (
                            n.replace(e, function (t, e, n, i, o) {
                                (e = e || i), r && (e in r && (r = r[e]), "function" == typeof r && o && (r = r()));
                            }),
                            (r = (null == r || r == i ? t : r) + "")
                        );
                    };
                return function (e, i) {
                    return String(e).replace(t, function (t, e) {
                        return n(t, e, i);
                    });
                };
            })()),
            (v.ninja = function () {
                return C.was ? (T.win.Raphael = C.is) : delete Raphael, v;
            }),
            (v.st = hn),
            (function (t, e, n) {
                function i() {
                    /in/.test(t.readyState) ? setTimeout(i, 9) : v.eve("raphael.DOMload");
                }
                null == t.readyState &&
                    t.addEventListener &&
                    (t.addEventListener(
                        e,
                        (n = function () {
                            t.removeEventListener(e, n, !1), (t.readyState = "complete");
                        }),
                        !1
                    ),
                    (t.readyState = "loading")),
                    i();
            })(document, "DOMContentLoaded"),
            C.was ? (T.win.Raphael = v) : (Raphael = v),
            eve.on("raphael.DOMload", function () {
                y = !0;
            });
    })(),
    window.Raphael.svg &&
        (function (t) {
            var e = "hasOwnProperty",
                n = String,
                i = parseFloat,
                r = parseInt,
                o = Math,
                s = o.max,
                a = o.abs,
                l = o.pow,
                c = /[, ]+/,
                u = t.eve,
                h = "",
                f = " ",
                p = "http://www.w3.org/1999/xlink",
                d = { block: "M5,0 0,2.5 5,5z", classic: "M5,0 0,2.5 5,5 3.5,3 3.5,2z", diamond: "M2.5,0 5,2.5 2.5,5 0,2.5z", open: "M6,1 1,3.5 6,6", oval: "M2.5,0A2.5,2.5,0,0,1,2.5,5 2.5,2.5,0,0,1,2.5,0z" },
                g = {};
            t.toString = function () {
                return "Your browser supports SVG.\nYou are running Raphaël " + this.version;
            };
            var m = function (i, r) {
                    if (r) {
                        "string" == typeof i && (i = m(i));
                        for (var o in r) r[e](o) && ("xlink:" == o.substring(0, 6) ? i.setAttributeNS(p, o.substring(6), n(r[o])) : i.setAttribute(o, n(r[o])));
                    } else (i = t._g.doc.createElementNS("http://www.w3.org/2000/svg", i)), i.style && (i.style.webkitTapHighlightColor = "rgba(0,0,0,0)");
                    return i;
                },
                v = function (e, r) {
                    var c = "linear",
                        u = e.id + r,
                        f = 0.5,
                        p = 0.5,
                        d = e.node,
                        g = e.paper,
                        v = d.style,
                        y = t._g.doc.getElementById(u);
                    if (!y) {
                        if (
                            ((r = n(r).replace(t._radial_gradient, function (t, e, n) {
                                if (((c = "radial"), e && n)) {
                                    (f = i(e)), (p = i(n));
                                    var r = 2 * (p > 0.5) - 1;
                                    l(f - 0.5, 2) + l(p - 0.5, 2) > 0.25 && (p = o.sqrt(0.25 - l(f - 0.5, 2)) * r + 0.5) && 0.5 != p && (p = p.toFixed(5) - 1e-5 * r);
                                }
                                return h;
                            })),
                            (r = r.split(/\s*\-\s*/)),
                            "linear" == c)
                        ) {
                            var b = r.shift();
                            if (((b = -i(b)), isNaN(b))) return null;
                            var x = [0, 0, o.cos(t.rad(b)), o.sin(t.rad(b))],
                                w = 1 / (s(a(x[2]), a(x[3])) || 1);
                            (x[2] *= w), (x[3] *= w), x[2] < 0 && ((x[0] = -x[2]), (x[2] = 0)), x[3] < 0 && ((x[1] = -x[3]), (x[3] = 0));
                        }
                        var _ = t._parseDots(r);
                        if (!_) return null;
                        if (((u = u.replace(/[\(\)\s,\xb0#]/g, "_")), e.gradient && u != e.gradient.id && (g.defs.removeChild(e.gradient), delete e.gradient), !e.gradient)) {
                            (y = m(c + "Gradient", { id: u })), (e.gradient = y), m(y, "radial" == c ? { fx: f, fy: p } : { x1: x[0], y1: x[1], x2: x[2], y2: x[3], gradientTransform: e.matrix.invert() }), g.defs.appendChild(y);
                            for (var k = 0, T = _.length; T > k; k++) y.appendChild(m("stop", { offset: _[k].offset ? _[k].offset : k ? "100%" : "0%", "stop-color": _[k].color || "#fff" }));
                        }
                    }
                    return m(d, { fill: "url(#" + u + ")", opacity: 1, "fill-opacity": 1 }), (v.fill = h), (v.opacity = 1), (v.fillOpacity = 1), 1;
                },
                y = function (t) {
                    var e = t.getBBox(1);
                    m(t.pattern, { patternTransform: t.matrix.invert() + " translate(" + e.x + "," + e.y + ")" });
                },
                b = function (i, r, o) {
                    if ("path" == i.type) {
                        for (var s, a, l, c, u, f = n(r).toLowerCase().split("-"), p = i.paper, v = o ? "end" : "start", y = i.node, b = i.attrs, x = b["stroke-width"], w = f.length, _ = "classic", k = 3, T = 3, C = 5; w--; )
                            switch (f[w]) {
                                case "block":
                                case "classic":
                                case "oval":
                                case "diamond":
                                case "open":
                                case "none":
                                    _ = f[w];
                                    break;
                                case "wide":
                                    T = 5;
                                    break;
                                case "narrow":
                                    T = 2;
                                    break;
                                case "long":
                                    k = 5;
                                    break;
                                case "short":
                                    k = 2;
                            }
                        if (
                            ("open" == _ ? ((k += 2), (T += 2), (C += 2), (l = 1), (c = o ? 4 : 1), (u = { fill: "none", stroke: b.stroke })) : ((c = l = k / 2), (u = { fill: b.stroke, stroke: "none" })),
                            i._.arrows
                                ? o
                                    ? (i._.arrows.endPath && g[i._.arrows.endPath]--, i._.arrows.endMarker && g[i._.arrows.endMarker]--)
                                    : (i._.arrows.startPath && g[i._.arrows.startPath]--, i._.arrows.startMarker && g[i._.arrows.startMarker]--)
                                : (i._.arrows = {}),
                            "none" != _)
                        ) {
                            var $ = "raphael-marker-" + _,
                                S = "raphael-marker-" + v + _ + k + T;
                            t._g.doc.getElementById($) ? g[$]++ : (p.defs.appendChild(m(m("path"), { "stroke-linecap": "round", d: d[_], id: $ })), (g[$] = 1));
                            var N,
                                M = t._g.doc.getElementById(S);
                            M
                                ? (g[S]++, (N = M.getElementsByTagName("use")[0]))
                                : ((M = m(m("marker"), { id: S, markerHeight: T, markerWidth: k, orient: "auto", refX: c, refY: T / 2 })),
                                  (N = m(m("use"), { "xlink:href": "#" + $, transform: (o ? "rotate(180 " + k / 2 + " " + T / 2 + ") " : h) + "scale(" + k / C + "," + T / C + ")", "stroke-width": (1 / ((k / C + T / C) / 2)).toFixed(4) })),
                                  M.appendChild(N),
                                  p.defs.appendChild(M),
                                  (g[S] = 1)),
                                m(N, u);
                            var E = l * ("diamond" != _ && "oval" != _);
                            o ? ((s = i._.arrows.startdx * x || 0), (a = t.getTotalLength(b.path) - E * x)) : ((s = E * x), (a = t.getTotalLength(b.path) - (i._.arrows.enddx * x || 0))),
                                (u = {}),
                                (u["marker-" + v] = "url(#" + S + ")"),
                                (a || s) && (u.d = Raphael.getSubpath(b.path, s, a)),
                                m(y, u),
                                (i._.arrows[v + "Path"] = $),
                                (i._.arrows[v + "Marker"] = S),
                                (i._.arrows[v + "dx"] = E),
                                (i._.arrows[v + "Type"] = _),
                                (i._.arrows[v + "String"] = r);
                        } else
                            o ? ((s = i._.arrows.startdx * x || 0), (a = t.getTotalLength(b.path) - s)) : ((s = 0), (a = t.getTotalLength(b.path) - (i._.arrows.enddx * x || 0))),
                                i._.arrows[v + "Path"] && m(y, { d: Raphael.getSubpath(b.path, s, a) }),
                                delete i._.arrows[v + "Path"],
                                delete i._.arrows[v + "Marker"],
                                delete i._.arrows[v + "dx"],
                                delete i._.arrows[v + "Type"],
                                delete i._.arrows[v + "String"];
                        for (u in g)
                            if (g[e](u) && !g[u]) {
                                var L = t._g.doc.getElementById(u);
                                L && L.parentNode.removeChild(L);
                            }
                    }
                },
                x = { "": [0], none: [0], "-": [3, 1], ".": [1, 1], "-.": [3, 1, 1, 1], "-..": [3, 1, 1, 1, 1, 1], ". ": [1, 3], "- ": [4, 3], "--": [8, 3], "- .": [4, 3, 1, 3], "--.": [8, 3, 1, 3], "--..": [8, 3, 1, 3, 1, 3] },
                w = function (t, e, i) {
                    if ((e = x[n(e).toLowerCase()])) {
                        for (var r = t.attrs["stroke-width"] || "1", o = { round: r, square: r, butt: 0 }[t.attrs["stroke-linecap"] || i["stroke-linecap"]] || 0, s = [], a = e.length; a--; ) s[a] = e[a] * r + (a % 2 ? 1 : -1) * o;
                        m(t.node, { "stroke-dasharray": s.join(",") });
                    }
                },
                _ = function (i, o) {
                    var l = i.node,
                        u = i.attrs,
                        f = l.style.visibility;
                    l.style.visibility = "hidden";
                    for (var d in o)
                        if (o[e](d)) {
                            if (!t._availableAttrs[e](d)) continue;
                            var g = o[d];
                            switch (((u[d] = g), d)) {
                                case "blur":
                                    i.blur(g);
                                    break;
                                case "href":
                                case "title":
                                case "target":
                                    var x = l.parentNode;
                                    if ("a" != x.tagName.toLowerCase()) {
                                        var _ = m("a");
                                        x.insertBefore(_, l), _.appendChild(l), (x = _);
                                    }
                                    "target" == d ? x.setAttributeNS(p, "show", "blank" == g ? "new" : g) : x.setAttributeNS(p, d, g);
                                    break;
                                case "cursor":
                                    l.style.cursor = g;
                                    break;
                                case "transform":
                                    i.transform(g);
                                    break;
                                case "arrow-start":
                                    b(i, g);
                                    break;
                                case "arrow-end":
                                    b(i, g, 1);
                                    break;
                                case "clip-rect":
                                    var k = n(g).split(c);
                                    if (4 == k.length) {
                                        i.clip && i.clip.parentNode.parentNode.removeChild(i.clip.parentNode);
                                        var C = m("clipPath"),
                                            $ = m("rect");
                                        (C.id = t.createUUID()), m($, { x: k[0], y: k[1], width: k[2], height: k[3] }), C.appendChild($), i.paper.defs.appendChild(C), m(l, { "clip-path": "url(#" + C.id + ")" }), (i.clip = $);
                                    }
                                    if (!g) {
                                        var S = l.getAttribute("clip-path");
                                        if (S) {
                                            var N = t._g.doc.getElementById(S.replace(/(^url\(#|\)$)/g, h));
                                            N && N.parentNode.removeChild(N), m(l, { "clip-path": h }), delete i.clip;
                                        }
                                    }
                                    break;
                                case "path":
                                    "path" == i.type &&
                                        (m(l, { d: g ? (u.path = t._pathToAbsolute(g)) : "M0,0" }),
                                        (i._.dirty = 1),
                                        i._.arrows && ("startString" in i._.arrows && b(i, i._.arrows.startString), "endString" in i._.arrows && b(i, i._.arrows.endString, 1)));
                                    break;
                                case "width":
                                    if ((l.setAttribute(d, g), (i._.dirty = 1), !u.fx)) break;
                                    (d = "x"), (g = u.x);
                                case "x":
                                    u.fx && (g = -u.x - (u.width || 0));
                                case "rx":
                                    if ("rx" == d && "rect" == i.type) break;
                                case "cx":
                                    l.setAttribute(d, g), i.pattern && y(i), (i._.dirty = 1);
                                    break;
                                case "height":
                                    if ((l.setAttribute(d, g), (i._.dirty = 1), !u.fy)) break;
                                    (d = "y"), (g = u.y);
                                case "y":
                                    u.fy && (g = -u.y - (u.height || 0));
                                case "ry":
                                    if ("ry" == d && "rect" == i.type) break;
                                case "cy":
                                    l.setAttribute(d, g), i.pattern && y(i), (i._.dirty = 1);
                                    break;
                                case "r":
                                    "rect" == i.type ? m(l, { rx: g, ry: g }) : l.setAttribute(d, g), (i._.dirty = 1);
                                    break;
                                case "src":
                                    "image" == i.type && l.setAttributeNS(p, "href", g);
                                    break;
                                case "stroke-width":
                                    (1 != i._.sx || 1 != i._.sy) && (g /= s(a(i._.sx), a(i._.sy)) || 1),
                                        i.paper._vbSize && (g *= i.paper._vbSize),
                                        l.setAttribute(d, g),
                                        u["stroke-dasharray"] && w(i, u["stroke-dasharray"], o),
                                        i._.arrows && ("startString" in i._.arrows && b(i, i._.arrows.startString), "endString" in i._.arrows && b(i, i._.arrows.endString, 1));
                                    break;
                                case "stroke-dasharray":
                                    w(i, g, o);
                                    break;
                                case "fill":
                                    var M = n(g).match(t._ISURL);
                                    if (M) {
                                        C = m("pattern");
                                        var E = m("image");
                                        (C.id = t.createUUID()),
                                            m(C, { x: 0, y: 0, patternUnits: "userSpaceOnUse", height: 1, width: 1 }),
                                            m(E, { x: 0, y: 0, "xlink:href": M[1] }),
                                            C.appendChild(E),
                                            (function (e) {
                                                t._preload(M[1], function () {
                                                    var t = this.offsetWidth,
                                                        n = this.offsetHeight;
                                                    m(e, { width: t, height: n }), m(E, { width: t, height: n }), i.paper.safari();
                                                });
                                            })(C),
                                            i.paper.defs.appendChild(C),
                                            m(l, { fill: "url(#" + C.id + ")" }),
                                            (i.pattern = C),
                                            i.pattern && y(i);
                                        break;
                                    }
                                    var L = t.getRGB(g);
                                    if (L.error) {
                                        if (("circle" == i.type || "ellipse" == i.type || "r" != n(g).charAt()) && v(i, g)) {
                                            if ("opacity" in u || "fill-opacity" in u) {
                                                var A = t._g.doc.getElementById(l.getAttribute("fill").replace(/^url\(#|\)$/g, h));
                                                if (A) {
                                                    var P = A.getElementsByTagName("stop");
                                                    m(P[P.length - 1], { "stop-opacity": ("opacity" in u ? u.opacity : 1) * ("fill-opacity" in u ? u["fill-opacity"] : 1) });
                                                }
                                            }
                                            (u.gradient = g), (u.fill = "none");
                                            break;
                                        }
                                    } else
                                        delete o.gradient,
                                            delete u.gradient,
                                            !t.is(u.opacity, "undefined") && t.is(o.opacity, "undefined") && m(l, { opacity: u.opacity }),
                                            !t.is(u["fill-opacity"], "undefined") && t.is(o["fill-opacity"], "undefined") && m(l, { "fill-opacity": u["fill-opacity"] });
                                    L[e]("opacity") && m(l, { "fill-opacity": L.opacity > 1 ? L.opacity / 100 : L.opacity });
                                case "stroke":
                                    (L = t.getRGB(g)),
                                        l.setAttribute(d, L.hex),
                                        "stroke" == d && L[e]("opacity") && m(l, { "stroke-opacity": L.opacity > 1 ? L.opacity / 100 : L.opacity }),
                                        "stroke" == d && i._.arrows && ("startString" in i._.arrows && b(i, i._.arrows.startString), "endString" in i._.arrows && b(i, i._.arrows.endString, 1));
                                    break;
                                case "gradient":
                                    ("circle" == i.type || "ellipse" == i.type || "r" != n(g).charAt()) && v(i, g);
                                    break;
                                case "opacity":
                                    u.gradient && !u[e]("stroke-opacity") && m(l, { "stroke-opacity": g > 1 ? g / 100 : g });
                                case "fill-opacity":
                                    if (u.gradient) {
                                        (A = t._g.doc.getElementById(l.getAttribute("fill").replace(/^url\(#|\)$/g, h))), A && ((P = A.getElementsByTagName("stop")), m(P[P.length - 1], { "stop-opacity": g }));
                                        break;
                                    }
                                default:
                                    "font-size" == d && (g = r(g, 10) + "px");
                                    var D = d.replace(/(\-.)/g, function (t) {
                                        return t.substring(1).toUpperCase();
                                    });
                                    (l.style[D] = g), (i._.dirty = 1), l.setAttribute(d, g);
                            }
                        }
                    T(i, o), (l.style.visibility = f);
                },
                k = 1.2,
                T = function (i, o) {
                    if ("text" == i.type && (o[e]("text") || o[e]("font") || o[e]("font-size") || o[e]("x") || o[e]("y"))) {
                        var s = i.attrs,
                            a = i.node,
                            l = a.firstChild ? r(t._g.doc.defaultView.getComputedStyle(a.firstChild, h).getPropertyValue("font-size"), 10) : 10;
                        if (o[e]("text")) {
                            for (s.text = o.text; a.firstChild; ) a.removeChild(a.firstChild);
                            for (var c, u = n(o.text).split("\n"), f = [], p = 0, d = u.length; d > p; p++) (c = m("tspan")), p && m(c, { dy: l * k, x: s.x }), c.appendChild(t._g.doc.createTextNode(u[p])), a.appendChild(c), (f[p] = c);
                        } else for (f = a.getElementsByTagName("tspan"), p = 0, d = f.length; d > p; p++) p ? m(f[p], { dy: l * k, x: s.x }) : m(f[0], { dy: 0 });
                        m(a, { x: s.x, y: s.y }), (i._.dirty = 1);
                        var g = i._getBBox(),
                            v = s.y - (g.y + g.height / 2);
                        v && t.is(v, "finite") && m(f[0], { dy: v });
                    }
                },
                C = function (e, n) {
                    (this[0] = this.node = e),
                        (e.raphael = !0),
                        (this.id = t._oid++),
                        (e.raphaelid = this.id),
                        (this.matrix = t.matrix()),
                        (this.realPath = null),
                        (this.paper = n),
                        (this.attrs = this.attrs || {}),
                        (this._ = { transform: [], sx: 1, sy: 1, deg: 0, dx: 0, dy: 0, dirty: 1 }),
                        !n.bottom && (n.bottom = this),
                        (this.prev = n.top),
                        n.top && (n.top.next = this),
                        (n.top = this),
                        (this.next = null);
                },
                $ = t.el;
            (C.prototype = $),
                ($.constructor = C),
                (t._engine.path = function (t, e) {
                    var n = m("path");
                    e.canvas && e.canvas.appendChild(n);
                    var i = new C(n, e);
                    return (i.type = "path"), _(i, { fill: "none", stroke: "#000", path: t }), i;
                }),
                ($.rotate = function (t, e, r) {
                    if (this.removed) return this;
                    if (((t = n(t).split(c)), t.length - 1 && ((e = i(t[1])), (r = i(t[2]))), (t = i(t[0])), null == r && (e = r), null == e || null == r)) {
                        var o = this.getBBox(1);
                        (e = o.x + o.width / 2), (r = o.y + o.height / 2);
                    }
                    return this.transform(this._.transform.concat([["r", t, e, r]])), this;
                }),
                ($.scale = function (t, e, r, o) {
                    if (this.removed) return this;
                    if (((t = n(t).split(c)), t.length - 1 && ((e = i(t[1])), (r = i(t[2])), (o = i(t[3]))), (t = i(t[0])), null == e && (e = t), null == o && (r = o), null == r || null == o)) var s = this.getBBox(1);
                    return (r = null == r ? s.x + s.width / 2 : r), (o = null == o ? s.y + s.height / 2 : o), this.transform(this._.transform.concat([["s", t, e, r, o]])), this;
                }),
                ($.translate = function (t, e) {
                    return this.removed ? this : ((t = n(t).split(c)), t.length - 1 && (e = i(t[1])), (t = i(t[0]) || 0), (e = +e || 0), this.transform(this._.transform.concat([["t", t, e]])), this);
                }),
                ($.transform = function (n) {
                    var i = this._;
                    if (null == n) return i.transform;
                    if ((t._extractTransform(this, n), this.clip && m(this.clip, { transform: this.matrix.invert() }), this.pattern && y(this), this.node && m(this.node, { transform: this.matrix }), 1 != i.sx || 1 != i.sy)) {
                        var r = this.attrs[e]("stroke-width") ? this.attrs["stroke-width"] : 1;
                        this.attr({ "stroke-width": r });
                    }
                    return this;
                }),
                ($.hide = function () {
                    return !this.removed && this.paper.safari((this.node.style.display = "none")), this;
                }),
                ($.show = function () {
                    return !this.removed && this.paper.safari((this.node.style.display = "")), this;
                }),
                ($.remove = function () {
                    if (!this.removed && this.node.parentNode) {
                        var e = this.paper;
                        e.__set__ && e.__set__.exclude(this),
                            u.unbind("raphael.*.*." + this.id),
                            this.gradient && e.defs.removeChild(this.gradient),
                            t._tear(this, e),
                            "a" == this.node.parentNode.tagName.toLowerCase() ? this.node.parentNode.parentNode.removeChild(this.node.parentNode) : this.node.parentNode.removeChild(this.node);
                        for (var n in this) this[n] = "function" == typeof this[n] ? t._removedFactory(n) : null;
                        this.removed = !0;
                    }
                }),
                ($._getBBox = function () {
                    if ("none" == this.node.style.display) {
                        this.show();
                        var t = !0;
                    }
                    var e = {};
                    try {
                        e = this.node.getBBox();
                    } catch (n) {
                    } finally {
                        e = e || {};
                    }
                    return t && this.hide(), e;
                }),
                ($.attr = function (n, i) {
                    if (this.removed) return this;
                    if (null == n) {
                        var r = {};
                        for (var o in this.attrs) this.attrs[e](o) && (r[o] = this.attrs[o]);
                        return r.gradient && "none" == r.fill && (r.fill = r.gradient) && delete r.gradient, (r.transform = this._.transform), r;
                    }
                    if (null == i && t.is(n, "string")) {
                        if ("fill" == n && "none" == this.attrs.fill && this.attrs.gradient) return this.attrs.gradient;
                        if ("transform" == n) return this._.transform;
                        for (var s = n.split(c), a = {}, l = 0, h = s.length; h > l; l++)
                            (n = s[l]), (a[n] = n in this.attrs ? this.attrs[n] : t.is(this.paper.customAttributes[n], "function") ? this.paper.customAttributes[n].def : t._availableAttrs[n]);
                        return h - 1 ? a : a[s[0]];
                    }
                    if (null == i && t.is(n, "array")) {
                        for (a = {}, l = 0, h = n.length; h > l; l++) a[n[l]] = this.attr(n[l]);
                        return a;
                    }
                    if (null != i) {
                        var f = {};
                        f[n] = i;
                    } else null != n && t.is(n, "object") && (f = n);
                    for (var p in f) u("raphael.attr." + p + "." + this.id, this, f[p]);
                    for (p in this.paper.customAttributes)
                        if (this.paper.customAttributes[e](p) && f[e](p) && t.is(this.paper.customAttributes[p], "function")) {
                            var d = this.paper.customAttributes[p].apply(this, [].concat(f[p]));
                            this.attrs[p] = f[p];
                            for (var g in d) d[e](g) && (f[g] = d[g]);
                        }
                    return _(this, f), this;
                }),
                ($.toFront = function () {
                    if (this.removed) return this;
                    "a" == this.node.parentNode.tagName.toLowerCase() ? this.node.parentNode.parentNode.appendChild(this.node.parentNode) : this.node.parentNode.appendChild(this.node);
                    var e = this.paper;
                    return e.top != this && t._tofront(this, e), this;
                }),
                ($.toBack = function () {
                    if (this.removed) return this;
                    var e = this.node.parentNode;
                    "a" == e.tagName.toLowerCase() ? e.parentNode.insertBefore(this.node.parentNode, this.node.parentNode.parentNode.firstChild) : e.firstChild != this.node && e.insertBefore(this.node, this.node.parentNode.firstChild),
                        t._toback(this, this.paper);
                    this.paper;
                    return this;
                }),
                ($.insertAfter = function (e) {
                    if (this.removed) return this;
                    var n = e.node || e[e.length - 1].node;
                    return n.nextSibling ? n.parentNode.insertBefore(this.node, n.nextSibling) : n.parentNode.appendChild(this.node), t._insertafter(this, e, this.paper), this;
                }),
                ($.insertBefore = function (e) {
                    if (this.removed) return this;
                    var n = e.node || e[0].node;
                    return n.parentNode.insertBefore(this.node, n), t._insertbefore(this, e, this.paper), this;
                }),
                ($.blur = function (e) {
                    var n = this;
                    if (0 !== +e) {
                        var i = m("filter"),
                            r = m("feGaussianBlur");
                        (n.attrs.blur = e), (i.id = t.createUUID()), m(r, { stdDeviation: +e || 1.5 }), i.appendChild(r), n.paper.defs.appendChild(i), (n._blur = i), m(n.node, { filter: "url(#" + i.id + ")" });
                    } else n._blur && (n._blur.parentNode.removeChild(n._blur), delete n._blur, delete n.attrs.blur), n.node.removeAttribute("filter");
                }),
                (t._engine.circle = function (t, e, n, i) {
                    var r = m("circle");
                    t.canvas && t.canvas.appendChild(r);
                    var o = new C(r, t);
                    return (o.attrs = { cx: e, cy: n, r: i, fill: "none", stroke: "#000" }), (o.type = "circle"), m(r, o.attrs), o;
                }),
                (t._engine.rect = function (t, e, n, i, r, o) {
                    var s = m("rect");
                    t.canvas && t.canvas.appendChild(s);
                    var a = new C(s, t);
                    return (a.attrs = { x: e, y: n, width: i, height: r, r: o || 0, rx: o || 0, ry: o || 0, fill: "none", stroke: "#000" }), (a.type = "rect"), m(s, a.attrs), a;
                }),
                (t._engine.ellipse = function (t, e, n, i, r) {
                    var o = m("ellipse");
                    t.canvas && t.canvas.appendChild(o);
                    var s = new C(o, t);
                    return (s.attrs = { cx: e, cy: n, rx: i, ry: r, fill: "none", stroke: "#000" }), (s.type = "ellipse"), m(o, s.attrs), s;
                }),
                (t._engine.image = function (t, e, n, i, r, o) {
                    var s = m("image");
                    m(s, { x: n, y: i, width: r, height: o, preserveAspectRatio: "none" }), s.setAttributeNS(p, "href", e), t.canvas && t.canvas.appendChild(s);
                    var a = new C(s, t);
                    return (a.attrs = { x: n, y: i, width: r, height: o, src: e }), (a.type = "image"), a;
                }),
                (t._engine.text = function (e, n, i, r) {
                    var o = m("text");
                    e.canvas && e.canvas.appendChild(o);
                    var s = new C(o, e);
                    return (s.attrs = { x: n, y: i, "text-anchor": "middle", text: r, font: t._availableAttrs.font, stroke: "none", fill: "#000" }), (s.type = "text"), _(s, s.attrs), s;
                }),
                (t._engine.setSize = function (t, e) {
                    return (
                        (this.width = t || this.width),
                        (this.height = e || this.height),
                        this.canvas.setAttribute("width", this.width),
                        this.canvas.setAttribute("height", this.height),
                        this._viewBox && this.setViewBox.apply(this, this._viewBox),
                        this
                    );
                }),
                (t._engine.create = function () {
                    var e = t._getContainer.apply(0, arguments),
                        n = e && e.container,
                        i = e.x,
                        r = e.y,
                        o = e.width,
                        s = e.height;
                    if (!n) throw new Error("SVG container not found.");
                    var a,
                        l = m("svg"),
                        c = "overflow:hidden;";
                    return (
                        (i = i || 0),
                        (r = r || 0),
                        (o = o || 512),
                        (s = s || 342),
                        m(l, { height: s, version: 1.1, width: o, xmlns: "http://www.w3.org/2000/svg" }),
                        1 == n
                            ? ((l.style.cssText = c + "position:absolute;left:" + i + "px;top:" + r + "px"), t._g.doc.body.appendChild(l), (a = 1))
                            : ((l.style.cssText = c + "position:relative"), n.firstChild ? n.insertBefore(l, n.firstChild) : n.appendChild(l)),
                        (n = new t._Paper()),
                        (n.width = o),
                        (n.height = s),
                        (n.canvas = l),
                        n.clear(),
                        (n._left = n._top = 0),
                        a && (n.renderfix = function () {}),
                        n.renderfix(),
                        n
                    );
                }),
                (t._engine.setViewBox = function (t, e, n, i, r) {
                    u("raphael.setViewBox", this, this._viewBox, [t, e, n, i, r]);
                    var o,
                        a,
                        l = s(n / this.width, i / this.height),
                        c = this.top,
                        h = r ? "meet" : "xMinYMin";
                    for (
                        null == t ? (this._vbSize && (l = 1), delete this._vbSize, (o = "0 0 " + this.width + f + this.height)) : ((this._vbSize = l), (o = t + f + e + f + n + f + i)), m(this.canvas, { viewBox: o, preserveAspectRatio: h });
                        l && c;

                    )
                        (a = "stroke-width" in c.attrs ? c.attrs["stroke-width"] : 1), c.attr({ "stroke-width": a }), (c._.dirty = 1), (c._.dirtyT = 1), (c = c.prev);
                    return (this._viewBox = [t, e, n, i, !!r]), this;
                }),
                (t.prototype.renderfix = function () {
                    var t,
                        e = this.canvas,
                        n = e.style;
                    try {
                        t = e.getScreenCTM() || e.createSVGMatrix();
                    } catch (i) {
                        t = e.createSVGMatrix();
                    }
                    var r = -t.e % 1,
                        o = -t.f % 1;
                    (r || o) && (r && ((this._left = (this._left + r) % 1), (n.left = this._left + "px")), o && ((this._top = (this._top + o) % 1), (n.top = this._top + "px")));
                }),
                (t.prototype.clear = function () {
                    t.eve("raphael.clear", this);
                    for (var e = this.canvas; e.firstChild; ) e.removeChild(e.firstChild);
                    (this.bottom = this.top = null), (this.desc = m("desc")).appendChild(t._g.doc.createTextNode("Created with Raphaël " + t.version)), e.appendChild(this.desc), e.appendChild((this.defs = m("defs")));
                }),
                (t.prototype.remove = function () {
                    u("raphael.remove", this), this.canvas.parentNode && this.canvas.parentNode.removeChild(this.canvas);
                    for (var e in this) this[e] = "function" == typeof this[e] ? t._removedFactory(e) : null;
                });
            var S = t.st;
            for (var N in $)
                $[e](N) &&
                    !S[e](N) &&
                    (S[N] = (function (t) {
                        return function () {
                            var e = arguments;
                            return this.forEach(function (n) {
                                n[t].apply(n, e);
                            });
                        };
                    })(N));
        })(window.Raphael),
    window.Raphael.vml &&
        (function (t) {
            var e = "hasOwnProperty",
                n = String,
                i = parseFloat,
                r = Math,
                o = r.round,
                s = r.max,
                a = r.min,
                l = r.abs,
                c = "fill",
                u = /[, ]+/,
                h = t.eve,
                f = " progid:DXImageTransform.Microsoft",
                p = " ",
                d = "",
                g = { M: "m", L: "l", C: "c", Z: "x", m: "t", l: "r", c: "v", z: "x" },
                m = /([clmz]),?([^clmz]*)/gi,
                v = / progid:\S+Blur\([^\)]+\)/g,
                y = /-?[^,\s-]+/g,
                b = "position:absolute;left:0;top:0;width:1px;height:1px",
                x = 21600,
                w = { path: 1, rect: 1, image: 1 },
                _ = { circle: 1, ellipse: 1 },
                k = function (e) {
                    var i = /[ahqstv]/gi,
                        r = t._pathToAbsolute;
                    if ((n(e).match(i) && (r = t._path2curve), (i = /[clmz]/g), r == t._pathToAbsolute && !n(e).match(i))) {
                        var s = n(e).replace(m, function (t, e, n) {
                            var i = [],
                                r = "m" == e.toLowerCase(),
                                s = g[e];
                            return (
                                n.replace(y, function (t) {
                                    r && 2 == i.length && ((s += i + g["m" == e ? "l" : "L"]), (i = [])), i.push(o(t * x));
                                }),
                                s + i
                            );
                        });
                        return s;
                    }
                    var a,
                        l,
                        c = r(e);
                    s = [];
                    for (var u = 0, h = c.length; h > u; u++) {
                        (a = c[u]), (l = c[u][0].toLowerCase()), "z" == l && (l = "x");
                        for (var f = 1, v = a.length; v > f; f++) l += o(a[f] * x) + (f != v - 1 ? "," : d);
                        s.push(l);
                    }
                    return s.join(p);
                },
                T = function (e, n, i) {
                    var r = t.matrix();
                    return r.rotate(-e, 0.5, 0.5), { dx: r.x(n, i), dy: r.y(n, i) };
                },
                C = function (t, e, n, i, r, o) {
                    var s = t._,
                        a = t.matrix,
                        u = s.fillpos,
                        h = t.node,
                        f = h.style,
                        d = 1,
                        g = "",
                        m = x / e,
                        v = x / n;
                    if (((f.visibility = "hidden"), e && n)) {
                        if (((h.coordsize = l(m) + p + l(v)), (f.rotation = o * (0 > e * n ? -1 : 1)), o)) {
                            var y = T(o, i, r);
                            (i = y.dx), (r = y.dy);
                        }
                        if ((0 > e && (g += "x"), 0 > n && (g += " y") && (d = -1), (f.flip = g), (h.coordorigin = i * -m + p + r * -v), u || s.fillsize)) {
                            var b = h.getElementsByTagName(c);
                            (b = b && b[0]),
                                h.removeChild(b),
                                u && ((y = T(o, a.x(u[0], u[1]), a.y(u[0], u[1]))), (b.position = y.dx * d + p + y.dy * d)),
                                s.fillsize && (b.size = s.fillsize[0] * l(e) + p + s.fillsize[1] * l(n)),
                                h.appendChild(b);
                        }
                        f.visibility = "visible";
                    }
                };
            t.toString = function () {
                return "Your browser doesn’t support SVG. Falling down to VML.\nYou are running Raphaël " + this.version;
            };
            var $ = function (t, e, i) {
                    for (var r = n(e).toLowerCase().split("-"), o = i ? "end" : "start", s = r.length, a = "classic", l = "medium", c = "medium"; s--; )
                        switch (r[s]) {
                            case "block":
                            case "classic":
                            case "oval":
                            case "diamond":
                            case "open":
                            case "none":
                                a = r[s];
                                break;
                            case "wide":
                            case "narrow":
                                c = r[s];
                                break;
                            case "long":
                            case "short":
                                l = r[s];
                        }
                    var u = t.node.getElementsByTagName("stroke")[0];
                    (u[o + "arrow"] = a), (u[o + "arrowlength"] = l), (u[o + "arrowwidth"] = c);
                },
                S = function (r, l) {
                    r.attrs = r.attrs || {};
                    var h = r.node,
                        f = r.attrs,
                        g = h.style,
                        m = w[r.type] && (l.x != f.x || l.y != f.y || l.width != f.width || l.height != f.height || l.cx != f.cx || l.cy != f.cy || l.rx != f.rx || l.ry != f.ry || l.r != f.r),
                        v = _[r.type] && (f.cx != l.cx || f.cy != l.cy || f.r != l.r || f.rx != l.rx || f.ry != l.ry),
                        y = r;
                    for (var b in l) l[e](b) && (f[b] = l[b]);
                    if (
                        (m && ((f.path = t._getPath[r.type](r)), (r._.dirty = 1)),
                        l.href && (h.href = l.href),
                        l.title && (h.title = l.title),
                        l.target && (h.target = l.target),
                        l.cursor && (g.cursor = l.cursor),
                        "blur" in l && r.blur(l.blur),
                        ((l.path && "path" == r.type) || m) &&
                            ((h.path = k(~n(f.path).toLowerCase().indexOf("r") ? t._pathToAbsolute(f.path) : f.path)), "image" == r.type && ((r._.fillpos = [f.x, f.y]), (r._.fillsize = [f.width, f.height]), C(r, 1, 1, 0, 0, 0))),
                        "transform" in l && r.transform(l.transform),
                        v)
                    ) {
                        var T = +f.cx,
                            S = +f.cy,
                            M = +f.rx || +f.r || 0,
                            E = +f.ry || +f.r || 0;
                        h.path = t.format("ar{0},{1},{2},{3},{4},{1},{4},{1}x", o((T - M) * x), o((S - E) * x), o((T + M) * x), o((S + E) * x), o(T * x));
                    }
                    if ("clip-rect" in l) {
                        var A = n(l["clip-rect"]).split(u);
                        if (4 == A.length) {
                            (A[2] = +A[2] + +A[0]), (A[3] = +A[3] + +A[1]);
                            var P = h.clipRect || t._g.doc.createElement("div"),
                                D = P.style;
                            (D.clip = t.format("rect({1}px {2}px {3}px {0}px)", A)),
                                h.clipRect || ((D.position = "absolute"), (D.top = 0), (D.left = 0), (D.width = r.paper.width + "px"), (D.height = r.paper.height + "px"), h.parentNode.insertBefore(P, h), P.appendChild(h), (h.clipRect = P));
                        }
                        l["clip-rect"] || (h.clipRect && (h.clipRect.style.clip = "auto"));
                    }
                    if (r.textpath) {
                        var B = r.textpath.style;
                        l.font && (B.font = l.font),
                            l["font-family"] && (B.fontFamily = '"' + l["font-family"].split(",")[0].replace(/^['"]+|['"]+$/g, d) + '"'),
                            l["font-size"] && (B.fontSize = l["font-size"]),
                            l["font-weight"] && (B.fontWeight = l["font-weight"]),
                            l["font-style"] && (B.fontStyle = l["font-style"]);
                    }
                    if (
                        ("arrow-start" in l && $(y, l["arrow-start"]),
                        "arrow-end" in l && $(y, l["arrow-end"], 1),
                        null != l.opacity ||
                            null != l["stroke-width"] ||
                            null != l.fill ||
                            null != l.src ||
                            null != l.stroke ||
                            null != l["stroke-width"] ||
                            null != l["stroke-opacity"] ||
                            null != l["fill-opacity"] ||
                            null != l["stroke-dasharray"] ||
                            null != l["stroke-miterlimit"] ||
                            null != l["stroke-linejoin"] ||
                            null != l["stroke-linecap"])
                    ) {
                        var j = h.getElementsByTagName(c),
                            z = !1;
                        if (((j = j && j[0]), !j && (z = j = L(c)), "image" == r.type && l.src && (j.src = l.src), l.fill && (j.on = !0), (null == j.on || "none" == l.fill || null === l.fill) && (j.on = !1), j.on && l.fill)) {
                            var O = n(l.fill).match(t._ISURL);
                            if (O) {
                                j.parentNode == h && h.removeChild(j), (j.rotate = !0), (j.src = O[1]), (j.type = "tile");
                                var H = r.getBBox(1);
                                (j.position = H.x + p + H.y),
                                    (r._.fillpos = [H.x, H.y]),
                                    t._preload(O[1], function () {
                                        r._.fillsize = [this.offsetWidth, this.offsetHeight];
                                    });
                            } else
                                (j.color = t.getRGB(l.fill).hex),
                                    (j.src = d),
                                    (j.type = "solid"),
                                    t.getRGB(l.fill).error && (y.type in { circle: 1, ellipse: 1 } || "r" != n(l.fill).charAt()) && N(y, l.fill, j) && ((f.fill = "none"), (f.gradient = l.fill), (j.rotate = !1));
                        }
                        if ("fill-opacity" in l || "opacity" in l) {
                            var F = ((+f["fill-opacity"] + 1 || 2) - 1) * ((+f.opacity + 1 || 2) - 1) * ((+t.getRGB(l.fill).o + 1 || 2) - 1);
                            (F = a(s(F, 0), 1)), (j.opacity = F), j.src && (j.color = "none");
                        }
                        h.appendChild(j);
                        var I = h.getElementsByTagName("stroke") && h.getElementsByTagName("stroke")[0],
                            V = !1;
                        !I && (V = I = L("stroke")),
                            ((l.stroke && "none" != l.stroke) || l["stroke-width"] || null != l["stroke-opacity"] || l["stroke-dasharray"] || l["stroke-miterlimit"] || l["stroke-linejoin"] || l["stroke-linecap"]) && (I.on = !0),
                            ("none" == l.stroke || null === l.stroke || null == I.on || 0 == l.stroke || 0 == l["stroke-width"]) && (I.on = !1);
                        var R = t.getRGB(l.stroke);
                        I.on && l.stroke && (I.color = R.hex), (F = ((+f["stroke-opacity"] + 1 || 2) - 1) * ((+f.opacity + 1 || 2) - 1) * ((+R.o + 1 || 2) - 1));
                        var W = 0.75 * (i(l["stroke-width"]) || 1);
                        if (
                            ((F = a(s(F, 0), 1)),
                            null == l["stroke-width"] && (W = f["stroke-width"]),
                            l["stroke-width"] && (I.weight = W),
                            W && 1 > W && (F *= W) && (I.weight = 1),
                            (I.opacity = F),
                            l["stroke-linejoin"] && (I.joinstyle = l["stroke-linejoin"] || "miter"),
                            (I.miterlimit = l["stroke-miterlimit"] || 8),
                            l["stroke-linecap"] && (I.endcap = "butt" == l["stroke-linecap"] ? "flat" : "square" == l["stroke-linecap"] ? "square" : "round"),
                            l["stroke-dasharray"])
                        ) {
                            var q = { "-": "shortdash", ".": "shortdot", "-.": "shortdashdot", "-..": "shortdashdotdot", ". ": "dot", "- ": "dash", "--": "longdash", "- .": "dashdot", "--.": "longdashdot", "--..": "longdashdotdot" };
                            I.dashstyle = q[e](l["stroke-dasharray"]) ? q[l["stroke-dasharray"]] : d;
                        }
                        V && h.appendChild(I);
                    }
                    if ("text" == y.type) {
                        y.paper.canvas.style.display = d;
                        var X = y.paper.span,
                            Y = 100,
                            U = f.font && f.font.match(/\d+(?:\.\d*)?(?=px)/);
                        (g = X.style),
                            f.font && (g.font = f.font),
                            f["font-family"] && (g.fontFamily = f["font-family"]),
                            f["font-weight"] && (g.fontWeight = f["font-weight"]),
                            f["font-style"] && (g.fontStyle = f["font-style"]),
                            (U = i(f["font-size"] || (U && U[0])) || 10),
                            (g.fontSize = U * Y + "px"),
                            y.textpath.string && (X.innerHTML = n(y.textpath.string).replace(/</g, "&#60;").replace(/&/g, "&#38;").replace(/\n/g, "<br>"));
                        var G = X.getBoundingClientRect();
                        (y.W = f.w = (G.right - G.left) / Y),
                            (y.H = f.h = (G.bottom - G.top) / Y),
                            (y.X = f.x),
                            (y.Y = f.y + y.H / 2),
                            ("x" in l || "y" in l) && (y.path.v = t.format("m{0},{1}l{2},{1}", o(f.x * x), o(f.y * x), o(f.x * x) + 1));
                        for (var Q = ["x", "y", "text", "font", "font-family", "font-weight", "font-style", "font-size"], J = 0, K = Q.length; K > J; J++)
                            if (Q[J] in l) {
                                y._.dirty = 1;
                                break;
                            }
                        switch (f["text-anchor"]) {
                            case "start":
                                (y.textpath.style["v-text-align"] = "left"), (y.bbx = y.W / 2);
                                break;
                            case "end":
                                (y.textpath.style["v-text-align"] = "right"), (y.bbx = -y.W / 2);
                                break;
                            default:
                                (y.textpath.style["v-text-align"] = "center"), (y.bbx = 0);
                        }
                        y.textpath.style["v-text-kern"] = !0;
                    }
                },
                N = function (e, o, s) {
                    e.attrs = e.attrs || {};
                    var a = (e.attrs, Math.pow),
                        l = "linear",
                        c = ".5 .5";
                    if (
                        ((e.attrs.gradient = o),
                        (o = n(o).replace(t._radial_gradient, function (t, e, n) {
                            return (l = "radial"), e && n && ((e = i(e)), (n = i(n)), a(e - 0.5, 2) + a(n - 0.5, 2) > 0.25 && (n = r.sqrt(0.25 - a(e - 0.5, 2)) * (2 * (n > 0.5) - 1) + 0.5), (c = e + p + n)), d;
                        })),
                        (o = o.split(/\s*\-\s*/)),
                        "linear" == l)
                    ) {
                        var u = o.shift();
                        if (((u = -i(u)), isNaN(u))) return null;
                    }
                    var h = t._parseDots(o);
                    if (!h) return null;
                    if (((e = e.shape || e.node), h.length)) {
                        e.removeChild(s), (s.on = !0), (s.method = "none"), (s.color = h[0].color), (s.color2 = h[h.length - 1].color);
                        for (var f = [], g = 0, m = h.length; m > g; g++) h[g].offset && f.push(h[g].offset + p + h[g].color);
                        (s.colors = f.length ? f.join() : "0% " + s.color),
                            "radial" == l ? ((s.type = "gradientTitle"), (s.focus = "100%"), (s.focussize = "0 0"), (s.focusposition = c), (s.angle = 0)) : ((s.type = "gradient"), (s.angle = (270 - u) % 360)),
                            e.appendChild(s);
                    }
                    return 1;
                },
                M = function (e, n) {
                    (this[0] = this.node = e),
                        (e.raphael = !0),
                        (this.id = t._oid++),
                        (e.raphaelid = this.id),
                        (this.X = 0),
                        (this.Y = 0),
                        (this.attrs = {}),
                        (this.paper = n),
                        (this.matrix = t.matrix()),
                        (this._ = { transform: [], sx: 1, sy: 1, dx: 0, dy: 0, deg: 0, dirty: 1, dirtyT: 1 }),
                        !n.bottom && (n.bottom = this),
                        (this.prev = n.top),
                        n.top && (n.top.next = this),
                        (n.top = this),
                        (this.next = null);
                },
                E = t.el;
            (M.prototype = E),
                (E.constructor = M),
                (E.transform = function (e) {
                    if (null == e) return this._.transform;
                    var i,
                        r = this.paper._viewBoxShift,
                        o = r ? "s" + [r.scale, r.scale] + "-1-1t" + [r.dx, r.dy] : d;
                    r && (i = e = n(e).replace(/\.{3}|\u2026/g, this._.transform || d)), t._extractTransform(this, o + e);
                    var s,
                        a = this.matrix.clone(),
                        l = this.skew,
                        c = this.node,
                        u = ~n(this.attrs.fill).indexOf("-"),
                        h = !n(this.attrs.fill).indexOf("url(");
                    if ((a.translate(-0.5, -0.5), h || u || "image" == this.type))
                        if (((l.matrix = "1 0 0 1"), (l.offset = "0 0"), (s = a.split()), (u && s.noRotation) || !s.isSimple)) {
                            c.style.filter = a.toFilter();
                            var f = this.getBBox(),
                                g = this.getBBox(1),
                                m = f.x - g.x,
                                v = f.y - g.y;
                            (c.coordorigin = m * -x + p + v * -x), C(this, 1, 1, m, v, 0);
                        } else (c.style.filter = d), C(this, s.scalex, s.scaley, s.dx, s.dy, s.rotate);
                    else (c.style.filter = d), (l.matrix = n(a)), (l.offset = a.offset());
                    return i && (this._.transform = i), this;
                }),
                (E.rotate = function (t, e, r) {
                    if (this.removed) return this;
                    if (null != t) {
                        if (((t = n(t).split(u)), t.length - 1 && ((e = i(t[1])), (r = i(t[2]))), (t = i(t[0])), null == r && (e = r), null == e || null == r)) {
                            var o = this.getBBox(1);
                            (e = o.x + o.width / 2), (r = o.y + o.height / 2);
                        }
                        return (this._.dirtyT = 1), this.transform(this._.transform.concat([["r", t, e, r]])), this;
                    }
                }),
                (E.translate = function (t, e) {
                    return this.removed
                        ? this
                        : ((t = n(t).split(u)), t.length - 1 && (e = i(t[1])), (t = i(t[0]) || 0), (e = +e || 0), this._.bbox && ((this._.bbox.x += t), (this._.bbox.y += e)), this.transform(this._.transform.concat([["t", t, e]])), this);
                }),
                (E.scale = function (t, e, r, o) {
                    if (this.removed) return this;
                    if (((t = n(t).split(u)), t.length - 1 && ((e = i(t[1])), (r = i(t[2])), (o = i(t[3])), isNaN(r) && (r = null), isNaN(o) && (o = null)), (t = i(t[0])), null == e && (e = t), null == o && (r = o), null == r || null == o))
                        var s = this.getBBox(1);
                    return (r = null == r ? s.x + s.width / 2 : r), (o = null == o ? s.y + s.height / 2 : o), this.transform(this._.transform.concat([["s", t, e, r, o]])), (this._.dirtyT = 1), this;
                }),
                (E.hide = function () {
                    return !this.removed && (this.node.style.display = "none"), this;
                }),
                (E.show = function () {
                    return !this.removed && (this.node.style.display = d), this;
                }),
                (E._getBBox = function () {
                    return this.removed ? {} : { x: this.X + (this.bbx || 0) - this.W / 2, y: this.Y - this.H, width: this.W, height: this.H };
                }),
                (E.remove = function () {
                    if (!this.removed && this.node.parentNode) {
                        this.paper.__set__ && this.paper.__set__.exclude(this),
                            t.eve.unbind("raphael.*.*." + this.id),
                            t._tear(this, this.paper),
                            this.node.parentNode.removeChild(this.node),
                            this.shape && this.shape.parentNode.removeChild(this.shape);
                        for (var e in this) this[e] = "function" == typeof this[e] ? t._removedFactory(e) : null;
                        this.removed = !0;
                    }
                }),
                (E.attr = function (n, i) {
                    if (this.removed) return this;
                    if (null == n) {
                        var r = {};
                        for (var o in this.attrs) this.attrs[e](o) && (r[o] = this.attrs[o]);
                        return r.gradient && "none" == r.fill && (r.fill = r.gradient) && delete r.gradient, (r.transform = this._.transform), r;
                    }
                    if (null == i && t.is(n, "string")) {
                        if (n == c && "none" == this.attrs.fill && this.attrs.gradient) return this.attrs.gradient;
                        for (var s = n.split(u), a = {}, l = 0, f = s.length; f > l; l++)
                            (n = s[l]), (a[n] = n in this.attrs ? this.attrs[n] : t.is(this.paper.customAttributes[n], "function") ? this.paper.customAttributes[n].def : t._availableAttrs[n]);
                        return f - 1 ? a : a[s[0]];
                    }
                    if (this.attrs && null == i && t.is(n, "array")) {
                        for (a = {}, l = 0, f = n.length; f > l; l++) a[n[l]] = this.attr(n[l]);
                        return a;
                    }
                    var p;
                    null != i && ((p = {}), (p[n] = i)), null == i && t.is(n, "object") && (p = n);
                    for (var d in p) h("raphael.attr." + d + "." + this.id, this, p[d]);
                    if (p) {
                        for (d in this.paper.customAttributes)
                            if (this.paper.customAttributes[e](d) && p[e](d) && t.is(this.paper.customAttributes[d], "function")) {
                                var g = this.paper.customAttributes[d].apply(this, [].concat(p[d]));
                                this.attrs[d] = p[d];
                                for (var m in g) g[e](m) && (p[m] = g[m]);
                            }
                        p.text && "text" == this.type && (this.textpath.string = p.text), S(this, p);
                    }
                    return this;
                }),
                (E.toFront = function () {
                    return !this.removed && this.node.parentNode.appendChild(this.node), this.paper && this.paper.top != this && t._tofront(this, this.paper), this;
                }),
                (E.toBack = function () {
                    return this.removed ? this : (this.node.parentNode.firstChild != this.node && (this.node.parentNode.insertBefore(this.node, this.node.parentNode.firstChild), t._toback(this, this.paper)), this);
                }),
                (E.insertAfter = function (e) {
                    return this.removed
                        ? this
                        : (e.constructor == t.st.constructor && (e = e[e.length - 1]),
                          e.node.nextSibling ? e.node.parentNode.insertBefore(this.node, e.node.nextSibling) : e.node.parentNode.appendChild(this.node),
                          t._insertafter(this, e, this.paper),
                          this);
                }),
                (E.insertBefore = function (e) {
                    return this.removed ? this : (e.constructor == t.st.constructor && (e = e[0]), e.node.parentNode.insertBefore(this.node, e.node), t._insertbefore(this, e, this.paper), this);
                }),
                (E.blur = function (e) {
                    var n = this.node.runtimeStyle,
                        i = n.filter;
                    (i = i.replace(v, d)),
                        0 !== +e
                            ? ((this.attrs.blur = e), (n.filter = i + p + f + ".Blur(pixelradius=" + (+e || 1.5) + ")"), (n.margin = t.format("-{0}px 0 0 -{0}px", o(+e || 1.5))))
                            : ((n.filter = i), (n.margin = 0), delete this.attrs.blur);
                }),
                (t._engine.path = function (t, e) {
                    var n = L("shape");
                    (n.style.cssText = b), (n.coordsize = x + p + x), (n.coordorigin = e.coordorigin);
                    var i = new M(n, e),
                        r = { fill: "none", stroke: "#000" };
                    t && (r.path = t), (i.type = "path"), (i.path = []), (i.Path = d), S(i, r), e.canvas.appendChild(n);
                    var o = L("skew");
                    return (o.on = !0), n.appendChild(o), (i.skew = o), i.transform(d), i;
                }),
                (t._engine.rect = function (e, n, i, r, o, s) {
                    var a = t._rectPath(n, i, r, o, s),
                        l = e.path(a),
                        c = l.attrs;
                    return (l.X = c.x = n), (l.Y = c.y = i), (l.W = c.width = r), (l.H = c.height = o), (c.r = s), (c.path = a), (l.type = "rect"), l;
                }),
                (t._engine.ellipse = function (t, e, n, i, r) {
                    {
                        var o = t.path();
                        o.attrs;
                    }
                    return (o.X = e - i), (o.Y = n - r), (o.W = 2 * i), (o.H = 2 * r), (o.type = "ellipse"), S(o, { cx: e, cy: n, rx: i, ry: r }), o;
                }),
                (t._engine.circle = function (t, e, n, i) {
                    {
                        var r = t.path();
                        r.attrs;
                    }
                    return (r.X = e - i), (r.Y = n - i), (r.W = r.H = 2 * i), (r.type = "circle"), S(r, { cx: e, cy: n, r: i }), r;
                }),
                (t._engine.image = function (e, n, i, r, o, s) {
                    var a = t._rectPath(i, r, o, s),
                        l = e.path(a).attr({ stroke: "none" }),
                        u = l.attrs,
                        h = l.node,
                        f = h.getElementsByTagName(c)[0];
                    return (
                        (u.src = n),
                        (l.X = u.x = i),
                        (l.Y = u.y = r),
                        (l.W = u.width = o),
                        (l.H = u.height = s),
                        (u.path = a),
                        (l.type = "image"),
                        f.parentNode == h && h.removeChild(f),
                        (f.rotate = !0),
                        (f.src = n),
                        (f.type = "tile"),
                        (l._.fillpos = [i, r]),
                        (l._.fillsize = [o, s]),
                        h.appendChild(f),
                        C(l, 1, 1, 0, 0, 0),
                        l
                    );
                }),
                (t._engine.text = function (e, i, r, s) {
                    var a = L("shape"),
                        l = L("path"),
                        c = L("textpath");
                    (i = i || 0),
                        (r = r || 0),
                        (s = s || ""),
                        (l.v = t.format("m{0},{1}l{2},{1}", o(i * x), o(r * x), o(i * x) + 1)),
                        (l.textpathok = !0),
                        (c.string = n(s)),
                        (c.on = !0),
                        (a.style.cssText = b),
                        (a.coordsize = x + p + x),
                        (a.coordorigin = "0 0");
                    var u = new M(a, e),
                        h = { fill: "#000", stroke: "none", font: t._availableAttrs.font, text: s };
                    (u.shape = a),
                        (u.path = l),
                        (u.textpath = c),
                        (u.type = "text"),
                        (u.attrs.text = n(s)),
                        (u.attrs.x = i),
                        (u.attrs.y = r),
                        (u.attrs.w = 1),
                        (u.attrs.h = 1),
                        S(u, h),
                        a.appendChild(c),
                        a.appendChild(l),
                        e.canvas.appendChild(a);
                    var f = L("skew");
                    return (f.on = !0), a.appendChild(f), (u.skew = f), u.transform(d), u;
                }),
                (t._engine.setSize = function (e, n) {
                    var i = this.canvas.style;
                    return (
                        (this.width = e),
                        (this.height = n),
                        e == +e && (e += "px"),
                        n == +n && (n += "px"),
                        (i.width = e),
                        (i.height = n),
                        (i.clip = "rect(0 " + e + " " + n + " 0)"),
                        this._viewBox && t._engine.setViewBox.apply(this, this._viewBox),
                        this
                    );
                }),
                (t._engine.setViewBox = function (e, n, i, r, o) {
                    t.eve("raphael.setViewBox", this, this._viewBox, [e, n, i, r, o]);
                    var a,
                        l,
                        c = this.width,
                        u = this.height,
                        h = 1 / s(i / c, r / u);
                    return (
                        o && ((a = u / r), (l = c / i), c > i * a && (e -= (c - i * a) / 2 / a), u > r * l && (n -= (u - r * l) / 2 / l)),
                        (this._viewBox = [e, n, i, r, !!o]),
                        (this._viewBoxShift = { dx: -e, dy: -n, scale: h }),
                        this.forEach(function (t) {
                            t.transform("...");
                        }),
                        this
                    );
                });
            var L;
            (t._engine.initWin = function (t) {
                var e = t.document;
                e.createStyleSheet().addRule(".rvml", "behavior:url(#default#VML)");
                try {
                    !e.namespaces.rvml && e.namespaces.add("rvml", "urn:schemas-microsoft-com:vml"),
                        (L = function (t) {
                            return e.createElement("<rvml:" + t + ' class="rvml">');
                        });
                } catch (n) {
                    L = function (t) {
                        return e.createElement("<" + t + ' xmlns="urn:schemas-microsoft.com:vml" class="rvml">');
                    };
                }
            }),
                t._engine.initWin(t._g.win),
                (t._engine.create = function () {
                    var e = t._getContainer.apply(0, arguments),
                        n = e.container,
                        i = e.height,
                        r = e.width,
                        o = e.x,
                        s = e.y;
                    if (!n) throw new Error("VML container not found.");
                    var a = new t._Paper(),
                        l = (a.canvas = t._g.doc.createElement("div")),
                        c = l.style;
                    return (
                        (o = o || 0),
                        (s = s || 0),
                        (r = r || 512),
                        (i = i || 342),
                        (a.width = r),
                        (a.height = i),
                        r == +r && (r += "px"),
                        i == +i && (i += "px"),
                        (a.coordsize = 1e3 * x + p + 1e3 * x),
                        (a.coordorigin = "0 0"),
                        (a.span = t._g.doc.createElement("span")),
                        (a.span.style.cssText = "position:absolute;left:-9999em;top:-9999em;padding:0;margin:0;line-height:1;"),
                        l.appendChild(a.span),
                        (c.cssText = t.format("top:0;left:0;width:{0};height:{1};display:inline-block;position:relative;clip:rect(0 {0} {1} 0);overflow:hidden", r, i)),
                        1 == n ? (t._g.doc.body.appendChild(l), (c.left = o + "px"), (c.top = s + "px"), (c.position = "absolute")) : n.firstChild ? n.insertBefore(l, n.firstChild) : n.appendChild(l),
                        (a.renderfix = function () {}),
                        a
                    );
                }),
                (t.prototype.clear = function () {
                    t.eve("raphael.clear", this),
                        (this.canvas.innerHTML = d),
                        (this.span = t._g.doc.createElement("span")),
                        (this.span.style.cssText = "position:absolute;left:-9999em;top:-9999em;padding:0;margin:0;line-height:1;display:inline;"),
                        this.canvas.appendChild(this.span),
                        (this.bottom = this.top = null);
                }),
                (t.prototype.remove = function () {
                    t.eve("raphael.remove", this), this.canvas.parentNode.removeChild(this.canvas);
                    for (var e in this) this[e] = "function" == typeof this[e] ? t._removedFactory(e) : null;
                    return !0;
                });
            var A = t.st;
            for (var P in E)
                E[e](P) &&
                    !A[e](P) &&
                    (A[P] = (function (t) {
                        return function () {
                            var e = arguments;
                            return this.forEach(function (n) {
                                n[t].apply(n, e);
                            });
                        };
                    })(P));
        })(window.Raphael);
var pathObj = {
    eiffel: {
        strokepath: [
            {
                path:
                    "  M-1.02,344.5H15.8l0.346-0.326c0,0,2.063-8.499,1.126-21.828c-1.126-0.386-2.251,1.545-3.939,0s-2.15-6.761-5.014-8.306  c-2.865-1.545-3.803-9.465-3.052-12.556c0.75-3.091-5.815-5.022-1.126-12.363c-1.313-2.511-4.041-6.497-0.188-12.464  c-3.189-8.978,2.938-11.296,3.626-11.296c0,0-0.882-12.942,4.405-12.749c-1.841-1.159,0-9.658,0-9.658s-3.717-4.628,2.661-11.2  c-1.501-7.344,4.315-17.173,9.192-5.788c1.876-1.364,9.755-0.591,4.127,12.931c3.564,0.579,6.003,5.896,2.626,15.118  c0,0,6.003-1.596,3.377,12.892c6.19,2.511,2.439,12.363,2.439,12.363s3.564,3.67-1.126,11.783c-1.313,9.852,5.628,4.636,0.75,13.329  c-2.814,4.346-4.502,2.898-5.628,15.067c-1.372,5.359-6.941,3.091-6.941,3.091s-1.501,15.454,0.75,21.635",
                duration: 400,
            },
            { path: "M 24.244 344.5 L 69.277 344.5", duration: 250 },
            { path: "  M123.162,266.725c0,0-40.813,65.868-52.865,76.827", duration: 250 },
            { path: "  M123.171,266.725c0,0-8.317-1.225-3.002-8.245c2.706-1.742,4.624-1.742,4.624-1.742h84.461c0,0,10.58,0.095,5.672,10.124  C203.502,267.588,123.171,266.725,123.171,266.725z", duration: 250 },
            { path: "  M214.925,266.862c0,0,8.702,31.638,46.805,77.638h9.29", duration: 250 },
            { path: "  M231.94,344.183c0,0-21.552-53.896-65.508-53.131S103.663,344.5,103.663,344.5h0.012H231.94V344.183z", duration: 250 },
            { path: "  M210.817,256.738c0,0-18.437-30.419-19.572-64.06c4.83-0.766,8.082-8.941-0.046-10.725c0,0-40.931-0.021-44.192,0  s-12.194,8.176-1.56,10.342l45.799,0.382", duration: 250 },
            { path: "  M146.019,192.3c0,0-3.852,38.867-20.849,64.346", duration: 250 },
            { path: "  M176.499,209.498h-12.903c0,0-7.657,25.358-8.791,35.807c-0.028,0.643,27.082,0,27.082,0S176.783,218.801,176.499,209.498z", duration: 250 },
            { path: "  M190.253,181.953c0,0-18.334-118.316-14.65-135.476c8.033-8.325,0.47-20.049-3.689-20.049s-13.422,12.409-5.104,20.558  c2.08,47.743-18.433,137.58-19.804,134.967", duration: 250 },
            { path: "M   164.656,174.921 176.452,174.921 170.554,109.109 L  164.656,174.921 176.452,174.921 170.554,109.109 z", duration: 250 },
            { path: "M   170.554,26.777 171.915,2.641 173.261,26.777 L  170.554,26.777 171.915,2.641 173.261,26.777 ", duration: 250 },
            { path: "M56.25,323.5", duration: 250 },
        ],
        dimensions: { width: 270, height: 346 },
    },
    streetlamp: {
        strokepath: [
            { path: "M    4.403,87.802 4.403,70.517 7.361,62.53 13.277,62.53 16.236,70.517 16.236,87.802", duration: 200 },
            { path: "M 10.319 62.135 L 10.319 28.677", duration: 200 },
            { path: "   M3.712,6.663L5.29,23.944c0,0,0.887,4.733,4.733,4.733s4.733-4.733,4.733-4.733l2.169-17.281", duration: 200 },
            { path: "M 1.617 6.663 L 19.021 6.663", duration: 50 },
            { path: "M 5.092 21.767 L 15.029 21.767", duration: 50 },
            { path: "   M13.364,6.195c0,0,0.025-4.425-3.044-4.425S7.275,6.195,7.275,6.195", duration: 50 },
        ],
        dimensions: { width: 21, height: 90 },
    },
    knife: { strokepath: [{ path: "  M79.051,357.459V135.043c0-25.29,19.448-45.792,43.438-45.792l0,0c23.99,0,43.438,20.502,43.438,45.792v222.417", duration: 250 }], dimensions: { width: 322, height: 359 } },
    wrench: {
        strokepath: [
            {
                path: "  M49.654,2.434c-7.525,7.525-30.158,30.158-30.158,30.158S-1.652,32.589,2.969,50.406l7.858-7.858l7.161,1.339l1.339,7.161  l-7.858,7.858c17.817,4.622,17.814-16.527,17.814-16.527s12.883-12.883,20.408-20.408",
                duration: 600,
            },
        ],
        dimensions: { width: 52, height: 62 },
    },
    mouse: {
        strokepath: [
            { path: "M    79.1,5.475 63.975,5.521 63.975,19.521 79.1,19.521  L   79.1,5.475 63.975,5.521 63.975,19.521 79.1,19.521  ", duration: 250 },
            { path: "M    63.975,8.98 56.831,8.98 56.831,16.016 63.975,16.016  L   63.975,8.98 56.831,8.98 56.831,16.016 63.975,16.016  ", duration: 250 },
            { path: "   M56.228,12.498c0,0-2.893,0-5.289,0c-4.184,0-6.335-4.587-11.408-7.71c0,0-16.859-11.874-16.859,13.712   c0,1.962-1.713,5.524-1.713,5.524", duration: 250 },
            {
                path: "    M22.516,24.309c4.46,1.658,7.331,6.717,5.673,11.177L22.65,50.385c-1.658,4.46-6.617,6.731-11.077,5.073l-3.534-1.314    c-4.46-1.658-6.731-6.617-5.073-11.077l5.539-14.899c1.658-4.46,7.117-6.431,11.577-4.773",
                duration: 250,
            },
            { path: "M 21.348 23.752 L 19.331 29.178", duration: 250 },
            { path: "    M19.21,29.729c1.075,0.491,1.606,1.761,1.19,2.908l-0.503,1.389c-0.433,1.193-1.726,1.801-2.89,1.357l0,0    c-1.164-0.444-1.756-1.77-1.324-2.964l0.503-1.389c0.412-1.137,1.607-1.743,2.726-1.413", duration: 250 },
        ],
        dimensions: { width: 81, height: 59 },
    },
    mobile: {
        strokepath: [
            { path: "M 32.403 26.494 L 59.358 26.494", duration: 250 },
            { path: "M 56.182 40.494 L 32.403 40.494", duration: 250 },
            {
                path: "    M2.335,58.441c0,3.008,2.41,5.446,5.383,5.446h19.233c2.973,0,5.383-2.438,5.383-5.446V7.332c0-3.007-2.41-5.446-5.383-5.446    H7.719c-2.973,0-5.383,2.438-5.383,5.446v51.109L2.335,58.441L2.335,58.441z",
                duration: 250,
            },
            { path: "M     27.835,12.865 6.835,12.865 6.835,50.865 27.835,50.865 27.835,12.983   L    27.835,12.865 6.835,12.865 6.835,50.865 27.835,50.865 27.835,12.983   ", duration: 250 },
            { path: "M 20.674 8.032 L 13.996 8.032", duration: 250 },
            { path: "    M17.438,59.716c1.333-0.054,2.397-1.152,2.397-2.498c0-1.381-1.119-2.5-2.5-2.5s-2.5,1.119-2.5,2.5    c0,1.347,1.065,2.445,2.399,2.498", duration: 250 },
        ],
        dimensions: { width: 62, height: 67 },
    },
    grue: {
        strokepath: [
            { path: "M 60.071 89.251 L 60.071 39.921", duration: 250 },
            { path: "M    60.142,39.921 54.071,39.921 54.071,13.921 80.071,13.921 80.071,39.921 60.071,39.921  L   60.142,39.921 54.071,39.921 54.071,13.921 80.071,13.921 80.071,39.921 60.071,39.921  ", duration: 250 },
            { path: "M 74.071 39.921 L 74.071 89.251", duration: 250 },
            { path: "M    60.071,13.921 60.071,2.313 74.071,2.313 74.071,13.921  L   60.071,13.921 60.071,2.313 74.071,2.313 74.071,13.921  ", duration: 250 },
            { path: "M    80.071,19.921 92,19.921 92,33.921 80.071,33.921  L   80.071,19.921 92,19.921 92,33.921 80.071,33.921  ", duration: 250 },
            { path: "M    54.071,33.921 2,33.921 2,19.921 54.071,19.921  L   54.071,33.921 2,33.921 2,19.921 54.071,19.921  ", duration: 250 },
            { path: "M 60.071 80.584 L 65.75 80.584", duration: 25 },
            { path: "M 60.071 72.584 L 65.75 72.584", duration: 25 },
            { path: "M 60.071 64.584 L 65.75 64.584", duration: 25 },
            { path: "M 60.071 56.584 L 65.75 56.584", duration: 25 },
            { path: "M 60.071 48.584 L 65.75 48.584", duration: 25 },
            { path: "M 43.25 33.921 L 43.25 28.242", duration: 25 },
            { path: "M 35.25 33.921 L 35.25 28.242", duration: 25 },
            { path: "M 27.25 33.921 L 27.25 28.242", duration: 25 },
            { path: "M 19.25 33.921 L 19.25 28.242", duration: 25 },
            { path: "M 11.25 33.921 L 11.25 28.242", duration: 25 },
            { path: "M 27.312 33.921 L 27.312 46.992", duration: 25 },
            {
                path: "M    27.678,47.195 41.216,56.064 41.216,70.838 27.195,80.023 13.175,70.838 13.175,56.064 26.733,47.182  L   27.678,47.195 41.216,56.064 41.216,70.838 27.195,80.023 13.175,70.838 13.175,56.064 26.733,47.182  ",
                duration: 250,
            },
            { path: "    M24.901,67.694c0,0-4.243-3.292-4.243-4.243s4.243-4.243,4.243-4.243", duration: 250 },
            { path: "    M29.843,67.694c0,0,4.243-3.292,4.243-4.243s-4.243-4.243-4.243-4.243", duration: 250 },
        ],
        dimensions: { width: 95, height: 92 },
    },
    idea: {
        strokepath: [
            { path: "   M2.311,65.628c7.525-7.525,19.545-19.545,19.545-19.545l9.788,9.788c0,0-12.436,12.436-19.961,19.961", duration: 250 },
            { path: "M    21.857,46.083 27.879,40.06 37.667,49.847 31.644,55.871  L   21.857,46.083 27.879,40.06 37.667,49.847 31.644,55.871  ", duration: 250 },
            {
                path:
                    "   M36.98,46.389c0,0,0.556-1.855,4.66-2.368s9.033,1.52,14.852-4.779c5.818-6.298,2.013-14.976-0.556-17.511   c-2.311-2.311-11.212-6.374-17.511-0.556c-6.298,5.818-4.266,10.748-4.779,14.852c-0.513,4.103-2.368,4.66-2.368,4.66",
                duration: 250,
            },
            { path: "   M34.645,44.434l8.579-8.579c0,0,5.284-0.118,2.946-4.517c-4.399-2.338-4.517,2.946-4.517,2.946l-8.579,8.579", duration: 250 },
        ],
        dimensions: { width: 78, height: 79 },
    },
    keyboard: {
        strokepath: [
            { path: "M    2.228,11.758 16.332,11.805 16.332,25.805 2.586,25.749  L   2.228,11.758 16.332,11.805 16.332,25.805 2.586,25.749  ", duration: 250 },
            { path: "M    16.332,15.263 23.475,15.263 23.475,22.3 16.332,22.3  L   16.332,15.263 23.475,15.263 23.475,22.3 16.332,22.3  ", duration: 250 },
            { path: "   M24.079,18.781c0,0,4.936,0.074,7.33,0c2.395-0.074,7.355-0.505,12.429-3.628c13.678-8.419,31.587-25.294,49.274,3.08   c1.038,1.665,1.867,4.931,1.867,4.931", duration: 250 },
            {
                path:
                    "    M153.75,62.306c-0.001,1.793-1.341,3.247-2.992,3.246l-98.37-0.062c-1.652-0.001-2.989-1.456-2.988-3.249l0.022-35.429    c0.001-1.793,1.341-3.231,2.992-3.23h42.565l0,0h55.805c1.652,0.001,2.989,1.502,2.988,3.296L153.75,62.306z",
                duration: 250,
            },
            { path: "M      56.186,30.156 63.151,30.168 63.147,36.373 56.176,36.369 56.18,30.163    L     56.186,30.156 63.151,30.168 63.147,36.373 56.176,36.369 56.18,30.163    ", duration: 25 },
            { path: "M      67.789,30.163 74.754,30.174 74.75,36.38 67.778,36.376 67.782,30.17    L     67.789,30.163 74.754,30.174 74.75,36.38 67.778,36.376 67.782,30.17    ", duration: 25 },
            { path: "M      79.392,30.17 86.357,30.181 86.353,36.387 79.381,36.382 79.385,30.177    L     79.392,30.17 86.357,30.181 86.353,36.387 79.381,36.382 79.385,30.177    ", duration: 25 },
            { path: "M      90.994,30.176 97.959,30.187 97.955,36.393 90.984,36.389 90.988,30.183    L     90.994,30.176 97.959,30.187 97.955,36.393 90.984,36.389 90.988,30.183    ", duration: 25 },
            { path: "M      102.597,30.183 109.562,30.194 109.558,36.4 102.586,36.395 102.59,30.19    L     102.597,30.183 109.562,30.194 109.558,36.4 102.586,36.395 102.59,30.19    ", duration: 25 },
            { path: "M      116.172,30.193 123.137,30.205 123.133,36.41 116.161,36.406 116.165,30.2    L     116.172,30.193 123.137,30.205 123.133,36.41 116.161,36.406 116.165,30.2    ", duration: 25 },
            { path: "M      128.065,30.191 135.03,30.202 135.026,36.408 128.054,36.404 128.058,30.198    L     128.065,30.191 135.03,30.202 135.026,36.408 128.054,36.404 128.058,30.198    ", duration: 25 },
            { path: "M      139.958,30.189 146.923,30.2 146.919,36.406 139.947,36.402 139.951,30.196    L     139.958,30.189 146.923,30.2 146.919,36.406 139.947,36.402 139.951,30.196    ", duration: 25 },
            { path: "M      56.186,42.102 63.151,42.113 63.147,48.319 56.176,48.315 56.18,42.109    L     56.186,42.102 63.151,42.113 63.147,48.319 56.176,48.315 56.18,42.109    ", duration: 25 },
            { path: "M      67.789,42.109 74.754,42.12 74.75,48.326 67.778,48.321 67.782,42.116    L     67.789,42.109 74.754,42.12 74.75,48.326 67.778,48.321 67.782,42.116    ", duration: 25 },
            { path: "M      79.392,42.115 86.357,42.127 86.353,48.332 79.381,48.328 79.385,42.122    L     79.392,42.115 86.357,42.127 86.353,48.332 79.381,48.328 79.385,42.122    ", duration: 25 },
            { path: "M      90.994,42.122 97.959,42.133 97.955,48.339 90.984,48.335 90.988,42.129    L     90.994,42.122 97.959,42.133 97.955,48.339 90.984,48.335 90.988,42.129    ", duration: 25 },
            { path: "M      102.597,42.128 109.562,42.14 109.558,48.346 102.586,48.341 102.59,42.135    L     102.597,42.128 109.562,42.14 109.558,48.346 102.586,48.341 102.59,42.135    ", duration: 25 },
            { path: "M      116.172,42.139 123.137,42.15 123.133,48.356 116.161,48.352 116.165,42.146    L     116.172,42.139 123.137,42.15 123.133,48.356 116.161,48.352 116.165,42.146    ", duration: 25 },
            { path: "M      128.065,42.137 135.03,42.148 135.026,48.354 128.054,48.35 128.058,42.144    L     128.065,42.137 135.03,42.148 135.026,48.354 128.054,48.35 128.058,42.144    ", duration: 25 },
            { path: "M      139.958,42.135 146.923,42.158 146.912,59.072 139.94,59.067 139.951,42.154    L     139.958,42.135 146.923,42.158 146.912,59.072 139.94,59.067 139.951,42.154    ", duration: 25 },
            { path: "M      56.188,53.618 63.153,53.631 63.15,58.919 56.174,58.912 56.177,53.624    L     56.188,53.618 63.153,53.631 63.15,58.919 56.174,58.912 56.177,53.624    ", duration: 25 },
            { path: "M      67.795,53.627 97.961,53.653 97.958,58.941 67.762,58.921 67.765,53.633    L     67.795,53.627 97.961,53.653 97.958,58.941 67.762,58.921 67.765,53.633    ", duration: 25 },
            { path: "M      102.593,53.759 109.467,53.772 109.464,59.06 102.58,59.053 102.583,53.765    L     102.593,53.759 109.467,53.772 109.464,59.06 102.58,59.053 102.583,53.765    ", duration: 25 },
            { path: "M      116.17,53.622 135.154,53.657 135.151,58.946 116.152,58.916 116.156,53.628    L     116.17,53.622 135.154,53.657 135.151,58.946 116.152,58.916 116.156,53.628    ", duration: 25 },
        ],
        dimensions: { width: 156, height: 68 },
    },
    pen: {
        strokepath: [
            { path: "M     2.086,21.415 22.421,41.684 32.32,31.785 2.732,2.275   L    2.086,21.415 22.421,41.684 32.32,31.785 2.732,2.275   ", duration: 250 },
            { path: "M     34.181,29.924 20.488,43.617 26.886,49.95 40.586,36.25 34.181,29.924   L    34.181,29.924 20.488,43.617 26.886,49.95 40.586,36.25 34.181,29.924   ", duration: 250 },
            { path: "    M31.429,46.409l3.483,3.483l-4.289,4.289c0,0,19.797,6.742,27.094,13.913", duration: 250 },
            { path: "    M37.524,40.315l3.483,3.483l4.289-4.289c0,0,6.227,20.312,13.398,27.609", duration: 250 },
            { path: "M 46.748 56.095 L 58.966 68.314", duration: 50 },
            { path: "M     56.559,64.544 58.969,62.134 65.025,68.19 58.969,74.247 52.913,68.19 55.159,65.944   L    56.559,64.544 58.969,62.134 65.025,68.19 58.969,74.247 52.913,68.19 55.159,65.944   ", duration: 50 },
            { path: "M 61.992 65.167 L 72.477 54.821", duration: 50 },
            { path: "M 55.941 71.219 L 45.524 81.635", duration: 50 },
            { path: "    M72.477,54.821c1.398,1.325,3.606,1.302,4.977-0.068c1.394-1.394,1.394-3.653,0-5.047s-3.653-1.394-5.047,0    c-1.364,1.364-1.393,3.557-0.088,4.956", duration: 50 },
            { path: "    M45.419,81.529c-1.4-1.289-3.581-1.255-4.939,0.103c-1.394,1.394-1.394,3.653,0,5.047c1.394,1.394,3.653,1.394,5.047,0    c1.356-1.356,1.393-3.53,0.111-4.931", duration: 50 },
        ],
        dimensions: { width: 81, height: 90 },
    },
    factory: {
        strokepath: [
            {
                path: "M   0,263.779 22.611,263.805 22.611,143.64 34.15,143.64 34.15,263.779 125.824,263.779 125.824,23.466 266.597,23.466   266.597,263.779 358.437,263.779 358.238,143.64 369.951,143.64 370.15,263.779 392.5,263.779",
                duration: 800,
            },
            { path: "M   158.179,23.311 158.179,2.195 141.755,2.195 141.755,23.311 L  158.179,23.311 158.179,2.195 141.755,2.195 141.755,23.311 ", duration: 100 },
            { path: "  M125.824,143.64H12.774c-5.874,0-10.635-5.252-10.635-11.731l0,0c0-6.479,4.762-11.731,10.635-11.731h113.049", duration: 200 },
            { path: "  M266.597,120.178h113.049c5.874,0,10.635,5.252,10.635,11.731l0,0c0,6.479-4.762,11.731-10.635,11.731H266.597", duration: 200 },
            { path: "  M37.667,143.631c-6.262-0.246-11.262-5.4-11.262-11.722c0-6.479,5.252-11.731,11.731-11.731s11.731,5.252,11.731,11.731  c0,6.385-5.101,11.578-11.45,11.728", duration: 100 },
            { path: "  M91.531,143.639c-6.395-0.097-11.549-5.312-11.549-11.73c0-6.479,5.252-11.731,11.731-11.731s11.731,5.252,11.731,11.731  c0,6.44-5.19,11.669-11.616,11.731", duration: 100 },
            { path: "  M300.479,143.639c-6.395-0.097-11.549-5.312-11.549-11.73c0-6.479,5.252-11.731,11.731-11.731s11.731,5.252,11.731,11.731  c0,6.428-5.17,11.649-11.579,11.73", duration: 100 },
            { path: "  M354.063,143.64c-6.418-0.07-11.6-5.295-11.6-11.73c0-6.479,5.252-11.731,11.731-11.731c6.479,0,11.731,5.252,11.731,11.731  c0,6.433-5.177,11.656-11.592,11.73", duration: 100 },
            { path: "   M243.134,96.716c0-25.916-21.009-46.924-46.924-46.924S149.285,70.8,149.285,96.716H243.134z", duration: 200 },
            { path: "M 157.952 71.88 L 162.316 74.399", duration: 50 },
            { path: "M 174.122 55.71 L 176.641 60.074", duration: 50 },
            { path: "M 196.21 49.792 L 196.21 54.83", duration: 50 },
            { path: "M 218.298 55.71 L 215.778 60.074", duration: 50 },
            { path: "M 234.467 71.88 L 230.104 74.399", duration: 50 },
            { path: "   M202.075,96.513c0-4.107-2.626-7.436-5.866-7.436c-3.239,0-5.866,3.329-5.866,7.436H202.075z", duration: 50 },
            { path: "M    210.392,117.005 149.285,117.005 149.285,109.233 210.391,109.233", duration: 200 },
            { path: "   M215.625,118.983c-3.169-0.081-5.712-2.675-5.712-5.864c0-3.239,2.626-5.866,5.866-5.866c3.239,0,5.866,2.626,5.866,5.866   c0,3.197-2.557,5.796-5.738,5.864", duration: 50 },
            { path: "M    221.17,109.233 243.134,109.233 243.134,117.005 221.167,117.005", duration: 200 },
        ],
        dimensions: { width: 393, height: 265 },
    },
};
$(function () {
    "use strict";
    function t() {
        if ("CSS1Compat" !== document.compatMode) return "body";
        var t = document.documentElement,
            e = document.body,
            n = window.pageYOffset || e.scrollTop || t.scrollTop,
            i = n + 1;
        window.scrollTo(0, i);
        var r = t.scrollTop === i ? "html" : "body";
        return window.scrollTo(0, n), r;
    }
    function e() {
        var t = 0;
        $("body")
            .find(".view")
            .each(function () {
                t++, S.list.push($('.view[data-view="' + t + '"]')), S.draw.push(0);
            }),
            -1 != $.inArray(location.hash, T)
                ? ((S.activeView = parseInt($(".view" + location.hash).attr("data-view"))),
                  $(".nav a[href=" + location.hash.substr(1) + "]").addClass("active"),
                  $(".left, .right").fadeTo(1, 1),
                  1 === S.activeView ? $(".left").fadeTo(1, 0.6) : S.activeView === S.viewLength && $(".right").fadeTo(1, 0.6),
                  (location.hash = location.hash),
                  _gaq.push(["_trackEvent", "Page", location.hash.substr(1)]),
                  n(S.activeView))
                : "" == location.hash
                ? ($(window).scrollTop(0), $(window).scrollLeft(0), $('.nav a[href="#home"]').addClass("active"), $(".left").fadeTo(1, 0.6), _gaq.push(["_trackEvent", "Page", "home"]), n(1))
                : -1 != $.inArray(location.hash, C)
                ? ((d = $.inArray(location.hash, C) + 1), $(window).scrollLeft($(".subview").offset().left), h(location.hash, d))
                : ($(window).scrollTop(0), $(window).scrollLeft(0), $('.nav a[href="home"]').addClass("active"), $(".left").fadeTo(1, 0.6), _gaq.push(["_trackEvent", "Page", "home"]), n(1));
    }
    function n(t) {
        switch (
            ((S.minView = $('.view[data-view="' + t + '"]').position().left), (S.maxView = 4 === S.activeView ? S.minView + ($(".view").width() - 980) / 2 + 55 : S.minView + $(".view").width()), (N.moveAllowed = !1), (S.draw[t] = 1), t)
        ) {
            case 1:
                $(".drawing", S.list[1]).transition({ width: ($(".view").width() - 980) / 2 + 50 }, function () {
                    $("#eiffel")
                        .lazylinepainter({
                            svgData: pathObj,
                            strokeWidth: 3,
                            strokeColor: "#000000",
                            onComplete: function () {
                                $("img", this).show(),
                                    $("svg", this).remove(),
                                    $(this).removeAttr("class"),
                                    $(".drawing", S.list[1]).transition({ width: ($(".view").width() - 980) / 2 + 875 }, function () {
                                        $("#streetlamp")
                                            .lazylinepainter({
                                                svgData: pathObj,
                                                strokeWidth: 3,
                                                strokeColor: "#000000",
                                                onComplete: function () {
                                                    $("img", this).show(),
                                                        $("svg", this).remove(),
                                                        $(this).removeAttr("class"),
                                                        $(".drawing", S.list[1]).transition({ width: $(".view").width() }, function () {
                                                            $(".drawing", S.list[1]).css("width", "100%");
                                                        }),
                                                        $("#clouds").fadeTo(500, 1),
                                                        $(".text", S.list[1]).fadeTo(700, 1),
                                                        "0" === $("#keys").css("opacity") && 0 === S.draw[2] && 0 === S.draw[3] && "siteweb" != S.activeView && ($("#keys, .nav").fadeTo(700, 1), $("#social").transition({ bottom: 0 })),
                                                        0 === $("#zeppelin:visible").length && $("#zeppelin").show(),
                                                        $(".console", S.list[1])
                                                            .transition({ scale: 0 })
                                                            .show()
                                                            .transition({ scale: 1 }, function () {
                                                                0 === $("#robot:visible").length &&
                                                                    ($("#robot").show(),
                                                                    (N.position.left = $("#robot").offset().left),
                                                                    (N.position.right = $("#robot").offset().left + $("#robot").width()),
                                                                    setTimeout(function () {
                                                                        u();
                                                                    }, 1500)),
                                                                    setTimeout(function () {
                                                                        $(".console li:last-child", S.list[1]).before('<li><span class="user">[robot]~</span> Initialisation <span class="initRobot">(0%)</span></li>');
                                                                    }, 100),
                                                                    (N.init = setInterval(i, 100)),
                                                                    setTimeout(function () {
                                                                        $(".console li:last-child", S.list[1]).before(
                                                                            '<li><span class="user">[robot]~</span> <span class="icon icon-long-arrow-left"></span> for Left and <span class="icon icon-long-arrow-right"></span> for Right</li>'
                                                                        );
                                                                    }, 1500),
                                                                    (N.position.right < S.minView || N.position.left > S.maxView) && 1 === S.draw[S.activeView] ? o(t, 1e3) : (N.moveAllowed = !0);
                                                            });
                                                },
                                            })
                                            .lazylinepainter("paint");
                                    });
                            },
                        })
                        .lazylinepainter("paint");
                });
                break;
            case 2:
                $(".drawing", S.list[2]).transition({ width: ($(".view").width() - 980) / 2 + 128.5 }, function () {
                    $("#knife")
                        .lazylinepainter({
                            svgData: pathObj,
                            strokeWidth: 3,
                            strokeColor: "#000000",
                            onComplete: function () {
                                $("#wrench").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#mouse").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#mobile").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#grue").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#idea").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#keyboard").lazylinepainter({ svgData: pathObj, strokeWidth: 3, strokeColor: "#000000" }),
                                    $("#pen")
                                        .lazylinepainter({
                                            svgData: pathObj,
                                            strokeWidth: 3,
                                            strokeColor: "#000000",
                                            onComplete: function () {
                                                $("#knife img").show(),
                                                    $("#knife svg, #knife div svg").remove(),
                                                    $("#knife, #knife div").removeAttr("class"),
                                                    $(".drawing", S.list[2]).transition({ width: $(".view").width() }, function () {
                                                        $(".drawing", S.list[2]).css("width", "100%");
                                                    }),
                                                    $(".text", S.list[2]).fadeTo(700, 1),
                                                    "0" === $("#keys").css("opacity") && 0 === S.draw[3] && "siteweb" != S.activeView && ($("#keys, .nav").fadeTo(700, 1), $("#social").transition({ bottom: 0 })),
                                                    0 === $("#zeppelin:visible").length && $("#zeppelin").show(),
                                                    $(".console", S.list[2])
                                                        .transition({ scale: 0 })
                                                        .show()
                                                        .transition({ scale: 1 }, function () {
                                                            $(".borderTop, .borderBottom", S.list[2]).show();
                                                        }),
                                                    0 === $("#robot:visible").length &&
                                                        ($("#robot").show(),
                                                        (N.position.left = $("#robot").offset().left),
                                                        (N.position.right = $("#robot").offset().left + $("#robot").width()),
                                                        setTimeout(function () {
                                                            u();
                                                        }, 1500)),
                                                    setTimeout(function () {
                                                        $(".console li:last-child", S.list[2]).before('<li><span class="user">[robot]~</span> Write /list to see my skills.</li>');
                                                    }, 100),
                                                    (N.position.right < S.minView || N.position.left > S.maxView) && 1 === S.draw[S.activeView] ? o(t, 1e3) : (N.moveAllowed = !0);
                                            },
                                        })
                                        .lazylinepainter("paint"),
                                    $("#wrench").lazylinepainter("paint"),
                                    $("#mouse").lazylinepainter("paint"),
                                    $("#mobile").lazylinepainter("paint"),
                                    $("#grue").lazylinepainter("paint"),
                                    $("#idea").lazylinepainter("paint"),
                                    $("#keyboard").lazylinepainter("paint");
                            },
                        })
                        .lazylinepainter("paint");
                });
                break;
            case 3:
                $(".drawing", S.list[3]).transition({ width: ($(".view").width() - 980) / 2 + 60 }, function () {
                    $("#factory")
                        .lazylinepainter({
                            svgData: pathObj,
                            strokeWidth: 3,
                            strokeColor: "#000000",
                            onComplete: function () {
                                $("#factory img").show(),
                                    $("#factory svg").remove(),
                                    $("#factory").removeAttr("class"),
                                    $(".drawing", S.list[3]).transition({ width: $(".view").width() }, function () {
                                        $(".drawing", S.list[3]).css("width", "100%");
                                    }),
                                    $(".text", S.list[3]).fadeTo(700, 1),
                                    "0" === $("#keys").css("opacity") && "siteweb" != S.activeView && ($("#keys, .nav").fadeTo(700, 1), $("#social").transition({ bottom: 0 })),
                                    0 === $("#zeppelin:visible").length && $("#zeppelin").show(),
                                    $(".console", S.list[3])
                                        .transition({ scale: 0 })
                                        .show()
                                        .transition({ scale: 1 }, function () {
                                            $(".borderTop, .borderBottom", S.list[3]).show();
                                        }),
                                    $("#aiguille, #boxCode, #boxDesign, #website", S.list[3]).show(),
                                    $(".console", S.list[3]).css("max-height", "162px"),
                                    $(".borderTop", S.list[3]).css("bottom", "142px"),
                                    0 === $("#robot:visible").length &&
                                        ($("#robot").show(),
                                        (N.position.left = $("#robot").offset().left),
                                        (N.position.right = $("#robot").offset().left + $("#robot").width()),
                                        setTimeout(function () {
                                            u();
                                        }, 1500)),
                                    setTimeout(function () {
                                        $(".console li:last-child", S.list[3]).before(
                                            `<li><span class="user">[robot]~</span> See my projects : <br/>
                                            <a href="https://yourprimeproducts.com/" target="_blank" class="listSite" title="Your Prime Products" data-site="1">Your Prime Products</a>
                                            <a href="https://ravijordan.com/projects/aaradhyaproperties" target="_blank" title="Aaradhya Properties" class="listSite" data-site="2">Aaradhya Properties</a>
                                            <a href="https://ravijordan.com/projects/amargroup/" target="_blank" title="Amargroup" class="listSite" data-site="3">Amargroup</a>
                                            <a href="https://ravijordan.com/projects/amarsahajeevan/" target="_blank" title="Amar Sahajeevan" class="listSite" data-site="4">Amar Sahajeevan</a>
                                            </li>`
                                        ),
                                            $("#smoke", S.list[3]).fadeTo(500, 1);
                                    }, 100),
                                    (N.position.right < S.minView || N.position.left > S.maxView) && 1 === S.draw[S.activeView] ? o(t, 1e3) : (N.moveAllowed = !0);
                            },
                        })
                        .lazylinepainter("paint");
                });
                break;
            case 4:
                "0" === $("#keys").css("opacity") && "siteweb" != S.activeView && ($("#keys, .nav").fadeTo(700, 1), $("#social").transition({ bottom: 0 })),
                    0 === $("#zeppelin:visible").length && $("#zeppelin").show(),
                    (N.position.right < S.minView || N.position.left > S.maxView) && 1 === S.draw[S.activeView] ? o(t, 1e3) : (N.moveAllowed = !0);
        }
        w = !0;
    }
    function i() {
        x++, (b = 10 === x ? 100 : b + Math.floor(3 * Math.random() + 8)), $(".console .initRobot").html("(" + b + "%)"), 10 === x && clearInterval(N.init);
    }
    function r(t, e) {
        (e = e || 1e3),
            "siteweb" !== S.activeView && ((S.minView = $('.view[data-view="' + S.activeView + '"]').position().left), (S.maxView = 4 === S.activeView ? S.minView + ($(".view").width() - 980) / 2 + 55 : S.minView + $(".view").width())),
            2 !== S.activeView && $("input", S.list[2]).blur(),
            (N.position.left = $("#robot").offset().left),
            (N.position.right = $("#robot").offset().left + $("#robot").width()),
            $(".hideSidebar").trigger("click"),
            $(p).animate({ scrollLeft: t.offset().left }, e, function () {
                "siteweb" !== S.activeView &&
                    (0 === S.draw[S.activeView] && n(S.activeView),
                    $(".left, .right").fadeTo(1, 1),
                    1 === S.activeView ? $(".left").fadeTo(1, 0.6) : S.activeView === S.viewLength && $(".right").fadeTo(1, 0.6),
                    $(".nav a").removeClass("active"),
                    $(".nav a[href=" + t.attr("id") + "]").addClass("active"),
                    (location.hash = $('.view[data-view="' + S.activeView + '"]').attr("id")),
                    (k = !0)),
                    setTimeout(function () {
                        m = !0;
                    }, 800);
            }),
            _gaq.push(["_trackEvent", "Page", location.hash.substr(1)]),
            !(N.position.right < S.minView || N.position.left > S.maxView) || 1 !== S.draw[S.activeView] || (N.moveAllowed !== !0 && S.activeView === S.oldView) || o(S.activeView, 1e3);
    }
    function o(t, e) {
        t === S.activeView && 4 !== t
            ? ((N.moveAllowed = !1),
              $("#robot img").transition({ marginBottom: "-37px" }, function () {
                  $("#robot img").css("margin-bottom", "-37px"),
                      $("#robot img").removeClass("animation"),
                      3 === t ? $("#robot").css("left", $('.view[data-view="' + t + '"] .container').offset().left + 50 + "px") : $("#robot").css("left", $('.view[data-view="' + t + '"] .container').offset().left + 50 + "px"),
                      (N.position.left = $("#robot").offset().left),
                      (N.position.right = $("#robot").offset().left + $("#robot").width());
              }),
              setTimeout(function () {
                  $("#robot img").addClass("animation");
              }, e),
              setTimeout(function () {
                  N.moveAllowed = !0;
              }, e + 1e3))
            : 4 === t &&
              ((N.moveAllowed = !1),
              $("#robot img").transition({ marginBottom: "-37px" }, function () {
                  $("#robot img").css("margin-bottom", "-37px"),
                      $("#robot img").removeClass("animation"),
                      3 === t ? $("#robot").css("left", $('.view[data-view="' + t + '"]').offset().left + "px") : $("#robot").css("left", $('.view[data-view="' + t + '"]').offset().left + "px"),
                      (N.position.left = $("#robot").offset().left),
                      (N.position.right = $("#robot").offset().left + $("#robot").width());
              }),
              setTimeout(function () {
                  $("#robot img").addClass("animation");
              }, e),
              setTimeout(function () {
                  N.moveAllowed = !0;
              }, e + 1e3));
    }
    function s(t) {
        (S.oldView = S.activeView), (S.activeView = "right" === t ? S.activeView + 1 : S.activeView - 1), (f = $('.view[data-view="' + S.activeView + '"]')), r(f, 500);
    }
    function a() {
        $("#robot img").css({ "-webkit-transform": "rotate(-10deg)", "-moz-transform": "rotate(-10deg)", "-ms-transform": "rotate(-10deg)", "-o-transform": "rotate(-10deg)", transform: "rotate(-10deg)", zoom: 1 }),
            $("#robot").css("left", function (t, e) {
                return (N.moveSize = S.minView >= $("#robot").offset().left && 1 === S.activeView ? 0 : 10), parseInt(e) - N.moveSize + "px";
            }),
            (N.position.left = $("#robot").offset().left),
            S.activeView > 1 && N.position.left <= S.minView && s("left");
    }
    function l() {
        $("#robot img").css({ "-webkit-transform": "rotate(10deg)", "-moz-transform": "rotate(10deg)", "-ms-transform": "rotate(10deg)", "-o-transform": "rotate(10deg)", transform: "rotate(10deg)", zoom: 1 }),
            $("#robot").css("left", function (t, e) {
                return (N.moveSize = $("#robot").offset().left + $("#robot").width() > S.maxView && S.activeView === S.viewLength ? 0 : 10), parseInt(e) + N.moveSize + "px";
            }),
            (N.position.right = $("#robot").offset().left + $("#robot").width()),
            S.activeView < S.viewLength && N.position.right >= S.maxView && s("right");
    }
    function c() {
        $("#robot img").css("padding-bottom", "15px"), (N.position.bottom = 15);
    }
    function u() {
        $(".view").width() + S.minView !== S.maxView &&
            "siteweb" != S.activeView &&
            ((S.minView = $('.view[data-view="' + S.activeView + '"]').position().left), (S.maxView = 4 === S.activeView ? S.minView + ($(".view").width() - 980) / 2 + 55 : S.minView + $(".view").width())),
            N.moveAllowed === !0 && (y[39] && y[38] && 0 === N.position.bottom ? (l(), c()) : y[37] && y[38] && 0 === N.position.bottom ? (a(), c()) : y[39] ? l() : y[37] ? a() : y[38] && 0 === N.position.bottom && c()),
            N.position.bottom > 0 &&
                ($("#robot img").css("padding-bottom", function (t, e) {
                    return parseInt(e) - 1.5 + "px";
                }),
                (N.position.bottom -= 1.5),
                (N.position.bottom = Math.round(100 * N.position.bottom) / 100)),
            setTimeout(u, 20);
    }
    function h(t, e) {
        (v = !1),
            (m = !1),
            (k = !0),
            $(".subview").load("project/" + e + ".html", function () {
                (location.hash = t),
                    "#project/FranceTV" === t &&
                        $(".scrollbar .cursor").draggable({
                            axis: "y",
                            containment: "parent",
                            drag: function () {
                                var t = $(this).position().top;
                                $(".scrollbar .progress").css("height", t + 20), $(".macbook .wrapper img").css("margin-top", -($(".macbook .wrapper img").height() - 428) * (t / 360));
                            },
                            stop: function () {
                                var t = $(this).position().top;
                                $(".scrollbar .progress").css("height", t + 20);
                            },
                        });
            }),
            $(".subview").fadeTo(10, 1),
            $("#keys, .nav").fadeTo(300, 0),
            $("#social").transition({ bottom: "-50px" }, function () {
                $(window).scrollTop(0),
                    $(p).animate({ scrollTop: $(".subview").offset().top, scrollLeft: $(".subview").offset().left }, 1e3, function () {
                        (S.activeView = "siteweb"), (m = !0), (v = !0), (k = !1), (w = !0), _gaq.push(["_trackEvent", "Page", location.hash.substr(1)]);
                    });
            });
    }
    var f,
        p,
        d,
        g,
        m = !0,
        v = !0,
        y = {},
        b = 0,
        x = 0,
        w = !1,
        _ = 0,
        k = !1,
        T = ["#home", "#skills", "#project", "#thanks"],
        C = ["#project/Pakku", "#project/SNCF", "#project/Dooock", "#project/Remindyou", "#project/Marvel", "#project/FranceTV", "#project/Europilot", "#project/AngryBirds", "#project/Velotour"],
        S = { viewLength: $(".view[data-view]").length, activeView: 1, oldView: 1, minView: 0, maxView: 0, draw: [""], list: [""] },
        N = { init: 0, position: { bottom: 0, left: 0, right: 0 }, moveAllowed: !0, moveSize: 10 };
    (p = t()),
        $(window).on("beforeunload", function () {
            $("body").scrollTo(0, 0), $(".subview").scrollTop(0), $(window).scrollTo(0, 0);
        }),
        ($.fn.textWidth = function () {
            var t = $(this),
                e = t.html();
            "INPUT" === t[0].nodeName && (e = t.val());
            var n = "<span>" + e + "</span>";
            $("body").append(n);
            var i = $("span").last();
            i.css({ "font-size": t.css("font-size"), "font-family": t.css("font-family") });
            var r = i.width() + 5;
            return i.remove(), r;
        }),
        e(),
        $(window).resize(function () {
            $(window).width() > 1024 &&
                $(window).height() > 600 &&
                w === !0 &&
                ((S.oldView = S.activeView), "siteweb" === S.activeView ? ((f = $(".subview")), $(p).animate({ scrollTop: $(".subview").offset().top }, 10)) : (f = $('.view[data-view="' + S.activeView + '"]')), r(f, 10));
        }),
        $(window).bind("hashchange", function (t) {
            t.preventDefault(),
                -1 != $.inArray(location.hash, T) && 0 == k
                    ? ((S.activeView = parseInt($(".view" + location.hash).attr("data-view"))),
                      0 === S.draw[S.activeView] ? n(S.activeView) : "siteweb" != S.oldView && ((f = $('.view[data-view="' + S.activeView + '"]')), r(f)),
                      $(".nav a").removeClass("active"),
                      $(".nav a[href=" + location.hash.substr(1) + "]").addClass("active"))
                    : -1 != $.inArray(location.hash, C) && 0 == k && ((d = $.inArray(location.hash, C) + 1), $(window).scrollLeft($(".subview").offset().left), h(location.hash, d)),
                (k = !1);
        }),
        $("body").mousewheel(function (t, e) {
            "console" != $(t.target).attr("class") &&
                "listSite" != $(t.target).attr("class") &&
                "console" != $(t.target).parent().attr("class") &&
                "console" != $(t.target).parent().parent().attr("class") &&
                m === !0 &&
                (((0 > e && S.activeView < S.viewLength) || (e > 0 && S.activeView > 1)) && "siteweb" !== S.activeView
                    ? ((m = !1), (S.oldView = S.activeView), 0 > e && S.activeView < S.viewLength ? S.activeView++ : S.activeView--, (f = $('.view[data-view="' + S.activeView + '"]')), r(f), t.preventDefault())
                    : "siteweb" === S.activeView &&
                      e > 0 &&
                      0 === $(".subview").scrollTop() &&
                      ((m = !1),
                      (S.oldView = S.activeView),
                      $(".subview").fadeTo(500, 0, function () {
                          $(".subview").scrollTop(0), $(".subview").hide();
                      }),
                      $(p).animate({ scrollTop: $(".view").offset().top }, 1e3, function () {
                          (S.activeView = 3),
                              (location.hash = $('.view[data-view="' + S.activeView + '"]').attr("id")),
                              S.draw[3] && ($("#keys, .nav").fadeTo(300, 1), $("#social").transition({ bottom: 0 })),
                              $(".nav a").removeClass("active"),
                              $(".nav a[href=project]").addClass("active"),
                              setTimeout(function () {
                                  v && (m = !0);
                              }, 800);
                      })));
        }),
        $(document).bind("keydown", function (t) {
            if (
                ((34 !== t.keyCode && 33 !== t.keyCode) ||
                    !m ||
                    ((m = !1), (S.oldView = S.activeView), 34 === t.keyCode && S.activeView < S.viewLength ? S.activeView++ : S.activeView--, (f = $('.view[data-view="' + S.activeView + '"]')), r(f)),
                37 === t.keyCode || 38 === t.keyCode || 39 === t.keyCode || 40 === t.keyCode)
            ) {
                if (38 !== t.keyCode || "siteweb" !== S.activeView || 0 !== $(".subview").scrollTop() || !m) return t.preventDefault(), !1;
                (m = !1),
                    $(".subview").fadeTo(500, 0, function () {
                        $(".subview").scrollTop(0), $(".subview").hide();
                    }),
                    $(p).animate({ scrollTop: $(".view").offset().top }, 1e3, function () {
                        $("#keys, .nav").fadeTo(300, 1), $("#social").transition({ bottom: 0 }), (S.activeView = 3), (m = !0);
                    });
            } else 2 === S.activeView && $("input", S.list[2]).focus();
        }),
        $("body").delegate(".showSidebar", "click", function (t) {
            $("#sidebar").transition({ left: 0 }), t.preventDefault();
        }),
        $("body").delegate(".hideSidebar", "click", function (t) {
            $("#sidebar").transition({ left: -303 }), t.preventDefault();
        }),
        $(".console input", S.list[2]).keypress(function (t) {
            if (13 === t.keyCode) {
                var e = $(".console input", S.list[2]).val();
                "/list" === e || "list" === e
                    ? ($(".console input", S.list[2]).val(""),
                      $(".console li:last-child", S.list[2]).before("<li>" + e + "</li>"),
                      $(".console", S.list[2]).css("max-height", "230px"),
                      $(".borderTop", S.list[2]).css("bottom", "210px"),
                      $(".console li:last-child", S.list[2])
                          .before('<li><span class="user">[robot]~ ----------------- DEV ------------------ </span><br/> html5 - css3 - modern javascript (native, jQuery, angular, APIs) - php - cakephp - laravel - phonegap</li>')
                          .before('<li><span class="user">[robot]~ ---------------- DESIGN ---------------- </span><br/> photoshop - illustrator - indesign - flash</li>')
                          .before('<li><span class="user">[robot]~ ---------------- OTHERS ---------------- </span><br/> responsive - rest api - sass - git - gulp</li>'),
                      $(".console .cursor", S.list[2]).css("margin-left", "3px"),
                      $(".console li:last-child", S.list[2]).hide(),
                      $(".console", S.list[2]).scrollTop($(".console", S.list[2])[0].offsetHeight),
                      $(".console li:last-child", S.list[2]).show(),
                      _gaq.push(["_trackEvent", "Command", "List", "User write /list in console"]))
                    : "/clear" === e || "clear" === e
                    ? ($(".console", S.list[2]).css("max-height", "134px"),
                      $(".borderTop", S.list[2]).css("bottom", "114px"),
                      $(".console li:not(:last-child)", S.list[2]).remove(),
                      $(".console input", S.list[2]).val(""),
                      $(".console", S.list[2]).scrollTop($(".console", S.list[2])[0].scrollHeight),
                      _gaq.push(["_trackEvent", "Command", "List", "User write /clear in console"]))
                    : ($(".console li:last-child", S.list[2])
                          .before("<li>" + e + "</li>")
                          .before('<li><span class="user">[robot]~</span> Command not found.</li>'),
                      $(".console input", S.list[2]).val(""),
                      $(".console", S.list[2]).scrollTop($(".console", S.list[2])[0].scrollHeight),
                      _gaq.push(["_trackEvent", "Command", "Not found", "User write not found command"]));
            }
        }),
        $(document).bind("keyup", function () {
            2 === S.activeView &&
                0 !== $('.view[data-view="2"] .console input').length &&
                $('.view[data-view="2"] .console .cursor').css("margin-left", function () {
                    return (_ = $('.view[data-view="2"] .console input').val().length > 0 ? parseInt($(".console input").textWidth() - 3) : 0), 3 + _ + "px";
                });
        }),
        $(".arrow-right, .right").on("click", function (t) {
            S.activeView < S.viewLength && m && ((m = !1), (S.oldView = S.activeView), S.activeView++, (f = $('.view[data-view="' + S.activeView + '"]')), r(f)), t.preventDefault();
        }),
        $(".left").on("click", function (t) {
            S.activeView > 1 && m && ((m = !1), (S.oldView = S.activeView), S.activeView--, (f = $('.view[data-view="' + S.activeView + '"]')), r(f)), t.preventDefault();
        }),
        $(".nav a:not(.showSidebar").on("click", function (t) {
            m && ((m = !1), (S.oldView = S.activeView), (f = $('.view[id="' + $(this).attr("href") + '"]')), (S.activeView = parseInt($(f).attr("data-view"))), r(f)), t.preventDefault();
        }),
        $(".console", S.list[3]).delegate("li a", "click", function () {
            (g = "#project/" + $(this).html()), (d = $(this).attr("data-site")), h(g, d);
        }),
        $(".subview").delegate(".fullBar .center", "click", function () {
            (m = !1),
                (S.oldView = S.activeView),
                $(".subview").fadeTo(500, 0, function () {
                    $(".subview").scrollTop(0), $(".subview").hide();
                }),
                $(p).animate({ scrollTop: $(".view").offset().top }, 1e3, function () {
                    (S.activeView = 3),
                        (location.hash = $('.view[data-view="' + S.activeView + '"]').attr("id")),
                        S.draw[3] && ($("#keys, .nav").fadeTo(300, 1), $("#social").transition({ bottom: 0 })),
                        $(".nav a").removeClass("active"),
                        $(".nav a[href=project]").addClass("active"),
                        setTimeout(function () {
                            v && (m = !0);
                        }, 800);
                });
        }),
        $(".subview").delegate(".fullBar .left", "click", function () {
            (d = 1 == d ? C.length : d - 1), (g = C[d - 1]), $(window).scrollTop(0), $(".subview").scrollTop(0), h(g, d);
        }),
        $(".subview").delegate(".fullBar .right", "click", function () {
            (d = C.length == d ? 1 : parseInt(d) + 1), (g = C[d - 1]), $(window).scrollTop(0), $(".subview").scrollTop(0), h(g, d);
        }),
        $(".fullBar").mouseover(function () {
            var t, e, n, i, r;
            $(".fullBar .center").mousemove(function (o) {
                (t = 0),
                    (e = 0),
                    (n = $(this).width()),
                    (i = $(this).height()),
                    (r = $(this).offset()),
                    (t = Math.min(o.pageX - r.left, n)),
                    (e = Math.min(o.pageY - r.top, i)),
                    0 > t && (t = 0),
                    0 > e && (e = 0),
                    $(".textCursor").html("<p>Close</p>"),
                    $(".textCursor").css({ left: $(".fullBar .left").width() + t - 15, top: e + 30, opacity: 1 });
            }),
                $(".fullBar .left").mousemove(function (o) {
                    (t = 0),
                        (e = 0),
                        (n = $(this).width()),
                        (i = $(this).height()),
                        (r = $(this).offset()),
                        (t = Math.min(o.pageX - r.left, n)),
                        (e = Math.min(o.pageY - r.top, i)),
                        0 > t && (t = 0),
                        0 > e && (e = 0),
                        $(".textCursor").html("<p>Prev</p>"),
                        $(".textCursor").css({ left: t - 60, top: e, opacity: 1 });
                }),
                $(".fullBar .right").mousemove(function (o) {
                    (t = 0),
                        (e = 0),
                        (n = $(this).width()),
                        (i = $(this).height()),
                        (r = $(this).offset()),
                        (t = Math.min(o.pageX - r.left, n)),
                        (e = Math.min(o.pageY - r.top, i)),
                        0 > t && (t = 0),
                        0 > e && (e = 0),
                        $(".textCursor").html("<p>Next</p>"),
                        $(".textCursor").css({ left: $(".fullBar .left").width() + $(".fullBar .center").width() + t + 30, top: e, opacity: 1 });
                });
        }),
        $(".fullBar .center, .fullBar .left, .fullBar .right").mouseout(function () {
            $(".textCursor").css({ opacity: 0 });
        }),
        $(document)
            .keydown(function (t) {
                "siteweb" !== S.activeView && (y[t.which] = !0);
            })
            .keyup(function (t) {
                delete y[t.which],
                    $("#robot img").css({ "-webkit-transform": "rotate(0deg)", "-moz-transform": "rotate(0deg)", "-ms-transform": "rotate(0deg)", "-o-transform": "rotate(0deg)", transform: "rotate(0deg)", zoom: 1 }),
                    $(".right, .left").removeClass("active");
            }),
        $(".subview").delegate(".featTrigger", "inview", function () {
            var t = $(this).parent();
            "feature left" == $(t).attr("class")
                ? $("img", t).transition({ marginLeft: 0 }, function () {
                      $(".text", t).css("display", "inline-block");
                  })
                : $("img", t).transition({ marginRight: 0 }, function () {
                      $(".text", t).css("display", "inline-block");
                  });
        }),
        $(".subview").delegate(".showTrigger", "inview", function () {
            $(".subview .showcase div.center").addClass("animCenter"), $(".subview .showcase div.left, .subview .showcase div.right").addClass("animSide"), $(".subview .showcase div").show();
        });
});
