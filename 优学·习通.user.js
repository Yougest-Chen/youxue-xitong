// ==UserScript==
// @name                      优学·习通
// @namespace                 youxue.xitong
// @version                   2.1.8
// @author                    YouXue Studio
// @description               优学·习通：面向超星学习通与智慧树的学习辅助工具。刷视频 / 答题 / 答题与刷视频 / 扫题 四选一，本地思考结果与错题整理，题目扫描与已做题正确答案保存，视频 2 倍速、持续播放与冷却节奏控制；定位为自学与错题整理辅助，解放双手、坐电脑前即可自动往下看，无需反复按键。禁止用于考试栏目，题库与思考结果整理不受限制；请规范使用，仅用于合法自主学习场景，配置只保存在本机。
// @updateURL                 https://cdn.jsdmirror.com/gh/Yougest-Chen/youxue-xitong@main/%E4%BC%98%E5%AD%A6%C2%B7%E4%B9%A0%E9%80%9A.user.js
// @downloadURL               https://cdn.jsdmirror.com/gh/Yougest-Chen/youxue-xitong@main/%E4%BC%98%E5%AD%A6%C2%B7%E4%B9%A0%E9%80%9A.user.js
// @license                   MIT
// @icon                      data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20312%20312%27%3E%3Crect%20width%3D%27312%27%20height%3D%27312%27%20rx%3D%2768%27%20fill%3D%27%23f2f2f2%27%2F%3E%3Cpath%20d%3D%27M86.9%20297.7L90.9%20295.1L115.4%20237.9L154.9%20153.3L205.5%2063.8L233%2019.9L235%2014.6L233.5%2011.2L229.8%2011L224.6%2014.3L146.4%2087.4L137%2095L130%2098.3L122.2%2099.9L109.1%20100.2L103.2%2099.2L98.3%2096.6L93%2091.6L88.7%2084.7L82.1%2061.2L79.9%2059.8L77.5%2060.8L77.2%2065.1L81.5%2083.3L85.5%2091.6L92.5%2099.7L99.2%20104.2L105.7%20106.1L128.4%20105.1L136.7%20102.2L147.1%2094.8L218.9%2028.7L197.9%2059L166.9%20107.9L152.7%20131.4L140.9%20154.3L112%20216.6L97.6%20252.1L83.5%20295.2L83.8%20297.2L86.9%20297.7Z%27%20fill%3D%27%230c0d10%27%2F%3E%3C%2Fsvg%3E
// @match                     *://*.chaoxing.com/*
// @match                     *://*.edu.cn/*
// @match                     *://*.nbdlib.cn/*
// @match                     *://*.hnsyu.net/*
// @match                     *://*.gdhkmooc.com/*
// @match                     *://*.zhihuishu.com/*
// @require                   https://lib.baomitu.com/vue/3.4.31/vue.global.prod.js
// @require                   https://lib.baomitu.com/vue-demi/0.14.7/index.iife.js
// @require                   data:application/javascript,window.Vue%3DVue%3B
// @require                   https://lib.baomitu.com/pinia/2.3.1/pinia.iife.min.js
// @require                   https://lib.baomitu.com/rxjs/7.8.2/rxjs.umd.min.js
// @require                   https://lib.baomitu.com/blueimp-md5/2.19.0/js/md5.min.js
// @resource                  ttf               https://www.forestpolice.org/ttf/2.0/table.json
// @connect                   search.tikuhai.com
// @connect                   cx.icodef.com
// @connect                   62.234.36.191
// @connect                   api.xiaomimimo.com
// @connect                   token-plan-cn.xiaomimimo.com
// @connect                   api.deepseek.com
// @connect                   open.bigmodel.cn
// @connect                   raw.githubusercontent.com
// @connect                   cdn.jsdelivr.net
// @connect                   fastly.jsdelivr.net
// @connect                   raw.gitmirror.com
// @connect                   cdn.jsdmirror.com
// @connect                   ghproxy.net
// @connect                   api.github.com
// @connect                   github.com
// @grant                     GM_notification
// @grant                     GM_registerMenuCommand
// @grant                     GM_addStyle
// @grant                     GM_getResourceText
// @grant                     GM_getValue
// @grant                     GM_info
// @grant                     GM_setValue
// @grant                     GM_xmlhttpRequest
// @grant                     GM_openInTab
// @grant                     unsafeWindow
// @run-at                    document-start
// ==/UserScript==

(function (vue, pinia, rxjs, md5) {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  var _GM_getResourceText = /* @__PURE__ */ (() => typeof GM_getResourceText != "undefined" ? GM_getResourceText : void 0)();
  var _GM_getValue = /* @__PURE__ */ (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_info = /* @__PURE__ */ (() => typeof GM_info != "undefined" ? GM_info : void 0)();
  var _GM_setValue = /* @__PURE__ */ (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = /* @__PURE__ */ (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  var _unsafeWindow = /* @__PURE__ */ (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
  // ===== 解除鼠标移出暂停 =====
  // 等效于手动 F12 删掉 Window 上的 mouseout 监听：在 window 捕获阶段吞掉鼠标移出类事件，
  // 页面上任何已注册/后注册的 mouseout/mouseleave 监听都收不到事件。
  // 说明：只在顶层以捕获阶段拦截事件，不修改任何原型；每一步单独 try/catch。
  const ysMouseoutToggleEnabled = () => {
    try {
      let raw = _GM_getValue("ys_config_v1");
      if (!(typeof raw === "string" && raw)) raw = _GM_getValue("config");
      if (!(typeof raw === "string" && raw)) raw = localStorage.getItem("ys_config_v1") || localStorage.getItem("config") || "";
      if (!raw) return true;
      const parsed = JSON.parse(raw);
      const params = parsed && parsed.otherParams && parsed.otherParams.params;
      if (Array.isArray(params)) {
        const hit = params.find((p) => p && p.name === "解除鼠标移出暂停");
        if (hit && hit.value === false) return false;
      }
    } catch (e) {}
    return true;
  };
  const ysInstallMouseoutBlocker = () => {
    if (!ysMouseoutToggleEnabled()) return;
    try {
      if (window.__ysMouseoutBlockerInstalled) return;
      window.__ysMouseoutBlockerInstalled = true;
      const targetWindow = typeof _unsafeWindow !== "undefined" && _unsafeWindow ? _unsafeWindow : window;
      const swallow = (e) => {
        try { e.stopImmediatePropagation(); } catch (err) {}
      };
      for (const t of ["mouseout", "mouseleave", "pointerout", "pointerleave"]) {
        try { targetWindow.addEventListener(t, swallow, { capture: true, passive: true }); } catch (e) {}
      }
      console.log("[优学·习通] 已解除鼠标移出页面自动暂停（捕获拦截，可在设置关闭）");
    } catch (e) {
      console.warn("[优学·习通] 鼠标拦截安装失败（不影响其他功能）", e);
    }
  };
  try { ysInstallMouseoutBlocker(); } catch (e) {
    console.warn("[优学·习通] 鼠标拦截初始化失败（不影响其他功能）", e);
  }
  const getScriptInfo = () => {
    return {
      name: _GM_info.script.name,
      author: _GM_info.script.author,
      namespace: _GM_info.script.namespace,
      version: _GM_info.script.version,
      description: _GM_info.script.description
    };
  };
  const OPEN_API_BASE_URL = "https://search.tikuhai.com";
  const EXACT_SEARCH_PATH = "/api/open/v1/search/exact";
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const apiError = (message, status) => ({
    success: false,
    data: null,
    error: {
      code: status && status >= 400 ? `HTTP_${status}` : "CLIENT_ERROR",
      message,
      details: null
    },
    meta: null
  });
  const parseExactResponse = (payload, _status, _question) => {
    if (!isObject(payload) || typeof payload.success !== "boolean" || !("data" in payload) || !("error" in payload) || !("meta" in payload)) {
      return apiError("接口响应格式不正确");
    }
    return payload;
  };
  const getAnswerValues = (response, question) => {
    var _a;
    if (!response.success || !response.data || !Array.isArray(response.data.items))
      return null;
    const items = response.data.items;
    const stem = ((_a = question.searchText) == null ? void 0 : _a.stem) ?? question.title;
    const matches = items.length === 1 ? items : items.filter((item) => item.stem === stem);
    const answer = matches.length === 1 ? matches[0].answer : null;
    if (!answer || !Array.isArray(answer.values) || answer.values.length === 0)
      return null;
    if (answer.kind === "none" || answer.kind === "missing")
      return null;
    return answer.values;
  };
  function extractRawTextFromElement(element) {
    if (!element)
      return "";
    const visit = (node) => {
      if (node.nodeType === 3 || node.nodeType === 4)
        return node.nodeValue || "";
      if (node.nodeType === 11) {
        return Array.from(node.childNodes).map(visit).join("");
      }
      if (node.nodeType !== 1)
        return "";
      const current = node;
      if (current.tagName.toLowerCase() === "img") {
        const src = current.getAttribute("src");
        return src == null ? "<img>" : `<img src="${src}">`;
      }
      if (current.tagName.toLowerCase() === "br")
        return "\n";
      return Array.from(current.childNodes).map(visit).join("");
    };
    return visit(element);
  }
  function extractRawTextFromHtml(html, ownerDocument) {
    if (html == null || html === "")
      return "";
    const documentRef = ownerDocument || (typeof document !== "undefined" ? document : null);
    if (!documentRef)
      return html;
    const container = documentRef.createElement("div");
    container.innerHTML = html;
    return extractRawTextFromElement(container);
  }
  function stripOptionLabel(text) {
    if (text == null)
      return "";
    return text.replace(/^\s*[A-Za-z]\s*[.．、:：\]\)]/, "");
  }
  function stripQuestionTypeLabel(text) {
    if (text == null)
      return "";
    return text.replace(/^\s*[【\[]\s*(?:(?:单选|多选|单项选择|多项选择|选择|判断|填空|简答|问答|论述|计算|分析|阅读理解|完形填空|排序|连线|其它|其他)题|名词解释)\s*[】\]]/u, "");
  }
  function extractJudgementToken(element, text = "") {
    const values = [text];
    if (element) {
      const collect = (candidate) => values.push(
        candidate.getAttribute("aria-label") || "",
        candidate.getAttribute("data") || "",
        candidate.getAttribute("data-value") || "",
        candidate.getAttribute("value") || "",
        candidate.getAttribute("title") || "",
        candidate.textContent || ""
      );
      collect(element);
      if (typeof element.querySelectorAll === "function") {
        element.querySelectorAll("[aria-label],[data],[data-value],[value],[title]").forEach(collect);
      }
    }
    const normalize2 = (value) => value.trim().toLowerCase().replace(/^[a-z0-9]+[.．、:：\]\)]\s*/i, "").replace(/[\s.．、:：()[\]{}]/g, "");
    for (const value of values) {
      const normalized = normalize2(value);
      if (/^(?:正确|是|对|√|t|true|right)$/.test(normalized) || /^(?:正确|是|对)选择$/.test(normalized))
        return "对";
      if (/^(?:错误|否|错|×|x|f|false|wrong)$/.test(normalized) || /^(?:错误|否|错)选择$/.test(normalized))
        return "错";
    }
    return "";
  }
  const VIDEO_QUIZ_INPUTS = '.ans-videoquiz-opt input[type="radio"], .ans-videoquiz-opt input[type="checkbox"], input[name="ans-videoquiz-opt"][type="radio"], input[name="ans-videoquiz-opt"][type="checkbox"]';
  const parseVideoQuiz = (root, inputs) => {
    const titles = root.querySelectorAll(".tkItem_title, .ans-videoquiz-title");
    if (titles.length !== 1 || !inputs.length || new Set(inputs.map((input) => `${input.type}:${input.name}`)).size !== 1)
      return null;
    const stem = stripQuestionTypeLabel(extractRawTextFromElement(titles[0]));
    const rows = inputs.map((input) => input.closest("label, .ans-videoquiz-opt") || input);
    const texts = rows.map((row, index) => {
      const raw = extractRawTextFromElement(row);
      const withoutLabel = stripOptionLabel(raw);
      return raw === withoutLabel ? raw.replace(new RegExp(`^\\s*${String.fromCharCode(65 + index)}\\s+(?=\\S)`), "") : withoutLabel;
    });
    if (!stem.trim() || texts.some((text) => !text.trim()))
      return null;
    const judgements = texts.map((text) => extractJudgementToken(null, text));
    const isJudgement = inputs[0].type === "radio" && texts.length === 2 && judgements.includes("对") && judgements.includes("错");
    const type = inputs[0].type === "checkbox" ? "1" : isJudgement ? "3" : "0";
    return {
      inputs,
      texts,
      judgements,
      question: {
        element: root,
        type,
        title: stem,
        options: Object.fromEntries(texts.map((text, index) => [text, rows[index]])),
        optionsText: texts,
        searchText: { stem, options: isJudgement ? judgements : texts },
        answer: [],
        answerStatus: "searching",
        workType: "video",
        refer: root.ownerDocument.URL
      }
    };
  };
  const normalize = (text, document2) => stripOptionLabel(extractRawTextFromHtml(text, document2)).replace(/<img\s+src="([^"]*)">/g, "$1").replace(/[\s\u00a0]+/g, "").toLowerCase();
  const similarity = (left, right) => {
    if (!left || !right)
      return 0;
    if (left === right)
      return 100;
    const a = Array.from(left);
    const b = Array.from(right);
    const distances = Array.from({ length: a.length + 1 }, (_, i) => i);
    b.forEach((character, row) => {
      let diagonal = distances[0];
      distances[0] = row + 1;
      a.forEach((other, column) => {
        const above = distances[column + 1];
        distances[column + 1] = character === other ? diagonal : Math.min(diagonal, above, distances[column]) + 1;
        diagonal = above;
      });
    });
    return Math.round((1 - distances[a.length] / Math.max(a.length, b.length)) * 100);
  };
  const matchVideoQuizAnswers = (parsed, answers, threshold = 85) => {
    if (!answers.length || parsed.question.type !== "1" && answers.length !== 1)
      return null;
    const document2 = parsed.question.element.ownerDocument;
    const texts = parsed.texts.map((text) => normalize(text, document2));
    const minimum = Number.isFinite(threshold) ? Math.max(0, Math.min(100, threshold)) : 85;
    const selected = /* @__PURE__ */ new Set();
    for (const answer of answers) {
      if (!["string", "number", "boolean"].includes(typeof answer))
        return null;
      const raw = String(answer).trim();
      const normalized = normalize(raw, document2);
      if (!normalized)
        return null;
      let matches;
      if (parsed.question.type === "3") {
        const token = extractJudgementToken(null, raw);
        matches = token ? parsed.judgements.flatMap((value, index) => value === token ? [index] : []) : [];
      } else {
        matches = texts.flatMap((text, index) => text === normalized ? [index] : []);
      }
      const letter = raw.match(/^([A-Z])[.．、:：\]\)]?$/i);
      if (letter) {
        const index = letter[1].toUpperCase().charCodeAt(0) - 65;
        if (index < parsed.inputs.length)
          matches = [.../* @__PURE__ */ new Set([...matches, index])];
      }
      if (!matches.length && !letter && parsed.question.type !== "3") {
        const scores = texts.map((text) => similarity(text, normalized));
        const best = Math.max(...scores);
        if (best >= minimum && best > 0)
          matches = scores.flatMap((score, index) => score === best ? [index] : []);
      }
      if (matches.length !== 1)
        return null;
      selected.add(parsed.inputs[matches[0]]);
    }
    return selected.size ? selected : null;
  };
  const applyVideoQuizAnswers = (parsed, selected, isCurrent) => {
    if (parsed.inputs.some((input) => input.disabled && input.checked !== selected.has(input)))
      return false;
    for (const input of parsed.inputs) {
      if (!isCurrent() || !input.isConnected)
        return false;
      const wanted = selected.has(input);
      if (input.checked === wanted)
        continue;
      if (input.type === "checkbox" || wanted)
        input.click();
    }
    return isCurrent() && parsed.inputs.every((input) => input.checked === selected.has(input));
  };
  const VIDEO_QUIZ_SETTING = "视频弹题自动处理";
  const OPTION_INPUTS = VIDEO_QUIZ_INPUTS;
  const visible = (element) => {
    if (!element.isConnected || !element.getClientRects().length)
      return false;
    const view = element.ownerDocument.defaultView;
    for (let current = element; current; current = current.parentElement) {
      const style2 = view == null ? void 0 : view.getComputedStyle(current);
      if (current.hidden || current.getAttribute("aria-hidden") === "true" || (style2 == null ? void 0 : style2.display) === "none" || (style2 == null ? void 0 : style2.visibility) === "hidden" || (style2 == null ? void 0 : style2.visibility) === "collapse")
        return false;
    }
    return true;
  };
  const usable = (element) => !!element && visible(element) && !element.matches(':disabled, [disabled], [aria-disabled="true"], .disabled');
  const findQuiz = (document2) => Array.from(document2.querySelectorAll(".ans-videoquiz")).find(visible);
  const questionKey = (root) => JSON.stringify([
    root.getAttribute("data-question-id"),
    Array.from(root.querySelectorAll(".tkItem_title, .ans-videoquiz-title, .ans-videoquiz-opt")).map((element) => [
      element.textContent,
      Array.from(element.querySelectorAll("img")).map((image) => image.getAttribute("src"))
    ]),
    Array.from(root.querySelectorAll(OPTION_INPUTS)).map((input) => [input.name, input.type, input.value])
  ]);
  const watchVideoQuiz = (options) => {
    const { document: document2, signal } = options;
    let state;
    let disposed = false;
    let timer2;
    let poll;
    let observer;
    const cancelPending = () => {
      if (timer2 !== void 0)
        clearTimeout(timer2);
      timer2 = void 0;
    };
    const cancelSearch = () => {
      var _a;
      const request = state == null ? void 0 : state.request;
      if (request && ((_a = state == null ? void 0 : state.question) == null ? void 0 : _a.answerStatus) === "searching" && !signal.aborted && options.isCurrent()) {
        state.question.answerStatus = "error";
        state.question.answer = ["题目已关闭或查询已取消"];
      }
      if (state)
        state.request = void 0;
      request == null ? void 0 : request.abort();
    };
    const dispose = () => {
      if (disposed)
        return;
      disposed = true;
      cancelPending();
      cancelSearch();
      if (poll !== void 0)
        clearInterval(poll);
      observer == null ? void 0 : observer.disconnect();
      document2.removeEventListener("click", trackManualClick, true);
      signal.removeEventListener("abort", dispose);
      state = void 0;
    };
    const current = () => !disposed && !signal.aborted && options.isCurrent();
    const hasActiveQuiz = () => current() && !!findQuiz(document2);
    const actionFor = (quiz) => {
      if (quiz.blocked || quiz.request)
        return;
      if (quiz.submittedAt === null && usable(quiz.root.querySelector("#videoquiz-submit")))
        return "submit";
      if (!quiz.continued && usable(quiz.root.querySelector("#videoquiz-continue")))
        return "continue";
    };
    const scan = () => {
      if (!current())
        return dispose();
      const root = findQuiz(document2);
      if (!root) {
        const released = !!state;
        cancelSearch();
        state = void 0;
        cancelPending();
        if (released)
          options.onRelease();
        return;
      }
      const key = questionKey(root);
      if (!state || state.root !== root || state.key !== key) {
        cancelPending();
        cancelSearch();
        state = { root, key, submittedAt: null, continued: false, blocked: false, warned: false };
        options.log("检测到视频弹题，将使用已配置题库搜索答案。", "primary");
      }
      if (!options.isEnabled()) {
        cancelPending();
        if (state.request && state.question) {
          state.question.answerStatus = "error";
          state.question.answer = ["已关闭视频弹题自动处理"];
        }
        return cancelSearch();
      }
      const quiz = state;
      const action = actionFor(quiz);
      if (!action) {
        if (quiz.submittedAt !== null && Date.now() - quiz.submittedAt >= 15e3 && !quiz.warned) {
          quiz.warned = true;
          options.log("视频弹题仍未关闭，请检查提交结果并手动处理；不会重复提交。", "warning");
        }
        return cancelPending();
      }
      if (timer2 !== void 0)
        return;
      const delay = options.delayMs();
      timer2 = setTimeout(async () => {
        var _a, _b, _c, _d, _e;
        timer2 = void 0;
        if (!current())
          return dispose();
        if (!options.isEnabled() || state !== quiz || findQuiz(document2) !== root || questionKey(root) !== key || actionFor(quiz) !== action)
          return scan();
        let activeRequest;
        let awaitingAnswer = false;
        try {
          if (action === "submit") {
            const inputs = Array.from(root.querySelectorAll(OPTION_INPUTS)).filter((input) => visible(input.closest(".ans-videoquiz-opt, label") || input));
            const editable = root.querySelectorAll('textarea, select, input[type="text"], input:not([type]), [contenteditable="true"]');
            const parsed = Array.from(editable).some(visible) ? null : parseVideoQuiz(root, inputs);
            if (!parsed || inputs.every((input) => input.disabled)) {
              quiz.blocked = true;
              options.log("视频弹题题干或选项无法识别，请手动作答后继续播放。", "warning");
              return;
            }
            const request = new AbortController();
            activeRequest = request;
            quiz.request = request;
            const stillCurrent = () => current() && options.isEnabled() && state === quiz && quiz.request === request && !request.signal.aborted && quiz.submittedAt === null && findQuiz(document2) === root && questionKey(root) === key;
            const question = quiz.question = ((_a = options.publishQuestion) == null ? void 0 : _a.call(options, parsed.question)) ?? parsed.question;
            options.log("正在搜索视频弹题答案…", "primary");
            awaitingAnswer = true;
            const response = await options.search(question, { signal: request.signal, isCurrent: stillCurrent });
            awaitingAnswer = false;
            if (!stillCurrent())
              return scan();
            const answers = getAnswerValues(response, question);
            const selected = (answers == null ? void 0 : answers.length) ? matchVideoQuizAnswers(parsed, answers, (_b = options.similarityThreshold) == null ? void 0 : _b.call(options)) : null;
            if (!selected) {
              quiz.request = void 0;
              quiz.blocked = true;
              question.answerStatus = "error";
              question.answer = [(answers == null ? void 0 : answers.length) ? "题库答案无法完整且唯一地匹配视频选项，请手动作答" : ((_c = response.error) == null ? void 0 : _c.message) || (((_d = response.meta) == null ? void 0 : _d.billing_result) === "exhausted" ? "题库额度已耗尽，请检查密钥和余额" : "题库未返回可用答案，请手动作答")];
              options.log(`视频弹题搜题未完成，<a class="log-action-link" href="#" data-log-action="show-answer-tab">点击查看原因</a>`, "warning");
              return;
            }
            quiz.applying = true;
            const applied = applyVideoQuizAnswers(parsed, selected, stillCurrent);
            quiz.applying = false;
            if (!stillCurrent())
              return scan();
            if (!applied) {
              quiz.request = void 0;
              quiz.blocked = true;
              question.answerStatus = "error";
              question.answer = ["题库答案已找到，但页面选项无法完整选择，请手动作答"];
              options.log("视频弹题选项未完整填写，已停止自动提交。", "warning");
              return;
            }
            question.answer = answers;
            question.answerStatus = "success";
            quiz.request = void 0;
            const submit = root.querySelector("#videoquiz-submit");
            if (!current() || !options.isEnabled() || findQuiz(document2) !== root || questionKey(root) !== key || !usable(submit)) {
              quiz.blocked = true;
              options.log("已填写视频弹题答案，但提交按钮不可用，请手动确认。", "warning");
              return scan();
            }
            quiz.submittedAt = Date.now();
            submit.click();
            options.log("已按题库答案提交视频弹题，等待页面反馈。", "primary");
          } else {
            quiz.continued = true;
            (_e = root.querySelector("#videoquiz-continue")) == null ? void 0 : _e.click();
          }
        } catch {
          if (!current() || state !== quiz || !options.isEnabled() || findQuiz(document2) !== root || questionKey(root) !== key || awaitingAnswer && quiz.request !== activeRequest)
            return scan();
          quiz.request = void 0;
          quiz.applying = false;
          quiz.blocked = true;
          if (quiz.question) {
            quiz.question.answerStatus = "error";
            quiz.question.answer = ["视频弹题搜题或填写失败，请手动处理"];
          }
          options.log("视频弹题自动处理失败，请在播放器内手动完成。", "danger");
        }
        scan();
      }, Number.isFinite(delay) ? Math.max(1e3, delay) : 3e3);
    };
    const trackManualClick = (event) => {
      var _a, _b;
      if (!current() || !state)
        return;
      const element = event.target;
      if (state.request && !state.applying && ((_a = element == null ? void 0 : element.closest) == null ? void 0 : _a.call(element, '.ans-videoquiz-opt, input[name="ans-videoquiz-opt"]')) && state.root.contains(element)) {
        if (state.question) {
          state.question.answerStatus = "error";
          state.question.answer = ["已切换为手动作答"];
        }
        state.blocked = true;
        cancelSearch();
      }
      const button = (_b = element == null ? void 0 : element.closest) == null ? void 0 : _b.call(element, "#videoquiz-submit, #videoquiz-continue");
      if (!button || !state.root.contains(button))
        return;
      if (button.id === "videoquiz-submit")
        state.submittedAt = Date.now();
      else
        state.continued = true;
      if (state.request && state.question) {
        state.question.answerStatus = "error";
        state.question.answer = ["已切换为手动作答"];
      }
      state.blocked = false;
      cancelSearch();
      cancelPending();
    };
    if (current()) {
      observer = new MutationObserver(scan);
      observer.observe(document2.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["class", "style", "hidden", "disabled", "aria-hidden", "aria-disabled"]
      });
      poll = setInterval(scan, 500);
      document2.addEventListener("click", trackManualClick, true);
      signal.addEventListener("abort", dispose, { once: true });
      scan();
    }
    return { hasActiveQuiz, dispose };
  };
  const CONFIG_STORAGE_KEY = "ys_config_v1";
  const LEGACY_CONFIG_STORAGE_KEY = "globalConfig";
  const isPlainObject = (value) => {
    return Object.prototype.toString.call(value) === "[object Object]";
  };
  const cloneLatestValue = (value) => {
    if (Array.isArray(value)) {
      return value.map((item) => cloneLatestValue(item));
    }
    if (isPlainObject(value)) {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, cloneLatestValue(item)])
      );
    }
    return value;
  };
  const getItemName = (item) => {
    if (!isPlainObject(item) || typeof item.name !== "string")
      return null;
    return item.name;
  };
  const mergeArrayByLatestFields = (latestArray, storedArray) => {
    const canMergeByName = latestArray.every((item) => getItemName(item) !== null);
    if (!canMergeByName)
      return cloneLatestValue(storedArray.length ? storedArray : latestArray);
    return latestArray.map((latestItem) => {
      const latestName = getItemName(latestItem);
      const storedItem = storedArray.find((item) => getItemName(item) === latestName);
      return mergeByLatestFields(latestItem, storedItem);
    });
  };
  const mergeByLatestFields = (latestValue, storedValue) => {
    if (Array.isArray(latestValue)) {
      return mergeArrayByLatestFields(latestValue, Array.isArray(storedValue) ? storedValue : []);
    }
    if (isPlainObject(latestValue)) {
      const storedObject = isPlainObject(storedValue) ? storedValue : {};
      return Object.fromEntries(
        Object.entries(latestValue).map(([key, latestItem]) => [
          key,
          mergeByLatestFields(latestItem, storedObject[key])
        ])
      );
    }
    return storedValue === void 0 ? cloneLatestValue(latestValue) : storedValue;
  };
  const migrateConfig = (storedConfig, defaultConfig) => {
    storedConfig = cloneLatestValue(storedConfig);
    if (isPlainObject(storedConfig) && isPlainObject(storedConfig.platformParams)) {
      const legacyCx = storedConfig.platformParams.cx;
      if (isPlainObject(legacyCx) && Array.isArray(legacyCx.parts)) {
        const chapter = legacyCx.parts.find((part) => isPlainObject(part) && part.name === "章节设置");
        if (isPlainObject(chapter) && Array.isArray(chapter.params)) {
          const old = chapter.params.find((param) => isPlainObject(param) && param.name === "视频弹题自动处理（题库搜索）") ?? chapter.params.find((param) => isPlainObject(param) && param.name === "视频弹题自动处理（随机作答）");
          const latest = chapter.params.some((param) => isPlainObject(param) && param.name === VIDEO_QUIZ_SETTING);
          if (isPlainObject(old) && !latest)
            old.name = VIDEO_QUIZ_SETTING;
        }
      }
    }
    const mergedConfig = mergeByLatestFields(defaultConfig, storedConfig);
    mergedConfig.version = defaultConfig.version;
    mergedConfig.queryApis[0].url = defaultConfig.queryApis[0].url;
    mergedConfig.queryApis[0].type = defaultConfig.queryApis[0].type;
    mergedConfig.otherParams.params[0].min = defaultConfig.otherParams.params[0].min;
    // 旧三模式配置迁移到四模式：旧「答题模式」未开启「只答题」时对应「答题与刷视频」
    try {
      const storedParams = storedConfig && storedConfig.otherParams && Array.isArray(storedConfig.otherParams.params) ? storedConfig.otherParams.params : null;
      const hasBothParam = storedParams && storedParams.some((p) => p && p.name === "答题与刷视频");
      const mParams = mergedConfig.otherParams.params;
      const mSet = (name, value) => { const p = mParams.find((x) => x && x.name === name); if (p) p.value = value; };
      if (storedParams && !hasBothParam) {
        const on = (name) => { const p = storedParams.find((x) => x && x.name === name); return !!(p && p.value === true); };
        if (on("答题模式") && !on("只刷视频，不答题") && !on("扫题模式")) {
          let onlyAnswer = false;
          try {
            const parts = storedConfig.platformParams && storedConfig.platformParams.cx && storedConfig.platformParams.cx.parts || [];
            const chapter = parts.find((p) => p && p.name === "章节设置");
            const only = chapter && Array.isArray(chapter.params) ? chapter.params.find((p) => p && p.name === "只答题（跳过视频直达题目）") : null;
            onlyAnswer = !!(only && only.value === true);
          } catch (e) {}
          if (onlyAnswer) { mSet("答题模式", true); mSet("答题与刷视频", false); }
          else { mSet("答题模式", false); mSet("答题与刷视频", true); }
        } else {
          mSet("答题模式", false);
          mSet("答题与刷视频", false);
        }
        mSet("只刷视频，不答题", on("只刷视频，不答题"));
        mSet("扫题模式", on("扫题模式"));
      }
      const modeKeys = ["只刷视频，不答题", "答题模式", "答题与刷视频", "扫题模式"];
      const actives = modeKeys.filter((k) => { const p = mParams.find((x) => x && x.name === k); return !!(p && p.value === true); });
      if (actives.length !== 1) {
        const pick = actives.find((k) => k === "扫题模式") || actives.find((k) => k === "只刷视频，不答题") || actives.find((k) => k === "答题与刷视频") || actives[0] || "答题与刷视频";
        modeKeys.forEach((k) => mSet(k, k === pick));
      }
    } catch (e) {}
    return mergedConfig;
  };
  const getLocalStorageConfig = () => {
    try {
      return localStorage.getItem(CONFIG_STORAGE_KEY) || localStorage.getItem("config") || "";
    } catch (error) {
      console.error(error);
      return "";
    }
  };
  const setLocalStorageConfig = (serializedConfig) => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, serializedConfig);
    } catch (error) {
      console.error(error);
    }
  };
  const getStoredConfigText = () => {
    const gmConfig = _GM_getValue(CONFIG_STORAGE_KEY);
    if (typeof gmConfig === "string" && gmConfig)
      return gmConfig;
    const localConfig = getLocalStorageConfig();
    if (localConfig)
      return localConfig;
    const legacyConfig = _GM_getValue(LEGACY_CONFIG_STORAGE_KEY);
    if (typeof legacyConfig === "string" && legacyConfig)
      return legacyConfig;
    return "";
  };
  const persistConfig = (config2) => {
    const serializedConfig = JSON.stringify(config2);
    _GM_setValue(CONFIG_STORAGE_KEY, serializedConfig);
    setLocalStorageConfig(serializedConfig);
  };
  const useConfigStore = pinia.defineStore("configStore", {
    state: () => {
      const scriptInfo = getScriptInfo();
      const defaultConfig = {
        version: scriptInfo.version,
        isMinus: false,
        position: {
          x: "800px",
          y: "200px"
        },
        menuIndex: "0",
        platformName: "cx",
        platformParams: {
          cx: {
            name: "学习通",
            parts: [
              {
                name: "章节设置",
                params: [
                  //     {
                  //     name: '视频速率',
                  //     value: 1,
                  //     type: 'number',
                  // },
                  {
                    name: "章节作业自动提交",
                    value: true,
                    type: "boolean"
                  },
                  {
                    name: "是否自动下一章节",
                    value: true,
                    type: "boolean"
                  },
                  {
                    name: VIDEO_QUIZ_SETTING,
                    value: true,
                    type: "boolean"
                  }
                ]
              }
            ]
          },
          zhs: {
            name: "智慧树",
            parts: [{
              name: "答题设置",
              params: [{
                name: "是否自动切换",
                value: true,
                type: "boolean"
              }]
            }]
          },
          unknown: {
            name: "通用页面",
            parts: [{
              name: "答题设置",
              params: [{
                name: "是否自动切换",
                value: true,
                type: "boolean"
              }]
            }]
          }
        },
        // 没答案自动选择
        otherParams: {
          name: "其他参数",
          params: [
            //     {
            //     name: '没答案随机选择',
            //     value: true,
            //     type: 'boolean',
            // },
            {
              name: "切换、答题间隔，单位秒",
              value: 3,
              type: "number",
              min: 1
            },
            {
              name: "正确率达到多少自动提交",
              value: 85,
              type: "number"
            },
            {
              name: "答案相似度超过多少选择",
              value: 85,
              type: "number",
              min: 0,
              max: 100,
              step: 1
            },
            {
              name: "视频自动二倍速",
              value: true,
              type: "boolean"
            },
            {
              name: "三AI交叉校验",
              value: true,
              type: "boolean"
            },
            {
              name: "只刷视频，不答题",
              value: false,
              type: "boolean"
            },
            {
              name: "解除鼠标移出暂停",
              value: true,
              type: "boolean"
            },
            // ===== 思考结果库（追加在末尾，保持 params[0] 为答题间隔）=====
            {
              name: "启用文稿答案模式",
              value: true,
              type: "boolean"
            },
            {
              name: "文稿未命中回落AI",
              value: true,
              type: "boolean"
            },
            {
              name: "文稿题干匹配阈值",
              value: 82,
              type: "number",
              min: 50,
              max: 100,
              step: 1
            },
            // ===== 课程题目扫描（追加在末尾，不影响前面任何硬编码索引）=====
            {
              name: "启用课程题目扫描",
              value: true,
              type: "boolean"
            },
            // ===== 三选一运行模式（追加在末尾，不影响前面任何硬编码索引）=====
            {
              name: "答题模式",
              value: false,
              type: "boolean"
            },
            {
              name: "扫题模式",
              value: false,
              type: "boolean"
            },
            {
              name: "答题与刷视频",
              value: true,
              type: "boolean"
            }
          ]
        },
        queryApis: [
          {
            name: "AI直答",
            token: "",
            url: "https://api.xiaomimimo.com/v1",
            type: "ai",
            apiKey: "",
            baseURL: "https://api.xiaomimimo.com/v1",
            model: "mimo-v2.6-flash"
          }
        ],
        // 本地思考结果优先，配置只保存在本机。
        aiProviders: [
          {
            name: "DeepSeek",
            enabled: false,
            baseURL: "https://api.deepseek.com/v1",
            apiKey: "",
            model: "deepseek-chat"
          },
          {
            name: "智谱清言",
            enabled: false,
            baseURL: "https://open.bigmodel.cn/api/paas/v4",
            apiKey: "",
            model: "glm-4.7-flash"
          },
          {
            name: "小米MiMo",
            enabled: false,
            baseURL: "https://api.xiaomimimo.com/v1",
            apiKey: "",
            model: "mimo-v2.6-flash"
          }
        ]
      };
      let globalConfig = defaultConfig;
      const storedConfig = getStoredConfigText();
      if (storedConfig) {
        try {
          const parsedStoredConfig = JSON.parse(storedConfig);
          globalConfig = migrateConfig(parsedStoredConfig, defaultConfig);
        } catch (error) {
          console.error(error);
        }
      }
      persistConfig(globalConfig);
      return globalConfig;
    },
    actions: {}
  });
  const formatDateTime = (dt) => {
    dt.getFullYear();
    dt.getMonth() + 1;
    dt.getDate();
    let hours = dt.getHours();
    let minutes = dt.getMinutes();
    let seconds = dt.getSeconds();
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };
  const pad = (n) => {
    return n < 10 ? "0" + n : n.toString();
  };
  const getDateTime = () => {
    let now = /* @__PURE__ */ new Date();
    return formatDateTime(now);
  };
  const useLogStore = pinia.defineStore("logStore", {
    state: () => ({
      logList: []
    }),
    actions: {
      addLog(message, type) {
        const log = {
          message,
          time: getDateTime(),
          type
        };
        this.logList.push(log);
      }
    }
  });
  const useQuestionStore = pinia.defineStore("questionStore", {
    state: () => ({
      questionList: []
    }),
    actions: {
      addQuestion(question) {
        this.questionList.push(question);
      },
      clearQuestion() {
        this.questionList = [];
      }
    }
  });
  const sleep = (second) => {
    return new Promise((resolve) => setTimeout(resolve, second * 1e3));
  };
  const createNoticeHeaders = (referer) => {
    const _self = _unsafeWindow;
    const getCookie = typeof _self.getCookie === "function" ? _self.getCookie.bind(_self) : () => "";
    return {
      "Content-Type": "application/json",
      "referer": referer,
      "u": _self.uid || getCookie("UID") || getCookie("_uid") || "",
      "t": Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3).toString()
    };
  };
  const withScriptInfoParams = (url2) => {
    const scriptInfo = getScriptInfo();
    const requestUrl = new URL(url2);
    requestUrl.searchParams.set("s", scriptInfo.author || "OnlineCourseHelper");
    requestUrl.searchParams.set("v", scriptInfo.version);
    return requestUrl.toString();
  };
/* =====================================================================
 * 思考结果库 Answer Bank v1 —— 纯逻辑核心（无 DOM / 无 GM 依赖，可单测）
 * 随主脚本一同打包运行。
 * ===================================================================== */

const YS_BANK_KEY = "ys_bank_text_v1";
const YS_BANK_LEGACY_KEY = "cx_answer_bank_text_v1";

const ANSWER_BANK_EXAMPLE = [
  "===ANSWER_BANK v1===",
  "[1]",
  "题型: 单选",
  "题干: 下列关于市场细分依据的说法，正确的是？",
  "选项: A. 仅人口因素 | B. 人口、地理、心理和行为四类因素 | C. 仅地理因素 | D. 仅价格因素",
  "答案: B",
  "",
  "[2]",
  "题型: 多选",
  "题干: 影响消费者购买行为的主要因素包括哪些？",
  "选项: A. 文化因素 | B. 社会因素 | C. 个人因素 | D. 心理因素",
  "答案: ABCD",
  "",
  "[3]",
  "题型: 判断",
  "题干: 市场营销的核心是交换。",
  "答案: 正确",
  "",
  "[4]",
  "题型: 填空",
  "题干: 市场营销组合通常称为____，包含____个要素。",
  "答案: 4P | 4",
  "",
  "[5]",
  "题型: 简答",
  "题干: 简述市场定位的三个主要步骤。",
  "答案: 第一，识别潜在的竞争优势；第二，选择相对竞争优势；第三，传播并送达选定的定位。",
  "===END==="
].join("\n");

const ANSWER_BANK_SPEC = [
  "【思考结果规范 v1】—— 课程题目与思考结果整理格式",
  "",
  "用途：本规范定义一份「课程完整题目 + 答案」文稿。优学·习通会读取这份文稿，在本地按题干匹配答案并逐题填答。脚本不联网、不调用 AI，所以文稿必须自包含且格式严格。请把下面这份规范连同你的任务一起执行，直接输出文稿正文。",
  "",
  "一、唯一推荐格式：纯文本，一题一个块",
  "",
  "  整份文稿用 ===ANSWER_BANK v1=== 开头、===END=== 结尾（可选，但建议保留）。",
  "  每题用一个块头开始，块头推荐写成 [1]、[2]、[3]……，也兼容 【1】、第1题、Q1、## 1、1. 等写法。",
  "  块内每行一个字段，字段名后跟半角冒号或全角冒号。字段共四个：",
  "",
  "  题型: 单选 / 多选 / 判断 / 填空 / 简答   （可省略，省略时脚本以页面实际题型为准）",
  "  题干: 题干原文，必须单行写完",
  "  选项: A. 选项一 | B. 选项二 | C. 选项三 | D. 选项四   （选择题强烈建议填写，用于防串题）",
  "  答案: 答案本身，只写答案，不写解析",
  "",
  "二、各题型「答案」字段的写法（必须严格遵守）",
  "",
  "  单选题：一个大写字母，如 B。不要写选项文字，不要写「选B」。",
  "  多选题：按选项顺序连写大写字母，如 ABD；也可写 A,B,D。不要写成「A、B和D」。",
  "  判断题：只写「正确」或「错误」，不要写「对/错」「√/×」。",
  "  填空题：多个空用半角竖线加空格分隔，即「 | 」，顺序必须与页面上的空完全一致，如 北京 | 上海。只有一个空时直接写内容。",
  "  简答题：答案原文，可写多行，直到下一个题块或下一个字段行结束；不要在答案里再出现「答案:」字样。",
  "",
  "三、硬性禁令（违反会导致脚本识别失败）",
  "",
  "  1. 不要把整份文稿包在 markdown 代码块里，不要输出三反引号，直接输出纯文本。",
  "  2. 每题必须且只能出现一次「题干」和一次「答案」字段；不要漏题、不要重复题号。",
  "  3. 题干必须单行写完，不要在中间换行；不要带题号前缀；不要加 markdown 的星号、井号、引号。",
  "  4. 题干保留课程原文，不要改写、不要概括、不要省略、不要写「同上」「略」「见上题」。",
  "  5. 题干里的填空下划线保留原样（如 ____），不要替换成文字。",
  "  6. 「答案」字段只写答案本身，不要写解析、不要写「参考答案：」前缀、不要写来源或置信度。",
  "  7. 不要输出目录、章节标题、统计、总结、免责声明、说明文字等非题目内容。",
  "  8. 确实无法确定的题目，不要收录该题，不要写空答案占位。",
  "  9. 选项字母用半角大写 A/B/C/D，选项之间用「 | 」分隔；不要混入全角字母或中文序号。",
  "  10. 一题一块，题号按 1、2、3……连续递增。",
  "",
  "四、备选格式：JSON 数组（仅当你的输出环境更适合 JSON 时使用）",
  "",
  "  [{\"id\":1,\"type\":\"single\",\"stem\":\"题干原文\",\"options\":[\"选项一\",\"选项二\"],\"answer\":\"B\"}]",
  "  type 可取 single / multiple / judge / blank / essay；answer 可写字符串，也可写数组（多空填空）。",
  "  JSON 里同样禁止附加解析、说明、置信度字段以外的多余文字，不要包在代码块里。",
  "",
  "五、输出前自检清单",
  "",
  "  □ 题号连续、无重复，题数与实际题目数一致",
  "  □ 每题都有题干和答案，答案非空",
  "  □ 选择题答案只有大写字母，多选题字母按选项顺序连写",
  "  □ 判断题答案只有「正确」或「错误」",
  "  □ 填空题答案用「 | 」按空序分隔",
  "  □ 题干未改写、未省略、单行完整",
  "  □ 没有 markdown 代码块、没有多余说明文字",
  "",
  "六、完整示例（照这个格式输出）",
  "",
  ANSWER_BANK_EXAMPLE
].join("\n");

/* ------------------------- 文本归一化 / 相似度 ------------------------- */

const ysStripHtml = (s) => String(s == null ? "" : s)
  .replace(/<br\s*\/?>/gi, " ")
  .replace(/<[^>]*>/g, "")
  .replace(/&(?:nbsp|#160);/gi, " ")
  .replace(/&amp;/gi, "&")
  .replace(/&lt;/gi, "<")
  .replace(/&gt;/gi, ">");

const ysFull2Half = (s) => String(s == null ? "" : s)
  .replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
  .replace(/\u3000/g, " ");

const ysNormText = (s) => {
  let t = ysFull2Half(ysStripHtml(s)).toLowerCase().trim();
  // 去掉行首题号 / 题型标签
  t = t.replace(/^\s*(?:\[\s*\d+\s*\]|【\s*\d+\s*】|第\s*\d+\s*题|q\s*\d+\s*[:：.．]?|#{1,4}\s*\d+\s*|\d+\s*[.．、)）:：])\s*/i, "");
  t = t.replace(/^\s*[（(]?\s*(?:单选题|多选题|判断题|填空题|简答题|论述题|单项选择|多项选择)\s*[）)]?\s*[:：.．、]?\s*/i, "");
  return t
    .replace(/[\s\u200b-\u200d\ufeff]/g, "")
    .replace(/[，。、；：？！“”‘’（）《》【】\[\]{}()<>.,;:?!'"~_\-—…·\/\\|+=*#%&$@^]/g, "");
};

const ysBigramDice = (a, b) => {
  if (!a || !b) return 0;
  if (a === b) return 100;
  const grams = (s) => {
    const m = new Map();
    if (s.length === 1) { m.set(s, 1); return m; }
    for (let i = 0; i < s.length - 1; i++) {
      const g = s.slice(i, i + 2);
      m.set(g, (m.get(g) || 0) + 1);
    }
    return m;
  };
  const A = grams(a), B = grams(b);
  let inter = 0, total = 0;
  A.forEach((v, k) => { total += v; if (B.has(k)) inter += Math.min(v, B.get(k)); });
  B.forEach((v) => { total += v; });
  return total ? (2 * inter / total) * 100 : 0;
};

const ysStemScore = (pageStem, bankStem) => {
  const a = ysNormText(pageStem), b = ysNormText(bankStem);
  if (!a || !b) return 0;
  if (a === b) return 100;
  if (a.length >= 8 && b.length >= 8 && (a.includes(b) || b.includes(a))) {
    const ratio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
    return ratio >= 0.75 ? 95 : 85;
  }
  return ysBigramDice(a, b);
};

const ysQuestionOptions = (q) => {
  if (q && q.searchText && Array.isArray(q.searchText.options) && q.searchText.options.length) return q.searchText.options;
  if (q && Array.isArray(q.optionsText) && q.optionsText.length) return q.optionsText;
  return [];
};

const ysStripOptionLabel = (s) => String(s == null ? "" : s)
  .replace(/^\s*[（(]?\s*[A-Za-z0-9]\s*[）).．、:：]\s*/, "").trim();

const YS_BANK_TYPE_MAP = [
  [/^(0|single|单选|单选题|单项选择|选择题?单选)$/i, ["0"]],
  [/^(1|multiple|多选|多选题|多项选择)$/i, ["1"]],
  [/^(2|blank|填空|填空题)$/i, ["2"]],
  [/^(3|judge|判断|判断题|truefalse)$/i, ["3"]],
  [/^(4|6|essay|简答|简答题|论述|论述题|问答)$/i, ["4", "6"]]
];

const ysBankTypeOf = (raw) => {
  const t = String(raw == null ? "" : raw).trim();
  if (!t) return [];
  for (const [re, types] of YS_BANK_TYPE_MAP) if (re.test(t)) return types;
  return [];
};

const ysOptionScore = (question, item) => {
  const pageOpts = ysQuestionOptions(question).map(ysNormText).filter(Boolean);
  const bankOpts = (item.options || []).map((o) => ysNormText(ysStripOptionLabel(o))).filter(Boolean);
  if (!pageOpts.length || !bankOpts.length) return 0;
  let hit = 0;
  for (const b of bankOpts) {
    if (pageOpts.some((p) => p === b || (p.length > 3 && b.length > 3 && (p.includes(b) || b.includes(p))))) hit += 1;
  }
  const ratio = hit / Math.max(pageOpts.length, bankOpts.length);
  if (ratio >= 0.6) return 5;
  if (ratio < 0.3) return -18;
  return 0;
};

/* ----------------------------- 文稿解析 ----------------------------- */

const YS_FIELD_RE = /^\s*(题干|题目|问题|题干原文|类型|题型|选项|答案|参考答案|正确答案|标准答案|解析|stem|type|options|answer)\s*[:：]\s*(.*)$/i;
const YS_OPTION_LINE_RE = /^\s*[（(]?\s*([A-Za-z1-9])\s*[）).．、:：]\s*(.+)$/;
const YS_HEAD_RE = /^\s*(?:\[\s*(\d+)\s*\]|【\s*(\d+)\s*】|第\s*(\d+)\s*题|(?:Q|q)\s*(\d+)\s*(?:[:：.．、]|\s|$)|#{1,4}\s*(\d+)\s*(?:[:：.．、]|\s|$)|(\d+)\s*[.．、)）]\s*)(.*)$/;

const ysParseOptions = (lines) => {
  const out = [];
  for (const raw of lines || []) {
    const parts = String(raw).split(/\s*[|｜]\s*/);
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      const m = p.match(YS_OPTION_LINE_RE);
      if (m) out.push(m[2].trim());
    }
  }
  return out;
};

const ysNormalizeItem = (o, index) => {
  if (!o || typeof o !== "object") return null;
  const stem = String(o.stem == null ? "" : o.stem).trim();
  let answer = o.answer == null ? "" : o.answer;
  if (Array.isArray(answer)) answer = answer.join(" | ");
  else if (answer && typeof answer === "object") answer = JSON.stringify(answer);
  let options = o.options || [];
  if (typeof options === "string") options = ysParseOptions([options]);
  if (!Array.isArray(options)) options = [];
  const type = String(o.type == null ? "" : o.type).trim();
  if (!stem || !String(answer).trim()) return null;
  return {
    id: Number(o.id) > 0 ? Number(o.id) : index + 1,
    stem,
    type,
    options: options.map((x) => String(x)),
    answer: String(answer).trim()
  };
};

const ysParseBlock = (block) => {
  let stem = "", type = "", inAnswer = false;
  const optionLines = [], answerLines = [], preLines = [];
  const rest = String(block.rest || "").trim();
  if (rest && !/^(单选|多选|判断|填空|简答|论述|单项|多项)/.test(rest)) stem = rest;
  for (const raw of block.lines || []) {
    const line = String(raw).trim();
    if (!line || /^[-=]{3,}$/.test(line) || /^===/.test(line)) continue;
    const f = line.match(YS_FIELD_RE);
    if (f) {
      const key = String(f[1]).toLowerCase(), val = String(f[2]).trim();
      if (/^(题干|题目|问题|题干原文|stem)$/i.test(key)) { stem = val; inAnswer = false; continue; }
      if (/^(类型|题型|type)$/i.test(key)) { type = val; inAnswer = false; continue; }
      if (/^(选项|options)$/i.test(key)) { optionLines.push(val); inAnswer = false; continue; }
      if (/^(答案|参考答案|正确答案|标准答案|answer)$/i.test(key)) { answerLines.push(val); inAnswer = true; continue; }
      if (/^(解析|analysis|explain)$/i.test(key)) { inAnswer = false; continue; }
      continue;
    }
    if (inAnswer) { answerLines.push(line); continue; }
    if (YS_OPTION_LINE_RE.test(line)) { optionLines.push(line); continue; }
    if (!stem) preLines.push(line);
    else stem += " " + line;
  }
  if (!stem && preLines.length) stem = preLines.join(" ");
  return ysNormalizeItem({
    id: block.id,
    stem: ysStripHtml(stem).trim(),
    type,
    options: ysParseOptions(optionLines),
    answer: answerLines.join("\n").trim()
  }, block.id - 1);
};

const parseAnswerBank = (text) => {
  const warnings = [];
  const src = String(text == null ? "" : text)
    .replace(/\r\n?/g, "\n")
    .replace(/^\s*===\s*ANSWER_BANK\s*v?\d*\s*===\s*$/gim, "")
    .replace(/^\s*===\s*END\s*===\s*$/gim, "")
    .trim();
  if (!src) return { items: [], warnings: ["文稿为空"], mode: "empty" };

  // 1) JSON 数组优先
  const jsonText = src.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
  // 注意：规范格式的题块头是 [1]，不能把任何「[ 开头」都当成 JSON 数组
  const looksJson = jsonText.startsWith("{") || /^\[\s*\{/.test(jsonText) || /^\[\s*\]/.test(jsonText);
  if (looksJson) {
    try {
      const parsed = JSON.parse(jsonText);
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.items) ? parsed.items : []);
      const items = arr.map((o, i) => ysNormalizeItem({
        id: o && o.id != null ? o.id : i + 1,
        stem: o && (o.stem != null ? o.stem : o["题干"] != null ? o["题干"] : o.title),
        type: o && (o.type != null ? o.type : o["题型"]),
        options: o && (o.options != null ? o.options : o["选项"]),
        answer: o && (o.answer != null ? o.answer : o["答案"] != null ? o["答案"] : o.answer)
      }, i)).filter(Boolean);
      if (items.length) return { items, warnings, mode: "json" };
      warnings.push("JSON 已解析但没有可用题目（每题需同时含题干与答案）");
    } catch (e) {
      warnings.push("检测到 JSON 开头但解析失败：" + e.message + "，已按文本格式重试");
    }
  }

  // 2) 逐题文本块
  const lines = src.split("\n");
  const blocks = [];
  let cur = null;
  let hasStrictHead = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const isField = YS_FIELD_RE.test(line);
    const head = isField ? null : line.match(YS_HEAD_RE);
    if (head) {
      if (head[1] || head[2] || head[3] || head[4] || head[5]) hasStrictHead = true;
      if (cur) blocks.push(cur);
      const id = Number(head[1] || head[2] || head[3] || head[4] || head[5] || head[6]) || (blocks.length + 1);
      cur = { id, rest: String(head[7] || "").trim(), lines: [] };
      continue;
    }
    if (!cur) cur = { id: 1, rest: "", lines: [] };
    cur.lines.push(line);
  }
  if (cur) blocks.push(cur);

  const items = [];
  for (const block of blocks) {
    const item = ysParseBlock(block);
    if (item) items.push(item);
  }
  if (!items.length) {
    warnings.push("未识别到任何题目：请按规范使用 [1] 块头 + 「题干:」「答案:」字段");
    return { items, warnings, mode: "none" };
  }
  // 重复 / 缺号检查
  const seen = new Set();
  for (const it of items) {
    if (seen.has(it.id)) warnings.push("题号 " + it.id + " 重复，后一条已保留但建议修正");
    seen.add(it.id);
  }
  if (!hasStrictHead) warnings.push("未检测到规范块头（[1] / 【1】 / 第1题 / Q1），属于宽松解析，建议按规范重新整理以提高匹配准确率");
  return { items, warnings, mode: "text" };
};

/* ----------------------------- 答案转换 ----------------------------- */

const ysBankValues = (item, question) => {
  let raw = String(item.answer == null ? "" : item.answer).trim();
  if (!raw) return [];
  const type = String(question && question.type != null ? question.type : "");
  const options = ysQuestionOptions(question);
  if (type === "0" || type === "1") {
    if (/^[\sA-Za-z,，、;；+]+$/.test(raw)) {
      const chosen = [], seen = new Set();
      for (const c of raw.toUpperCase().match(/[A-Z]/g) || []) {
        const idx = c.charCodeAt(0) - 65;
        if (idx >= 0 && idx < options.length && !seen.has(idx)) { seen.add(idx); chosen.push(options[idx]); }
      }
      if (chosen.length) return type === "0" ? chosen.slice(0, 1) : chosen;
    }
    if (/^[\s\d,，、;；+]+$/.test(raw)) {
      const chosen = [];
      for (const n of (raw.match(/\d+/g) || []).map(Number)) {
        if (n >= 1 && n <= options.length && !chosen.includes(options[n - 1])) chosen.push(options[n - 1]);
      }
      if (chosen.length) return type === "0" ? chosen.slice(0, 1) : chosen;
    }
    const parts = raw.split(/\s*[|｜;；]\s*|\s*、\s*/).map((s) => s.trim()).filter(Boolean);
    const matched = [];
    for (const p of parts) {
      const np = ysNormText(ysStripOptionLabel(p));
      const hit = options.find((o) => ysNormText(o) === np)
        || options.find((o) => { const no = ysNormText(o); return np.length > 1 && (no.includes(np) || np.includes(no)); });
      if (hit && !matched.includes(hit)) matched.push(hit);
    }
    if (matched.length) return type === "0" ? matched.slice(0, 1) : matched;
    return parts.length ? parts : [raw];
  }
  if (type === "3") {
    const t = ysFull2Half(raw).toLowerCase().trim();
    return /^(错误|错|不对|×|x|f|false|wrong|no|否)/i.test(t) ? ["错误"] : ["正确"];
  }
  if (type === "2") {
    const parts = raw.split(/\s*[|｜]\s*/).map((s) => s.trim()).filter(Boolean);
    return parts.length ? parts : [raw];
  }
  return [raw];
};

const ysBankMatch = (question, items) => {
  const stem = ((question && question.searchText && question.searchText.stem) || (question && question.title) || "").toString();
  const pageType = String(question && question.type != null ? question.type : "");
  let best = null, bestScore = 0, bestStem = 0;
  for (const item of items || []) {
    // 题干相似度是命中主判据：文稿题号可能与页面题号不一致，选项顺序也可能被平台打乱，
    // 因此绝不让选项/题型的负分把「题干已高度命中」的题拖到阈值以下。
    const stemScore = ysStemScore(stem, item.stem);
    if (stemScore <= 0) continue;
    const optionAdj = ysOptionScore(question, item);
    const mapped = ysBankTypeOf(item.type);
    const typeAdj = mapped.length ? (mapped.includes(pageType) ? 3 : -12) : 0;
    // 辅助分只用于多个题干都命中时的优选排序，不影响命中判定本身
    const adj = optionAdj + typeAdj;
    const rank = stemScore >= 90
      ? stemScore + Math.max(0, adj) * 1e-3        // 题干≥90：题干为王，正分做极小加权
      : Math.max(0, Math.min(100, stemScore + adj)); // 题干模糊区：才让选项/题型参与
    if (!best || rank > bestScore) {
      best = item; bestScore = rank; bestStem = stemScore;
    }
  }
  // score 返回纯题干相似度作为命中依据；rank 供内部排序参考
  return { hit: best, score: bestStem, rank: bestScore };
};

/* ----------------------------- 节奏控制 ----------------------------- */

// 「一题思考一会儿再答」：首题同样等待，默认在基础秒数上做 ±25% 随机浮动
const ysThinkSeconds = (base, jitter, randomFn) => {
  const b = Math.max(0, Number(base) || 0);
  if (!b) return 0;
  const r = typeof randomFn === "function" ? randomFn() : Math.random();
  const v = jitter ? b * (0.75 + Math.max(0, Math.min(1, r)) * 0.5) : b;
  return Math.max(0.5, Math.round(v * 10) / 10);
};

const ysBankParam = (configStore, name, fallback) => {
  try {
    const p = (configStore.otherParams.params || []).find((x) => x && x.name === name);
    return p && p.value !== void 0 ? p.value : fallback;
  } catch (e) { return fallback; }
};

/* --------------------- 思考结果库：脚本侧适配层 --------------------- */
let ysBankCache = { raw: null, parsed: null };
const ysBankState = () => {
  let raw = "";
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : (typeof GM_getValue === "function" ? GM_getValue : null);
    raw = String((getter ? getter(YS_BANK_KEY, "") : "") || "");
    if (!raw && getter) raw = String(getter(YS_BANK_LEGACY_KEY, "") || "");
  } catch (e) { raw = ""; }
  if (ysBankCache.raw !== raw) {
    ysBankCache = { raw, parsed: parseAnswerBank(raw) };
  }
  return ysBankCache;
};
// 答题页常驻 iframe，设置面板在顶层窗口；直接读 GM 里的最新配置，
// 避免 iframe 内 Pinia store 初始化后拿不到顶层刚改过的参数。
const ysBankLiveParams = (configStore) => {
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : (typeof GM_getValue === "function" ? GM_getValue : null);
    const raw = getter ? getter(CONFIG_STORAGE_KEY, "") : "";
    if (raw && typeof raw === "string") {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.otherParams && Array.isArray(parsed.otherParams.params)) return parsed.otherParams.params;
    }
  } catch (e) {}
  return (configStore && configStore.otherParams && configStore.otherParams.params) || [];
};
const ysBankSetting = (configStore, name, fallback) => {
  const p = ysBankLiveParams(configStore).find((x) => x && x.name === name);
  return p && p.value !== void 0 ? p.value : fallback;
};
const ysBankToggle = (configStore, name, fallback) => ysBankSetting(configStore, name, fallback) !== false;
const ysBankEnabled = (configStore) => ysBankToggle(configStore, "启用文稿答案模式", true) && ysBankState().parsed.items.length > 0;
const ysBankAnswer = (question, configStore) => {
  const bank = ysBankState();
  const items = bank.parsed.items;
  const threshold = Number(ysBankSetting(configStore, "答案相似度超过多少选择", 85)) || 82;
  const logStore = useLogStore();
  const stem = ((question.searchText && question.searchText.stem) || question.title || "").toString();
  const label = shortStem(question);
  const res = ysBankMatch(question, items);
  const best = res.score.toFixed(0);
  if (res.hit && res.score >= threshold) {
    const values = ysBankValues(res.hit, question);
    if (values.length) {
      const pct = res.score.toFixed(0);
      // 同时展示文稿原始答案（如 ABCD）与展开后的选项文本，避免多选答案被误读
      const rawBrief = String(res.hit.answer || "").replace(/\s+/g, " ").slice(0, 16);
      logStore.addLog(`【思考结果】${label} → 按题干命中文稿第 ${res.hit.id} 题（题干匹配度 ${pct}%，不受题号/选项顺序影响）→ 思考结果 ${rawBrief} → ${values.join(" / ")}`, "success");
      if (question) {
        question.aiVotes = [{ provider: "思考结果", text: values.join(" / "), brief: `#${res.hit.id}·${pct}%${rawBrief ? "·" + rawBrief : ""}`, ok: true, error: "", agree: true }];
        question.aiDiff = false;
        question.aiStage = `文稿命中 #${res.hit.id}`;
      }
      return {
        success: true,
        data: { items: [{ stem, answer: { kind: "single", values } }] },
        error: null,
        meta: { credit_remaining: `文稿·第${res.hit.id}题·${pct}%` }
      };
    }
  }
  const fallback = ysBankToggle(configStore, "文稿未命中回落AI", true);
  logStore.addLog(`【思考结果】${label} → 未命中（最高 ${best}% < 阈值 ${threshold}%）${fallback ? "，继续查找" : "，已跳过"}`, "warning");
  if (question) {
    question.aiVotes = [{ provider: "思考结果", text: "未命中", brief: `最高${best}%`, ok: false, error: `低于阈值${threshold}%`, agree: false }];
    question.aiDiff = false;
    question.aiStage = "文稿未命中";
  }
  return fallback ? null : apiError(`文稿中未找到该题答案（最高匹配 ${best}%，阈值 ${threshold}%）`);
};


/* ================= 运行模式 + 设置项整理 =================
 * 四选一运行模式（严格互斥）：
 *   video  刷视频         —— 只完成视频/音频类任务点，跳过所有题目
 *   answer 答题           —— 只答题，遇到视频任务点直接跳到本节测验
 *   both   答题与刷视频   —— 视频任务点与章节题目都正常处理
 *   scan   扫题           —— 不答题、不提交，只收集题目（含已做过的正确答案）
 * 底层 params 下标被逻辑硬编码引用（params[0] = 冷却秒数、params[1] = 正确率），不删除任何旧项；
 * 用四个 boolean 开关做单选，保证同一时刻只有一个为 true。
 */
const ysSettingValue = (configStore, name) => {
  const p = (configStore && configStore.otherParams && configStore.otherParams.params || []).find((x) => x && x.name === name);
  return p ? p.value : undefined;
};
const YS_MODE_VIDEO = "只刷视频，不答题";
const YS_MODE_ANSWER = "答题模式";
const YS_MODE_BOTH = "答题与刷视频";
const YS_MODE_SCAN = "扫题模式";
const YS_MODE_KEYS = [YS_MODE_VIDEO, YS_MODE_ANSWER, YS_MODE_BOTH, YS_MODE_SCAN];
const YS_MODE_BY_VALUE = { video: YS_MODE_VIDEO, answer: YS_MODE_ANSWER, both: YS_MODE_BOTH, scan: YS_MODE_SCAN };

// 当前运行模式
const ysRunMode = (configStore) => {
  if (ysSettingValue(configStore, YS_MODE_SCAN) === true) return "scan";
  if (ysSettingValue(configStore, YS_MODE_VIDEO) === true) return "video";
  if (ysSettingValue(configStore, YS_MODE_BOTH) === true) return "both";
  return "answer";
};
// 视频 / 扫题模式不答题；答题 / 答题与刷视频模式都答题
const ysShouldSkipAnswer = (configStore) => {
  const m = ysRunMode(configStore);
  return m === "video" || m === "scan";
};
// 仅答题模式：遇到视频任务点时直接切到本节测验
const ysAnswerOnly = (configStore) => ysRunMode(configStore) === "answer";
const ysShouldScan = (configStore) => ysRunMode(configStore) === "scan";
const ysScanOnly = (configStore) => ysRunMode(configStore) === "scan";

// 统一冷却秒数：读取「切换、答题间隔，单位秒」这一项（界面显示为「冷却秒数」）
const ysCooldownSeconds = (configStore, fallback) => {
  try {
    const params = configStore && configStore.otherParams && configStore.otherParams.params || [];
    const p = params.find((x) => x && x.name === "切换、答题间隔，单位秒") || params[0];
    const v = Number(p && p.value);
    return Number.isFinite(v) && v > 0 ? v : fallback;
  } catch (e) {
    return fallback;
  }
};

// 显式选择某个模式：只让目标为 true，其余全部关掉（幂等）
const ysSelectMode = (configStore, which) => {
  try {
    const params = configStore.otherParams.params || [];
    const set = (name, v) => {
      const p = params.find((x) => x && x.name === name);
      if (p && p.value !== v) p.value = v;
    };
    YS_MODE_KEYS.forEach((n) => set(n, n === which));
  } catch (e) {}
};

// 兜底归一：零个或重复勾选时收敛为唯一模式
const ysNormalizeSettings = (configStore) => {
  try {
    const on = YS_MODE_KEYS.filter((n) => ysSettingValue(configStore, n) === true);
    if (on.length === 1) return;
    ysSelectMode(configStore, YS_MODE_BY_VALUE[ysRunMode(configStore)] || YS_MODE_BOTH);
  } catch (e) {}
};

// 高级项分组（不再用「显示高级设置」开关折叠，直接按模式显示）
const YS_ADVANCED_SETTINGS = [
  "答案相似度超过多少选择"
];

// 界面不再提供的旧参数（底层保留，兼容旧配置与索引引用）
const YS_HIDDEN_SETTINGS = [
  "启用课程题目扫描",
  "正确率达到多少自动提交",
  "显示高级设置",
  "三AI交叉校验",
  "文稿未命中回落AI",
  "文稿题干匹配阈值"
];

// 分组
const YS_SECTIONS = [
  { key: "mode", title: "运行模式（四选一）" },
  { key: "source", title: "答案来源" },
  { key: "page", title: "视频与页面" },
  { key: "scan", title: "题目扫描" },
  { key: "adv", title: "高级设置" }
];
const ysSettingSection = (name) => {
  if (YS_MODE_KEYS.indexOf(name) >= 0) return "mode";
  if (["启用文稿答案模式", "切换、答题间隔，单位秒"].indexOf(name) >= 0) return "source";
  if (["视频自动二倍速", "解除鼠标移出暂停", "是否自动下一章节", "视频弹题自动处理", "章节作业自动提交", "是否自动切换"].indexOf(name) >= 0) return "page";
  if (name === "启用课程题目扫描") return "scan";
  if (YS_ADVANCED_SETTINGS.indexOf(name) >= 0) return "adv";
  return "page";
};
const ysSectionTitle = (key) => {
  const s = YS_SECTIONS.find((x) => x.key === key);
  return s ? s.title : "";
};

// 把可见参数按块排序，并在每块第一个元素前插入分组标题伪项（__divider）
const ysBuildRows = (params, configStore) => {
  const visible = (params || []).filter((p) => ysSettingVisible(p.name, configStore));
  visible.sort((a, b) => {
    const ai = YS_SECTIONS.findIndex((s) => s.key === ysSettingSection(a.name));
    const bi = YS_SECTIONS.findIndex((s) => s.key === ysSettingSection(b.name));
    return ai - bi;
  });
  const rows = [];
  let lastSection = null;
  visible.forEach((p) => {
    const sec = ysSettingSection(p.name);
    if (sec !== lastSection) {
      rows.push({ __divider: ysSectionTitle(sec) });
      lastSection = sec;
    }
    rows.push(p);
  });
  return rows;
};

// 某个设置项在设置页是否显示：答题类只给答题相关模式看，视频类只给含视频的模式看
const ysSettingVisible = (name, configStore) => {
  if (YS_MODE_KEYS.indexOf(name) >= 0) return true;
  if (YS_HIDDEN_SETTINGS.indexOf(name) >= 0) return false;
  const mode = ysRunMode(configStore);
  const answering = mode === "answer" || mode === "both";
  const withVideo = mode === "video" || mode === "both";
  if (name === "章节作业自动提交" || name === "是否自动切换") return answering;
  if (name === "是否自动下一章节") return true;
  if (name === "视频弹题自动处理" || name === "视频自动二倍速" || name === "解除鼠标移出暂停") return withVideo;
  if (["启用文稿答案模式", "切换、答题间隔，单位秒", "答案相似度超过多少选择"].indexOf(name) >= 0) return answering;
  return true;
};

/* =====================================================================
 * 课程题目扫描核心逻辑（纯函数，无 DOM / GM 依赖，可单测）
 * 用途：把探测到的题目归一化、去重、导出为 JSON / TXT。
 * 注入到油猴脚本 IIFE 内后，配合脚本侧的 DOM 探测与下载即可使用。
 * ===================================================================== */

const YS_SCAN_KEY = "ys_scan_pool_v1";
const YS_SCAN_LEGACY_KEY = "cx_course_scan_v1";

// 题型归一化：页面 type -> 文稿库题型中文
const ysScanTypeLabel = (type) => {
  const t = String(type == null ? "" : type);
  if (["0", "1", "single", "radio", "单选"].includes(t)) return "单选";
  if (["2", "multiple", "checkbox", "多选"].includes(t)) return "多选";
  if (["3", "judge", "truefalse", "判断"].includes(t)) return "判断";
  if (["4", "blank", "填空"].includes(t)) return "填空";
  if (["6", "essay", "简答", "问答"].includes(t)) return "简答";
  return t || "单选";
};

// 题干归一化：用于去重与匹配。剥离空白、标点、题号前缀、常见 HTML 残留
const ysScanNormStem = (stem) => {
  let s = String(stem == null ? "" : stem);
  try { s = ysStripHtml(s); } catch (e) {}
  s = ysFull2Half(s);
  s = s.replace(/^\s*(?:第?\s*\d+\s*[题、.．]|[（(]\s*\d+\s*[)）]|[A-Da-d][.．、])\s*/, "");
  s = s.replace(/[\s\u00a0]+/g, "");
  s = s.replace(/[,.，。、：:；;？?！!'"'"'"'「」『』【】\[\]()（）<>《》]/g, "");
  return s.toLowerCase();
};

// 去重键：题型 + 归一化题干（选项顺序不影响）
const ysScanDedupeKey = (q) => ysScanTypeLabel(q.type) + "|" + ysScanNormStem(q.stem);

// 把探测到的原始题目规范成统一结构
const ysScanNormalizeQuestion = (raw) => {
  if (!raw) return null;
  const stem = String(raw.stem == null ? "" : raw.stem).trim();
  if (!stem) return null;
  const options = (raw.options || []).map((o) => String(o == null ? "" : o).trim()).filter(Boolean);
  const answer = (raw.answer || []).map((a) => String(a == null ? "" : a).trim()).filter(Boolean);
  const correctOptions = Array.isArray(raw.correctOptions)
    ? raw.correctOptions.map((x) => String(x || "").trim().toUpperCase()).filter((x) => /^[A-Z]$/.test(x))
    : [];
  const item = {
    stem,
    options,
    answer,
    correctOptions,
    type: ysScanTypeLabel(raw.type),
    source: String(raw.source || ""),   // 来源：页面地址（仅内部保留，不随导出输出）
    chapter: String(raw.chapter || ""), // 所属章节
    no: raw.no != null ? raw.no : undefined
  };
  if (typeof raw.wrong === "boolean") item.wrong = raw.wrong;
  return item;
};

// 合并进扫描池（按 dedupeKey 去重；结果页带完整选项/正确答案/对错状态时以结果页为准）
const ysScanMerge = (pool, incoming) => {
  const items = Array.isArray(pool) ? pool.slice() : [];
  const idx = new Map();
  items.forEach((q, i) => idx.set(ysScanDedupeKey(q), i));
  let added = 0, updated = 0;
  (incoming || []).forEach((raw) => {
    const q = ysScanNormalizeQuestion(raw);
    if (!q) return;
    const key = ysScanDedupeKey(q);
    if (idx.has(key)) {
      const prev = items[idx.get(key)];
      let dirty = false;
      if (q.options.length && (!prev.options || q.options.length > prev.options.length)) { prev.options = q.options; dirty = true; }
      if (q.answer.length && prev.answer.join("|") !== q.answer.join("|")) { prev.answer = q.answer; dirty = true; }
      if (q.correctOptions.length && (prev.correctOptions || []).join(",") !== q.correctOptions.join(",")) { prev.correctOptions = q.correctOptions; dirty = true; }
      if (typeof q.wrong === "boolean" && prev.wrong !== q.wrong) { prev.wrong = q.wrong; dirty = true; }
      if (!prev.chapter && q.chapter) { prev.chapter = q.chapter; dirty = true; }
      if (!prev.source && q.source) { prev.source = q.source; dirty = true; }
      if (dirty) updated++;
    } else {
      idx.set(key, items.length);
      items.push(q);
      added++;
    }
  });
  return { items, added, updated };
};

// 导出为《思考结果库 v1》格式（答案留空题目会被脚本跳过，故未作答题目以占位提示，
// 并统一写成单选字母占位，用户/AI 填答案后即可被文稿库解析）
const ysScanToBankText = (items, opts) => {
  const o = opts || {};
  const courseName = String(o.courseName || "课程题目");
  const lines = ["===ANSWER_BANK v1==="];
  (items || []).forEach((q, i) => {
    const ans = (q.answer || []).join(",");
    lines.push("[" + (i + 1) + "]");
    lines.push("题型: " + ysScanTypeLabel(q.type));
    lines.push("题干: " + String(q.stem).replace(/\r?\n/g, " "));
    if ((q.options || []).length) {
      const correct = typeof ysScanCorrectLetters === "function" ? ysScanCorrectLetters(q) : [];
      lines.push("选项: " + q.options.map((t, j) => {
        const L = String.fromCharCode(65 + j);
        return L + ". " + t + (correct.indexOf(L) >= 0 ? " ✓" : "");
      }).join(" | "));
    }
    // 有答案写答案；无答案写待定提示（文稿库会解析为无效项并在预览里提示）
    lines.push("答案: " + (ans || o.answerPlaceholder || "待填写"));
    if (q.chapter) lines.push("来源: " + q.chapter);
  });
  lines.push("===END===");
  return lines.join("\n");
};

// 导出为 JSON（完整结构化数据，只保留章节名，不带页面 URL）
const ysScanToJSON = (items, meta) => ({
  format: "ys-course-scan-v1",
  exportedAt: new Date().toISOString(),
  course: meta && meta.courseName ? String(meta.courseName) : "",
  count: (items || []).length,
  questions: (items || []).map((q, i) => {
    const out = {
      id: i + 1,
      type: ysScanTypeLabel(q.type),
      stem: q.stem,
      options: q.options || [],
      answer: q.answer || [],
      correctOptions: typeof ysScanCorrectLetters === "function" ? ysScanCorrectLetters(q) : [],
      chapter: q.chapter || ""
    };
    if (typeof q.wrong === "boolean") out.wrong = q.wrong;
    return out;
  })
});

// 统计信息
const ysScanStats = (items) => {
  const byType = {};
  let withAnswer = 0;
  (items || []).forEach((q) => {
    const t = ysScanTypeLabel(q.type);
    byType[t] = (byType[t] || 0) + 1;
    if (q.answer && q.answer.length) withAnswer++;
  });
  return { total: (items || []).length, withAnswer, byType };
};
/* =====================================================================
 * 课程题目扫描：脚本侧适配器
 * 依赖同作用域内的：扫描纯函数、decrypt()、_GM_getValue /
 * _GM_setValue / _GM_xmlhttpRequest / _GM_getResourceText、useLogStore、
 * ysBankState 等。被动收集 + 主动遍历 + 导出下载 + 弹窗 + 菜单。
 * ===================================================================== */

const YS_SCAN_META_KEY = "ys_scan_meta_v1";
const YS_SCAN_META_LEGACY_KEY = "cx_course_scan_meta_v1";

// ---------- 存储层 ----------
const ysScanRead = () => {
  let raw = "";
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : (typeof GM_getValue === "function" ? GM_getValue : null);
    raw = String((getter ? getter(YS_SCAN_KEY, "") : "") || "");
    if (!raw && getter) raw = String(getter(YS_SCAN_LEGACY_KEY, "") || "");
  } catch (e) { raw = ""; }
  if (!raw) {
    try { raw = localStorage.getItem(YS_SCAN_KEY) || localStorage.getItem("cx_course_scan_v1") || ""; } catch (e) {}
  }
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
};
const ysScanWrite = (items) => {
  const raw = JSON.stringify(items || []);
  try {
    const setter = typeof _GM_setValue === "function" ? _GM_setValue : (typeof GM_setValue === "function" ? GM_setValue : null);
    if (setter) setter(YS_SCAN_KEY, raw);
    else localStorage.setItem(YS_SCAN_KEY, raw);
  } catch (e) {
    try { localStorage.setItem(YS_SCAN_KEY, raw); } catch (e2) {}
  }
};
const ysScanReadMeta = () => {
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : GM_getValue;
    let raw = String((getter ? getter(YS_SCAN_META_KEY, "{}") : "{}") || "{}");
    if ((!raw || raw === "{}") && getter) raw = String(getter(YS_SCAN_META_LEGACY_KEY, "{}") || "{}");
    return JSON.parse(raw);
  } catch (e) { return {}; }
};
const ysScanWriteMeta = (meta) => {
  try {
    const setter = typeof _GM_setValue === "function" ? _GM_setValue : GM_setValue;
    if (setter) setter(YS_SCAN_META_KEY, JSON.stringify(meta || {}));
  } catch (e) {}
};
const ysScanClearAll = () => { ysScanWrite([]); ysScanWriteMeta({}); };

// ---------- 开关：是否启用扫描（读取实时配置，兼容 iframe） ----------
// 由三选一运行模式决定：只有"扫题模式"才收集/扫描，其余模式一律不收集。
const ysScanEnabled = (force) => {
  if (force === true) return true;
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : GM_getValue;
    let raw = getter ? getter("ys_config_v1", "") : "";
    if (!raw && getter) raw = getter("config", "");
    const cfg = typeof raw === "string" && raw ? JSON.parse(raw) : null;
    const params = cfg && cfg.otherParams && cfg.otherParams.params;
    if (Array.isArray(params)) {
      const stub = { otherParams: { params } };
      if (typeof ysShouldScan === "function") return ysShouldScan(stub);
      const scan = params.find((p) => p && p.name === "扫题模式");
      return scan ? scan.value === true : false;
    }
  } catch (e) {}
  return false;
};

const ysScanLog = (msg, type) => {
  try { useLogStore().addLog("[优学·扫描] " + msg, type || "primary"); } catch (e) { console.log("[优学·扫描]", msg); }
};

// ==================== 通知模块（系统通知 + 页面浮层 + 声音，跨平台 Win/macOS）====================
// ==================== 全局静音开关（默认静音，任何通知都不发）====================
// 用户要求"不管怎么样都不要通知"。静音时：系统通知/声音/页面弹窗/验证码提醒 全部关闭。
const YS_NOTIFY_MUTE_KEY = "ys_notify_muted";
const YS_NOTIFY_MUTE_LEGACY_KEY = "cx_notify_muted";
const ysNotifyMuted = () => {
  try {
    const getter = typeof _GM_getValue === "function" ? _GM_getValue : (typeof GM_getValue === "function" ? GM_getValue : null);
    if (!getter) return false;
    const v = getter(YS_NOTIFY_MUTE_KEY, getter(YS_NOTIFY_MUTE_LEGACY_KEY, false));  // 默认开启提醒
    return v === true;         // true = 已关闭提醒
  } catch (e) { return false; }
};
const ysNotifySetMuted = (muted) => {
  try {
    const setter = typeof _GM_setValue === "function" ? _GM_setValue : (typeof GM_setValue === "function" ? GM_setValue : null);
    if (setter) setter(YS_NOTIFY_MUTE_KEY, !!muted);
    else localStorage.setItem(YS_NOTIFY_MUTE_KEY, muted ? "1" : "0");
  } catch (e) {}
};

// 三条渠道互相独立，任一失败不影响其它：
//  1) GM_notification / Notification API → 操作系统通知中心（Win 操作中心 / macOS 通知中心）
//  2) 页面右上角醒目浮层 → 浏览器内可见
//  3) Web Audio 生成"叮"声 → 无需音频文件，跨平台
const ysNotifySound = () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine";
    o.frequency.setValueAtTime(880, ctx.currentTime);
    o.frequency.setValueAtTime(1174, ctx.currentTime + 0.12);  // 两声"叮咚"
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    o.start(ctx.currentTime);
    o.stop(ctx.currentTime + 0.42);
    setTimeout(() => { try { ctx.close(); } catch (e) {} }, 700);
  } catch (e) {}
};
const ysNotifyOverlay = (title, msg) => {
  try {
    let box = document.getElementById("ys-notify-overlay");
    if (!box) {
      box = document.createElement("div");
      box.id = "ys-notify-overlay";
      box.style.cssText = "position:fixed;top:18px;right:18px;z-index:2147483647;max-width:340px;" +
        "background:#fffdf8;border:1px solid rgba(180,83,9,.22);border-left:4px solid #d97706;border-radius:14px;" +
        "padding:14px 18px;box-shadow:0 22px 48px -16px rgba(40,25,0,.32);font:14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#333";
      document.body.appendChild(box);
    }
    box.innerHTML = '<div style="font-weight:650;font-size:14px;margin-bottom:4px;color:#7a4a0c">' + title + '</div>' +
      '<div style="color:#555">' + msg + '</div>' +
      '<div style="margin-top:8px;text-align:right"><button id="ys-notify-close" style="border:none;background:#b45309;color:#fff;border-radius:8px;padding:5px 14px;cursor:pointer;font-size:12px">知道了</button></div>';
    const btn = box.querySelector("#ys-notify-close");
    if (btn) btn.onclick = () => { try { box.remove(); } catch (e) {} };
  } catch (e) {}
};
const ysNotifySystem = (title, msg) => {
  // 拿到真实的浏览器窗口（油猴沙箱里的 Notification 可能是包装过的，用 unsafeWindow 更可靠）
  const W = (typeof _unsafeWindow !== "undefined" && _unsafeWindow) ? _unsafeWindow : window;
  const diag = [];
  const channels = [];

  // 路线 1：GM_notification（油猴标准 API）——注意：即使它成功也【不 return】，
  // 因为有的浏览器里它只是静默调用、并不真正弹窗；必须继续走路线 2 申请系统通知权限。
  try {
    if (typeof GM_notification === "function") {
      let ok = false;
      try { GM_notification({ text: msg, title: title, timeout: 15000, silent: false }); ok = true; }
      catch (e) { try { GM_notification(msg, title); ok = true; } catch (e2) {} }
      diag.push(ok ? "GM:已调用" : "GM:调用失败");
      if (ok) channels.push("GM_notification");
    } else diag.push("GM:不可用(检查@grant)");
  } catch (e) { diag.push("GM:异常"); }

  // 路线 2：浏览器 Notification API（真正弹系统通知中心，必须申请到权限）
  let notifPromise = Promise.resolve();
  try {
    const N = W.Notification;
    if (!N) { diag.push("Notification:不支持"); }
    else {
      const fire = () => { try { new N(title, { body: msg, requireInteraction: true }); return true; } catch (e) { return false; } };
      if (N.permission === "granted") {
        if (fire()) { diag.push("Notification:已发送"); channels.push("Notification"); }
        else diag.push("Notification:发送失败");
      } else if (N.permission === "default") {
        diag.push("Notification:正在申请权限");
        // 必须在用户手势的同步调用栈里申请；授权成功后立刻补发这条通知
        notifPromise = Promise.resolve(N.requestPermission()).then((perm) => {
          if (perm === "granted") {
            const sent = fire();
            diag.push("Notification:授权granted" + (sent ? "·已补发" : "·补发失败"));
            if (sent) channels.push("Notification(授权后补发)");
          } else diag.push("Notification:权限=" + perm);
        }).catch(() => diag.push("Notification:申请异常"));
      } else diag.push("Notification:被拒绝(去浏览器设置开启)");
    }
  } catch (e) { diag.push("Notification:异常"); }

  return notifPromise.then(() => ({ ch: channels.join("+"), diag: diag.join(" / ") }));
};
// 统一入口：三条渠道全发（静音时直接返回，什么都不做）
const ysNotify = (title, msg, force) => {
  if (ysNotifyMuted() && force !== true) return;   // 已关闭提醒时不发送；测试卡片传入 force 可强制发送
  ysNotifyOverlay(title, msg);
  ysNotifySound();
  try {
    Promise.resolve(ysNotifySystem(title, msg)).then((res) => {
      const ch = res && res.ch;
      ysScanLog("通知结果：" + title + (ch ? "（系统通知：" + ch + "）" : "（系统通知未发出）") + "｜诊断:" + ((res && res.diag) || "-"), "warning");
    });
  } catch (e) { ysScanLog("通知异常：" + e, "danger"); }
};
// 申请浏览器通知权限（尽量在顶层窗口的用户手势里做，避免 iframe 限制）
const ysAskNotifyPermission = () => {
  try {
    const N = (typeof window !== "undefined" && window.Notification) || (typeof Notification !== "undefined" && Notification);
    if (N && N.permission === "default") { const p = N.requestPermission(); if (p && p.catch) p.catch(() => {}); }
  } catch (e) {}
};
// 测试通知：静音时只打日志说明状态，不发任何通知
const ysNotifyTest = (force) => {
  if (ysNotifyMuted() && force !== true) {
    ysScanLog("提醒当前已关闭，可在菜单卡片里点「提醒测试」强制发送", "warning");
    return;
  }
  ysAskNotifyPermission();
  ysNotify("通知测试", "这是一条测试提醒：如果浮层、提示音和系统通知都出现，说明提醒链路正常。", true);
};
// 切换静音开关（按钮/菜单用）
const ysNotifyToggleMute = () => {
  const muted = !ysNotifyMuted();
  ysNotifySetMuted(muted);
  if (muted) {
    // 关掉瞬间：清掉可能残留的浮层
    try { const box = document.getElementById("ys-notify-overlay"); if (box) box.remove(); } catch (e) {}
    ysScanLog("已关闭全部通知（系统通知/声音/弹窗/验证码提醒都不会再出现）", "warning");
  } else {
    ysScanLog("已恢复通知", "success");
  }
};

// ---------- 验证码 / 登录失效自动检测 ----------
let ysCaptchaNotified = false;   // 去重：一次验证码只通知一次
let ysCaptchaClearTicks = 0;
const ysCaptchaDetected = () => {
  try {
    const url = location.href || "";
    if (/passport2?\.chaoxing\.com|chaoxing\.com\/login|\/login\?/i.test(url)) return true;
    // 页面内验证码相关元素
    const sels = ["#identifyCodeRandom", ".identifyCode", "[class*=verifyCode]", "[class*=captcha]", "img[src*=verify]", "img[src*=code]"];
    for (const s of sels) { try { if (document.querySelector(s)) return true; } catch (e) {} }
    // 明确含"验证码"文案
    if (/请输入验证码|验证码错误|滑动验证/.test((document.body && document.body.innerText || "").slice(0, 3000))) return true;
  } catch (e) {}
  return false;
};
try {
  setInterval(() => {
    try {
      if (ysNotifyMuted()) return;   // 静音时不检测、不通知
      if (ysCaptchaDetected()) {
        ysCaptchaClearTicks = 0;
        if (!ysCaptchaNotified) {
          ysCaptchaNotified = true;
          ysNotify("学习通需要验证码", "检测到登录失效或验证码，请到浏览器处理，否则自动扫题会暂停。");
        }
      } else {
        // 连续多次正常才复位（避免验证码页面瞬间抖动导致重复通知）
        if (++ysCaptchaClearTicks >= 5) ysCaptchaNotified = false;
      }
    } catch (e) {}
  }, 3000);
} catch (e) {}

// ---------- 从 DOM document 里解析题目（复用脚本已有的文本提取与防复制字体 decrypt）----------
const ysScanStripLabel = (s) => String(s == null ? "" : s).replace(/^\s*[A-Za-z]\s*[.、．:：)）]\s*/, "").replace(/\s+/g, " ").trim();
const ysScanJudgeCat = (text) => {
  const t = String(text == null ? "" : text).trim();
  if (/^(对|正确|√|T|true)$/i.test(t)) return "right";
  if (/^(错|错误|×|F|false)$/i.test(t)) return "wrong";
  return "";
};
const ysScanExtractAnswer = (el, doc, options) => {
  const out = [];
  const push = (v) => {
    const t = ysScanStripLabel(v);
    if (t && out.indexOf(t) < 0) out.push(t);
  };
  const plainOptions = (options || []).map((o) => ysScanStripLabel(o)).filter(Boolean);
  const mapLetters = (raw) => {
    const t = String(raw == null ? "" : raw).trim();
    if (!t || /[\u4e00-\u9fa5]/.test(t)) return [];
    const cleaned = t.replace(/[\s,，、.．;；:：()（）\[\]【】]+/g, "");
    if (!/^[A-Za-z]+$/.test(cleaned)) return [];
    const idxs = cleaned.toUpperCase().split("").map((ch) => ch.charCodeAt(0) - 65);
    if (idxs.some((i) => i < 0 || i >= plainOptions.length)) return [];
    return idxs.map((i) => plainOptions[i]).filter(Boolean);
  };
  const fromText = (raw) => {
    const t = String(raw == null ? "" : raw).replace(/^\s*[:：]\s*/, "").replace(/[;；]+$/, "").trim();
    if (!t) return [];
    const letters = mapLetters(t);
    if (letters.length) return letters;
    const judgeCat = ysScanJudgeCat(t);
    if (judgeCat) {
      const hit = plainOptions.find((o) => ysScanJudgeCat(o) === judgeCat);
      return [hit || ysScanStripLabel(t)];
    }
    const parts = t.split(/[;；\n\r]+/).map((x) => x.trim()).filter(Boolean);
    if (parts.length > 1) return parts.map((p) => ysScanStripLabel(p)).filter(Boolean);
    return [ysScanStripLabel(t)].filter(Boolean);
  };
  const mapHiddenToOptions = (text) => {
    const raw = String(text == null ? "" : text).replace(/^\s*[:：]\s*/, "").trim();
    if (!raw) return [];
    const parts = raw.split(/[;；]+/).map((x) => ysScanStripLabel(x)).filter(Boolean);
    const result = [];
    parts.forEach((hp) => {
      const letter = mapLetters(hp);
      if (letter.length) { letter.forEach((v) => { if (result.indexOf(v) < 0) result.push(v); }); return; }
      const hit = plainOptions.find((o) => o === hp || (hp.length > 1 && (o.indexOf(hp) >= 0 || hp.indexOf(o) >= 0)));
      const val = hit || hp;
      if (val && result.indexOf(val) < 0) result.push(val);
    });
    return result;
  };
  try {
    // 1) 已做过的结果页：官方正确答案区（.rightAnswerContent 等）
    const rightEl = el.querySelector(".rightAnswerContent, .rightAnswer, .right_answer, .correctAnswer, [class*='rightAnswerContent']");
    if (rightEl) {
      const fromRight = fromText(rightEl.textContent || "");
      // 紧随其后的隐藏文本通常是完整答案文本（.element-invisible-hidden.colorGreen）
      const hiddenEl = el.querySelector(".element-invisible-hidden.colorGreen, .colorGreen .element-invisible-hidden") || el.querySelector(".element-invisible-hidden, .element-invisible, [class*='element-invisible']");
      if (hiddenEl) {
        const mapped = mapHiddenToOptions(hiddenEl.textContent || "");
        if (mapped.length) {
          // 多选题的隐藏文本可能只写了第一个选项，这时以 rightAnswerContent 的多字母答案为准
          if (fromRight.length > mapped.length) return fromRight;
          return mapped;
        }
      }
      if (fromRight.length) return fromRight;
    }
    // 2) 选项节点上带正确标记（rightAns / correct 等类名）
    const optNodes = Array.from(el.querySelectorAll(".answerBg, [class*='before-after'], .option, .mark_letter li"));
    const hasRightClass = (node) => {
      if (!node) return false;
      const rawCls = node.className && node.className.baseVal !== undefined ? node.className.baseVal : node.className || "";
      return String(rawCls).split(/\s+/).some((t) => /^right[-_]?ans/i.test(t) || /^right[-_]?answer/i.test(t) || /^correct([-_]?answer)?$/i.test(t));
    };
    const isMarked = (node) => {
      if (hasRightClass(node)) return true;
      try {
        if (node.getAttribute && (node.getAttribute("data-right") === "true" || node.getAttribute("data-correct") === "true" || node.getAttribute("data-answer") === "right")) return true;
      } catch (e) {}
      const marks = node.querySelectorAll ? Array.from(node.querySelectorAll("[class*='rightAns'], [class*='rightans'], [class*='right-ans'], [class*='right_answer'], .correct")) : [];
      return marks.some((m) => !/element-invisible/.test(String(m.className || "")));
    };
    optNodes.forEach((node) => {
      if (isMarked(node)) {
        const txt = ysScanStripLabel(extractRawTextFromElement(node));
        if (txt && out.indexOf(txt) < 0) out.push(txt);
      }
    });
    if (out.length) return out;
  } catch (e) {}
  return out;
};

const ysScanCorrectLetters = (q) => {
  if (!q) return [];
  if (Array.isArray(q.correctOptions) && q.correctOptions.length) return q.correctOptions.slice();
  const opts = q.options || [];
  const ans = (q.answer || []).map((a) => ysScanStripLabel(a)).filter(Boolean);
  const letters = [];
  opts.forEach((o, i) => {
    const plain = ysScanStripLabel(o);
    if (!plain) return;
    if (ans.some((a) => a === plain || a.includes(plain) || plain.includes(a))) letters.push(String.fromCharCode(65 + i));
  });
  return letters;
};

const ysScanParseDoc = (doc, meta) => {
  if (!doc) return [];
  const m = meta || {};
  const out = [];
  let nodes = [];
  try {
    nodes = Array.from(doc.querySelectorAll(".questionLi, .TiMu"));
  } catch (e) { return []; }
  nodes.forEach((el, idx) => {
    // 跳过"包含其它题目"的外层容器（如整卷预览里的 .TiMu 大壳，含几百个 .questionLi）
    try { if (el.querySelector && el.querySelector(".questionLi") && !el.classList.contains("questionLi")) return; } catch (e) {}
    let stem = "";
    try {
      const h3 = el.querySelector("h3");
      if (h3) {
        // 结果页/详情页：题干在 h3 > .qtContent 里，直接取它，避免把题号和（单选题）带进题干
        const qt = h3.querySelector(".qtContent");
        if (qt) {
          const qtText = extractRawTextFromElement(qt);
          if (qtText && String(qtText).trim()) stem = String(qtText).trim();
        }
      }
      if (h3 && !stem) {
        // 题干在 h3 里排除题号行(.qnoRow)之后的部分。
        const h3Clone = h3.cloneNode(true);
        const qnoRow = h3Clone.querySelector(".qnoRow");
        if (qnoRow) qnoRow.remove();
        let t = extractRawTextFromHtml(h3Clone.innerHTML, doc);
        t = String(t || "").replace(/^\s*标记\s*/, "").trim();
        stem = t;
        if (!stem) {
          const colorShallow = el.querySelector(".colorShallow");
          const titleHtml = h3.innerHTML || "";
          const part = colorShallow ? (titleHtml.split(colorShallow.outerHTML)[1] || "") : titleHtml;
          stem = extractRawTextFromHtml(part, doc);
        }
      }
      if (!stem) {
        const fontLabel = el.querySelector(".fontLabel");
        if (fontLabel) stem = extractRawTextFromHtml(fontLabel.innerHTML || "", doc);
      }
      if (!stem) {
        // 结果页/详情页：题干在 .mark_name .qtContent 或 .qtContent 里
        const qt = el.querySelector(".mark_name .qtContent, .qtContent, .Zy_TItl, .Cy_TItle");
        if (qt) stem = extractRawTextFromElement(qt);
      }
    } catch (e) {}
    if (!stem || !String(stem).trim()) return;
    const options = [];
    try {
      const optEls = Array.from(el.querySelectorAll(".answerBg, [class*='before-after'], .option, .mark_letter li"));
      optEls.forEach((oe) => {
        if (oe.closest && oe.closest(".mark_name")) return;
        const t = oe.querySelector(".answer_p, .fl.after, .node_detail");
        let txt = extractRawTextFromElement(t || oe);
        txt = ysScanStripLabel(txt);
        if (txt && options.indexOf(txt) < 0) options.push(txt);
      });
    } catch (e) {}
    let answer = [];
    try {
      if (typeof ysScanExtractAnswer === "function") answer = ysScanExtractAnswer(el, doc, options);
    } catch (e) {}
    let type = m.type || "";
    if (!type) {
      const cls = String((el && el.className) || "");
      const tagEl = el.querySelector("h3 .colorShallow, .colorShallow");
      const tagText = String((tagEl && tagEl.textContent) || "");
      const stemText = String(stem).trim();
      if (/多选|checkbox/i.test(cls) || /多选/.test(tagText) || /^\s*(?:[（(]?多选题?[)）]?|【多选】)/.test(stemText)) type = "2";
      else if (/判断|judge/i.test(cls) || /判断/.test(tagText) || /^\s*(?:[（(]?判断题?[)）]?|【判断】)/.test(stemText)) type = "3";
      else if (/填空/.test(tagText)) type = "4";
      else if (answer && answer.length > 1) type = "2";
      else type = "0";
    }
    let wrong = false;
    try {
      if (el.querySelector(".marking_cuo, .mark_cuo, [class*='marking_cuo'], [class*='mark_cuo']")) {
        wrong = true;
      } else {
        const stuEl = el.querySelector(".stuAnswerContent");
        const rightEl = el.querySelector(".rightAnswerContent");
        if (stuEl && rightEl) {
          const normAns = (s) => String(s || "").replace(/\s+/g, "").replace(/[,，、;；]/g, "").toLowerCase().split("").sort().join("");
          const a = normAns(stuEl.textContent || "");
          const b = normAns(rightEl.textContent || "");
          if (b && a !== b) wrong = true;
        }
      }
    } catch (e) {}
    const correctOptions = ysScanCorrectLetters({ options, answer });
    const item = {
      stem: String(stem).trim(),
      options,
      answer,
      correctOptions,
      type,
      chapter: m.chapter || "",
      source: m.source || (doc.location && doc.location.href) || "",
      no: idx + 1
    };
    // 只有带判分/答案区的结果页才写入 wrong 状态，普通题目页保持未判定
    if (el.querySelector(".marking_dui, .marking_cuo, .rightAnswerContent, .stuAnswerContent")) item.wrong = wrong;
    out.push(item);
  });
  return out;
};


// ---------- 被动收集：并入扫描池（去重）----------
const ysScanCollect = (questions, meta, force) => {
  if (!ysScanEnabled(force === true)) return { added: 0, updated: 0 };
  if (!Array.isArray(questions) || !questions.length) return { added: 0, updated: 0 };
  const m = meta || {};
  const raws = questions.map((q) => ({
    stem: (q.searchText && q.searchText.stem) || q.title || q.stem || "",
    options: (q.searchText && q.searchText.options) || q.optionsText || q.options || [],
    answer: q.answer || [],
    type: q.type,
    chapter: m.chapter || "",
    source: m.source || q.refer || (window.location && window.location.href) || "",
    no: q.no
  }));
  const res = ysScanMerge(ysScanRead(), raws);
  ysScanWrite(res.items);
  if (res.added > 0) {
    const meta = ysScanReadMeta();
    meta.lastCollect = Date.now();
    meta.total = res.items.length;
    ysScanWriteMeta(meta);
    ysScanLog("被动收集新增 " + res.added + " 题（累计 " + res.items.length + "）", "success");
  }
  return res;
};

// ---------- 当前章节标题（尽力提取，作为 chapter 标签）----------
const ysScanCurrentChapterName = () => {
  const sels = [".chapter_name", ".title h2", ".current_title", "#chapterName", ".position .current", "h1.title"];
  for (const sel of sels) {
    try {
      const el = document.querySelector(sel);
      if (el && el.textContent && el.textContent.trim()) return el.textContent.trim().slice(0, 80);
    } catch (e) {}
  }
  try {
    const t = document.title || "";
    if (t) return t.slice(0, 80);
  } catch (e) {}
  return "";
};

// ---------- 扫描当前页所有 iframe 里的题目 ----------
const ysScanCurrentPage = async (force) => {
  const chapter = ysScanCurrentChapterName();
  let totalAdded = 0;
  const frames = [];
  try {
    const collect = (d) => {
      if (!d) return;
      let ifr = [];
      try { ifr = Array.from(d.querySelectorAll("iframe")); } catch (e) {}
      ifr.forEach((f) => {
        try {
          const fd = f.contentDocument;
          if (fd && fd !== d) { frames.push(fd); collect(fd); }
        } catch (e) {}
      });
    };
    collect(document);
  } catch (e) {}
  // 顶层自身
  frames.unshift(document);
  for (const fd of frames) {
    try {
      let src = "";
      try { src = (fd.location && fd.location.href) || ""; } catch (e) {}
      if (!src || src === "about:blank") continue;
      // 只处理疑似题目/作业/测试的文档，避免抓到无关内容
      const hasQuestions = fd.querySelector && fd.querySelector(".questionLi, .TiMu");
      if (!hasQuestions) continue;
      try { if (typeof decrypt === "function") decrypt(fd); } catch (e) {}
      const found = ysScanParseDoc(fd, { chapter, source: src });
      if (found.length) {
        const res = ysScanCollect(found, { chapter, source: src }, force === true);
        totalAdded += res.added;
      }
    } catch (e) {}
  }
  return totalAdded;
};

// ---------- 整卷预览页：安全填充答案（只填答、不切题、不提交，分批避免卡死）----------
// 整卷预览几百题一次铺开，绝不能走 useChaoxingExam 的"边答边切下一题"（会卡死）。
// 这里复用 ChaoxingQuizPage 的解析+填充，但砍掉自动切题：parseHtml → getAnswer → fillQuestion。
const ysPreviewFillAnswers = async () => {
  if (/\/exam-ans\/|\/stuExamWeb\.html|\/exam\/|mooc2\/exam/.test(String(location.href || ""))) { try { useLogStore().addLog("考试栏目禁止自动作答，题库与思考结果功能不受限制", "warning"); } catch (e) {} return; }
  const log = (m, t) => ysScanLog(m, t);
  try {
    const configStore = useConfigStore();
    // 只有答题模式填答；刷视频/扫题模式跳过（与全局模式语义一致）
    try {
      if (typeof ysShouldSkipAnswer === "function" && ysShouldSkipAnswer(configStore)) {
        log("整卷预览：当前非答题模式，不自动填答（切到答题模式即可）", "primary");
        return;
      }
    } catch (e) {}
    log("整卷预览：开始解析题目并填充答案（只填答、不切题、不提交）", "primary");
    const handler = new ChaoxingQuizPage("ks");
    // 不调 init()——init 内有"每题思考5秒"逻辑，492题会阻塞几十分钟。
    // 这里手工解析：设好 addLog/addQuestion 后直接 parseHtml。
    try { const ls = useLogStore(); handler.addLog = (m, t) => ls.addLog(m, t); } catch (e) {}
    try { const qs2 = useQuestionStore(); handler.addQuestion = (q) => qs2.addQuestion(q); } catch (e) {}
    handler.parseHtml();
    const qs = handler.questions || [];
    if (!qs.length) { log("整卷预览：未解析到题目", "warning"); return; }
    // 逐题"思考"延迟：模拟真人看题作答节奏，避免一键秒填触发风控。
    // 间隔基准可配置（设置里的"文稿答题思考秒数"，默认1秒），整卷预览题多，上限压到1.5秒、带随机浮动。
    let thinkBase = 1000;
    try { thinkBase = ysCooldownSeconds(configStore, 1) * 1000 || 1000; } catch (e) {}
    thinkBase = Math.min(Math.max(thinkBase, 200), 1500);  // 限制 200~1500ms
    log("整卷预览：解析到 " + qs.length + " 题，开始逐题作答（每题约" + Math.round(thinkBase) + "ms 思考，模拟真人节奏）", "primary");
    let filled = 0;
    const BATCH = 20;
    for (let i = 0; i < qs.length; i++) {
      await new Promise((r) => setTimeout(r, Math.round(thinkBase)));
      try {
        const q = qs[i];
        if (!(q.answer && q.answer.length)) {
          const res = await getAnswer(q, { skipDelay: true });
          // getAnswer 返回 {success,data:{items:[{answer:{kind,values}}]}}，用 getAnswerValues 提取
          let vals = [];
          try {
            if (typeof getAnswerValues === "function") vals = getAnswerValues(res, q) || [];
            else if (res && res.data && res.data.items && res.data.items[0]) {
              const a = res.data.items[0].answer;
              vals = (a && a.values) || [];
            }
          } catch (e) {}
          q.answer = Array.isArray(vals) ? vals : [];
        }
        if (q.answer && q.answer.length) {
          const before = q.element && q.element.querySelectorAll(".check_answer,.check_answer_dx").length;
          handler.fillQuestion(q);
          const after = q.element && q.element.querySelectorAll(".check_answer,.check_answer_dx").length;
          if (after > before) filled++;  // 只统计真正点选上的
        }
      } catch (e) {}
      // 每 BATCH 题打进度，让用户知道在逐题作答、没卡住
      if ((i + 1) % BATCH === 0) log("整卷预览：已逐题作答 " + (i + 1) + "/" + qs.length + " 题（已填 " + filled + "）", "primary");
    }
    log("整卷预览：填充完成，共 " + qs.length + " 题，其中 " + filled + " 题已填入答案", "success");
  } catch (e) {
    log("整卷预览填充失败：" + e, "danger");
  }
};

// ---------- 主动遍历课程目录（尽力而为）----------
// 从学习通课程页左侧目录抓所有章节链接，逐个 fetch 内容页解析题目。
const ysScanCourse = async (force) => {
  if (!ysScanEnabled(force === true)) { ysScanLog("扫描未启用", "warning"); return; }
  const cfgMeta = ysScanReadMeta();
  if (cfgMeta.scanning) { ysScanLog("已有扫描任务在进行中", "warning"); return; }
  cfgMeta.scanning = true;
  ysScanWriteMeta(cfgMeta);

  const startUrl = window.location.href;
  const chapter = ysScanCurrentChapterName();
  ysScanWriteMeta(Object.assign(ysScanReadMeta(), { courseName: chapter, courseUrl: startUrl, startedAt: Date.now() }));
  ysScanLog("开始遍历当前课程目录，请保持页面打开", "primary");

  // 收集目录里的小节：学习通目录是 JS 渲染的 <span class=posCatalog_name onclick=getTeacherAjax(cid,zid,kid)>
  const hrefs = [];
  const seen = new Set();
  const curUrl = window.location.href;
  const cidM = curUrl.match(/courseId=(\d+)/) || curUrl.match(/courseid=(\d+)/);
  const zidM = curUrl.match(/clazzid=(\d+)/);
  const cid = cidM ? cidM[1] : "";
  const zid = zidM ? zidM[1] : "";
  const spanSels = [".posCatalog_name", "[class*=posCatalog_name]", ".chapter [onclick*=getTeacherAjax]"];
  spanSels.forEach((sel) => {
    let nodes = [];
    try { nodes = Array.from(document.querySelectorAll(sel)); } catch (e) {}
    nodes.forEach((sp) => {
      const oc = (sp.getAttribute && sp.getAttribute("onclick")) || "";
      const m = oc.match(/getTeacherAjax\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'/);
      let kid = null, c = cid, z = zid;
      if (m) { c = m[1]; z = m[2]; kid = m[3]; }
      else {
        const div = sp.closest && sp.closest("[id^='cur']");
        if (div) kid = (div.id || "").replace(/^cur/, "");
      }
      if (!kid) return;
      if (seen.has(kid)) return;
      seen.add(kid);
      const label = (sp.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
      const href = `https://mooc1.chaoxing.com/mycourse/studentstudy?chapterId=${kid}&courseId=${c}&clazzid=${z}&cpi=1&mooc2=1`;
      hrefs.push({ href, label });
    });
  });

  ysScanLog("目录中找到 " + hrefs.length + " 个小节，开始逐个探测", "primary");
  let added = 0, done = 0;
  for (const item of hrefs) {
    try {
      const html = await new Promise((resolve) => {
        if (typeof _GM_xmlhttpRequest !== "function") { resolve(null); return; }
        _GM_xmlhttpRequest({
          url: item.href, method: "GET", timeout: 15000,
          onload: (r) => resolve(r && r.responseText),
          onerror: () => resolve(null), ontimeout: () => resolve(null)
        });
      });
      if (!html) { done++; continue; }
      const dom = new DOMParser().parseFromString(html, "text/html");
      try { if (typeof decrypt === "function") decrypt(dom); } catch (e) {}
      // 抓该页 iframe 的 src，再请求内容（题目常在二级 iframe）
      const subSrcs = [];
      try {
        Array.from(dom.querySelectorAll("iframe")).forEach((f) => {
          const s = f.src || f.getAttribute("src") || "";
          if (s && s.indexOf("javascript") !== 0) subSrcs.push(s);
        });
      } catch (e) {}
      const sources = [{ doc: dom, src: item.href }];
      for (const s of subSrcs.slice(0, 6)) {
        const subHtml = await new Promise((resolve) => {
          if (typeof _GM_xmlhttpRequest !== "function") { resolve(null); return; }
          _GM_xmlhttpRequest({
            url: s, method: "GET", timeout: 12000,
            onload: (r) => resolve(r && r.responseText),
            onerror: () => resolve(null), ontimeout: () => resolve(null)
          });
        });
        if (subHtml) {
          const sd = new DOMParser().parseFromString(subHtml, "text/html");
          try { if (typeof decrypt === "function") decrypt(sd); } catch (e) {}
          sources.push({ doc: sd, src: s });
          // 再下钻一层：knowledge/cards 里的作业/测试 iframe（题目常在这里）
          let sub2 = [];
          try {
            Array.from(sd.querySelectorAll("iframe")).forEach((f2) => {
              const s2 = f2.src || f2.getAttribute("src") || "";
              if (s2 && s2.indexOf("javascript") !== 0 && /work|test|api|quiz|homework/i.test(s2)) sub2.push(s2);
            });
          } catch (e) {}
          for (const s2 of sub2.slice(0, 4)) {
            try {
              const h2 = await new Promise((resolve) => {
                if (typeof _GM_xmlhttpRequest !== "function") { resolve(null); return; }
                _GM_xmlhttpRequest({ url: s2, method: "GET", timeout: 12000,
                  onload: (r) => resolve(r && r.responseText), onerror: () => resolve(null), ontimeout: () => resolve(null) });
              });
              if (h2) {
                const d2 = new DOMParser().parseFromString(h2, "text/html");
                try { if (typeof decrypt === "function") decrypt(d2); } catch (e) {}
                sources.push({ doc: d2, src: s2 });
              }
            } catch (e) {}
          }
        }
      }
      let nodeAdded = 0;
      sources.forEach((srcObj) => {
        const found = ysScanParseDoc(srcObj.doc, { chapter: item.label || chapter, source: srcObj.src });
        if (found.length) {
          const res = ysScanCollect(found, { chapter: item.label || chapter, source: srcObj.src }, force === true);
          nodeAdded += res.added;
        }
      });
      added += nodeAdded;
      done++;
      if (done % 5 === 0) ysScanLog("已探测 " + done + "/" + hrefs.length + " 个节点，新增 " + added + " 题", "primary");
    } catch (e) {}
  }
  const meta2 = ysScanReadMeta();
  meta2.scanning = false;
  meta2.lastScan = Date.now();
  ysScanWriteMeta(meta2);
  ysScanLog("遍历完成：探测 " + done + " 个节点，新增 " + added + " 题，题库共 " + ysScanRead().length + " 题", "success");
  return added;
};

// ---------- 导出：JSON / TXT(文稿库) 下载 ----------
const ysScanDownload = (filename, text, mime) => {
  try {
    const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try { document.body.removeChild(a); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e) {}
    }, 1500);
    return true;
  } catch (e) {
    ysScanLog("下载失败：" + String(e), "danger");
    return false;
  }
};
const ysScanSafeName = (s) => String(s || "课程题目").replace(/[\\/:*?"<>|\s]+/g, "_").slice(0, 40) || "课程题目";
const ysScanExport = (fmt) => {
  const items = ysScanRead();
  if (!items.length) { ysScanLog("题库为空，先浏览课程收集题目或执行扫描", "warning"); return; }
  const meta = ysScanReadMeta();
  const stamp = new Date().toISOString().slice(0, 10);
  if (fmt === "json") {
    const text = JSON.stringify(ysScanToJSON(items, meta), null, 2);
    const ok = ysScanDownload("超星题库-" + ysScanSafeName(meta.courseName) + "-" + stamp + ".json", text, "application/json;charset=utf-8");
    if (ok) ysScanLog("已导出 JSON（" + items.length + " 题）", "success");
  } else {
    const text = ysScanToBankText(items, { courseName: meta.courseName });
    const ok = ysScanDownload("超星题库-" + ysScanSafeName(meta.courseName) + "-" + stamp + ".txt", text, "text/plain;charset=utf-8");
    if (ok) ysScanLog("已导出 TXT 文稿库（" + items.length + " 题，答案待填的可直接导入文稿库）", "success");
  }
};

// 复制题库时可选附带的填写提示词（题目存在空答案时使用）
const YS_SCAN_FILL_PROMPT = [
  "===== 填写提示词 =====",
  "下面是一份课程题目文稿（===ANSWER_BANK v1=== 格式），其中「答案: 待填写」的题目还没有答案。",
  "请逐题给出正确答案，并严格按以下要求输出：",
  "1. 保持原题号、题干、选项、来源等内容不变，只把「答案: 待填写」改成正确答案；已有答案的题目原样保留，用于核对。",
  "2. 选择题答案写选项文本（多选用英文逗号分隔，如：苹果,香蕉）；判断题写「对」或「错」；填空题按空的顺序写（多个空用 | 分隔）；简答题写要点。",
  "3. 不要输出解释，不要使用 markdown 代码块，只输出完整的 ===ANSWER_BANK v1=== 文稿正文。",
  "4. 同时请你进行深度思考、联网搜索，反复搜索并核查答案的正确性后再输出，力争全部正确。"
].join("\n");

// ---------- 复制文本（剪贴板 API 优先，失败回退 execCommand）----------
const ysCopyText = (text) => new Promise((resolve) => {
  const done = (ok) => resolve(!!ok);
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(String(text)).then(() => done(true), () => fallbackCopy());
      return;
    }
  } catch (e) {}
  fallbackCopy();
  function fallbackCopy() {
    try {
      const ta = document.createElement("textarea");
      ta.value = String(text);
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      done(ok);
    } catch (e) { done(false); }
  }
});

// ---------- 结果面板 ----------
const ysScanOpenPanel = () => {
  try {
    if (!document.body) return;
    let mask = document.querySelector(".ysscan-mask");
    if (mask && mask.getAttribute("data-ys-v") === "2") { mask.style.display = "flex"; ysScanRenderPanel(); return; }
    if (mask) mask.remove();
    const css = "/* ============ 优学·习通 · 弹层视觉（注入到页面，匹配影子根之外的对话框） ============ */\n.ysbank-mask,\n.ysscan-mask {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysbank-mask { z-index: 2147483600; }\n.ysscan-mask { z-index: 2147483601; }\n\n.ysbank-panel,\n.ysscan-panel {\n  display: flex;\n  flex-direction: column;\n  width: min(720px, 92vw);\n  max-height: 86vh;\n  overflow: hidden;\n  color: #13203a;\n  background: rgba(252, 253, 252, 0.96);\n  border: 1px solid rgba(255, 255, 255, 0.7);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysscan-panel { width: min(700px, 92vw); }\n.ysbank-panel *,\n.ysscan-panel * { box-sizing: border-box; }\n\n.ysbank-head,\n.ysscan-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 18px 22px 14px;\n  background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);\n  border-bottom: 1px solid rgba(18, 42, 84, 0.08);\n}\n.ysbank-title,\n.ysscan-title {\n  font-size: 16px;\n  font-weight: 650;\n  letter-spacing: 0.2px;\n  color: #13203a;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ysbank-title::before,\n.ysscan-title::before {\n  content: \"\";\n  width: 24px;\n  height: 24px;\n  flex: 0 0 24px;\n  border-radius: 8px;\n  background-color: #f2f2f2;\n  background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20312%20312%27%3E%3Cpath%20d%3D%27M86.9%20297.7L90.9%20295.1L115.4%20237.9L154.9%20153.3L205.5%2063.8L233%2019.9L235%2014.6L233.5%2011.2L229.8%2011L224.6%2014.3L146.4%2087.4L137%2095L130%2098.3L122.2%2099.9L109.1%20100.2L103.2%2099.2L98.3%2096.6L93%2091.6L88.7%2084.7L82.1%2061.2L79.9%2059.8L77.5%2060.8L77.2%2065.1L81.5%2083.3L85.5%2091.6L92.5%2099.7L99.2%20104.2L105.7%20106.1L128.4%20105.1L136.7%20102.2L147.1%2094.8L218.9%2028.7L197.9%2059L166.9%20107.9L152.7%20131.4L140.9%20154.3L112%20216.6L97.6%20252.1L83.5%20295.2L83.8%20297.2L86.9%20297.7Z%27%20fill%3D%27%230c0d10%27%2F%3E%3C%2Fsvg%3E\");\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: 84%;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysbank-sub,\n.ysscan-sub {\n  margin-top: 5px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysbank-x,\n.ysscan-x {\n  flex: 0 0 auto;\n  width: 30px;\n  height: 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-x:hover,\n.ysscan-x:hover { background: #eaf1fb; color: #13203a; }\n\n.ysbank-status {\n  margin: 12px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  max-height: 92px;\n  overflow: auto;\n}\n.ysbank-status.warn {\n  border-color: rgba(180, 83, 9, 0.22);\n  background: #fdf1e3;\n  color: #8a4a0f;\n}\n\n.ysbank-tabs {\n  display: inline-flex;\n  align-self: flex-start;\n  gap: 3px;\n  margin: 12px 22px 0;\n  padding: 3px;\n  border-radius: 11px;\n  background: #eff3fa;\n}\n.ysbank-tabs button {\n  border: 0;\n  background: transparent;\n  padding: 5px 14px;\n  border-radius: 8px;\n  color: #5d6f8a;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-tabs button.on {\n  background: #ffffff;\n  color: #1559b8;\n  font-weight: 650;\n  box-shadow: 0 1px 2px rgba(14, 34, 70, 0.08), 0 4px 10px -6px rgba(14, 34, 70, 0.2);\n}\n\n.ysbank-body {\n  flex: 1;\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  padding: 12px 22px 0;\n}\n.ysbank-edit > textarea,\n.ysbank-spec > textarea {\n  width: 100%;\n  flex: 1;\n  min-height: 210px;\n  resize: vertical;\n  padding: 12px 13px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 12px;\n  background: #fbfdff;\n  color: #1d2c26;\n  font: 12px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.ysbank-edit > textarea:focus,\n.ysbank-spec > textarea:focus {\n  border-color: rgba(32, 113, 224, 0.6);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.12);\n}\n.ysbank-preview {\n  margin-top: 10px;\n  max-height: 150px;\n  overflow: auto;\n  padding: 10px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #56655e;\n  font: 11px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n\n.ysbank-foot,\n.ysscan-foot {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 15px 22px 19px;\n}\n.ysbank-foot button,\n.ysscan-foot button {\n  padding: 7px 14px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 10px;\n  background: #ffffff;\n  color: #3b4a44;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;\n}\n.ysbank-foot button:hover,\n.ysscan-foot button:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  color: #1559b8;\n  background: #edf4ff;\n}\n.ysbank-foot button.primary,\n.ysscan-foot button.primary {\n  background: #2071e0;\n  border-color: #2071e0;\n  color: #ffffff;\n  font-weight: 600;\n}\n.ysbank-foot button.primary:hover,\n.ysscan-foot button.primary:hover {\n  background: #1559b8;\n  border-color: #1559b8;\n  color: #ffffff;\n}\n.ysscan-foot button.danger {\n  color: #be123c;\n}\n.ysscan-foot button.danger:hover {\n  border-color: rgba(190, 18, 60, 0.4);\n  color: #be123c;\n  background: #fce8ed;\n}\n.ysscan-foot button[data-act=\"testnotify\"] {\n  flex-basis: 100%;\n  padding: 11px 14px;\n  font-size: 13px;\n  font-weight: 650;\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.28);\n  background: #fdf1e3;\n  box-shadow: none;\n}\n.ysscan-foot button[data-act=\"testnotify\"]:hover {\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.5);\n  background: #fbe6cf;\n}\n\n.ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat {\n  margin: 14px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.7;\n  white-space: pre-wrap;\n}\n.ysscan-list {\n  flex: 1;\n  min-height: 180px;\n  margin: 12px 22px 0;\n  padding: 10px 13px;\n  overflow: auto;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #46564f;\n  font: 12px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n@media (prefers-color-scheme: dark) {\n  .ysbank-panel,\n  .ysscan-panel {\n    color: #eaf1fb;\n    background: rgba(18, 27, 44, 0.97);\n    border-color: rgba(255, 255, 255, 0.08);\n  }\n  .ysbank-head,\n  .ysscan-head { background: linear-gradient(180deg, #1c2a42 0%, #16233a 100%); border-bottom-color: rgba(255, 255, 255, 0.08); }\n  .ysbank-title, .ysscan-title { color: #eaf1fb; }\n  .ysbank-sub, .ysscan-sub { color: #8ea3c0; }\n  .ysbank-tabs { background: rgba(255, 255, 255, 0.06); }\n  .ysbank-tabs button { color: #a9bad4; }\n  .ysbank-tabs button.on { background: rgba(255, 255, 255, 0.1); color: #8ab6ff; }\n  .ysbank-edit > textarea, .ysbank-spec > textarea, .ysbank-preview, .ysscan-list { background: rgba(255, 255, 255, 0.04); color: #d7e3f5; border-color: rgba(255, 255, 255, 0.1); }\n  .ysbank-foot button, .ysscan-foot button { background: rgba(255, 255, 255, 0.05); color: #c4d2e8; border-color: rgba(255, 255, 255, 0.12); }\n  .ysbank-status, .ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat { background: rgba(76, 148, 245, 0.15); color: #9cc4ff; }\n}\n\n/* ============ 优学·习通 · 篡改猴菜单卡片 ============ */\n.ysmenu-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483602;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysmenu-panel {\n  width: min(440px, 92vw);\n  padding: 18px 18px 16px;\n  color: #13203a;\n  background: rgba(252, 253, 255, 0.97);\n  border: 1px solid rgba(255, 255, 255, 0.75);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  box-sizing: border-box;\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysmenu-panel * { box-sizing: border-box; }\n.ysmenu-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 2px 12px;\n}\n.ysmenu-title {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  font-size: 17px;\n  font-weight: 680;\n  letter-spacing: 0.2px;\n  color: #13203a;\n}\n.ysmenu-logo {\n  width: 26px;\n  height: 26px;\n  flex: 0 0 26px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  background: #f2f2f2;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  color: #0c0d10;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysmenu-logo svg {\n  display: block;\n  width: 21px;\n  height: 21px;\n}\n.ysmenu-sub {\n  margin: 4px 0 0 35px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysmenu-x {\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysmenu-x:hover { background: #eaf1fb; color: #13203a; }\n.ysmenu-list { display: flex; flex-direction: column; gap: 8px; }\n.ysmenu-card,\n.ysmenu-test {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 11px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.09);\n  border-radius: 14px;\n  background: #ffffff;\n  color: #13203a;\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease, background 0.16s ease;\n}\n.ysmenu-card:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  background: linear-gradient(180deg, #f3f8ff 0%, #ffffff 100%);\n  box-shadow: 0 12px 22px -16px rgba(18, 86, 178, 0.55);\n  transform: translateY(-1px);\n}\n.ysmenu-card:active { transform: translateY(0); }\n.ysmenu-ico {\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  background: #e7f0fd;\n  color: #2071e0;\n}\n.ysmenu-ico svg { display: block; width: 18px; height: 18px; }\n.ysmenu-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ysmenu-copy b {\n  font-size: 13.5px;\n  font-weight: 650;\n  color: #13203a;\n  line-height: 1.35;\n}\n.ysmenu-copy small {\n  font-size: 11px;\n  line-height: 1.5;\n  color: #7c8da6;\n}\n.ysmenu-arrow {\n  flex: 0 0 auto;\n  color: #a6b3c5;\n  font-size: 18px;\n  line-height: 1;\n  transition: transform 0.16s ease, color 0.16s ease;\n}\n.ysmenu-card:hover .ysmenu-arrow { color: #2071e0; transform: translateX(2px); }\n.ysmenu-card.is-done .ysmenu-ico { background: #2071e0; color: #ffffff; }\n.ysmenu-card.is-done .ysmenu-arrow { color: #2071e0; }\n\n.ysmenu-test {\n  margin-top: 12px;\n  padding: 10px 12px;\n  border-style: dashed;\n  border-color: rgba(32, 113, 224, 0.28);\n  background: linear-gradient(180deg, #f4f8ff 0%, #fbfdff 100%);\n}\n.ysmenu-test:hover {\n  border-color: rgba(32, 113, 224, 0.55);\n  background: #eef5ff;\n}\n.ysmenu-test .ysmenu-ico.is-soft {\n  background: #ffffff;\n  color: #2071e0;\n  box-shadow: 0 0 0 1px rgba(32, 113, 224, 0.16);\n}\n.ysmenu-test-status {\n  flex: 0 0 auto;\n  max-width: 132px;\n  font-size: 10.5px;\n  line-height: 1.4;\n  color: #2071e0;\n  text-align: right;\n}\n@media (prefers-color-scheme: dark) {\n  .ysmenu-panel { color: #eaf1fb; background: rgba(20, 30, 48, 0.97); border-color: rgba(255, 255, 255, 0.08); }\n  .ysmenu-title, .ysmenu-card, .ysmenu-test, .ysmenu-copy b { color: #eaf1fb; }\n  .ysmenu-sub, .ysmenu-copy small, .ysmenu-test-status { color: #8fa3c0; }\n  .ysmenu-x { color: #8fa3c0; }\n  .ysmenu-x:hover { background: rgba(255, 255, 255, 0.07); color: #ffffff; }\n  .ysmenu-card, .ysmenu-test { background: #1b2942; border-color: rgba(188, 212, 248, 0.12); }\n  .ysmenu-card:hover { background: #203152; border-color: rgba(76, 148, 245, 0.5); }\n  .ysmenu-test { background: rgba(76, 148, 245, 0.1); }\n  .ysmenu-ico { background: rgba(76, 148, 245, 0.16); color: #8ab6ff; }\n}\n";
    try {
      const w = typeof _unsafeWindow !== "undefined" && _unsafeWindow ? _unsafeWindow : window;
      if (typeof GM_addStyle === "function") GM_addStyle(css); else {
        const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      }
    } catch (e) {}
    mask = document.createElement("div");
    mask.className = "ysscan-mask";
    mask.setAttribute("data-ys-v", "2");
    mask.innerHTML = [
      '<div class="ysscan-panel">',
      '  <div class="ysscan-head"><div><div class="ysscan-title">题目扫描</div>',
      '  <div class="ysscan-sub">浏览时自动收集 · 已做过的题会保存页面上的正确答案 · 可复制或导出</div></div>',
      '  <button class="ysscan-x" data-act="close">×</button></div>',
      '  <div class="ysscan-stat"></div>',
      '  <div class="ysscan-list"></div>',
      '  <div class="ysscan-foot">',
      '    <button data-act="togglenotify" id="ys-mute-btn">通知：已静音</button>',
      '    <button data-act="testnotify">测试通知（系统通知 + 提示音 + 页面浮层）</button>',
      '    <button class="primary" data-act="decrypt">解密当前页文字</button>',
      '    <button class="primary" data-act="current">扫描当前页</button>',
      '    <button class="primary" data-act="course">扫描整门课程</button>',
      '    <button data-act="json">导出 JSON</button>',
      '    <button data-act="txt">导出 TXT 文稿</button>',
      '    <span class="ysscan-copygroup">',
      '      <button class="primary" data-act="copytxt">复制题库</button>',
      '      <label class="ysscan-opt" id="ys-copy-prompt" title="题目有未填写的答案时，可把填写提示词一并复制给 AI 核对填写"><input type="checkbox"><span>附带提示词</span></label>',
      '    </span>',
      '    <button data-act="refresh">刷新列表</button>',
      '    <button class="danger" data-act="clear">清空题库</button>',
      '  </div></div>'
    ].join("");
    document.body.appendChild(mask);
    mask.addEventListener("click", async (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-act]") : null;
      if (!btn && ev.target !== mask) return;
      if (ev.target === mask) { mask.style.display = "none"; return; }
      const act = btn.getAttribute("data-act");
      if (act === "close") mask.style.display = "none";
      if (act === "togglenotify") { ysNotifyToggleMute(); ysScanRenderPanel(); }
      if (act === "testnotify") { ysNotifyTest(); }
      if (act === "decrypt") {
        const n = ysDecryptAllFrames();
        try { ysScanLog("已强制解密 " + n + " 个页面的异形字，请查看题目是否变正常", "success"); } catch (e) {}
      }
      if (act === "current") { await ysScanCurrentPage(true); ysScanRenderPanel(); }
      if (act === "course") { ysScanCourse(true).then(() => ysScanRenderPanel()); }
      if (act === "json") ysScanExport("json");
      if (act === "txt") ysScanExport("txt");
      if (act === "copytxt") {
        const items = ysScanRead();
        if (!items.length) {
          ysScanLog("题库为空，先扫描当前页或整门课程", "warning");
        } else {
          const meta = ysScanReadMeta();
          const emptyCount = items.filter((q) => !q.answer || !q.answer.length).length;
          const optEl = mask.querySelector("#ys-copy-prompt");
          const cbEl = optEl ? optEl.querySelector("input") : null;
          const withPrompt = !!(cbEl && cbEl.checked);
          const bankText = ysScanToBankText(items, { courseName: meta.courseName });
          const copyText = bankText + (withPrompt ? "\n\n" + YS_SCAN_FILL_PROMPT : "");
          ysCopyText(copyText).then((ok) => {
            ysScanLog(ok ? "已复制题库到剪贴板（" + items.length + " 题" + (withPrompt ? " · 含填写提示词" : "") + "）" : "复制失败，请改用「导出 TXT 文稿」", ok ? "success" : "danger");
            if (ok) {
              try {
                btn.textContent = "已复制";
                setTimeout(() => { try { btn.textContent = "复制题库"; } catch (e) {} }, 1500);
              } catch (e) {}
            }
          });
        }
      }
      if (act === "refresh") ysScanRenderPanel();
      if (act === "clear") {
        if (window.confirm("确定清空已收集的题目吗？")) { ysScanClearAll(); ysScanRenderPanel(); }
      }
    });
    const onKey = (e) => { if (e.key === "Escape") mask.style.display = "none"; };
    document.addEventListener("keydown", onKey);
    ysScanRenderPanel();
  } catch (e) {
    console.warn("[优学·扫描] 面板打开失败", e);
  }
};
const ysScanRenderPanel = () => {
  try {
    const mask = document.querySelector(".ysscan-mask");
    if (!mask) return;
    const items = ysScanRead();
    const st = ysScanStats(items);
    const meta = ysScanReadMeta();
    const statEl = mask.querySelector(".ysscan-stat");
    const listEl = mask.querySelector(".ysscan-list");
    const muteBtn = mask.querySelector("#ys-mute-btn");
    if (muteBtn) muteBtn.textContent = ysNotifyMuted() ? "通知：已静音（点此恢复）" : "通知：已开启（点此静音）";
    const promptOpt = mask.querySelector("#ys-copy-prompt");
    if (promptOpt) {
      const promptCb = promptOpt.querySelector("input");
      if (promptCb) promptCb.checked = st.withAnswer < st.total;
    }
    if (statEl) {
      const byType = Object.keys(st.byType).map((k) => k + " " + st.byType[k]).join(" · ");
      statEl.textContent = "共 " + st.total + " 题（已有答案 " + st.withAnswer + "）｜" + (byType || "暂无分类") +
        "\n课程：" + (meta.courseName || "未记录") + (meta.scanning ? "\n状态：正在扫描…" : "");
    }
    if (listEl) {
      listEl.textContent = items.length
        ? items.slice(0, 60).map((q, i) => {
            const correct = typeof ysScanCorrectLetters === "function" ? ysScanCorrectLetters(q) : [];
            const opts = (q.options || []).map((t, j) => {
              const L = String.fromCharCode(65 + j);
              return L + "." + String(t).slice(0, 20) + (correct.indexOf(L) >= 0 ? "✓" : "");
            }).join(" ");
            return "[" + (i + 1) + "] " + q.type + (q.wrong === true ? " · 错题" : "") + " " + q.stem +
              (opts ? "\n     选项: " + opts : "\n     (无选项)") +
              (q.answer && q.answer.length ? "\n     答案: " + q.answer.join(" / ") : "\n     答案: 待填写") +
              (q.chapter ? "\n     ↳ " + q.chapter : "");
          }).join("\n") + (items.length > 60 ? "\n……其余 " + (items.length - 60) + " 题" : "")
        : "还没有题目。打开作业或测试页会自动收集，也可以点上方「扫描当前页」「扫描整门课程」。";
    }
  } catch (e) {}
};

// 答题模式"只答题"：跳过当前视频任务点，切到本节下一个任务点（通常是测试），带 1-2 秒延迟
const ysSkipVideoTask = (log) => {
  try {
    if (log) log("仅答题模式：跳过视频，切到下一任务点", "primary");
    if (typeof ysScanStepNextSection === "function") ysScanStepNextSection(log);
  } catch (e) {}
};

// ---------- 扫题模式：逐个任务点推进（每步随机 1-2 秒，避免风控）----------
// 学习通结构：一个目录章节(chapterId)里有多个任务点(视频/测验)，靠
// changeDisplayContent(num,total,chapterId,courseId,clazzid,...) 在本节内切换，共用一个链接。
// 推进顺序：本节内任务点 1→2→...→total 全部走完后，再点目录下一章节。
// 全是页面内 DOM 调用，不发网络请求，不触发风控。
let ysScanStepLock = false;

// 读目录章节列表
const ysScanGetSections = () => {
  try {
    const nodes = Array.from(document.querySelectorAll(".posCatalog_name"));
    return nodes.map((sp) => {
      const oc = (sp.getAttribute && sp.getAttribute("onclick")) || "";
      const m = oc.match(/getTeacherAjax\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'/);
      let kid = null;
      if (m) kid = m[3];
      else { const div = sp.closest && sp.closest("[id^='cur']"); if (div) kid = (div.id || "").replace(/^cur/, ""); }
      return { el: sp, kid, label: (sp.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30) };
    }).filter((x) => x.kid);
  } catch (e) { return []; }
};

// 读当前章节的任务点卡片（#prev_tab .prev_ul li）
const ysScanGetCards = () => {
  try {
    const lis = Array.from(document.querySelectorAll("#prev_tab .prev_ul li, .prev_ul li"));
    if (!lis.length) return null;
    const cards = lis.map((li) => ({
      el: li,
      active: (li.className || "").toString().indexOf("active") >= 0,
      oc: (li.getAttribute("onclick") || ""),
      label: (li.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30)
    }));
    return { cards, total: cards.length };
  } catch (e) { return null; }
};

// 推进到下一个任务点（本节内优先，本节走完再进下一章）
const ysScanStepNextSection = (log) => {
  if (ysScanStepLock) return;
  const W = (typeof _unsafeWindow !== "undefined" && _unsafeWindow) ? _unsafeWindow : window;
  const info = ysScanGetCards();
  let action = null;

  if (info && info.cards.length) {
    // 本节有多个任务点：找当前 active 的下一个
    const curIdx = info.cards.findIndex((c) => c.active);
    const nextIdx = curIdx + 1;
    if (nextIdx < info.cards.length) {
      const card = info.cards[nextIdx];
      // 从卡的 onclick 解析 changeDisplayContent 参数；解析不到就用 li.click()
      const m = card.oc.match(/changeDisplayContent\(\s*'?([\d]+)'?\s*,\s*'?([\d]+)'?\s*,\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'/);
      if (m && typeof W.changeDisplayContent === "function") {
        const [, num, total, chapterId, courseId, clazzid] = m;
        action = () => { try { W.changeDisplayContent(num, total, chapterId, courseId, clazzid); } catch (e) {} };
        if (log) log("扫题模式：切换到本节任务点 " + num + "/" + total + "：" + card.label, "primary");
      } else {
        action = () => { try { card.el.click(); } catch (e) {} };
        if (log) log("扫题模式：点击本节任务点：" + card.label, "primary");
      }
    }
    // 本节任务点已全部走完 → 落到下面进下一章
  }

  if (!action) {
    // 进目录下一章节
    const sections = ysScanGetSections();
    if (!sections.length) return;
    let curKid = "";
    try { curKid = (location.href.match(/chapterId=(\d+)/) || [])[1] || ""; } catch (e) {}
    const idx = sections.findIndex((s) => s.kid === curKid);
    const next = sections[idx + 1];
    if (!next) { if (log) log("扫题模式：全部章节扫描完成", "success"); return; }
    action = () => { try { next.el.click(); } catch (e) { try { eval(next.el.getAttribute("onclick")); } catch (e2) {} } };
    if (log) log("扫题模式：进入下一章节：" + next.label, "primary");
  }

  ysScanStepLock = true;
  const delay = 1000 + Math.floor(Math.random() * 1000);  // 随机 1-2 秒，避免风控
  setTimeout(() => {
    try { if (action) action(); } catch (e) {}
    // 切换后给新任务点加载+收集的时间再解锁（此时 active 也会更新，下次推进才准确）
    setTimeout(() => { try { ysScanStepLock = false; } catch (e) {} }, 1800);
  }, delay);
};

// 扫题模式守望（备用，仅在没有走整门课扫描时才可能用到）
// 学习通章节：主 iframe(knowledge/cards) 内依次切换 video→测试 的 iframe。
// 信号：观察内部 iframe src 是否变化；变化后重新收集，稳定后再推进。
let ysScanWaitingNext = false;
const ysInnerFramesSig = () => {
  try {
    const main = document.getElementById("iframe");
    const d = main && main.contentDocument;
    if (!d) return "";
    return Array.from(d.querySelectorAll("iframe")).map((f) => (f.src || "").slice(0, 120)).join("|");
  } catch (e) { return ""; }
};
const ysScanWaitAndNext = (doNext, log) => {
  if (ysScanWaitingNext) return;
  ysScanWaitingNext = true;
  const STEP = 1200;
  const MAX_WAIT = 15000;
  let elapsed = 0;
  let sig = ysInnerFramesSig();
  let stable = 0;
  const finish = (fn, msg, type) => {
    try { ysScanWaitingNext = false; } catch (e) {}
    if (msg && log) log(msg, type || "success");
    if (fn) fn();
  };
  const tick = () => {
    try {
      if (!ysScanEnabled()) { finish(doNext); return; }
      const nowSig = ysInnerFramesSig();
      if (nowSig !== sig) {
        // 任务点切换了（比如视频→测试），重新扫一遍当前页收集新出现的题目
        sig = nowSig;
        stable = 0;
        try { if (typeof ysScanCurrentPage === "function") ysScanCurrentPage(); } catch (e) {}
      } else {
        stable++;
      }
      elapsed += STEP;
      if (stable >= 3) {
        finish(doNext, "扫题模式：任务点已稳定，前往下一章节", "success");
        return;
      }
      if (elapsed >= MAX_WAIT) { finish(doNext, "扫题模式：等待超时，前往下一章节", "warning"); return; }
      setTimeout(tick, STEP);
    } catch (e) { finish(doNext); }
  };
  tick();
};

// ---------- 扫题模式：判断本章是否还有未完成的任务点（测试等）----------
// 学习通 checkJob(): 检查 iframe 里所有 .ans-job-icon 的父元素是否都带 .ans-job-finished。
// 只要还有未完成的任务点（比如测试没做），就返回 true。
const ysChapterHasPendingTasks = () => {
  try {
    const W = (typeof _unsafeWindow !== "undefined" && _unsafeWindow) ? _unsafeWindow : window;
    if (typeof W.checkJob === "function" && W.checkJob()) return true;
    // 兜底：直接查 iframe 内的 ans-job-icon
    const f = document.querySelector("iframe");
    const d = f && f.contentDocument;
    if (d) {
      const icons = d.querySelectorAll(".ans-job-icon");
      for (const ic of icons) {
        let p = ic;
        let finished = false;
        while (p) {
          if (((p.className || "").toString().indexOf("ans-job-finished") >= 0)) { finished = true; break; }
          p = p.parentElement;
        }
        if (!finished) return true;
      }
    }
  } catch (e) {}
  return false;
};

// ---------- 强制翻下一章节（绕过学习通的 checkJob / checkUnsave 拦截）----------
// 学习通 #prevNextFocusNext 的 onclick 是 PCount.next(count,chapterId,courseId,clazzid,knowledgestr,true)，
// 第6个参数 true 会触发 checkJob()，只要有任何任务点没标完成就弹"任务点未完成"框并 return，翻不了页。
// 解法：解析出参数，把第6个参数改成 false 直接调用，绕过拦截；并处理笔记未保存拦截。
const ysForceNextChapter = () => {
  try {
    const W = (typeof _unsafeWindow !== "undefined" && _unsafeWindow) ? _unsafeWindow : window;
    const el = document.querySelector("#prevNextFocusNext");
    if (!W.PCount || typeof W.PCount.next !== "function") return false;
    let count, chapterId, courseId, clazzid, knowledge, checkType = false;
    if (el) {
      const oc = el.getAttribute("onclick") || "";
      const m = oc.match(/PCount\.next\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'\s*(?:,\s*([^)]*))?\)/);
      if (m) {
        count = m[1]; chapterId = m[2]; courseId = m[3]; clazzid = m[4]; knowledge = m[5];
      }
    }
    if (chapterId == null) {
      // 没有按钮时从 URL 兜底解析
      const u = location.href;
      chapterId = (u.match(/chapterId=(\d+)/) || [])[1];
      courseId = (u.match(/courseId=(\d+)/) || [])[1];
      clazzid = (u.match(/clazzid=(\d+)/) || [])[1];
      count = null;
    }
    if (chapterId == null) return false;
    // 处理"笔记未保存"拦截：checkUnsave 读 MultiEditor.getRichText('editor1').rtf_content，
    // 只要有内容就 return true 拦截。尽力清空编辑器 + 关掉提示。
    try {
      if (W.MultiEditor) {
        ["setRichText", "clearRichText", "setContent", "clear"].forEach((fn) => {
          try { if (typeof W.MultiEditor[fn] === "function") W.MultiEditor[fn]("editor1", ""); } catch (e) {}
        });
      }
      const jq = W.jQuery || W.$;
      if (jq) {
        jq(".popDeleShowHide").hide().removeClass("maskFadeOut");
        jq("#noteSaveTips").text("");
        jq("body").removeClass("popOverflow");
        jq(".jobFinishTip").hide().removeClass("maskFadeOut");
        // 直接清空编辑器 textarea / iframe 内容兜底
        jq("textarea").each(function(){ try { this.value = ""; } catch (e) {} });
      }
    } catch (e) {}
    // 关键：第6参数传 false，绕过 checkJob 拦截
    W.PCount.next(count == null ? "2" : count, chapterId, courseId || "", clazzid || "", knowledge || "", false);
    // 若仍弹出确认框（笔记拦截），延迟再强推一次
    setTimeout(() => {
      try {
        const jq = W.jQuery || W.$;
        if (jq) jq(".jobFinishTip,.popDeleShowHide").hide();
        W.PCount.next(count == null ? "2" : count, chapterId, courseId || "", clazzid || "", knowledge || "", false);
      } catch (e) {}
    }, 600);
    try { console.log("[章节] 已强制跳转下一章节（绕过任务点检查）"); } catch (e) {}
    return true;
  } catch (e) {
    try { console.warn("[章节] 强制翻页失败", e); } catch (e2) {}
    return false;
  }
};

// ---------- 章节弹窗自动关闭（笔记未保存 / 任务点未完成 等确认框）----------
// 学习通翻章节时会弹"您还有章节笔记未保存，是否保存？""当前章节还有任务点未完成"等确认框，
// 不关掉会卡住流程、不会下一章节。这里在章节轮询里定期检测并一律关闭（不保存笔记）。
const YS_DIALOG_TEXTS = ["未保存", "是否保存", "任务点未完成", "是否继续", "是否离开"];
const ysDismissChapterDialogs = () => {
  // 注意：不放"确定/是"——在"是否保存笔记"语境下那等于保存，会污染笔记。一律选取消/不保存。
  const closeBtnTexts = ["取消", "不保存", "放弃", "关闭", "我知道了", "不了", "否", "稍后"];
  try {
    const docs = [];
    const walk = (d, depth) => {
      if (!d || depth > 4) return;
      try {
        Array.from(d.querySelectorAll("iframe")).forEach((f) => {
          try { const fd = f.contentDocument; if (fd && fd !== d) { docs.push(fd); walk(fd, depth + 1); } } catch (e) {}
        });
      } catch (e) {}
    };
    walk(document, 0);
    docs.unshift(document);
    docs.forEach((d) => {
      try {
        if (!d.querySelectorAll) return;
        // 找可见的、含确认文案的弹窗容器（maskDiv / popDiv / dialog 等）
        const cands = Array.from(d.querySelectorAll("div,section"));
        for (const box of cands) {
          const cls = (box.className || "").toString();
          if (!/mask|pop|dialog|modal|tip|confirm/i.test(cls)) continue;
          const W = d.defaultView || window;
          let st, rect;
          try { st = W.getComputedStyle(box); rect = box.getBoundingClientRect(); } catch (e) { continue; }
          if (!st || st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity || "1") === 0) continue;
          if (!rect || rect.width < 120 || rect.height < 60) continue;
          const txt = (box.textContent || "").trim();
          if (!YS_DIALOG_TEXTS.some((t) => txt.includes(t))) continue;
          // 优先点"取消/不保存/关闭"按钮
          let clicked = false;
          const btns = Array.from(box.querySelectorAll("button,a,input,[onclick],[role=button]"));
          for (const b of btns) {
            const bt = ((b.textContent || "") + " " + (b.value || "")).trim();
            if (closeBtnTexts.some((c) => bt === c || bt.includes(c))) {
              try { b.click(); clicked = true; break; } catch (e) {}
            }
          }
          // 没找到文字按钮：优先找弹窗内的 × 关闭图标点掉；否则连遮罩一起隐藏
          if (!clicked) {
            let iconClicked = false;
            const icons = Array.from(box.querySelectorAll("i,[class*=close],[class*=Close],span"));
            for (const ic of icons) {
              const icls = (ic.className || "").toString();
              if (/close|关闭|el-icon-close|icon-close/i.test(icls)) {
                try { ic.click(); iconClicked = true; break; } catch (e) {}
              }
            }
            if (!iconClicked) {
              try { box.style.display = "none"; } catch (e) {}
              // 连同父级遮罩(maskDiv)一起隐藏，避免透明遮罩继续拦截点击
              let par = box.parentElement;
              for (let k = 0; k < 2 && par; k++) {
                try {
                  if (/mask|overlay|shade/i.test((par.className || "").toString())) par.style.display = "none";
                } catch (e) {}
                par = par.parentElement;
              }
            }
          }
          try { console.log("[章节弹窗] 已自动关闭：" + txt.slice(0, 30)); } catch (e) {}
        }
      } catch (e) {}
    });
  } catch (e) {}
};

// ---------- 强制解密所有 frame（面板按钮 / 菜单手动触发，即时见效）----------
// 不依赖题目结构判断，凡是带 font-cxsecret 的 document 一律解密。
const ysDecryptAllFrames = () => {
  let count = 0;
  try {
    const docs = [];
    const walk = (d, depth) => {
      if (!d || depth > 5) return;
      try {
        const ifr = Array.from(d.querySelectorAll("iframe"));
        ifr.forEach((f) => {
          try { const fd = f.contentDocument; if (fd && fd !== d) { docs.push(fd); walk(fd, depth + 1); } } catch (e) {}
        });
      } catch (e) {}
    };
    walk(document, 0);
    docs.unshift(document);
    docs.forEach((d) => {
      try {
        if (!d.querySelector) return;
        const secret = d.querySelector(".font-cxsecret");
        if (!secret) return;
        if (typeof decrypt === "function") {
          decrypt(d);          // 解密会改写 innerHTML 并移除 font-cxsecret class
          count++;
          try { ysScanLog("已解密一个页面的异形字", "success"); } catch (e) {}
        }
      } catch (e) {}
    });
  } catch (e) {}
  return count;
};

// ---------- 字体加密常态化自动守护 ----------
// 学习通把题干用自定义字体渲染成"异形字"：DOM 里是加密码点，字体画成汉字，
// 直接复制/读取就是乱码。decrypt() 用内嵌字库表把这些码点反查替换成真汉字。
// 关键教训：题目几乎都在跨域/同源 iframe 里，而脚本通常只在顶层运行，
// 所以守护必须"顶层主动遍历所有 iframe"，不能只 decrypt 当前 document。
const ysFontGuard = () => { try { return ysDecryptAllFrames(); } catch (e) { return 0; } };
try {
  let ysFontGuardTicks = 0;
  // 高频启动期：前 60 次（约 24 秒）每 400ms 扫一遍，覆盖大量异步加载
  const ysFontGuardTimer = setInterval(() => {
    const n = ysFontGuard();
    ysFontGuardTicks++;
    if (ysFontGuardTicks === 60) {
      clearInterval(ysFontGuardTimer);
      // 之后永久低频守护（2.5s），一旦页面新加载题目仍能解密
      setInterval(() => ysFontGuard(), 2500);
    }
    if (n > 0) {
      try { console.log("[字体解密] 自动还原 " + n + " 个页面的异形字"); } catch (e) {}
    }
  }, 400);
  // DOM 变动守护（防抖）：题目异步插入后立即解密
  let ysFontDebounce = null;
  const ysFontGuardSoon = () => {
    try { clearTimeout(ysFontDebounce); } catch (e) {}
    ysFontDebounce = setTimeout(() => ysFontGuard(), 120);
  };
  if (typeof MutationObserver !== "undefined") {
    const ysFontObserver = new MutationObserver(ysFontGuardSoon);
    try { ysFontObserver.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  }
  // iframe 加载守护：新 iframe 出现/加载后解密（捕获阶段，覆盖动态插入的 iframe）
  try {
    document.addEventListener("load", ysFontGuardSoon, true);
  } catch (e) {}
  // 立即执行一次
  ysFontGuard();
} catch (e) {}

  // ===== 内置 AI 直答 =====
  // 答案来源完全由脚本自己处理：apiKey / baseURL / model 都保存在脚本自身的配置里
  // （在设置面板填写，由 GM_setValue 持久化）。脚本直接 POST {baseURL}/chat/completions
  // （OpenAI 兼容协议）。不依赖任何本地服务，换任意兼容 OpenAI 的服务都可以。
  const AI_SYSTEM_PROMPT = `你是一个课程答题助手。根据题干预和选项，直接给出答案，不要任何解释、不要 markdown、不要代码块。
输出规则（严格遵守）：
- 单选题：只输出正确选项的字母（A/B/C/D…），例如 A
- 多选题：只输出正确选项的字母（按选项顺序连写，如 AB 或 ABC）
- 判断题：只输出「正确」或「错误」
- 填空题：只输出填空内容（多个空用「 | 」分隔）
- 简答题/论述题：输出要点式答案文本
如果题目信息不足无法判断，单选题输出你认为最可能的选项字母，判断题输出「正确」。`;
  const aiQuestionTypeLabel = (type) => {
    switch (type) {
      case "0": return "单选题";
      case "1": return "多选题";
      case "2": return "填空题";
      case "3": return "判断题";
      case "4":
      case "6": return "简答题";
      default: return "未知题型";
    }
  };
  const aiQuestionOptions = (question) => {
    if (question.searchText && Array.isArray(question.searchText.options) && question.searchText.options.length)
      return question.searchText.options;
    if (Array.isArray(question.optionsText) && question.optionsText.length)
      return question.optionsText;
    return [];
  };
  const buildAIPrompt = (question) => {
    const stem = ((question.searchText && question.searchText.stem) || question.title || "").toString().trim();
    const options = aiQuestionOptions(question);
    let user = `题型：${aiQuestionTypeLabel(question.type)}\n题目：${stem}`;
    if (options.length) {
      user += "\n选项：\n" + options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join("\n");
    }
    return user;
  };
  const parseAIAnswer = (content, question) => {
    let text = (content || "").toString().trim();
    text = text.replace(/^```[\s\S]*?\n?/g, "").replace(/```/g, "").trim();
    const options = aiQuestionOptions(question);
    const type = question.type;
    if (type === "0" || type === "1") {
      const letters = (text.match(/[A-Za-z]/g) || []).map((c) => c.toUpperCase());
      const chosen = [];
      const seen = new Set();
      for (const L of letters) {
        const idx = L.charCodeAt(0) - 65;
        if (idx >= 0 && idx < options.length && !seen.has(idx)) {
          seen.add(idx);
          chosen.push(options[idx]);
        }
      }
      if (chosen.length) return chosen;
      return [text];
    }
    if (type === "3") {
      const head = text.slice(0, Math.min(text.length, 24));
      if (/(错误|错|wrong|false|×|x|f)/i.test(head) && !/(正确|对)/.test(head)) return ["错误"];
      if (/(正确|对|true|t|ri|right|√)/i.test(text)) return ["正确"];
      return ["正确"];
    }
    if (type === "2") {
      const parts = text.split(/\s*\|\s*/).map((s) => s.trim()).filter(Boolean);
      return parts.length ? parts : [text];
    }
    return [text];
  };
  // ===== 并发查找与复核 =====
  // 所有启用的 AI 同时出题；答案先输出进日志，再做鉴权：
  // 有 2 个相同就取多数；三个都不一样就把别人的答案喂给每个 AI 复核，再按票数定稿。
  const AI_CONCURRENCY = 6;
  const createLimiter = (limit) => {
    let active = 0;
    const queue = [];
    const pump = () => {
      while (active < limit && queue.length) {
        const job = queue.shift();
        active += 1;
        Promise.resolve().then(job.task).then(job.resolve, job.reject).then(() => {
          active -= 1;
          pump();
        });
      }
    };
    return (task) => new Promise((resolve, reject) => {
      queue.push({ task, resolve, reject });
      pump();
    });
  };
  const aiLimiter = createLimiter(AI_CONCURRENCY);
  const normalizeAnswerKey = (values, question) => {
    const arr = (values || []).map((v) => String(v).trim().toLowerCase()
      .replace(/[\s,，.。、;；:：'"“”‘’()（）\[\]【】]/g, "")).filter(Boolean);
    if (!question || question.type !== "2") arr.sort();
    return arr.join("|");
  };
  const shortStem = (question, max = 26) => {
    const s = ((question.searchText && question.searchText.stem) || question.title || "").toString().trim().replace(/\s+/g, " ");
    return s.length > max ? s.slice(0, max) + "…" : s || "(无题干)";
  };
  // AI 的原始回复通常很短（如 "ABCD"）。展示出来可以避免「字母展开成选项文本后换行」造成的误读
  const briefOf = (raw) => {
    const s = String(raw || "").replace(/\s+/g, " ").trim();
    return s && s.length <= 30 ? s : "";
  };
  const aiChat = async (provider, messages, signal) => {
    return new Promise((resolve) => {
      let settled = false;
      let request;
      const finish = (r) => { if (!settled) { settled = true; resolve(r); } };
      const abort = () => { finish({ ok: false, error: "请求已取消" }); if (request) request.abort(); };
      if (signal && signal.addEventListener) signal.addEventListener("abort", abort, { once: true });
      try {
        request = _GM_xmlhttpRequest({
          url: (provider.baseURL || "").replace(/\/+$/, "") + "/chat/completions",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + (provider.apiKey || "")
          },
          data: JSON.stringify({
            model: provider.model,
            messages,
            temperature: 0.3,
            stream: false
          }),
          timeout: 60e3,
          onload: (r) => {
            let obj = null;
            try { obj = JSON.parse(r.responseText); } catch (e) { return finish({ ok: false, error: "响应解析出错" }); }
            if (r.status === 401) return finish({ ok: false, error: "鉴权失败（apiKey 无效）" });
            if (!(r.status >= 200 && r.status < 300)) {
              const msg = obj && obj.error && (obj.error.message || JSON.stringify(obj.error)) || "HTTP " + r.status;
              return finish({ ok: false, error: "接口错误：" + msg });
            }
            const content2 = obj.choices && obj.choices[0] && obj.choices[0].message && obj.choices[0].message.content;
            if (!content2 || !content2.trim()) return finish({ ok: false, error: "未返回内容" });
            finish({ ok: true, content: content2.trim() });
          },
          onerror: () => finish({ ok: false, error: "网络/跨域失败" }),
          ontimeout: () => finish({ ok: false, error: "超时" }),
          onabort: () => finish({ ok: false, error: "请求已取消" })
        });
      } catch (e) {
        finish({ ok: false, error: "请求异常" });
      }
    });
  };
  const askProvider = async (provider, question, signal) => {
    const baseURL = (provider.baseURL || "").trim();
    const apiKey = (provider.apiKey || "").trim();
    if (!baseURL || !apiKey)
      return { provider: provider.name, ok: false, values: [], error: "未配置 baseURL/apiKey" };
    const res = await aiChat({ baseURL, apiKey, model: (provider.model || "").trim() }, [
      { role: "system", content: AI_SYSTEM_PROMPT },
      { role: "user", content: buildAIPrompt(question) }
    ], signal);
    if (!res.ok) return { provider: provider.name, ok: false, values: [], error: res.error };
    const values = parseAIAnswer(res.content, question);
    if (!values.length) return { provider: provider.name, ok: false, values: [], raw: res.content, error: "答案无法解析" };
    return { provider: provider.name, ok: true, values, raw: res.content };
  };
  const AI_ARBITER_SYSTEM = `你是答题复核专家。你会看到一道题，以及其他模型给出的若干候选答案。只输出你认为正确的候选编号字母（如 A 或 B），不要解释、不要多余文字。如果你认为所有候选都不正确，就输出你自己的答案原文。`;
  const buildArbitrationPrompt = (question, candidates) => {
    const stem = ((question.searchText && question.searchText.stem) || question.title || "").toString().trim();
    const options = aiQuestionOptions(question);
    let user = `题型：${aiQuestionTypeLabel(question.type)}\n题目：${stem}`;
    if (options.length)
      user += "\n选项：\n" + options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join("\n");
    user += "\n\n以下是其他模型给出的候选答案：\n" + candidates.map((c) => `${c.label}. ${c.text}`).join("\n");
    user += `\n请判断哪个最正确，只输出编号字母（${candidates.map((c) => c.label).join("/")}）中的一个；若都不正确，输出你自己的答案原文。`;
    return user;
  };
  const answerViaAIEnsemble = async (question, context, configStore) => {
    const logStore = useLogStore();
    const isCurrent = () => {
      var _a, _b;
      return !((_a = context.signal) == null ? void 0 : _a.aborted) && (((_b = context.isCurrent) == null ? void 0 : _b.call(context)) ?? true);
    };
    if (!isCurrent()) return apiError("请求已取消");
    const providers = (configStore.aiProviders || []).filter((p) => p && p.enabled !== false && (p.baseURL || "").trim() && (p.apiKey || "").trim());
    if (!providers.length)
      return apiError("没有可用的 AI：请在设置里至少启用一个 AI，并填好它的 baseURL 与 apiKey。");
    const stem = ((question.searchText && question.searchText.stem) || question.title || "");
    logStore.addLog(`【并发搜题】${shortStem(question)} → 同时问 ${providers.length} 个 AI：${providers.map((p) => p.name).join("、")}`, "primary");
    const round1 = await Promise.all(providers.map((p) => aiLimiter(() => askProvider(p, question, context.signal))));
    for (const r of round1) {
      if (r.ok) {
        const brief = briefOf(r.raw);
        logStore.addLog(`  · 作答 ${r.provider}：${brief ? brief + " → " : ""}${r.values.join(" / ")}`, "primary");
      } else
        logStore.addLog(`  · 作答 ${r.provider}：失败（${r.error}）`, "warning");
    }
    // 把各家答案挂到题目上，答题列表直接展现
    if (question) {
      question.aiVotes = round1.map((r) => ({
        provider: r.provider,
        text: r.ok ? r.values.join(" / ") : "",
        brief: briefOf(r.raw),
        ok: r.ok,
        error: r.ok ? "" : r.error || "",
        agree: true
      }));
    }
    const tally = (list) => {
      const map = new Map();
      for (const item of list) {
        const key = normalizeAnswerKey(item.values, question);
        if (!key) continue;
        if (!map.has(key)) map.set(key, { key, values: item.values, count: 0, votes: [] });
        const entry = map.get(key);
        entry.count += 1;
        entry.votes.push(item.provider);
      }
      return Array.from(map.values()).sort((a, b) => b.count - a.count);
    };
    const pairs = providers.map((p, i) => ({ provider: p, result: round1[i] }));
    const okPairs = pairs.filter((x) => x.result.ok);
    const okAnswers = okPairs.map((x) => ({ values: x.result.values, provider: x.result.provider }));
    let chosen = null;
    let stage = "";
    const stats1 = tally(okAnswers);
    if (stats1.length && stats1[0].count >= 2) {
      chosen = stats1[0];
      stage = `${stats1[0].count}/${okAnswers.length} 个 AI 一致`;
    } else if (okPairs.length === 1) {
      chosen = { values: okPairs[0].result.values, count: 1, votes: [okPairs[0].result.provider] };
      stage = "仅 1 个 AI 返回可用答案";
    } else if (!okPairs.length) {
      logStore.addLog("  ✖ 全部 AI 都失败了", "danger");
      if (question) {
        question.aiDiff = false;
        question.aiStage = "全部失败";
        question.aiVotes = (question.aiVotes || []).map((v) => ({ ...v, agree: false }));
      }
      return apiError("全部 AI 都失败：" + round1.map((r) => r.provider + "(" + r.error + ")").join("；"));
    } else {
      logStore.addLog(`  ⚖ 答案不一致（${okAnswers.map((a) => a.provider + "=" + a.values.join("/")).join("，")}）→ 启动交叉复核`, "warning");
      const labels = ["A", "B", "C"];
      const round2 = await Promise.all(okPairs.map((pair) => {
        const others = okPairs.filter((x) => x !== pair);
        const candidates = others.map((x, i) => ({ label: labels[i], text: x.result.values.join(" / "), values: x.result.values }));
        return aiLimiter(() => aiChat({
          baseURL: (pair.provider.baseURL || "").trim(),
          apiKey: (pair.provider.apiKey || "").trim(),
          model: (pair.provider.model || "").trim()
        }, [
          { role: "system", content: AI_ARBITER_SYSTEM },
          { role: "user", content: buildArbitrationPrompt(question, candidates) }
        ], context.signal).then((res) => ({ pair, candidates, res })));
      }));
      const votes = [];
      for (const item of round2) {
        if (!item.res.ok) {
          logStore.addLog(`  · 复核 ${item.pair.result.provider}：失败（${item.res.error}）`, "warning");
          continue;
        }
        const letter = (item.res.content.match(/[A-Ca-c]/) || [])[0];
        const hit = letter ? item.candidates.find((c) => c.label === letter.toUpperCase()) : null;
        if (hit) {
          logStore.addLog(`  · 复核 ${item.pair.result.provider}：认同 ${hit.label}（${hit.text}）`, "primary");
          votes.push({ values: hit.values, provider: item.pair.result.provider });
        } else {
          const values = parseAIAnswer(item.res.content, question);
          logStore.addLog(`  · 复核 ${item.pair.result.provider}：都不认同，自答 ${values.join(" / ")}`, "primary");
          if (values.length) votes.push({ values, provider: item.pair.result.provider });
        }
      }
      const stats2 = tally(votes);
      if (stats2.length) {
        chosen = stats2[0];
        stage = "交叉复核" + (stats2[0].count >= 2 ? `（${stats2[0].count} 票认同）` : "（各执一词，取第一票）");
      } else {
        chosen = { values: okPairs[0].result.values, count: 1, votes: [okPairs[0].result.provider] };
        stage = "复核无结果，回落首个可用 AI";
      }
    }
    if (question) {
      const finalKey = normalizeAnswerKey(chosen.values, question);
      const distinctKeys = new Set(okAnswers.map((a) => normalizeAnswerKey(a.values, question)));
      question.aiDiff = distinctKeys.size > 1;
      question.aiStage = stage;
      question.aiVotes = round1.map((r) => ({
        provider: r.provider,
        text: r.ok ? r.values.join(" / ") : "",
        brief: briefOf(r.raw),
        ok: r.ok,
        error: r.ok ? "" : r.error || "",
        agree: r.ok ? normalizeAnswerKey(r.values, question) === finalKey : false
      }));
    }
    logStore.addLog(`  ✅ 定稿：${chosen.values.join(" / ")}（${stage}｜${chosen.votes.join("+")}）`, "success");
    return {
      success: true,
      data: { items: [{ stem, answer: { kind: "single", values: chosen.values } }] },
      error: null,
      meta: { credit_remaining: `AI×${providers.length}·${stage}` }
    };
  };
  const answerViaAI = async (queryApi, question, context, configStore) => {
    const isCurrent = () => {
      var _a, _b;
      return !((_a = context.signal) == null ? void 0 : _a.aborted) && (((_b = context.isCurrent) == null ? void 0 : _b.call(context)) ?? true);
    };
    if (!isCurrent()) return apiError("请求已取消");
    const baseURL = (queryApi.baseURL || "").trim();
    const apiKey = (queryApi.apiKey || "").trim();
    const model = (queryApi.model || "").trim() || "mimo-v2.6-flash";
    if (!baseURL || !apiKey) {
      return apiError("AI 配置不完整：请在脚本设置里填写 AI 的 baseURL 与 apiKey（model 可留默认 mimo-v2.6-flash）。");
    }
    const userText = buildAIPrompt(question);
    const body = JSON.stringify({
      model,
      messages: [
        { role: "system", content: AI_SYSTEM_PROMPT },
        { role: "user", content: userText }
      ],
      temperature: 0.3,
      stream: false
    });
    if (!context.skipDelay) await sleep(configStore.otherParams.params[0].value);
    if (!isCurrent()) return apiError("请求已取消");
    return new Promise((resolve) => {
      var _a;
      let settled = false;
      let request;
      const finish = (r) => { if (!settled) { settled = true; resolve(r); } };
      const abort = () => { finish(apiError("请求已取消")); if (request) request.abort(); };
      if ((_a = context.signal) == null ? void 0 : _a.addEventListener) context.signal.addEventListener("abort", abort, { once: true });
      try {
        request = _GM_xmlhttpRequest({
          url: baseURL.replace(/\/+$/, "") + "/chat/completions",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apiKey
          },
          data: body,
          timeout: 60e3,
          onload: (r) => {
            if (!isCurrent()) return finish(apiError("请求已取消"));
            let obj;
            try { obj = JSON.parse(r.responseText); } catch (e) { return finish(apiError("AI 接口响应解析出错")); }
            if (r.status === 401) return finish(apiError("AI 鉴权失败（apiKey 无效），请检查脚本设置里填写的 Key。", r.status));
            if (!(r.status >= 200 && r.status < 300)) {
              const msg = (obj && obj.error && (obj.error.message || JSON.stringify(obj.error))) || ("HTTP " + r.status);
              return finish(apiError("AI 接口返回错误：" + msg));
            }
            const content2 = obj.choices && obj.choices[0] && obj.choices[0].message && obj.choices[0].message.content;
            if (!content2 || !content2.trim()) return finish(apiError("AI 未返回内容，请换模型或重试。"));
            const values = parseAIAnswer(content2, question);
            if (!values.length) return finish(apiError("AI 答案无法解析，请重试。"));
            const stem2 = ((question.searchText && question.searchText.stem) || question.title || "");
            finish({
              success: true,
              data: { items: [{ stem: stem2, answer: { kind: "single", values } }] },
              error: null,
              meta: { credit_remaining: "AI直答·" + model }
            });
          },
          onerror: () => finish(apiError("AI 请求出错（网络或跨域，请确认脚本 @connect 已包含 " + baseURL + "）")),
          ontimeout: () => finish(apiError("AI 请求超时")),
          onabort: () => finish(apiError("请求已取消"))
        });
      } catch (e) {
        finish(apiError("AI 请求出错"));
      }
    });
  };
  const getAnswer = async (question, context = {}) => {
    var _a, _b, _c;
    const isCurrent = () => {
      var _a2, _b2;
      return !((_a2 = context.signal) == null ? void 0 : _a2.aborted) && (((_b2 = context.isCurrent) == null ? void 0 : _b2.call(context)) ?? true);
    };
    if (!isCurrent())
      return apiError("请求已取消");
    const configStore = useConfigStore();
    // ===== 错题本优先：题库里已保存的官方正确答案（重做时直接用）=====
    try {
      if (typeof ysWrongPoolAnswer === "function") {
        const poolResult = ysWrongPoolAnswer(question, configStore);
        if (poolResult) return poolResult;
      }
    } catch (e) {}
    // ===== 思考结果其次：命中直接用文稿，未命中按设置继续查找 =====
    try {
      if (ysBankEnabled(configStore)) {
        const bankResult = ysBankAnswer(question, configStore);
        if (bankResult) return bankResult;
      }
    } catch (e) {
      console.warn("[优学·习通] 思考结果读取失败，已回落原有答案来源", e);
    }
    const enabledProviders = (configStore.aiProviders || []).filter((p) => p && p.enabled !== false && (p.baseURL || "").trim() && (p.apiKey || "").trim());
    const ensembleOn = (configStore.otherParams.params.find((param) => param.name === "三AI交叉校验") || {}).value !== false;
    if (enabledProviders.length) {
      if (enabledProviders.length > 1 && ensembleOn)
        return answerViaAIEnsemble(question, context, configStore);
      return answerViaAI(enabledProviders[0], question, context, configStore);
    }
    const queryApi = configStore.queryApis[0];
    const consumerToken = ((_a = queryApi == null ? void 0 : queryApi.token) == null ? void 0 : _a.trim()) || "";
    const apiBaseUrl = (queryApi == null ? void 0 : queryApi.url) || OPEN_API_BASE_URL;
    let url2;
    try {
      const baseUrl = new URL(apiBaseUrl);
      if (baseUrl.protocol !== "https:")
        return apiError("开放 API 地址必须使用 HTTPS");
      url2 = withScriptInfoParams(new URL(EXACT_SEARCH_PATH, baseUrl).toString());
    } catch {
      return apiError("开放 API 地址不正确，请检查配置");
    }
    const headers = {
      "Content-Type": "application/json"
    };
    if (consumerToken)
      headers["X-Consumer-Token"] = consumerToken;
    const data = JSON.stringify({
      "stem": ((_b = question.searchText) == null ? void 0 : _b.stem) ?? question.title,
      "options": ((_c = question.searchText) == null ? void 0 : _c.options) ?? question.optionsText,
      "type": question.type
    });
    if (!context.skipDelay)
      await sleep(configStore.otherParams.params[0].value);
    if (!isCurrent())
      return apiError("请求已取消");
    return new Promise((resolve) => {
      var _a2, _b2;
      let settled = false;
      let request;
      const finish = (result) => {
        var _a3;
        if (settled)
          return;
        settled = true;
        (_a3 = context.signal) == null ? void 0 : _a3.removeEventListener("abort", abort);
        resolve(result);
      };
      const abort = () => {
        finish(apiError("请求已取消"));
        request == null ? void 0 : request.abort();
      };
      (_a2 = context.signal) == null ? void 0 : _a2.addEventListener("abort", abort, { once: true });
      if (!isCurrent())
        return abort();
      try {
        request = _GM_xmlhttpRequest({
          url: url2,
          method: "POST",
          headers,
          data,
          timeout: 15e3,
          onload: (response) => {
            var _a3;
            if (!isCurrent())
              return finish(apiError("请求已取消"));
            let result;
            try {
              result = parseExactResponse(JSON.parse(response.responseText), response.status);
            } catch (e) {
              result = apiError("接口响应解析出错");
            }
            if (response.status === 401 && ((_a3 = result.error) == null ? void 0 : _a3.code) === "CLIENT_ERROR") {
              result = apiError("题库鉴权失败，请填写或检查卡密后刷新重试", response.status);
            }
            finish(result);
          },
          onerror: () => finish(apiError("请求出错")),
          ontimeout: () => finish(apiError("请求超时")),
          onabort: () => finish(apiError("请求已取消"))
        });
        if ((_b2 = context.signal) == null ? void 0 : _b2.aborted)
          request == null ? void 0 : request.abort();
      } catch {
        finish(apiError("请求出错"));
      }
    });
  };
  function isFunction(value) {
    return typeof value === "function";
  }
  function hasLift(source) {
    return isFunction(source === null || source === void 0 ? void 0 : source.lift);
  }
  function operate(init) {
    return function(source) {
      if (hasLift(source)) {
        return source.lift(function(liftedSource) {
          try {
            return init(liftedSource, this);
          } catch (err) {
            this.error(err);
          }
        });
      }
      throw new TypeError("Unable to lift unknown Observable type");
    };
  }
  var extendStatics = function(d, b) {
    extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
      d2.__proto__ = b2;
    } || function(d2, b2) {
      for (var p in b2)
        if (Object.prototype.hasOwnProperty.call(b2, p))
          d2[p] = b2[p];
    };
    return extendStatics(d, b);
  };
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1)
        throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f)
        throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _)
        try {
          if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done)
            return t;
          if (y = 0, t)
            op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2])
                _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5)
        throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m)
      return m.call(o);
    if (o && typeof o.length === "number")
      return {
        next: function() {
          if (o && i >= o.length)
            o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m)
      return o;
    var i = m.call(o), r, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done)
        ar.push(r.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r && !r.done && (m = i["return"]))
          m.call(i);
      } finally {
        if (e)
          throw e.error;
      }
    }
    return ar;
  }
  function __spreadArray(to, from2, pack) {
    if (pack || arguments.length === 2)
      for (var i = 0, l = from2.length, ar; i < l; i++) {
        if (ar || !(i in from2)) {
          if (!ar)
            ar = Array.prototype.slice.call(from2, 0, i);
          ar[i] = from2[i];
        }
      }
    return to.concat(ar || Array.prototype.slice.call(from2));
  }
  function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  }
  function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function awaitReturn(f) {
      return function(v) {
        return Promise.resolve(v).then(f, reject);
      };
    }
    function verb(n, f) {
      if (g[n]) {
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
        if (f)
          i[n] = f(i[n]);
      }
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length)
        resume(q[0][0], q[0][1]);
    }
  }
  function __asyncValues(o) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
  };
  var isArrayLike = function(x) {
    return x && typeof x.length === "number" && typeof x !== "function";
  };
  function isPromise(value) {
    return isFunction(value === null || value === void 0 ? void 0 : value.then);
  }
  function createErrorClass(createImpl) {
    var _super = function(instance) {
      Error.call(instance);
      instance.stack = new Error().stack;
    };
    var ctorFunc = createImpl(_super);
    ctorFunc.prototype = Object.create(Error.prototype);
    ctorFunc.prototype.constructor = ctorFunc;
    return ctorFunc;
  }
  var UnsubscriptionError = createErrorClass(function(_super) {
    return function UnsubscriptionErrorImpl(errors) {
      _super(this);
      this.message = errors ? errors.length + " errors occurred during unsubscription:\n" + errors.map(function(err, i) {
        return i + 1 + ") " + err.toString();
      }).join("\n  ") : "";
      this.name = "UnsubscriptionError";
      this.errors = errors;
    };
  });
  function arrRemove(arr, item) {
    if (arr) {
      var index = arr.indexOf(item);
      0 <= index && arr.splice(index, 1);
    }
  }
  var Subscription = function() {
    function Subscription2(initialTeardown) {
      this.initialTeardown = initialTeardown;
      this.closed = false;
      this._parentage = null;
      this._finalizers = null;
    }
    Subscription2.prototype.unsubscribe = function() {
      var e_1, _a, e_2, _b;
      var errors;
      if (!this.closed) {
        this.closed = true;
        var _parentage = this._parentage;
        if (_parentage) {
          this._parentage = null;
          if (Array.isArray(_parentage)) {
            try {
              for (var _parentage_1 = __values(_parentage), _parentage_1_1 = _parentage_1.next(); !_parentage_1_1.done; _parentage_1_1 = _parentage_1.next()) {
                var parent_1 = _parentage_1_1.value;
                parent_1.remove(this);
              }
            } catch (e_1_1) {
              e_1 = { error: e_1_1 };
            } finally {
              try {
                if (_parentage_1_1 && !_parentage_1_1.done && (_a = _parentage_1.return))
                  _a.call(_parentage_1);
              } finally {
                if (e_1)
                  throw e_1.error;
              }
            }
          } else {
            _parentage.remove(this);
          }
        }
        var initialFinalizer = this.initialTeardown;
        if (isFunction(initialFinalizer)) {
          try {
            initialFinalizer();
          } catch (e) {
            errors = e instanceof UnsubscriptionError ? e.errors : [e];
          }
        }
        var _finalizers = this._finalizers;
        if (_finalizers) {
          this._finalizers = null;
          try {
            for (var _finalizers_1 = __values(_finalizers), _finalizers_1_1 = _finalizers_1.next(); !_finalizers_1_1.done; _finalizers_1_1 = _finalizers_1.next()) {
              var finalizer = _finalizers_1_1.value;
              try {
                execFinalizer(finalizer);
              } catch (err) {
                errors = errors !== null && errors !== void 0 ? errors : [];
                if (err instanceof UnsubscriptionError) {
                  errors = __spreadArray(__spreadArray([], __read(errors)), __read(err.errors));
                } else {
                  errors.push(err);
                }
              }
            }
          } catch (e_2_1) {
            e_2 = { error: e_2_1 };
          } finally {
            try {
              if (_finalizers_1_1 && !_finalizers_1_1.done && (_b = _finalizers_1.return))
                _b.call(_finalizers_1);
            } finally {
              if (e_2)
                throw e_2.error;
            }
          }
        }
        if (errors) {
          throw new UnsubscriptionError(errors);
        }
      }
    };
    Subscription2.prototype.add = function(teardown) {
      var _a;
      if (teardown && teardown !== this) {
        if (this.closed) {
          execFinalizer(teardown);
        } else {
          if (teardown instanceof Subscription2) {
            if (teardown.closed || teardown._hasParent(this)) {
              return;
            }
            teardown._addParent(this);
          }
          (this._finalizers = (_a = this._finalizers) !== null && _a !== void 0 ? _a : []).push(teardown);
        }
      }
    };
    Subscription2.prototype._hasParent = function(parent) {
      var _parentage = this._parentage;
      return _parentage === parent || Array.isArray(_parentage) && _parentage.includes(parent);
    };
    Subscription2.prototype._addParent = function(parent) {
      var _parentage = this._parentage;
      this._parentage = Array.isArray(_parentage) ? (_parentage.push(parent), _parentage) : _parentage ? [_parentage, parent] : parent;
    };
    Subscription2.prototype._removeParent = function(parent) {
      var _parentage = this._parentage;
      if (_parentage === parent) {
        this._parentage = null;
      } else if (Array.isArray(_parentage)) {
        arrRemove(_parentage, parent);
      }
    };
    Subscription2.prototype.remove = function(teardown) {
      var _finalizers = this._finalizers;
      _finalizers && arrRemove(_finalizers, teardown);
      if (teardown instanceof Subscription2) {
        teardown._removeParent(this);
      }
    };
    Subscription2.EMPTY = function() {
      var empty = new Subscription2();
      empty.closed = true;
      return empty;
    }();
    return Subscription2;
  }();
  Subscription.EMPTY;
  function isSubscription(value) {
    return value instanceof Subscription || value && "closed" in value && isFunction(value.remove) && isFunction(value.add) && isFunction(value.unsubscribe);
  }
  function execFinalizer(finalizer) {
    if (isFunction(finalizer)) {
      finalizer();
    } else {
      finalizer.unsubscribe();
    }
  }
  var config = {
    onUnhandledError: null,
    onStoppedNotification: null,
    Promise: void 0,
    useDeprecatedSynchronousErrorHandling: false,
    useDeprecatedNextContext: false
  };
  var timeoutProvider = {
    setTimeout: function(handler, timeout) {
      var args = [];
      for (var _i = 2; _i < arguments.length; _i++) {
        args[_i - 2] = arguments[_i];
      }
      return setTimeout.apply(void 0, __spreadArray([handler, timeout], __read(args)));
    },
    clearTimeout: function(handle) {
      return (clearTimeout)(handle);
    },
    delegate: void 0
  };
  function reportUnhandledError(err) {
    timeoutProvider.setTimeout(function() {
      {
        throw err;
      }
    });
  }
  function noop() {
  }
  function errorContext(cb) {
    {
      cb();
    }
  }
  var Subscriber = function(_super) {
    __extends(Subscriber2, _super);
    function Subscriber2(destination) {
      var _this = _super.call(this) || this;
      _this.isStopped = false;
      if (destination) {
        _this.destination = destination;
        if (isSubscription(destination)) {
          destination.add(_this);
        }
      } else {
        _this.destination = EMPTY_OBSERVER;
      }
      return _this;
    }
    Subscriber2.create = function(next, error, complete) {
      return new SafeSubscriber(next, error, complete);
    };
    Subscriber2.prototype.next = function(value) {
      if (this.isStopped)
        ;
      else {
        this._next(value);
      }
    };
    Subscriber2.prototype.error = function(err) {
      if (this.isStopped)
        ;
      else {
        this.isStopped = true;
        this._error(err);
      }
    };
    Subscriber2.prototype.complete = function() {
      if (this.isStopped)
        ;
      else {
        this.isStopped = true;
        this._complete();
      }
    };
    Subscriber2.prototype.unsubscribe = function() {
      if (!this.closed) {
        this.isStopped = true;
        _super.prototype.unsubscribe.call(this);
        this.destination = null;
      }
    };
    Subscriber2.prototype._next = function(value) {
      this.destination.next(value);
    };
    Subscriber2.prototype._error = function(err) {
      try {
        this.destination.error(err);
      } finally {
        this.unsubscribe();
      }
    };
    Subscriber2.prototype._complete = function() {
      try {
        this.destination.complete();
      } finally {
        this.unsubscribe();
      }
    };
    return Subscriber2;
  }(Subscription);
  var _bind = Function.prototype.bind;
  function bind(fn, thisArg) {
    return _bind.call(fn, thisArg);
  }
  var ConsumerObserver = function() {
    function ConsumerObserver2(partialObserver) {
      this.partialObserver = partialObserver;
    }
    ConsumerObserver2.prototype.next = function(value) {
      var partialObserver = this.partialObserver;
      if (partialObserver.next) {
        try {
          partialObserver.next(value);
        } catch (error) {
          handleUnhandledError(error);
        }
      }
    };
    ConsumerObserver2.prototype.error = function(err) {
      var partialObserver = this.partialObserver;
      if (partialObserver.error) {
        try {
          partialObserver.error(err);
        } catch (error) {
          handleUnhandledError(error);
        }
      } else {
        handleUnhandledError(err);
      }
    };
    ConsumerObserver2.prototype.complete = function() {
      var partialObserver = this.partialObserver;
      if (partialObserver.complete) {
        try {
          partialObserver.complete();
        } catch (error) {
          handleUnhandledError(error);
        }
      }
    };
    return ConsumerObserver2;
  }();
  var SafeSubscriber = function(_super) {
    __extends(SafeSubscriber2, _super);
    function SafeSubscriber2(observerOrNext, error, complete) {
      var _this = _super.call(this) || this;
      var partialObserver;
      if (isFunction(observerOrNext) || !observerOrNext) {
        partialObserver = {
          next: observerOrNext !== null && observerOrNext !== void 0 ? observerOrNext : void 0,
          error: error !== null && error !== void 0 ? error : void 0,
          complete: complete !== null && complete !== void 0 ? complete : void 0
        };
      } else {
        var context_1;
        if (_this && config.useDeprecatedNextContext) {
          context_1 = Object.create(observerOrNext);
          context_1.unsubscribe = function() {
            return _this.unsubscribe();
          };
          partialObserver = {
            next: observerOrNext.next && bind(observerOrNext.next, context_1),
            error: observerOrNext.error && bind(observerOrNext.error, context_1),
            complete: observerOrNext.complete && bind(observerOrNext.complete, context_1)
          };
        } else {
          partialObserver = observerOrNext;
        }
      }
      _this.destination = new ConsumerObserver(partialObserver);
      return _this;
    }
    return SafeSubscriber2;
  }(Subscriber);
  function handleUnhandledError(error) {
    {
      reportUnhandledError(error);
    }
  }
  function defaultErrorHandler(err) {
    throw err;
  }
  var EMPTY_OBSERVER = {
    closed: true,
    next: noop,
    error: defaultErrorHandler,
    complete: noop
  };
  var observable = function() {
    return typeof Symbol === "function" && Symbol.observable || "@@observable";
  }();
  function identity(x) {
    return x;
  }
  function pipeFromArray(fns) {
    if (fns.length === 0) {
      return identity;
    }
    if (fns.length === 1) {
      return fns[0];
    }
    return function piped(input) {
      return fns.reduce(function(prev, fn) {
        return fn(prev);
      }, input);
    };
  }
  var Observable = function() {
    function Observable2(subscribe) {
      if (subscribe) {
        this._subscribe = subscribe;
      }
    }
    Observable2.prototype.lift = function(operator) {
      var observable2 = new Observable2();
      observable2.source = this;
      observable2.operator = operator;
      return observable2;
    };
    Observable2.prototype.subscribe = function(observerOrNext, error, complete) {
      var _this = this;
      var subscriber = isSubscriber(observerOrNext) ? observerOrNext : new SafeSubscriber(observerOrNext, error, complete);
      errorContext(function() {
        var _a = _this, operator = _a.operator, source = _a.source;
        subscriber.add(operator ? operator.call(subscriber, source) : source ? _this._subscribe(subscriber) : _this._trySubscribe(subscriber));
      });
      return subscriber;
    };
    Observable2.prototype._trySubscribe = function(sink) {
      try {
        return this._subscribe(sink);
      } catch (err) {
        sink.error(err);
      }
    };
    Observable2.prototype.forEach = function(next, promiseCtor) {
      var _this = this;
      promiseCtor = getPromiseCtor(promiseCtor);
      return new promiseCtor(function(resolve, reject) {
        var subscriber = new SafeSubscriber({
          next: function(value) {
            try {
              next(value);
            } catch (err) {
              reject(err);
              subscriber.unsubscribe();
            }
          },
          error: reject,
          complete: resolve
        });
        _this.subscribe(subscriber);
      });
    };
    Observable2.prototype._subscribe = function(subscriber) {
      var _a;
      return (_a = this.source) === null || _a === void 0 ? void 0 : _a.subscribe(subscriber);
    };
    Observable2.prototype[observable] = function() {
      return this;
    };
    Observable2.prototype.pipe = function() {
      var operations = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        operations[_i] = arguments[_i];
      }
      return pipeFromArray(operations)(this);
    };
    Observable2.prototype.toPromise = function(promiseCtor) {
      var _this = this;
      promiseCtor = getPromiseCtor(promiseCtor);
      return new promiseCtor(function(resolve, reject) {
        var value;
        _this.subscribe(function(x) {
          return value = x;
        }, function(err) {
          return reject(err);
        }, function() {
          return resolve(value);
        });
      });
    };
    Observable2.create = function(subscribe) {
      return new Observable2(subscribe);
    };
    return Observable2;
  }();
  function getPromiseCtor(promiseCtor) {
    var _a;
    return (_a = promiseCtor !== null && promiseCtor !== void 0 ? promiseCtor : config.Promise) !== null && _a !== void 0 ? _a : Promise;
  }
  function isObserver(value) {
    return value && isFunction(value.next) && isFunction(value.error) && isFunction(value.complete);
  }
  function isSubscriber(value) {
    return value && value instanceof Subscriber || isObserver(value) && isSubscription(value);
  }
  function isInteropObservable(input) {
    return isFunction(input[observable]);
  }
  function isAsyncIterable(obj) {
    return Symbol.asyncIterator && isFunction(obj === null || obj === void 0 ? void 0 : obj[Symbol.asyncIterator]);
  }
  function createInvalidObservableTypeError(input) {
    return new TypeError("You provided " + (input !== null && typeof input === "object" ? "an invalid object" : "'" + input + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
  }
  function getSymbolIterator() {
    if (typeof Symbol !== "function" || !Symbol.iterator) {
      return "@@iterator";
    }
    return Symbol.iterator;
  }
  var iterator = getSymbolIterator();
  function isIterable(input) {
    return isFunction(input === null || input === void 0 ? void 0 : input[iterator]);
  }
  function readableStreamLikeToAsyncGenerator(readableStream) {
    return __asyncGenerator(this, arguments, function readableStreamLikeToAsyncGenerator_1() {
      var reader, _a, value, done;
      return __generator(this, function(_b) {
        switch (_b.label) {
          case 0:
            reader = readableStream.getReader();
            _b.label = 1;
          case 1:
            _b.trys.push([1, , 9, 10]);
            _b.label = 2;
          case 2:
            return [4, __await(reader.read())];
          case 3:
            _a = _b.sent(), value = _a.value, done = _a.done;
            if (!done)
              return [3, 5];
            return [4, __await(void 0)];
          case 4:
            return [2, _b.sent()];
          case 5:
            return [4, __await(value)];
          case 6:
            return [4, _b.sent()];
          case 7:
            _b.sent();
            return [3, 2];
          case 8:
            return [3, 10];
          case 9:
            reader.releaseLock();
            return [7];
          case 10:
            return [2];
        }
      });
    });
  }
  function isReadableStreamLike(obj) {
    return isFunction(obj === null || obj === void 0 ? void 0 : obj.getReader);
  }
  function innerFrom(input) {
    if (input instanceof Observable) {
      return input;
    }
    if (input != null) {
      if (isInteropObservable(input)) {
        return fromInteropObservable(input);
      }
      if (isArrayLike(input)) {
        return fromArrayLike(input);
      }
      if (isPromise(input)) {
        return fromPromise(input);
      }
      if (isAsyncIterable(input)) {
        return fromAsyncIterable(input);
      }
      if (isIterable(input)) {
        return fromIterable(input);
      }
      if (isReadableStreamLike(input)) {
        return fromReadableStreamLike(input);
      }
    }
    throw createInvalidObservableTypeError(input);
  }
  function fromInteropObservable(obj) {
    return new Observable(function(subscriber) {
      var obs = obj[observable]();
      if (isFunction(obs.subscribe)) {
        return obs.subscribe(subscriber);
      }
      throw new TypeError("Provided object does not correctly implement Symbol.observable");
    });
  }
  function fromArrayLike(array) {
    return new Observable(function(subscriber) {
      for (var i = 0; i < array.length && !subscriber.closed; i++) {
        subscriber.next(array[i]);
      }
      subscriber.complete();
    });
  }
  function fromPromise(promise) {
    return new Observable(function(subscriber) {
      promise.then(function(value) {
        if (!subscriber.closed) {
          subscriber.next(value);
          subscriber.complete();
        }
      }, function(err) {
        return subscriber.error(err);
      }).then(null, reportUnhandledError);
    });
  }
  function fromIterable(iterable) {
    return new Observable(function(subscriber) {
      var e_1, _a;
      try {
        for (var iterable_1 = __values(iterable), iterable_1_1 = iterable_1.next(); !iterable_1_1.done; iterable_1_1 = iterable_1.next()) {
          var value = iterable_1_1.value;
          subscriber.next(value);
          if (subscriber.closed) {
            return;
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (iterable_1_1 && !iterable_1_1.done && (_a = iterable_1.return))
            _a.call(iterable_1);
        } finally {
          if (e_1)
            throw e_1.error;
        }
      }
      subscriber.complete();
    });
  }
  function fromAsyncIterable(asyncIterable) {
    return new Observable(function(subscriber) {
      process(asyncIterable, subscriber).catch(function(err) {
        return subscriber.error(err);
      });
    });
  }
  function fromReadableStreamLike(readableStream) {
    return fromAsyncIterable(readableStreamLikeToAsyncGenerator(readableStream));
  }
  function process(asyncIterable, subscriber) {
    var asyncIterable_1, asyncIterable_1_1;
    var e_2, _a;
    return __awaiter(this, void 0, void 0, function() {
      var value, e_2_1;
      return __generator(this, function(_b) {
        switch (_b.label) {
          case 0:
            _b.trys.push([0, 5, 6, 11]);
            asyncIterable_1 = __asyncValues(asyncIterable);
            _b.label = 1;
          case 1:
            return [4, asyncIterable_1.next()];
          case 2:
            if (!(asyncIterable_1_1 = _b.sent(), !asyncIterable_1_1.done))
              return [3, 4];
            value = asyncIterable_1_1.value;
            subscriber.next(value);
            if (subscriber.closed) {
              return [2];
            }
            _b.label = 3;
          case 3:
            return [3, 1];
          case 4:
            return [3, 11];
          case 5:
            e_2_1 = _b.sent();
            e_2 = { error: e_2_1 };
            return [3, 11];
          case 6:
            _b.trys.push([6, , 9, 10]);
            if (!(asyncIterable_1_1 && !asyncIterable_1_1.done && (_a = asyncIterable_1.return)))
              return [3, 8];
            return [4, _a.call(asyncIterable_1)];
          case 7:
            _b.sent();
            _b.label = 8;
          case 8:
            return [3, 10];
          case 9:
            if (e_2)
              throw e_2.error;
            return [7];
          case 10:
            return [7];
          case 11:
            subscriber.complete();
            return [2];
        }
      });
    });
  }
  function createOperatorSubscriber(destination, onNext, onComplete, onError, onFinalize) {
    return new OperatorSubscriber(destination, onNext, onComplete, onError, onFinalize);
  }
  var OperatorSubscriber = function(_super) {
    __extends(OperatorSubscriber2, _super);
    function OperatorSubscriber2(destination, onNext, onComplete, onError, onFinalize, shouldUnsubscribe) {
      var _this = _super.call(this, destination) || this;
      _this.onFinalize = onFinalize;
      _this.shouldUnsubscribe = shouldUnsubscribe;
      _this._next = onNext ? function(value) {
        try {
          onNext(value);
        } catch (err) {
          destination.error(err);
        }
      } : _super.prototype._next;
      _this._error = onError ? function(err) {
        try {
          onError(err);
        } catch (err2) {
          destination.error(err2);
        } finally {
          this.unsubscribe();
        }
      } : _super.prototype._error;
      _this._complete = onComplete ? function() {
        try {
          onComplete();
        } catch (err) {
          destination.error(err);
        } finally {
          this.unsubscribe();
        }
      } : _super.prototype._complete;
      return _this;
    }
    OperatorSubscriber2.prototype.unsubscribe = function() {
      var _a;
      if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
        var closed_1 = this.closed;
        _super.prototype.unsubscribe.call(this);
        !closed_1 && ((_a = this.onFinalize) === null || _a === void 0 ? void 0 : _a.call(this));
      }
    };
    return OperatorSubscriber2;
  }(Subscriber);
  function executeSchedule(parentSubscription, scheduler, work, delay, repeat) {
    if (delay === void 0) {
      delay = 0;
    }
    if (repeat === void 0) {
      repeat = false;
    }
    var scheduleSubscription = scheduler.schedule(function() {
      work();
      if (repeat) {
        parentSubscription.add(this.schedule(null, delay));
      } else {
        this.unsubscribe();
      }
    }, delay);
    parentSubscription.add(scheduleSubscription);
    if (!repeat) {
      return scheduleSubscription;
    }
  }
  function map(project, thisArg) {
    return operate(function(source, subscriber) {
      var index = 0;
      source.subscribe(createOperatorSubscriber(subscriber, function(value) {
        subscriber.next(project.call(thisArg, value, index++));
      }));
    });
  }
  function mergeInternals(source, subscriber, project, concurrent, onBeforeNext, expand, innerSubScheduler, additionalFinalizer) {
    var buffer = [];
    var active = 0;
    var index = 0;
    var isComplete = false;
    var checkComplete = function() {
      if (isComplete && !buffer.length && !active) {
        subscriber.complete();
      }
    };
    var outerNext = function(value) {
      return active < concurrent ? doInnerSub(value) : buffer.push(value);
    };
    var doInnerSub = function(value) {
      expand && subscriber.next(value);
      active++;
      var innerComplete = false;
      innerFrom(project(value, index++)).subscribe(createOperatorSubscriber(subscriber, function(innerValue) {
        onBeforeNext === null || onBeforeNext === void 0 ? void 0 : onBeforeNext(innerValue);
        if (expand) {
          outerNext(innerValue);
        } else {
          subscriber.next(innerValue);
        }
      }, function() {
        innerComplete = true;
      }, void 0, function() {
        if (innerComplete) {
          try {
            active--;
            var _loop_1 = function() {
              var bufferedValue = buffer.shift();
              if (innerSubScheduler) {
                executeSchedule(subscriber, innerSubScheduler, function() {
                  return doInnerSub(bufferedValue);
                });
              } else {
                doInnerSub(bufferedValue);
              }
            };
            while (buffer.length && active < concurrent) {
              _loop_1();
            }
            checkComplete();
          } catch (err) {
            subscriber.error(err);
          }
        }
      }));
    };
    source.subscribe(createOperatorSubscriber(subscriber, outerNext, function() {
      isComplete = true;
      checkComplete();
    }));
    return function() {
      additionalFinalizer === null || additionalFinalizer === void 0 ? void 0 : additionalFinalizer();
    };
  }
  function mergeMap(project, resultSelector, concurrent) {
    if (concurrent === void 0) {
      concurrent = Infinity;
    }
    if (isFunction(resultSelector)) {
      return mergeMap(function(a, i) {
        return map(function(b, ii) {
          return resultSelector(a, b, i, ii);
        })(innerFrom(project(a, i)));
      }, concurrent);
    } else if (typeof resultSelector === "number") {
      concurrent = resultSelector;
    }
    return operate(function(source, subscriber) {
      return mergeInternals(source, subscriber, project, concurrent);
    });
  }
  function mergeAll(concurrent) {
    if (concurrent === void 0) {
      concurrent = Infinity;
    }
    return mergeMap(identity, concurrent);
  }
  function concatAll() {
    return mergeAll(1);
  }
  function concatMap(project, resultSelector) {
    return isFunction(resultSelector) ? mergeMap(project, resultSelector, 1) : mergeMap(project, 1);
  }
  class FrameTree {
    static getIframes(element) {
      return Array.from(element.querySelectorAll("iframe"));
    }
    static getAllNestedIframes(element) {
      const iframes = FrameTree.getIframes(element);
      if (iframes.length === 0) {
        return rxjs.of([]);
      } else {
        return rxjs.from(iframes).pipe(
          mergeMap(
            (iframe) => new rxjs.Observable((subscriber) => {
              if (iframe.contentDocument) {
                const iframeDocument = iframe.contentDocument;
                const nestedIframes = FrameTree.getAllNestedIframes(iframeDocument.documentElement);
                nestedIframes.subscribe((nestedIframes2) => {
                  subscriber.next([iframe, ...nestedIframes2]);
                  subscriber.complete();
                });
              } else {
                subscriber.next([]);
                subscriber.complete();
              }
            })
          ),
          concatAll(),
          rxjs.toArray()
        );
      }
    }
  }
  var Typr$1 = {};
  var Typr = {};
  Typr.parse = function(buff) {
    var bin = Typr._bin;
    var data = new Uint8Array(buff);
    var tag = bin.readASCII(data, 0, 4);
    if (tag == "ttcf") {
      var offset = 4;
      bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var numF = bin.readUint(data, offset);
      offset += 4;
      var fnts = [];
      for (var i = 0; i < numF; i++) {
        var foff = bin.readUint(data, offset);
        offset += 4;
        fnts.push(Typr._readFont(data, foff));
      }
      return fnts;
    } else
      return [Typr._readFont(data, 0)];
  };
  Typr._readFont = function(data, offset) {
    var bin = Typr._bin;
    var ooff = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var tags = [
      "cmap",
      "head",
      "hhea",
      "maxp",
      "hmtx",
      "name",
      "OS/2",
      "post",
      //"cvt",
      //"fpgm",
      "loca",
      "glyf",
      "kern",
      //"prep"
      //"gasp"
      "CFF ",
      "GPOS",
      "GSUB",
      "SVG "
      //"VORG",
    ];
    var obj = { _data: data, _offset: ooff };
    var tabs = {};
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      var length = bin.readUint(data, offset);
      offset += 4;
      tabs[tag] = { offset: toffset, length };
    }
    for (var i = 0; i < tags.length; i++) {
      var t = tags[i];
      if (tabs[t])
        obj[t.trim()] = Typr[t.trim()].parse(data, tabs[t].offset, tabs[t].length, obj);
    }
    return obj;
  };
  Typr._tabOffset = function(data, tab, foff) {
    var bin = Typr._bin;
    var numTables = bin.readUshort(data, foff + 4);
    var offset = foff + 12;
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      if (tag == tab)
        return toffset;
    }
    return 0;
  };
  Typr._bin = {
    readFixed: function(data, o) {
      return (data[o] << 8 | data[o + 1]) + (data[o + 2] << 8 | data[o + 3]) / (256 * 256 + 4);
    },
    readF2dot14: function(data, o) {
      var num = Typr._bin.readShort(data, o);
      return num / 16384;
    },
    readInt: function(buff, p) {
      return Typr._bin._view(buff).getInt32(p);
    },
    readInt8: function(buff, p) {
      return Typr._bin._view(buff).getInt8(p);
    },
    readShort: function(buff, p) {
      return Typr._bin._view(buff).getInt16(p);
    },
    readUshort: function(buff, p) {
      return Typr._bin._view(buff).getUint16(p);
    },
    readUshorts: function(buff, p, len) {
      var arr = [];
      for (var i = 0; i < len; i++)
        arr.push(Typr._bin.readUshort(buff, p + i * 2));
      return arr;
    },
    readUint: function(buff, p) {
      return Typr._bin._view(buff).getUint32(p);
    },
    readUint64: function(buff, p) {
      return Typr._bin.readUint(buff, p) * (4294967295 + 1) + Typr._bin.readUint(buff, p + 4);
    },
    readASCII: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++)
        s += String.fromCharCode(buff[p + i]);
      return s;
    },
    readUnicode: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++) {
        var c = buff[p++] << 8 | buff[p++];
        s += String.fromCharCode(c);
      }
      return s;
    },
    _tdec: typeof window !== "undefined" && window["TextDecoder"] ? new window["TextDecoder"]() : null,
    readUTF8: function(buff, p, l) {
      var tdec = Typr._bin._tdec;
      if (tdec && p == 0 && l == buff.length)
        return tdec["decode"](buff);
      return Typr._bin.readASCII(buff, p, l);
    },
    readBytes: function(buff, p, l) {
      var arr = [];
      for (var i = 0; i < l; i++)
        arr.push(buff[p + i]);
      return arr;
    },
    readASCIIArray: function(buff, p, l) {
      var s = [];
      for (var i = 0; i < l; i++)
        s.push(String.fromCharCode(buff[p + i]));
      return s;
    },
    _view: function(buff) {
      return buff._dataView || (buff._dataView = buff.buffer ? new DataView(buff.buffer, buff.byteOffset, buff.byteLength) : new DataView(new Uint8Array(buff).buffer));
    }
  };
  Typr._lctf = {};
  Typr._lctf.parse = function(data, offset, length, font, subt) {
    var bin = Typr._bin;
    var obj = {};
    var offset0 = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var offScriptList = bin.readUshort(data, offset);
    offset += 2;
    var offFeatureList = bin.readUshort(data, offset);
    offset += 2;
    var offLookupList = bin.readUshort(data, offset);
    offset += 2;
    obj.scriptList = Typr._lctf.readScriptList(data, offset0 + offScriptList);
    obj.featureList = Typr._lctf.readFeatureList(data, offset0 + offFeatureList);
    obj.lookupList = Typr._lctf.readLookupList(data, offset0 + offLookupList, subt);
    return obj;
  };
  Typr._lctf.readLookupList = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var lut = Typr._lctf.readLookupTable(data, offset0 + noff, subt);
      obj.push(lut);
    }
    return obj;
  };
  Typr._lctf.readLookupTable = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = { tabs: [] };
    obj.ltype = bin.readUshort(data, offset);
    offset += 2;
    obj.flag = bin.readUshort(data, offset);
    offset += 2;
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    var ltype = obj.ltype;
    for (var i = 0; i < cnt; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var tab = subt(data, ltype, offset0 + noff, obj);
      obj.tabs.push(tab);
    }
    return obj;
  };
  Typr._lctf.numOfOnes = function(n) {
    var num = 0;
    for (var i = 0; i < 32; i++)
      if ((n >>> i & 1) != 0)
        num++;
    return num;
  };
  Typr._lctf.readClassDef = function(data, offset) {
    var bin = Typr._bin;
    var obj = [];
    var format = bin.readUshort(data, offset);
    offset += 2;
    if (format == 1) {
      var startGlyph = bin.readUshort(data, offset);
      offset += 2;
      var glyphCount = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < glyphCount; i++) {
        obj.push(startGlyph + i);
        obj.push(startGlyph + i);
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    if (format == 2) {
      var count = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < count; i++) {
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    return obj;
  };
  Typr._lctf.getInterval = function(tab, val) {
    for (var i = 0; i < tab.length; i += 3) {
      var start = tab[i], end = tab[i + 1];
      tab[i + 2];
      if (start <= val && val <= end)
        return i;
    }
    return -1;
  };
  Typr._lctf.readCoverage = function(data, offset) {
    var bin = Typr._bin;
    var cvg = {};
    cvg.fmt = bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    if (cvg.fmt == 1)
      cvg.tab = bin.readUshorts(data, offset, count);
    if (cvg.fmt == 2)
      cvg.tab = bin.readUshorts(data, offset, count * 3);
    return cvg;
  };
  Typr._lctf.coverageIndex = function(cvg, val) {
    var tab = cvg.tab;
    if (cvg.fmt == 1)
      return tab.indexOf(val);
    if (cvg.fmt == 2) {
      var ind = Typr._lctf.getInterval(tab, val);
      if (ind != -1)
        return tab[ind + 2] + (val - tab[ind]);
    }
    return -1;
  };
  Typr._lctf.readFeatureList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var feat = Typr._lctf.readFeatureTable(data, offset0 + noff);
      feat.tag = tag.trim();
      obj.push(feat);
    }
    return obj;
  };
  Typr._lctf.readFeatureTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var feat = {};
    var featureParams = bin.readUshort(data, offset);
    offset += 2;
    if (featureParams > 0) {
      feat.featureParams = offset0 + featureParams;
    }
    var lookupCount = bin.readUshort(data, offset);
    offset += 2;
    feat.tab = [];
    for (var i = 0; i < lookupCount; i++)
      feat.tab.push(bin.readUshort(data, offset + 2 * i));
    return feat;
  };
  Typr._lctf.readScriptList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readScriptTable(data, offset0 + noff);
    }
    return obj;
  };
  Typr._lctf.readScriptTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var defLangSysOff = bin.readUshort(data, offset);
    offset += 2;
    if (defLangSysOff > 0) {
      obj["default"] = Typr._lctf.readLangSysTable(data, offset0 + defLangSysOff);
    }
    var langSysCount = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < langSysCount; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var langSysOff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readLangSysTable(data, offset0 + langSysOff);
    }
    return obj;
  };
  Typr._lctf.readLangSysTable = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    obj.reqFeature = bin.readUshort(data, offset);
    offset += 2;
    var featureCount = bin.readUshort(data, offset);
    offset += 2;
    obj.features = bin.readUshorts(data, offset, featureCount);
    return obj;
  };
  Typr.CFF = {};
  Typr.CFF.parse = function(data, offset, length) {
    var bin = Typr._bin;
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    var ninds = [];
    offset = Typr.CFF.readIndex(data, offset, ninds);
    var names = [];
    for (var i = 0; i < ninds.length - 1; i++)
      names.push(bin.readASCII(data, offset + ninds[i], ninds[i + 1] - ninds[i]));
    offset += ninds[ninds.length - 1];
    var tdinds = [];
    offset = Typr.CFF.readIndex(data, offset, tdinds);
    var topDicts = [];
    for (var i = 0; i < tdinds.length - 1; i++)
      topDicts.push(Typr.CFF.readDict(data, offset + tdinds[i], offset + tdinds[i + 1]));
    offset += tdinds[tdinds.length - 1];
    var topdict = topDicts[0];
    var sinds = [];
    offset = Typr.CFF.readIndex(data, offset, sinds);
    var strings = [];
    for (var i = 0; i < sinds.length - 1; i++)
      strings.push(bin.readASCII(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
    offset += sinds[sinds.length - 1];
    Typr.CFF.readSubrs(data, offset, topdict);
    if (topdict.CharStrings) {
      offset = topdict.CharStrings;
      var sinds = [];
      offset = Typr.CFF.readIndex(data, offset, sinds);
      var cstr = [];
      for (var i = 0; i < sinds.length - 1; i++)
        cstr.push(bin.readBytes(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
      topdict.CharStrings = cstr;
    }
    if (topdict.ROS) {
      offset = topdict.FDArray;
      var fdind = [];
      offset = Typr.CFF.readIndex(data, offset, fdind);
      topdict.FDArray = [];
      for (var i = 0; i < fdind.length - 1; i++) {
        var dict = Typr.CFF.readDict(data, offset + fdind[i], offset + fdind[i + 1]);
        Typr.CFF._readFDict(data, dict, strings);
        topdict.FDArray.push(dict);
      }
      offset += fdind[fdind.length - 1];
      offset = topdict.FDSelect;
      topdict.FDSelect = [];
      var fmt = data[offset];
      offset++;
      if (fmt == 3) {
        var rns = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < rns + 1; i++) {
          topdict.FDSelect.push(bin.readUshort(data, offset), data[offset + 2]);
          offset += 3;
        }
      } else
        throw fmt;
    }
    if (topdict.Encoding)
      topdict.Encoding = Typr.CFF.readEncoding(data, topdict.Encoding, topdict.CharStrings.length);
    if (topdict.charset)
      topdict.charset = Typr.CFF.readCharset(data, topdict.charset, topdict.CharStrings.length);
    Typr.CFF._readFDict(data, topdict, strings);
    return topdict;
  };
  Typr.CFF._readFDict = function(data, dict, ss) {
    var offset;
    if (dict.Private) {
      offset = dict.Private[1];
      dict.Private = Typr.CFF.readDict(data, offset, offset + dict.Private[0]);
      if (dict.Private.Subrs)
        Typr.CFF.readSubrs(data, offset + dict.Private.Subrs, dict.Private);
    }
    for (var p in dict)
      if (["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(p) != -1)
        dict[p] = ss[dict[p] - 426 + 35];
  };
  Typr.CFF.readSubrs = function(data, offset, obj) {
    var bin = Typr._bin;
    var gsubinds = [];
    offset = Typr.CFF.readIndex(data, offset, gsubinds);
    var bias, nSubrs = gsubinds.length;
    if (nSubrs < 1240)
      bias = 107;
    else if (nSubrs < 33900)
      bias = 1131;
    else
      bias = 32768;
    obj.Bias = bias;
    obj.Subrs = [];
    for (var i = 0; i < gsubinds.length - 1; i++)
      obj.Subrs.push(bin.readBytes(data, offset + gsubinds[i], gsubinds[i + 1] - gsubinds[i]));
  };
  Typr.CFF.tableSE = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    0,
    111,
    112,
    113,
    114,
    0,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    0,
    123,
    0,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    0,
    132,
    133,
    0,
    134,
    135,
    136,
    137,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    138,
    0,
    139,
    0,
    0,
    0,
    0,
    140,
    141,
    142,
    143,
    0,
    0,
    0,
    0,
    0,
    144,
    0,
    0,
    0,
    145,
    0,
    0,
    146,
    147,
    148,
    149,
    0,
    0,
    0,
    0
  ];
  Typr.CFF.glyphByUnicode = function(cff, code) {
    for (var i = 0; i < cff.charset.length; i++)
      if (cff.charset[i] == code)
        return i;
    return -1;
  };
  Typr.CFF.glyphBySE = function(cff, charcode) {
    if (charcode < 0 || charcode > 255)
      return -1;
    return Typr.CFF.glyphByUnicode(cff, Typr.CFF.tableSE[charcode]);
  };
  Typr.CFF.readEncoding = function(data, offset, num) {
    Typr._bin;
    var array = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      var nCodes = data[offset];
      offset++;
      for (var i = 0; i < nCodes; i++)
        array.push(data[offset + i]);
    } else
      throw "error: unknown encoding format: " + format;
    return array;
  };
  Typr.CFF.readCharset = function(data, offset, num) {
    var bin = Typr._bin;
    var charset = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      for (var i = 0; i < num; i++) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        charset.push(first);
      }
    } else if (format == 1 || format == 2) {
      while (charset.length < num) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        var nLeft = 0;
        if (format == 1) {
          nLeft = data[offset];
          offset++;
        } else {
          nLeft = bin.readUshort(data, offset);
          offset += 2;
        }
        for (var i = 0; i <= nLeft; i++) {
          charset.push(first);
          first++;
        }
      }
    } else
      throw "error: format: " + format;
    return charset;
  };
  Typr.CFF.readIndex = function(data, offset, inds) {
    var bin = Typr._bin;
    var count = bin.readUshort(data, offset) + 1;
    offset += 2;
    var offsize = data[offset];
    offset++;
    if (offsize == 1)
      for (var i = 0; i < count; i++)
        inds.push(data[offset + i]);
    else if (offsize == 2)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUshort(data, offset + i * 2));
    else if (offsize == 3)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUint(data, offset + i * 3 - 1) & 16777215);
    else if (count != 1)
      throw "unsupported offset size: " + offsize + ", count: " + count;
    offset += count * offsize;
    return offset - 1;
  };
  Typr.CFF.getCharString = function(data, offset, o) {
    var bin = Typr._bin;
    var b0 = data[offset], b1 = data[offset + 1];
    data[offset + 2];
    data[offset + 3];
    data[offset + 4];
    var vs = 1;
    var op = null, val = null;
    if (b0 <= 20) {
      op = b0;
      vs = 1;
    }
    if (b0 == 12) {
      op = b0 * 100 + b1;
      vs = 2;
    }
    if (21 <= b0 && b0 <= 27) {
      op = b0;
      vs = 1;
    }
    if (b0 == 28) {
      val = bin.readShort(data, offset + 1);
      vs = 3;
    }
    if (29 <= b0 && b0 <= 31) {
      op = b0;
      vs = 1;
    }
    if (32 <= b0 && b0 <= 246) {
      val = b0 - 139;
      vs = 1;
    }
    if (247 <= b0 && b0 <= 250) {
      val = (b0 - 247) * 256 + b1 + 108;
      vs = 2;
    }
    if (251 <= b0 && b0 <= 254) {
      val = -(b0 - 251) * 256 - b1 - 108;
      vs = 2;
    }
    if (b0 == 255) {
      val = bin.readInt(data, offset + 1) / 65535;
      vs = 5;
    }
    o.val = val != null ? val : "o" + op;
    o.size = vs;
  };
  Typr.CFF.readCharString = function(data, offset, length) {
    var end = offset + length;
    var bin = Typr._bin;
    var arr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var op = null, val = null;
      if (b0 <= 20) {
        op = b0;
        vs = 1;
      }
      if (b0 == 12) {
        op = b0 * 100 + b1;
        vs = 2;
      }
      if (b0 == 19 || b0 == 20) {
        op = b0;
        vs = 2;
      }
      if (21 <= b0 && b0 <= 27) {
        op = b0;
        vs = 1;
      }
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (29 <= b0 && b0 <= 31) {
        op = b0;
        vs = 1;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
      }
      arr.push(val != null ? val : "o" + op);
      offset += vs;
    }
    return arr;
  };
  Typr.CFF.readDict = function(data, offset, end) {
    var bin = Typr._bin;
    var dict = {};
    var carr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var key = null, val = null;
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (b0 == 29) {
        val = bin.readInt(data, offset + 1);
        vs = 5;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
        throw "unknown number";
      }
      if (b0 == 30) {
        var nibs = [];
        vs = 1;
        while (true) {
          var b = data[offset + vs];
          vs++;
          var nib0 = b >> 4, nib1 = b & 15;
          if (nib0 != 15)
            nibs.push(nib0);
          if (nib1 != 15)
            nibs.push(nib1);
          if (nib1 == 15)
            break;
        }
        var s = "";
        var chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"];
        for (var i = 0; i < nibs.length; i++)
          s += chars[nibs[i]];
        val = parseFloat(s);
      }
      if (b0 <= 21) {
        var keys = [
          "version",
          "Notice",
          "FullName",
          "FamilyName",
          "Weight",
          "FontBBox",
          "BlueValues",
          "OtherBlues",
          "FamilyBlues",
          "FamilyOtherBlues",
          "StdHW",
          "StdVW",
          "escape",
          "UniqueID",
          "XUID",
          "charset",
          "Encoding",
          "CharStrings",
          "Private",
          "Subrs",
          "defaultWidthX",
          "nominalWidthX"
        ];
        key = keys[b0];
        vs = 1;
        if (b0 == 12) {
          var keys = [
            "Copyright",
            "isFixedPitch",
            "ItalicAngle",
            "UnderlinePosition",
            "UnderlineThickness",
            "PaintType",
            "CharstringType",
            "FontMatrix",
            "StrokeWidth",
            "BlueScale",
            "BlueShift",
            "BlueFuzz",
            "StemSnapH",
            "StemSnapV",
            "ForceBold",
            0,
            0,
            "LanguageGroup",
            "ExpansionFactor",
            "initialRandomSeed",
            "SyntheticBase",
            "PostScript",
            "BaseFontName",
            "BaseFontBlend",
            0,
            0,
            0,
            0,
            0,
            0,
            "ROS",
            "CIDFontVersion",
            "CIDFontRevision",
            "CIDFontType",
            "CIDCount",
            "UIDBase",
            "FDArray",
            "FDSelect",
            "FontName"
          ];
          key = keys[b1];
          vs = 2;
        }
      }
      if (key != null) {
        dict[key] = carr.length == 1 ? carr[0] : carr;
        carr = [];
      } else
        carr.push(val);
      offset += vs;
    }
    return dict;
  };
  Typr.cmap = {};
  Typr.cmap.parse = function(data, offset, length) {
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    var offs = [];
    obj.tables = [];
    for (var i = 0; i < numTables; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUint(data, offset);
      offset += 4;
      var id = "p" + platformID + "e" + encodingID;
      var tind = offs.indexOf(noffset);
      if (tind == -1) {
        tind = obj.tables.length;
        var subt;
        offs.push(noffset);
        var format = bin.readUshort(data, noffset);
        if (format == 0)
          subt = Typr.cmap.parse0(data, noffset);
        else if (format == 4)
          subt = Typr.cmap.parse4(data, noffset);
        else if (format == 6)
          subt = Typr.cmap.parse6(data, noffset);
        else if (format == 12)
          subt = Typr.cmap.parse12(data, noffset);
        else
          console.warn("unknown format: " + format, platformID, encodingID, noffset);
        obj.tables.push(subt);
      }
      if (obj[id] != null)
        throw "multiple tables for one platform+encoding";
      obj[id] = tind;
    }
    return obj;
  };
  Typr.cmap.parse0 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var len = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.map = [];
    for (var i = 0; i < len - 6; i++)
      obj.map.push(data[offset + i]);
    return obj;
  };
  Typr.cmap.parse4 = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var length = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var segCountX2 = bin.readUshort(data, offset);
    offset += 2;
    var segCount = segCountX2 / 2;
    obj.searchRange = bin.readUshort(data, offset);
    offset += 2;
    obj.entrySelector = bin.readUshort(data, offset);
    offset += 2;
    obj.rangeShift = bin.readUshort(data, offset);
    offset += 2;
    obj.endCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    offset += 2;
    obj.startCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.idDelta = [];
    for (var i = 0; i < segCount; i++) {
      obj.idDelta.push(bin.readShort(data, offset));
      offset += 2;
    }
    obj.idRangeOffset = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.glyphIdArray = [];
    while (offset < offset0 + length) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse6 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.firstCode = bin.readUshort(data, offset);
    offset += 2;
    var entryCount = bin.readUshort(data, offset);
    offset += 2;
    obj.glyphIdArray = [];
    for (var i = 0; i < entryCount; i++) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse12 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    offset += 2;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    var nGroups = bin.readUint(data, offset);
    offset += 4;
    obj.groups = [];
    for (var i = 0; i < nGroups; i++) {
      var off = offset + i * 12;
      var startCharCode = bin.readUint(data, off + 0);
      var endCharCode = bin.readUint(data, off + 4);
      var startGlyphID = bin.readUint(data, off + 8);
      obj.groups.push([startCharCode, endCharCode, startGlyphID]);
    }
    return obj;
  };
  Typr.glyf = {};
  Typr.glyf.parse = function(data, offset, length, font) {
    var obj = [];
    for (var g = 0; g < font.maxp.numGlyphs; g++)
      obj.push(null);
    return obj;
  };
  Typr.glyf._parseGlyf = function(font, g) {
    var bin = Typr._bin;
    var data = font._data;
    var offset = Typr._tabOffset(data, "glyf", font._offset) + font.loca[g];
    if (font.loca[g] == font.loca[g + 1])
      return null;
    var gl = {};
    gl.noc = bin.readShort(data, offset);
    offset += 2;
    gl.xMin = bin.readShort(data, offset);
    offset += 2;
    gl.yMin = bin.readShort(data, offset);
    offset += 2;
    gl.xMax = bin.readShort(data, offset);
    offset += 2;
    gl.yMax = bin.readShort(data, offset);
    offset += 2;
    if (gl.xMin >= gl.xMax || gl.yMin >= gl.yMax)
      return null;
    if (gl.noc > 0) {
      gl.endPts = [];
      for (var i = 0; i < gl.noc; i++) {
        gl.endPts.push(bin.readUshort(data, offset));
        offset += 2;
      }
      var instructionLength = bin.readUshort(data, offset);
      offset += 2;
      if (data.length - offset < instructionLength)
        return null;
      gl.instructions = bin.readBytes(data, offset, instructionLength);
      offset += instructionLength;
      var crdnum = gl.endPts[gl.noc - 1] + 1;
      gl.flags = [];
      for (var i = 0; i < crdnum; i++) {
        var flag = data[offset];
        offset++;
        gl.flags.push(flag);
        if ((flag & 8) != 0) {
          var rep = data[offset];
          offset++;
          for (var j = 0; j < rep; j++) {
            gl.flags.push(flag);
            i++;
          }
        }
      }
      gl.xs = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 2) != 0, same = (gl.flags[i] & 16) != 0;
        if (i8) {
          gl.xs.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.xs.push(0);
          else {
            gl.xs.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      gl.ys = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 4) != 0, same = (gl.flags[i] & 32) != 0;
        if (i8) {
          gl.ys.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.ys.push(0);
          else {
            gl.ys.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      var x = 0, y = 0;
      for (var i = 0; i < crdnum; i++) {
        x += gl.xs[i];
        y += gl.ys[i];
        gl.xs[i] = x;
        gl.ys[i] = y;
      }
    } else {
      var ARG_1_AND_2_ARE_WORDS = 1 << 0;
      var ARGS_ARE_XY_VALUES = 1 << 1;
      var WE_HAVE_A_SCALE = 1 << 3;
      var MORE_COMPONENTS = 1 << 5;
      var WE_HAVE_AN_X_AND_Y_SCALE = 1 << 6;
      var WE_HAVE_A_TWO_BY_TWO = 1 << 7;
      var WE_HAVE_INSTRUCTIONS = 1 << 8;
      gl.parts = [];
      var flags;
      do {
        flags = bin.readUshort(data, offset);
        offset += 2;
        var part = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
        gl.parts.push(part);
        part.glyphIndex = bin.readUshort(data, offset);
        offset += 2;
        if (flags & ARG_1_AND_2_ARE_WORDS) {
          var arg1 = bin.readShort(data, offset);
          offset += 2;
          var arg2 = bin.readShort(data, offset);
          offset += 2;
        } else {
          var arg1 = bin.readInt8(data, offset);
          offset++;
          var arg2 = bin.readInt8(data, offset);
          offset++;
        }
        if (flags & ARGS_ARE_XY_VALUES) {
          part.m.tx = arg1;
          part.m.ty = arg2;
        } else {
          part.p1 = arg1;
          part.p2 = arg2;
        }
        if (flags & WE_HAVE_A_SCALE) {
          part.m.a = part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_AN_X_AND_Y_SCALE) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_A_TWO_BY_TWO) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.b = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.c = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        }
      } while (flags & MORE_COMPONENTS);
      if (flags & WE_HAVE_INSTRUCTIONS) {
        var numInstr = bin.readUshort(data, offset);
        offset += 2;
        gl.instr = [];
        for (var i = 0; i < numInstr; i++) {
          gl.instr.push(data[offset]);
          offset++;
        }
      }
    }
    return gl;
  };
  Typr.GPOS = {};
  Typr.GPOS.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GPOS.subt);
  };
  Typr.GPOS.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype == 1 || ltype == 2 || ltype == 3 || ltype == 7 || ltype == 8 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, covOff + offset0);
    }
    if (ltype == 1 && tab.fmt == 1) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      if (valFmt1 != 0)
        tab.pos = Typr.GPOS.readValueRecord(data, offset, valFmt1);
    } else if (ltype == 2 && tab.fmt >= 1 && tab.fmt <= 2) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var valFmt2 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      var ones2 = Typr._lctf.numOfOnes(valFmt2);
      if (tab.fmt == 1) {
        tab.pairsets = [];
        var psc = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < psc; i++) {
          var psoff = offset0 + bin.readUshort(data, offset);
          offset += 2;
          var pvc = bin.readUshort(data, psoff);
          psoff += 2;
          var arr = [];
          for (var j = 0; j < pvc; j++) {
            var gid2 = bin.readUshort(data, psoff);
            psoff += 2;
            var value1, value2;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, psoff, valFmt1);
              psoff += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, psoff, valFmt2);
              psoff += ones2 * 2;
            }
            arr.push({ gid2, val1: value1, val2: value2 });
          }
          tab.pairsets.push(arr);
        }
      }
      if (tab.fmt == 2) {
        var classDef1 = bin.readUshort(data, offset);
        offset += 2;
        var classDef2 = bin.readUshort(data, offset);
        offset += 2;
        var class1Count = bin.readUshort(data, offset);
        offset += 2;
        var class2Count = bin.readUshort(data, offset);
        offset += 2;
        tab.classDef1 = Typr._lctf.readClassDef(data, offset0 + classDef1);
        tab.classDef2 = Typr._lctf.readClassDef(data, offset0 + classDef2);
        tab.matrix = [];
        for (var i = 0; i < class1Count; i++) {
          var row = [];
          for (var j = 0; j < class2Count; j++) {
            var value1 = null, value2 = null;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, offset, valFmt1);
              offset += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, offset, valFmt2);
              offset += ones2 * 2;
            }
            row.push({ val1: value1, val2: value2 });
          }
          tab.matrix.push(row);
        }
      }
    } else if (ltype == 9 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GPOS.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GPOS table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GPOS.readValueRecord = function(data, offset, valFmt) {
    var bin = Typr._bin;
    var arr = [];
    arr.push(valFmt & 1 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 1 ? 2 : 0;
    arr.push(valFmt & 2 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 2 ? 2 : 0;
    arr.push(valFmt & 4 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 4 ? 2 : 0;
    arr.push(valFmt & 8 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 8 ? 2 : 0;
    return arr;
  };
  Typr.GSUB = {};
  Typr.GSUB.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GSUB.subt);
  };
  Typr.GSUB.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype != 1 && ltype != 4 && ltype != 5 && ltype != 6)
      return null;
    if (ltype == 1 || ltype == 4 || ltype == 5 && tab.fmt <= 2 || ltype == 6 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, offset0 + covOff);
    }
    if (ltype == 1 && tab.fmt >= 1 && tab.fmt <= 2) {
      if (tab.fmt == 1) {
        tab.delta = bin.readShort(data, offset);
        offset += 2;
      } else if (tab.fmt == 2) {
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.newg = bin.readUshorts(data, offset, cnt);
        offset += tab.newg.length * 2;
      }
    } else if (ltype == 4) {
      tab.vals = [];
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < cnt; i++) {
        var loff = bin.readUshort(data, offset);
        offset += 2;
        tab.vals.push(Typr.GSUB.readLigatureSet(data, offset0 + loff));
      }
    } else if (ltype == 5 && tab.fmt == 2) {
      if (tab.fmt == 2) {
        var cDefOffset = bin.readUshort(data, offset);
        offset += 2;
        tab.cDef = Typr._lctf.readClassDef(data, offset0 + cDefOffset);
        tab.scset = [];
        var subClassSetCount = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < subClassSetCount; i++) {
          var scsOff = bin.readUshort(data, offset);
          offset += 2;
          tab.scset.push(scsOff == 0 ? null : Typr.GSUB.readSubClassSet(data, offset0 + scsOff));
        }
      }
    } else if (ltype == 6 && tab.fmt == 3) {
      if (tab.fmt == 3) {
        for (var i = 0; i < 3; i++) {
          var cnt = bin.readUshort(data, offset);
          offset += 2;
          var cvgs = [];
          for (var j = 0; j < cnt; j++)
            cvgs.push(Typr._lctf.readCoverage(data, offset0 + bin.readUshort(data, offset + j * 2)));
          offset += cnt * 2;
          if (i == 0)
            tab.backCvg = cvgs;
          if (i == 1)
            tab.inptCvg = cvgs;
          if (i == 2)
            tab.ahedCvg = cvgs;
        }
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.lookupRec = Typr.GSUB.readSubstLookupRecords(data, offset, cnt);
      }
    } else if (ltype == 7 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GSUB.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GSUB table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GSUB.readSubClassSet = function(data, offset) {
    var rUs = Typr._bin.readUshort, offset0 = offset, lset = [];
    var cnt = rUs(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = rUs(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readSubClassRule = function(data, offset) {
    var rUs = Typr._bin.readUshort, rule = {};
    var gcount = rUs(data, offset);
    offset += 2;
    var scount = rUs(data, offset);
    offset += 2;
    rule.input = [];
    for (var i = 0; i < gcount - 1; i++) {
      rule.input.push(rUs(data, offset));
      offset += 2;
    }
    rule.substLookupRecords = Typr.GSUB.readSubstLookupRecords(data, offset, scount);
    return rule;
  };
  Typr.GSUB.readSubstLookupRecords = function(data, offset, cnt) {
    var rUs = Typr._bin.readUshort;
    var out = [];
    for (var i = 0; i < cnt; i++) {
      out.push(rUs(data, offset), rUs(data, offset + 2));
      offset += 4;
    }
    return out;
  };
  Typr.GSUB.readChainSubClassSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readChainSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readChainSubClassRule = function(data, offset) {
    var bin = Typr._bin, rule = {};
    var pps = ["backtrack", "input", "lookahead"];
    for (var pi = 0; pi < pps.length; pi++) {
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      if (pi == 1)
        cnt--;
      rule[pps[pi]] = bin.readUshorts(data, offset, cnt);
      offset += rule[pps[pi]].length * 2;
    }
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    rule.subst = bin.readUshorts(data, offset, cnt * 2);
    offset += rule.subst.length * 2;
    return rule;
  };
  Typr.GSUB.readLigatureSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var lcnt = bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < lcnt; j++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readLigature(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readLigature = function(data, offset) {
    var bin = Typr._bin, lig = { chain: [] };
    lig.nglyph = bin.readUshort(data, offset);
    offset += 2;
    var ccnt = bin.readUshort(data, offset);
    offset += 2;
    for (var k = 0; k < ccnt - 1; k++) {
      lig.chain.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return lig;
  };
  Typr.head = {};
  Typr.head.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.fontRevision = bin.readFixed(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    obj.flags = bin.readUshort(data, offset);
    offset += 2;
    obj.unitsPerEm = bin.readUshort(data, offset);
    offset += 2;
    obj.created = bin.readUint64(data, offset);
    offset += 8;
    obj.modified = bin.readUint64(data, offset);
    offset += 8;
    obj.xMin = bin.readShort(data, offset);
    offset += 2;
    obj.yMin = bin.readShort(data, offset);
    offset += 2;
    obj.xMax = bin.readShort(data, offset);
    offset += 2;
    obj.yMax = bin.readShort(data, offset);
    offset += 2;
    obj.macStyle = bin.readUshort(data, offset);
    offset += 2;
    obj.lowestRecPPEM = bin.readUshort(data, offset);
    offset += 2;
    obj.fontDirectionHint = bin.readShort(data, offset);
    offset += 2;
    obj.indexToLocFormat = bin.readShort(data, offset);
    offset += 2;
    obj.glyphDataFormat = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hhea = {};
  Typr.hhea.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.ascender = bin.readShort(data, offset);
    offset += 2;
    obj.descender = bin.readShort(data, offset);
    offset += 2;
    obj.lineGap = bin.readShort(data, offset);
    offset += 2;
    obj.advanceWidthMax = bin.readUshort(data, offset);
    offset += 2;
    obj.minLeftSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.minRightSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.xMaxExtent = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRise = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRun = bin.readShort(data, offset);
    offset += 2;
    obj.caretOffset = bin.readShort(data, offset);
    offset += 2;
    offset += 4 * 2;
    obj.metricDataFormat = bin.readShort(data, offset);
    offset += 2;
    obj.numberOfHMetrics = bin.readUshort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hmtx = {};
  Typr.hmtx.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = {};
    obj.aWidth = [];
    obj.lsBearing = [];
    var aw = 0, lsb = 0;
    for (var i = 0; i < font.maxp.numGlyphs; i++) {
      if (i < font.hhea.numberOfHMetrics) {
        aw = bin.readUshort(data, offset);
        offset += 2;
        lsb = bin.readShort(data, offset);
        offset += 2;
      }
      obj.aWidth.push(aw);
      obj.lsBearing.push(lsb);
    }
    return obj;
  };
  Typr.kern = {};
  Typr.kern.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var version = bin.readUshort(data, offset);
    offset += 2;
    if (version == 1)
      return Typr.kern.parseV1(data, offset - 2, length, font);
    var nTables = bin.readUshort(data, offset);
    offset += 2;
    var map2 = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      offset += 2;
      var length = bin.readUshort(data, offset);
      offset += 2;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map2);
      else
        throw "unknown kern table format: " + format;
    }
    return map2;
  };
  Typr.kern.parseV1 = function(data, offset, length, font) {
    var bin = Typr._bin;
    bin.readFixed(data, offset);
    offset += 4;
    var nTables = bin.readUint(data, offset);
    offset += 4;
    var map2 = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      bin.readUint(data, offset);
      offset += 4;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map2);
      else
        throw "unknown kern table format: " + format;
    }
    return map2;
  };
  Typr.kern.readFormat0 = function(data, offset, map2) {
    var bin = Typr._bin;
    var pleft = -1;
    var nPairs = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < nPairs; j++) {
      var left = bin.readUshort(data, offset);
      offset += 2;
      var right = bin.readUshort(data, offset);
      offset += 2;
      var value = bin.readShort(data, offset);
      offset += 2;
      if (left != pleft) {
        map2.glyph1.push(left);
        map2.rval.push({ glyph2: [], vals: [] });
      }
      var rval = map2.rval[map2.rval.length - 1];
      rval.glyph2.push(right);
      rval.vals.push(value);
      pleft = left;
    }
    return offset;
  };
  Typr.loca = {};
  Typr.loca.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = [];
    var ver = font.head.indexToLocFormat;
    var len = font.maxp.numGlyphs + 1;
    if (ver == 0)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUshort(data, offset + (i << 1)) << 1);
    if (ver == 1)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUint(data, offset + (i << 2)));
    return obj;
  };
  Typr.maxp = {};
  Typr.maxp.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    var ver = bin.readUint(data, offset);
    offset += 4;
    obj.numGlyphs = bin.readUshort(data, offset);
    offset += 2;
    if (ver == 65536) {
      obj.maxPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositePoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositeContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxZones = bin.readUshort(data, offset);
      offset += 2;
      obj.maxTwilightPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStorage = bin.readUshort(data, offset);
      offset += 2;
      obj.maxFunctionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxInstructionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStackElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxSizeOfInstructions = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentDepth = bin.readUshort(data, offset);
      offset += 2;
    }
    return obj;
  };
  Typr.name = {};
  Typr.name.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var names = [
      "copyright",
      "fontFamily",
      "fontSubfamily",
      "ID",
      "fullName",
      "version",
      "postScriptName",
      "trademark",
      "manufacturer",
      "designer",
      "description",
      "urlVendor",
      "urlDesigner",
      "licence",
      "licenceURL",
      "---",
      "typoFamilyName",
      "typoSubfamilyName",
      "compatibleFull",
      "sampleText",
      "postScriptCID",
      "wwsFamilyName",
      "wwsSubfamilyName",
      "lightPalette",
      "darkPalette"
    ];
    var offset0 = offset;
    for (var i = 0; i < count; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var languageID = bin.readUshort(data, offset);
      offset += 2;
      var nameID = bin.readUshort(data, offset);
      offset += 2;
      var slen = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUshort(data, offset);
      offset += 2;
      var cname = names[nameID];
      var soff = offset0 + count * 12 + noffset;
      var str;
      if (platformID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 3 && encodingID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 0)
        str = bin.readASCII(data, soff, slen);
      else if (encodingID == 1)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 3)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 1) {
        str = bin.readASCII(data, soff, slen);
        console.warn("reading unknown MAC encoding " + encodingID + " as ASCII");
      } else
        throw "unknown encoding " + encodingID + ", platformID: " + platformID;
      var tid = "p" + platformID + "," + languageID.toString(16);
      if (obj[tid] == null)
        obj[tid] = {};
      obj[tid][cname !== void 0 ? cname : nameID] = str;
      obj[tid]._lang = languageID;
    }
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 1033)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 0)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 3084)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null)
        return obj[p];
    var tname;
    for (var p in obj) {
      tname = p;
      break;
    }
    console.warn("returning name table with languageID " + obj[tname]._lang);
    return obj[tname];
  };
  Typr["OS/2"] = {};
  Typr["OS/2"].parse = function(data, offset, length) {
    var bin = Typr._bin;
    var ver = bin.readUshort(data, offset);
    offset += 2;
    var obj = {};
    if (ver == 0)
      Typr["OS/2"].version0(data, offset, obj);
    else if (ver == 1)
      Typr["OS/2"].version1(data, offset, obj);
    else if (ver == 2 || ver == 3 || ver == 4)
      Typr["OS/2"].version2(data, offset, obj);
    else if (ver == 5)
      Typr["OS/2"].version5(data, offset, obj);
    else
      throw "unknown OS/2 table version: " + ver;
    return obj;
  };
  Typr["OS/2"].version0 = function(data, offset, obj) {
    var bin = Typr._bin;
    obj.xAvgCharWidth = bin.readShort(data, offset);
    offset += 2;
    obj.usWeightClass = bin.readUshort(data, offset);
    offset += 2;
    obj.usWidthClass = bin.readUshort(data, offset);
    offset += 2;
    obj.fsType = bin.readUshort(data, offset);
    offset += 2;
    obj.ySubscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutSize = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutPosition = bin.readShort(data, offset);
    offset += 2;
    obj.sFamilyClass = bin.readShort(data, offset);
    offset += 2;
    obj.panose = bin.readBytes(data, offset, 10);
    offset += 10;
    obj.ulUnicodeRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange2 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange3 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange4 = bin.readUint(data, offset);
    offset += 4;
    obj.achVendID = [bin.readInt8(data, offset), bin.readInt8(data, offset + 1), bin.readInt8(data, offset + 2), bin.readInt8(data, offset + 3)];
    offset += 4;
    obj.fsSelection = bin.readUshort(data, offset);
    offset += 2;
    obj.usFirstCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.usLastCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.sTypoAscender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoDescender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoLineGap = bin.readShort(data, offset);
    offset += 2;
    obj.usWinAscent = bin.readUshort(data, offset);
    offset += 2;
    obj.usWinDescent = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version1 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version0(data, offset, obj);
    obj.ulCodePageRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulCodePageRange2 = bin.readUint(data, offset);
    offset += 4;
    return offset;
  };
  Typr["OS/2"].version2 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version1(data, offset, obj);
    obj.sxHeight = bin.readShort(data, offset);
    offset += 2;
    obj.sCapHeight = bin.readShort(data, offset);
    offset += 2;
    obj.usDefault = bin.readUshort(data, offset);
    offset += 2;
    obj.usBreak = bin.readUshort(data, offset);
    offset += 2;
    obj.usMaxContext = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version5 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version2(data, offset, obj);
    obj.usLowerOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    obj.usUpperOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr.post = {};
  Typr.post.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    obj.version = bin.readFixed(data, offset);
    offset += 4;
    obj.italicAngle = bin.readFixed(data, offset);
    offset += 4;
    obj.underlinePosition = bin.readShort(data, offset);
    offset += 2;
    obj.underlineThickness = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.SVG = {};
  Typr.SVG.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = { entries: [] };
    var offset0 = offset;
    bin.readUshort(data, offset);
    offset += 2;
    var svgDocIndexOffset = bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    offset = svgDocIndexOffset + offset0;
    var numEntries = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < numEntries; i++) {
      var startGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var endGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var svgDocOffset = bin.readUint(data, offset);
      offset += 4;
      var svgDocLength = bin.readUint(data, offset);
      offset += 4;
      var sbuf = new Uint8Array(data.buffer, offset0 + svgDocOffset + svgDocIndexOffset, svgDocLength);
      var svg = bin.readUTF8(sbuf, 0, sbuf.length);
      for (var f = startGlyphID; f <= endGlyphID; f++) {
        obj.entries[f] = svg;
      }
    }
    return obj;
  };
  Typr.SVG.toPath = function(str) {
    var pth = { cmds: [], crds: [] };
    if (str == null)
      return pth;
    var prsr = new DOMParser();
    var doc = prsr["parseFromString"](str, "image/svg+xml");
    var svg = doc.firstChild;
    while (svg.tagName != "svg")
      svg = svg.nextSibling;
    var vb = svg.getAttribute("viewBox");
    if (vb)
      vb = vb.trim().split(" ").map(parseFloat);
    else
      vb = [0, 0, 1e3, 1e3];
    Typr.SVG._toPath(svg.children, pth);
    for (var i = 0; i < pth.crds.length; i += 2) {
      var x = pth.crds[i], y = pth.crds[i + 1];
      x -= vb[0];
      y -= vb[1];
      y = -y;
      pth.crds[i] = x;
      pth.crds[i + 1] = y;
    }
    return pth;
  };
  Typr.SVG._toPath = function(nds, pth, fill) {
    for (var ni = 0; ni < nds.length; ni++) {
      var nd = nds[ni], tn = nd.tagName;
      var cfl = nd.getAttribute("fill");
      if (cfl == null)
        cfl = fill;
      if (tn == "g")
        Typr.SVG._toPath(nd.children, pth, cfl);
      else if (tn == "path") {
        pth.cmds.push(cfl ? cfl : "#000000");
        var d = nd.getAttribute("d");
        var toks = Typr.SVG._tokens(d);
        Typr.SVG._toksToPath(toks, pth);
        pth.cmds.push("X");
      } else if (tn == "defs")
        ;
      else
        console.warn(tn, nd);
    }
  };
  Typr.SVG._tokens = function(d) {
    var ts = [], off = 0, rn = false, cn = "";
    while (off < d.length) {
      var cc = d.charCodeAt(off), ch = d.charAt(off);
      off++;
      var isNum = 48 <= cc && cc <= 57 || ch == "." || ch == "-";
      if (rn) {
        if (ch == "-") {
          ts.push(parseFloat(cn));
          cn = ch;
        } else if (isNum)
          cn += ch;
        else {
          ts.push(parseFloat(cn));
          if (ch != "," && ch != " ")
            ts.push(ch);
          rn = false;
        }
      } else {
        if (isNum) {
          cn = ch;
          rn = true;
        } else if (ch != "," && ch != " ")
          ts.push(ch);
      }
    }
    if (rn)
      ts.push(parseFloat(cn));
    return ts;
  };
  Typr.SVG._toksToPath = function(ts, pth) {
    var i = 0, x = 0, y = 0, ox = 0, oy = 0;
    var pc = { "M": 2, "L": 2, "H": 1, "V": 1, "S": 4, "C": 6 };
    var cmds = pth.cmds, crds = pth.crds;
    while (i < ts.length) {
      var cmd = ts[i];
      i++;
      if (cmd == "z") {
        cmds.push("Z");
        x = ox;
        y = oy;
      } else {
        var cmu = cmd.toUpperCase();
        var ps = pc[cmu], reps = Typr.SVG._reps(ts, i, ps);
        for (var j = 0; j < reps; j++) {
          var xi = 0, yi = 0;
          if (cmd != cmu) {
            xi = x;
            yi = y;
          }
          if (cmu == "M") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("M");
            crds.push(x, y);
            ox = x;
            oy = y;
          } else if (cmu == "L") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "H") {
            x = xi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "V") {
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "C") {
            var x1 = xi + ts[i++], y1 = yi + ts[i++], x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else if (cmu == "S") {
            var co = Math.max(crds.length - 4, 0);
            var x1 = x + x - crds[co], y1 = y + y - crds[co + 1];
            var x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else
            console.warn("Unknown SVG command " + cmd);
        }
      }
    }
  };
  Typr.SVG._reps = function(ts, off, ps) {
    var i = off;
    while (i < ts.length) {
      if (typeof ts[i] == "string")
        break;
      i += ps;
    }
    return (i - off) / ps;
  };
  if (Typr == null)
    Typr = {};
  if (Typr.U == null)
    Typr.U = {};
  Typr.U.codeToGlyph = function(font, code) {
    var cmap = font.cmap;
    for (var _i = 0, _a = [cmap.p0e4, cmap.p3e1, cmap.p3e10, cmap.p0e3, cmap.p1e0]; _i < _a.length; _i++) {
      var tind = _a[_i];
      if (tind == null)
        continue;
      var tab = cmap.tables[tind];
      if (tab.format == 0) {
        if (code >= tab.map.length)
          continue;
        return tab.map[code];
      } else if (tab.format == 4) {
        var sind = -1;
        for (var i = 0; i < tab.endCount.length; i++) {
          if (code <= tab.endCount[i]) {
            sind = i;
            break;
          }
        }
        if (sind == -1)
          continue;
        if (tab.startCount[sind] > code)
          continue;
        var gli = 0;
        if (tab.idRangeOffset[sind] != 0) {
          gli = tab.glyphIdArray[code - tab.startCount[sind] + (tab.idRangeOffset[sind] >> 1) - (tab.idRangeOffset.length - sind)];
        } else {
          gli = code + tab.idDelta[sind];
        }
        return gli & 65535;
      } else if (tab.format == 12) {
        if (code > tab.groups[tab.groups.length - 1][1])
          continue;
        for (var i = 0; i < tab.groups.length; i++) {
          var grp = tab.groups[i];
          if (grp[0] <= code && code <= grp[1])
            return grp[2] + (code - grp[0]);
        }
        continue;
      } else {
        throw "unknown cmap table format " + tab.format;
      }
    }
    return 0;
  };
  Typr.U.glyphToPath = function(font, gid) {
    var path = { cmds: [], crds: [] };
    if (font.SVG && font.SVG.entries[gid]) {
      var p = font.SVG.entries[gid];
      if (p == null)
        return path;
      if (typeof p == "string") {
        p = Typr.SVG.toPath(p);
        font.SVG.entries[gid] = p;
      }
      return p;
    } else if (font.CFF) {
      var state = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: false, width: font.CFF.Private ? font.CFF.Private.defaultWidthX : 0, open: false };
      var cff = font.CFF, pdct = font.CFF.Private;
      if (cff.ROS) {
        var gi = 0;
        while (cff.FDSelect[gi + 2] <= gid)
          gi += 2;
        pdct = cff.FDArray[cff.FDSelect[gi + 1]].Private;
      }
      Typr.U._drawCFF(font.CFF.CharStrings[gid], state, cff, pdct, path);
    } else if (font.glyf) {
      Typr.U._drawGlyf(gid, font, path);
    }
    return path;
  };
  Typr.U._drawGlyf = function(gid, font, path) {
    var gl = font.glyf[gid];
    if (gl == null)
      gl = font.glyf[gid] = Typr.glyf._parseGlyf(font, gid);
    if (gl != null) {
      if (gl.noc > -1) {
        Typr.U._simpleGlyph(gl, path);
      } else {
        Typr.U._compoGlyph(gl, font, path);
      }
    }
  };
  Typr.U._simpleGlyph = function(gl, p) {
    for (var c = 0; c < gl.noc; c++) {
      var i0 = c == 0 ? 0 : gl.endPts[c - 1] + 1;
      var il = gl.endPts[c];
      for (var i = i0; i <= il; i++) {
        var pr = i == i0 ? il : i - 1;
        var nx = i == il ? i0 : i + 1;
        var onCurve = gl.flags[i] & 1;
        var prOnCurve = gl.flags[pr] & 1;
        var nxOnCurve = gl.flags[nx] & 1;
        var x = gl.xs[i], y = gl.ys[i];
        if (i == i0) {
          if (onCurve) {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, x, y);
              continue;
            }
          } else {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, (gl.xs[pr] + x) / 2, (gl.ys[pr] + y) / 2);
            }
          }
        }
        if (onCurve) {
          if (prOnCurve)
            Typr.U.P.lineTo(p, x, y);
        } else {
          if (nxOnCurve) {
            Typr.U.P.qcurveTo(p, x, y, gl.xs[nx], gl.ys[nx]);
          } else {
            Typr.U.P.qcurveTo(p, x, y, (x + gl.xs[nx]) / 2, (y + gl.ys[nx]) / 2);
          }
        }
      }
      Typr.U.P.closePath(p);
    }
  };
  Typr.U._compoGlyph = function(gl, font, p) {
    for (var j = 0; j < gl.parts.length; j++) {
      var path = { cmds: [], crds: [] };
      var prt = gl.parts[j];
      Typr.U._drawGlyf(prt.glyphIndex, font, path);
      var m = prt.m;
      for (var i = 0; i < path.crds.length; i += 2) {
        var x = path.crds[i], y = path.crds[i + 1];
        p.crds.push(x * m.a + y * m.b + m.tx);
        p.crds.push(x * m.c + y * m.d + m.ty);
      }
      for (var i = 0; i < path.cmds.length; i++) {
        p.cmds.push(path.cmds[i]);
      }
    }
  };
  Typr.U._getGlyphClass = function(g, cd) {
    var intr = Typr._lctf.getInterval(cd, g);
    return intr == -1 ? 0 : cd[intr + 2];
  };
  Typr.U.getPairAdjustment = function(font, g1, g2) {
    var hasGPOSkern = false;
    if (font.GPOS) {
      var gpos = font["GPOS"];
      var llist = gpos.lookupList, flist = gpos.featureList;
      var tused = [];
      for (var i = 0; i < flist.length; i++) {
        var fl = flist[i];
        if (fl.tag != "kern")
          continue;
        hasGPOSkern = true;
        for (var ti = 0; ti < fl.tab.length; ti++) {
          if (tused[fl.tab[ti]])
            continue;
          tused[fl.tab[ti]] = true;
          var tab = llist[fl.tab[ti]];
          for (var j = 0; j < tab.tabs.length; j++) {
            if (tab.tabs[j] == null)
              continue;
            var ltab = tab.tabs[j], ind;
            if (ltab.coverage) {
              ind = Typr._lctf.coverageIndex(ltab.coverage, g1);
              if (ind == -1)
                continue;
            }
            if (tab.ltype == 1)
              ;
            else if (tab.ltype == 2) {
              var adj = null;
              if (ltab.fmt == 1) {
                var right = ltab.pairsets[ind];
                for (var i = 0; i < right.length; i++) {
                  if (right[i].gid2 == g2)
                    adj = right[i];
                }
              } else if (ltab.fmt == 2) {
                var c1 = Typr.U._getGlyphClass(g1, ltab.classDef1);
                var c2 = Typr.U._getGlyphClass(g2, ltab.classDef2);
                adj = ltab.matrix[c1][c2];
              }
              if (adj) {
                var offset = 0;
                if (adj.val1 && adj.val1[2])
                  offset += adj.val1[2];
                if (adj.val2 && adj.val2[0])
                  offset += adj.val2[0];
                return offset;
              }
            }
          }
        }
      }
    }
    if (font.kern && !hasGPOSkern) {
      var ind1 = font.kern.glyph1.indexOf(g1);
      if (ind1 != -1) {
        var ind2 = font.kern.rval[ind1].glyph2.indexOf(g2);
        if (ind2 != -1)
          return font.kern.rval[ind1].vals[ind2];
      }
    }
    return 0;
  };
  Typr.U.stringToGlyphs = function(font, str) {
    var gls = [];
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc > 65535)
        i++;
      gls.push(Typr.U.codeToGlyph(font, cc));
    }
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc == 2367) {
        var t = gls[i - 1];
        gls[i - 1] = gls[i];
        gls[i] = t;
      }
      if (cc > 65535)
        i++;
    }
    var gsub = font["GSUB"];
    if (gsub == null)
      return gls;
    var llist = gsub.lookupList, flist = gsub.featureList;
    var cligs = [
      "rlig",
      "liga",
      "mset",
      "isol",
      "init",
      "fina",
      "medi",
      "half",
      "pres",
      "blws"
      /* Tibetan fonts like Himalaya.ttf */
    ];
    var tused = [];
    for (var fi = 0; fi < flist.length; fi++) {
      var fl = flist[fi];
      if (cligs.indexOf(fl.tag) == -1)
        continue;
      for (var ti = 0; ti < fl.tab.length; ti++) {
        if (tused[fl.tab[ti]])
          continue;
        tused[fl.tab[ti]] = true;
        var tab = llist[fl.tab[ti]];
        for (var ci = 0; ci < gls.length; ci++) {
          var feat = Typr.U._getWPfeature(str, ci);
          if ("isol,init,fina,medi".indexOf(fl.tag) != -1 && fl.tag != feat)
            continue;
          Typr.U._applySubs(gls, ci, tab, llist);
        }
      }
    }
    return gls;
  };
  Typr.U._getWPfeature = function(str, ci) {
    var wsep = '\n	" ,.:;!?()  ،';
    var R = "آأؤإاةدذرزوٱٲٳٵٶٷڈډڊڋڌڍڎڏڐڑڒړڔڕږڗژڙۀۃۄۅۆۇۈۉۊۋۍۏےۓەۮۯܐܕܖܗܘܙܞܨܪܬܯݍݙݚݛݫݬݱݳݴݸݹࡀࡆࡇࡉࡔࡧࡩࡪࢪࢫࢬࢮࢱࢲࢹૅેૉ૊૎૏ૐ૑૒૝ૡ૤૯஁ஃ஄அஉ஌எஏ஑னப஫஬";
    var L = "ꡲ્૗";
    var slft = ci == 0 || wsep.indexOf(str[ci - 1]) != -1;
    var srgt = ci == str.length - 1 || wsep.indexOf(str[ci + 1]) != -1;
    if (!slft && R.indexOf(str[ci - 1]) != -1)
      slft = true;
    if (!srgt && R.indexOf(str[ci]) != -1)
      srgt = true;
    if (!srgt && L.indexOf(str[ci + 1]) != -1)
      srgt = true;
    if (!slft && L.indexOf(str[ci]) != -1)
      slft = true;
    var feat = null;
    if (slft) {
      feat = srgt ? "isol" : "init";
    } else {
      feat = srgt ? "fina" : "medi";
    }
    return feat;
  };
  Typr.U._applySubs = function(gls, ci, tab, llist) {
    var rlim = gls.length - ci - 1;
    for (var j = 0; j < tab.tabs.length; j++) {
      if (tab.tabs[j] == null)
        continue;
      var ltab = tab.tabs[j], ind;
      if (ltab.coverage) {
        ind = Typr._lctf.coverageIndex(ltab.coverage, gls[ci]);
        if (ind == -1)
          continue;
      }
      if (tab.ltype == 1) {
        gls[ci];
        if (ltab.fmt == 1)
          gls[ci] = gls[ci] + ltab.delta;
        else
          gls[ci] = ltab.newg[ind];
      } else if (tab.ltype == 4) {
        var vals = ltab.vals[ind];
        for (var k = 0; k < vals.length; k++) {
          var lig = vals[k], rl = lig.chain.length;
          if (rl > rlim)
            continue;
          var good = true, em1 = 0;
          for (var l = 0; l < rl; l++) {
            while (gls[ci + em1 + (1 + l)] == -1)
              em1++;
            if (lig.chain[l] != gls[ci + em1 + (1 + l)])
              good = false;
          }
          if (!good)
            continue;
          gls[ci] = lig.nglyph;
          for (var l = 0; l < rl + em1; l++)
            gls[ci + l + 1] = -1;
          break;
        }
      } else if (tab.ltype == 5 && ltab.fmt == 2) {
        var cind = Typr._lctf.getInterval(ltab.cDef, gls[ci]);
        var cls = ltab.cDef[cind + 2], scs = ltab.scset[cls];
        for (var i = 0; i < scs.length; i++) {
          var sc = scs[i], inp = sc.input;
          if (inp.length > rlim)
            continue;
          var good = true;
          for (var l = 0; l < inp.length; l++) {
            var cind2 = Typr._lctf.getInterval(ltab.cDef, gls[ci + 1 + l]);
            if (cind == -1 && ltab.cDef[cind2 + 2] != inp[l]) {
              good = false;
              break;
            }
          }
          if (!good)
            continue;
          var lrs = sc.substLookupRecords;
          for (var k = 0; k < lrs.length; k += 2) {
            lrs[k];
            lrs[k + 1];
          }
        }
      } else if (tab.ltype == 6 && ltab.fmt == 3) {
        if (!Typr.U._glsCovered(gls, ltab.backCvg, ci - ltab.backCvg.length))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.inptCvg, ci))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.ahedCvg, ci + ltab.inptCvg.length))
          continue;
        var lr = ltab.lookupRec;
        for (var i = 0; i < lr.length; i += 2) {
          var cind = lr[i], tab2 = llist[lr[i + 1]];
          Typr.U._applySubs(gls, ci + cind, tab2, llist);
        }
      }
    }
  };
  Typr.U._glsCovered = function(gls, cvgs, ci) {
    for (var i = 0; i < cvgs.length; i++) {
      var ind = Typr._lctf.coverageIndex(cvgs[i], gls[ci + i]);
      if (ind == -1)
        return false;
    }
    return true;
  };
  Typr.U.glyphsToPath = function(font, gls, clr) {
    var tpath = { cmds: [], crds: [] };
    var x = 0;
    for (var i = 0; i < gls.length; i++) {
      var gid = gls[i];
      if (gid == -1)
        continue;
      var gid2 = i < gls.length - 1 && gls[i + 1] != -1 ? gls[i + 1] : 0;
      var path = Typr.U.glyphToPath(font, gid);
      for (var j = 0; j < path.crds.length; j += 2) {
        tpath.crds.push(path.crds[j] + x);
        tpath.crds.push(path.crds[j + 1]);
      }
      if (clr)
        tpath.cmds.push(clr);
      for (var j = 0; j < path.cmds.length; j++)
        tpath.cmds.push(path.cmds[j]);
      if (clr)
        tpath.cmds.push("X");
      x += font.hmtx.aWidth[gid];
      if (i < gls.length - 1)
        x += Typr.U.getPairAdjustment(font, gid, gid2);
    }
    return tpath;
  };
  Typr.U.pathToSVG = function(path, prec) {
    if (prec == null)
      prec = 5;
    var out = [], co = 0, lmap = { "M": 2, "L": 2, "Q": 4, "C": 6 };
    for (var i = 0; i < path.cmds.length; i++) {
      var cmd = path.cmds[i], cn = co + (lmap[cmd] ? lmap[cmd] : 0);
      out.push(cmd);
      while (co < cn) {
        var c = path.crds[co++];
        out.push(parseFloat(c.toFixed(prec)) + (co == cn ? "" : " "));
      }
    }
    return out.join("");
  };
  Typr.U.pathToContext = function(path, ctx) {
    var c = 0, crds = path.crds;
    for (var j = 0; j < path.cmds.length; j++) {
      var cmd = path.cmds[j];
      if (cmd == "M") {
        ctx.moveTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "L") {
        ctx.lineTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "C") {
        ctx.bezierCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3], crds[c + 4], crds[c + 5]);
        c += 6;
      } else if (cmd == "Q") {
        ctx.quadraticCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3]);
        c += 4;
      } else if (cmd.charAt(0) == "#") {
        ctx.beginPath();
        ctx.fillStyle = cmd;
      } else if (cmd == "Z") {
        ctx.closePath();
      } else if (cmd == "X") {
        ctx.fill();
      }
    }
  };
  Typr.U.P = {};
  Typr.U.P.moveTo = function(p, x, y) {
    p.cmds.push("M");
    p.crds.push(x, y);
  };
  Typr.U.P.lineTo = function(p, x, y) {
    p.cmds.push("L");
    p.crds.push(x, y);
  };
  Typr.U.P.curveTo = function(p, a, b, c, d, e, f) {
    p.cmds.push("C");
    p.crds.push(a, b, c, d, e, f);
  };
  Typr.U.P.qcurveTo = function(p, a, b, c, d) {
    p.cmds.push("Q");
    p.crds.push(a, b, c, d);
  };
  Typr.U.P.closePath = function(p) {
    p.cmds.push("Z");
  };
  Typr.U._drawCFF = function(cmds, state, font, pdct, p) {
    var stack = state.stack;
    var nStems = state.nStems, haveWidth = state.haveWidth, width = state.width, open = state.open;
    var i = 0;
    var x = state.x, y = state.y, c1x = 0, c1y = 0, c2x = 0, c2y = 0, c3x = 0, c3y = 0, c4x = 0, c4y = 0, jpx = 0, jpy = 0;
    var o = { val: 0, size: 0 };
    while (i < cmds.length) {
      Typr.CFF.getCharString(cmds, i, o);
      var v = o.val;
      i += o.size;
      if (v == "o1" || v == "o18") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o3" || v == "o23") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o4") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        if (open)
          Typr.U.P.closePath(p);
        y += stack.pop();
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o5") {
        while (stack.length > 0) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o6" || v == "o7") {
        var count = stack.length;
        var isX = v == "o6";
        for (var j = 0; j < count; j++) {
          var sval = stack.shift();
          if (isX) {
            x += sval;
          } else {
            y += sval;
          }
          isX = !isX;
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o8" || v == "o24") {
        var count = stack.length;
        var index = 0;
        while (index + 6 <= count) {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 6;
        }
        if (v == "o24") {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o11") {
        break;
      } else if (v == "o1234" || v == "o1235" || v == "o1236" || v == "o1237") {
        if (v == "o1234") {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = y;
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1235") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          y = c4y + stack.shift();
          stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1236") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1237") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          if (Math.abs(c4x - x) > Math.abs(c4y - y)) {
            x = c4x + stack.shift();
          } else {
            y = c4y + stack.shift();
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
      } else if (v == "o14") {
        if (stack.length > 0 && !haveWidth) {
          width = stack.shift() + font.nominalWidthX;
          haveWidth = true;
        }
        if (stack.length == 4) {
          var adx = stack.shift();
          var ady = stack.shift();
          var bchar = stack.shift();
          var achar = stack.shift();
          var bind2 = Typr.CFF.glyphBySE(font, bchar);
          var aind = Typr.CFF.glyphBySE(font, achar);
          Typr.U._drawCFF(font.CharStrings[bind2], state, font, pdct, p);
          state.x = adx;
          state.y = ady;
          Typr.U._drawCFF(font.CharStrings[aind], state, font, pdct, p);
        }
        if (open) {
          Typr.U.P.closePath(p);
          open = false;
        }
      } else if (v == "o19" || v == "o20") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
        i += nStems + 7 >> 3;
      } else if (v == "o21") {
        if (stack.length > 2 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        y += stack.pop();
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o22") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o25") {
        while (stack.length > 6) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
        c1x = x + stack.shift();
        c1y = y + stack.shift();
        c2x = c1x + stack.shift();
        c2y = c1y + stack.shift();
        x = c2x + stack.shift();
        y = c2y + stack.shift();
        Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
      } else if (v == "o26") {
        if (stack.length % 2) {
          x += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x;
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x;
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o27") {
        if (stack.length % 2) {
          y += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y;
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o10" || v == "o29") {
        var obj = v == "o10" ? pdct : font;
        if (stack.length == 0) {
          console.warn("error: empty stack");
        } else {
          var ind = stack.pop();
          var subr = obj.Subrs[ind + obj.Bias];
          state.x = x;
          state.y = y;
          state.nStems = nStems;
          state.haveWidth = haveWidth;
          state.width = width;
          state.open = open;
          Typr.U._drawCFF(subr, state, font, pdct, p);
          x = state.x;
          y = state.y;
          nStems = state.nStems;
          haveWidth = state.haveWidth;
          width = state.width;
          open = state.open;
        }
      } else if (v == "o30" || v == "o31") {
        var count, count1 = stack.length;
        var index = 0;
        var alternate = v == "o31";
        count = count1 & ~2;
        index += count1 - count;
        while (index < count) {
          if (alternate) {
            c1x = x + stack.shift();
            c1y = y;
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            y = c2y + stack.shift();
            if (count - index == 5) {
              x = c2x + stack.shift();
              index++;
            } else {
              x = c2x;
            }
            alternate = false;
          } else {
            c1x = x;
            c1y = y + stack.shift();
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            x = c2x + stack.shift();
            if (count - index == 5) {
              y = c2y + stack.shift();
              index++;
            } else {
              y = c2y;
            }
            alternate = true;
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 4;
        }
      } else if ((v + "").charAt(0) == "o") {
        console.warn("Unknown operation: " + v, cmds);
        throw v;
      } else
        stack.push(v);
    }
    state.x = x;
    state.y = y;
    state.nStems = nStems;
    state.haveWidth = haveWidth;
    state.width = width;
    state.open = open;
  };
  Typr$1.Typr = Typr;
  var Typr_js_1 = Typr$1;
  var friendlyTags = { "aalt": "Access All Alternates", "abvf": "Above-base Forms", "abvm": "Above - base Mark Positioning", "abvs": "Above - base Substitutions", "afrc": "Alternative Fractions", "akhn": "Akhands", "blwf": "Below - base Forms", "blwm": "Below - base Mark Positioning", "blws": "Below - base Substitutions", "calt": "Contextual Alternates", "case": "Case - Sensitive Forms", "ccmp": "Glyph Composition / Decomposition", "cfar": "Conjunct Form After Ro", "cjct": "Conjunct Forms", "clig": "Contextual Ligatures", "cpct": "Centered CJK Punctuation", "cpsp": "Capital Spacing", "cswh": "Contextual Swash", "curs": "Cursive Positioning", "c2pc": "Petite Capitals From Capitals", "c2sc": "Small Capitals From Capitals", "dist": "Distances", "dlig": "Discretionary Ligatures", "dnom": "Denominators", "dtls": "Dotless Forms", "expt": "Expert Forms", "falt": "Final Glyph on Line Alternates", "fin2": "Terminal Forms #2", "fin3": "Terminal Forms #3", "fina": "Terminal Forms", "flac": "Flattened accent forms", "frac": "Fractions", "fwid": "Full Widths", "half": "Half Forms", "haln": "Halant Forms", "halt": "Alternate Half Widths", "hist": "Historical Forms", "hkna": "Horizontal Kana Alternates", "hlig": "Historical Ligatures", "hngl": "Hangul", "hojo": "Hojo Kanji Forms(JIS X 0212 - 1990 Kanji Forms)", "hwid": "Half Widths", "init": "Initial Forms", "isol": "Isolated Forms", "ital": "Italics", "jalt": "Justification Alternates", "jp78": "JIS78 Forms", "jp83": "JIS83 Forms", "jp90": "JIS90 Forms", "jp04": "JIS2004 Forms", "kern": "Kerning", "lfbd": "Left Bounds", "liga": "Standard Ligatures", "ljmo": "Leading Jamo Forms", "lnum": "Lining Figures", "locl": "Localized Forms", "ltra": "Left - to - right alternates", "ltrm": "Left - to - right mirrored forms", "mark": "Mark Positioning", "med2": "Medial Forms #2", "medi": "Medial Forms", "mgrk": "Mathematical Greek", "mkmk": "Mark to Mark Positioning", "mset": "Mark Positioning via Substitution", "nalt": "Alternate Annotation Forms", "nlck": "NLC Kanji Forms", "nukt": "Nukta Forms", "numr": "Numerators", "onum": "Oldstyle Figures", "opbd": "Optical Bounds", "ordn": "Ordinals", "ornm": "Ornaments", "palt": "Proportional Alternate Widths", "pcap": "Petite Capitals", "pkna": "Proportional Kana", "pnum": "Proportional Figures", "pref": "Pre - Base Forms", "pres": "Pre - base Substitutions", "pstf": "Post - base Forms", "psts": "Post - base Substitutions", "pwid": "Proportional Widths", "qwid": "Quarter Widths", "rand": "Randomize", "rclt": "Required Contextual Alternates", "rkrf": "Rakar Forms", "rlig": "Required Ligatures", "rphf": "Reph Forms", "rtbd": "Right Bounds", "rtla": "Right - to - left alternates", "rtlm": "Right - to - left mirrored forms", "ruby": "Ruby Notation Forms", "rvrn": "Required Variation Alternates", "salt": "Stylistic Alternates", "sinf": "Scientific Inferiors", "size": "Optical size", "smcp": "Small Capitals", "smpl": "Simplified Forms", "ssty": "Math script style alternates", "stch": "Stretching Glyph Decomposition", "subs": "Subscript", "sups": "Superscript", "swsh": "Swash", "titl": "Titling", "tjmo": "Trailing Jamo Forms", "tnam": "Traditional Name Forms", "tnum": "Tabular Figures", "trad": "Traditional Forms", "twid": "Third Widths", "unic": "Unicase", "valt": "Alternate Vertical Metrics", "vatu": "Vattu Variants", "vert": "Vertical Writing", "vhal": "Alternate Vertical Half Metrics", "vjmo": "Vowel Jamo Forms", "vkna": "Vertical Kana Alternates", "vkrn": "Vertical Kerning", "vpal": "Proportional Alternate Vertical Metrics", "vrt2": "Vertical Alternates and Rotation", "vrtr": "Vertical Alternates for Rotation", "zero": "Slashed Zero" };
  var Font = (
    /** @class */
    function() {
      function Font2(data) {
        var obj = Typr_js_1.Typr.parse(data);
        if (!obj.length || typeof obj[0] !== "object" || typeof obj[0].hasOwnProperty !== "function") {
          throw "unable to parse font";
        }
        for (var n in obj[0]) {
          this[n] = obj[0][n];
        }
        this.enabledGSUB = {};
      }
      Font2.prototype.getFamilyName = function() {
        return this.name && (this.name.typoFamilyName || this.name.fontFamily) || "";
      };
      Font2.prototype.getSubFamilyName = function() {
        return this.name && (this.name.typoSubfamilyName || this.name.fontSubfamily) || "";
      };
      Font2.prototype.glyphToPath = function(gid) {
        return Typr_js_1.Typr.U.glyphToPath(this, gid);
      };
      Font2.prototype.getPairAdjustment = function(gid1, gid2) {
        return Typr_js_1.Typr.U.getPairAdjustment(this, gid1, gid2);
      };
      Font2.prototype.stringToGlyphs = function(str) {
        return Typr_js_1.Typr.U.stringToGlyphs(this, str);
      };
      Font2.prototype.glyphsToPath = function(gls) {
        return Typr_js_1.Typr.U.glyphsToPath(this, gls);
      };
      Font2.prototype.pathToSVG = function(path, prec) {
        return Typr_js_1.Typr.U.pathToSVG(path, prec);
      };
      Font2.prototype.pathToContext = function(path, ctx) {
        return Typr_js_1.Typr.U.pathToContext(path, ctx);
      };
      Font2.prototype.lookupFriendlyName = function(table, feature) {
        if (this[table] !== void 0) {
          var tbl = this[table];
          var feat = tbl.featureList[feature];
          return this.featureFriendlyName(feat);
        }
        return "";
      };
      Font2.prototype.featureFriendlyName = function(feature) {
        if (friendlyTags[feature.tag]) {
          return friendlyTags[feature.tag];
        }
        if (feature.tag.match(/ss[0-2][0-9]/)) {
          var name_1 = "Stylistic Set " + Number(feature.tag.substr(2, 2)).toString();
          if (feature.featureParams) {
            var version = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams);
            if (version === 0) {
              var nameID = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams + 2);
              if (this.name && this.name[nameID] !== void 0) {
                return name_1 + " - " + this.name[nameID];
              }
            }
          }
          return name_1;
        }
        if (feature.tag.match(/cv[0-9][0-9]/)) {
          return "Character Variant " + Number(feature.tag.substr(2, 2)).toString();
        }
        return "";
      };
      Font2.prototype.enableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              this.enabledGSUB[feature.tab[i]] = (this.enabledGSUB[feature.tab[i]] || 0) + 1;
            }
          }
        }
      };
      Font2.prototype.disableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              if (this.enabledGSUB[feature.tab[i]] > 1) {
                --this.enabledGSUB[feature.tab[i]];
              } else {
                delete this.enabledGSUB[feature.tab[i]];
              }
            }
          }
        }
      };
      Font2.prototype.codeToGlyph = function(code) {
        var g = Typr_js_1.Typr.U.codeToGlyph(this, code);
        if (this.GSUB) {
          var gls = [g];
          for (var n in this.enabledGSUB) {
            var l = this.GSUB.lookupList[n];
            Typr_js_1.Typr.U._applySubs(gls, 0, l, this.GSUB.lookupList);
          }
          if (gls.length === 1)
            return gls[0];
        }
        return g;
      };
      return Font2;
    }()
  );
  var Font_1 = Font;
const YS_TTF_TABLE_INLINE = {"10434866":23247,"10583225":34076,"10642690":35052,"10722294":21815,"10940728":40666,"11290639":32639,"11333762":25502,"11449514":40166,"11495929":34976,"11971848":21418,"12225183":32816,"12357010":22035,"12397966":24744,"12432235":21430,"12705589":30519,"12940805":27288,"13051913":29568,"13150769":28101,"13215199":39426,"13234315":23364,"13346569":26035,"13425711":34568,"13510879":39531,"13919883":39594,"13958261":36724,"14157843":28741,"14440060":40019,"14618133":27838,"14665096":28752,"14746101":32367,"15037249":37823,"15139100":31542,"15287129":25865,"15290758":32258,"15646860":31562,"15736436":21135,"15752312":34768,"16310667":37232,"16448046":25628,"16530766":36306,"16871868":36539,"18061049":22702,"18081956":40696,"18141744":38042,"18254526":34110,"18310383":28149,"18352629":34247,"18698145":21047,"18999451":25224,"19598362":38327,"19768516":31937,"19856087":28453,"19995339":21959,"20045736":37011,"21510443":31912,"21611171":36463,"21782796":29890,"21965728":36144,"22027392":38108,"22307602":34848,"22330950":26440,"22506975":28199,"23321803":30192,"23330256":27547,"23397770":23108,"23635553":35883,"23941267":24411,"24004940":29219,"24349585":30860,"24601791":30481,"24627877":24171,"24895641":40375,"24962133":39167,"24977400":35871,"25338688":38446,"25598460":23194,"26162772":29532,"26233561":25531,"26684856":34862,"27124420":21495,"27365674":40001,"27379183":39720,"27922331":24824,"28324492":28579,"29334498":20284,"29517889":26809,"29816661":26096,"29972133":34924,"30559383":27658,"30574908":40794,"31191594":26323,"31295455":25704,"31477610":33546,"31507322":26399,"32030134":20379,"32469428":28370,"32730605":29871,"32798639":32522,"32905547":22624,"33311076":32612,"33475343":40266,"33476621":22003,"34058451":32397,"34209941":36842,"34262125":23749,"34303555":20909,"34447448":24264,"34574284":40260,"34673778":22633,"34774711":33780,"34794727":20485,"35438416":20447,"35462129":21264,"35536415":33813,"35537256":39696,"35835758":26585,"35909565":38312,"35945608":26628,"35999333":21714,"36384269":33907,"36871729":37431,"37560578":27445,"37717355":28928,"37817920":35149,"38795710":24466,"39118922":23836,"39270267":21668,"39289990":24051,"39412784":29024,"39498738":35961,"39624706":32552,"39643367":30002,"39766546":31208,"39788495":36139,"39946831":29625,"40389508":36792,"40538081":30762,"40932610":37384,"40983376":30445,"41069199":36271,"41238751":30310,"41619135":36843,"41783058":35029,"42194232":38266,"42549683":39179,"42765078":30147,"42815445":33966,"43047074":39121,"43262118":25208,"43346042":26146,"43857074":27935,"44252446":37689,"44439705":38385,"44662625":24272,"44750842":39966,"44798093":36610,"45422521":29887,"45847269":26397,"46140576":37929,"46162369":27119,"46467711":21123,"46587031":29883,"46726418":37844,"46781150":32171,"46850722":35510,"46985228":24867,"46992811":36974,"47083827":31312,"47538863":20797,"47741260":33072,"47808622":38381,"47810043":24661,"47833664":20050,"47890090":25521,"47989150":25489,"48135700":38591,"48156389":21328,"48265653":32177,"48288713":32766,"48356915":30549,"48489357":20171,"48519519":35619,"48527278":37796,"48533989":27559,"48626396":21092,"48889693":23639,"49087733":38116,"49132053":36112,"49232602":32380,"49292901":20618,"49362027":39975,"49424919":21329,"49476458":21816,"49645812":25488,"49678680":38738,"49948822":28913,"50571395":37358,"50805713":24905,"50941431":32010,"51024088":37670,"51103205":34161,"51123321":40627,"51158049":40251,"51375748":23276,"51967813":34111,"52032820":31848,"52135781":40018,"52236433":26517,"52803086":25259,"52859073":24834,"53043538":36297,"53107174":21709,"53475316":29818,"54370399":27035,"54511211":24635,"54795467":34535,"54886439":35473,"54886805":37063,"55098961":27508,"55114765":40107,"55149608":23556,"55377471":40201,"55422051":36131,"55987933":27852,"56079379":24603,"56333083":29445,"56662362":35092,"56804567":35218,"57165542":35850,"57496742":22294,"57598165":35378,"57761022":27807,"57829990":20003,"58190572":21187,"58190995":31938,"58236677":28023,"58327785":29101,"58510994":21932,"58566019":20235,"58763054":23861,"58794348":23000,"59954018":36152,"59992967":29425,"60529723":28366,"60541789":23313,"60599703":38660,"60756608":33459,"60918543":38743,"61069787":30506,"61094379":35486,"61160025":23057,"61396931":24658,"61640348":40647,"62050503":40690,"62122146":21455,"62688909":28053,"63240423":21172,"63290543":38570,"64744421":24165,"64800984":23265,"64809633":26537,"64905271":24569,"65387326":29787,"65492059":28071,"65580246":29270,"65813029":33985,"65956392":26735,"66052277":33571,"66185339":34722,"66249278":30005,"66344065":24820,"66598754":25813,"66761028":26475,"66858704":27240,"66902370":25202,"66937072":31635,"67151596":31993,"67240163":34348,"67304780":34771,"67375266":34849,"67410353":25851,"67487832":29209,"67672833":23129,"67767288":22320,"67797590":25994,"68038935":39497,"68278212":27712,"68442506":37709,"68587497":20703,"68622830":28299,"68730065":23374,"69306780":26495,"69462362":36722,"70026241":21005,"70203831":22685,"70222313":23661,"70490784":23062,"70628304":31792,"70778957":32299,"70934065":26307,"70941155":31069,"71090256":21080,"71135534":21810,"71507947":35020,"71572688":37323,"71730711":28509,"71934761":39007,"72634264":27611,"73073616":31405,"73078521":23529,"73136021":33498,"73368209":35599,"73789324":26076,"74162936":30719,"74275051":33631,"74626809":21840,"74729381":38796,"74729682":35351,"74757359":32693,"74913963":22231,"74956219":35747,"75029077":35074,"75034879":28676,"75291786":35733,"75536016":32957,"75904283":20243,"76230991":35508,"76248111":35075,"76505478":24561,"76684056":20860,"76836809":26003,"76866765":23186,"77712228":30511,"77725876":32054,"78333995":23431,"78432078":31822,"79131046":33982,"79201837":20371,"79235629":37722,"79356108":29901,"79548887":28003,"79668915":27605,"79834708":29017,"79974110":36796,"80114027":40249,"80527411":36710,"80650449":22262,"80651751":37309,"80844289":39254,"81031057":23698,"81228836":40713,"81580833":20606,"82146732":24782,"82205251":25866,"82233869":40164,"82914420":31880,"83060846":27440,"83463268":33010,"83498758":29853,"83643672":35788,"83673157":32450,"83985561":34053,"84236103":22484,"84377777":40293,"84438968":21128,"84554941":31570,"84663053":22252,"84852076":21806,"85659732":24499,"85984243":26457,"85991141":28108,"86043062":36148,"86271621":29700,"86380542":25190,"86424858":20857,"86548799":23053,"86869573":31259,"86930394":39674,"87188662":22757,"87383453":40712,"87729497":27296,"87746545":34782,"87758781":35618,"87910293":20595,"88260917":28555,"88596556":27760,"88606884":28224,"89185411":35347,"89219405":29738,"89375871":31583,"89619404":34337,"89855500":40324,"89895838":29857,"89929523":27889,"89996567":27898,"90004244":36197,"90011620":29730,"90201776":28037,"90454189":26852,"90456797":39934,"91085972":27821,"91188312":25331,"91633471":26753,"91813499":29048,"91844150":36774,"91896627":25374,"92003949":20146,"92499930":24421,"92632151":39945,"92741564":26874,"92756287":39501,"92871061":21739,"92962797":24302,"93093207":26210,"93401930":22638,"93989706":29217,"94079814":35550,"94126428":32383,"94285783":20734,"94461132":27289,"94651543":24241,"94728790":26050,"95062050":35728,"95084249":34056,"95484220":21681,"95781757":22674,"95878254":33399,"96087093":22462,"96148455":22849,"96311610":21151,"96403072":22618,"96448715":39595,"96501334":23019,"96508717":20537,"96644336":31366,"96884739":21447,"97091988":22165,"97196803":23684,"97205520":27690,"97419640":39101,"98005158":26687,"98197544":38093,"98426006":27776,"98624765":34877,"99068167":36022,"99207389":23868,"99240233":26458,"99826992":36151,"99938397":34944,"6e820cc1":19968,"60e6e9d7":19969,"280d9bbf":19970,"20ecf60a":19971,"658034fa":19972,"943677d7":19973,"43a1666f":19974,"7b2ce754":19975,"69a0a56a":19976,"ab38e06c":19977,"7e469254":19978,"b681d34e":19979,"80ccbb95":19980,"ce59a3e1":19981,"848aa73f":19982,"fc7c9230":19983,"9f6e3ff2":19984,"cf58a8be":19985,"3bdef4e4":19986,"96e66940":19987,"f9fae660":19988,"f51dc036":19989,"84fd4856":19990,"243bc876":19991,"eb58d267":19992,"2ce7d358":19993,"439d976f":19994,"09fa4419":19995,"220c170f":19996,"1adb683c":19997,"37f6c8ae":19998,"f06fadf9":19999,"5e74d098":20000,"e15cc2a4":20001,"262e6a7d":20002,"04344a09":20004,"6bbb400d":20005,"17a1278d":20006,"5855fa12":20007,"e37a6a66":20008,"e5562373":20009,"61f98216":20010,"1265d59d":20011,"35d59e23":20012,"39b77436":20013,"d3eeb3eb":20014,"220867b6":20015,"9944c1a5":20016,"ff49cdf0":20017,"31fbbce4":20018,"db7896b2":20019,"efa061ba":20020,"35fcc277":20021,"8e1ed2a8":20022,"9b150fcb":20023,"07b15942":20024,"2170bcd4":20025,"81ea5142":20026,"157781aa":20027,"2b99f07a":20028,"1511c2dd":20029,"cb3f2f89":20030,"1aea96ca":20031,"1b3d4056":20032,"b7fc2144":20033,"5c71c5a8":20034,"15f8a272":20035,"b0bc320b":20036,"354da564":20037,"9c9e9605":20038,"c5b9b717":20039,"50d5eecb":20040,"92f65095":20041,"f256dbfa":20042,"84378f09":20043,"db0832fa":20044,"dc1967ff":20045,"0d28471e":20046,"2d493e5c":20047,"bbf7985d":20048,"50be6306":20049,"e807d9a0":20051,"eab673a3":20052,"897b9b1e":20053,"d4fddb2a":20054,"92ae64d9":20055,"bcbdf9f6":20056,"5f57c934":20057,"7c6d7599":20058,"fc235872":20059,"71a2fcf7":20060,"fb4f5b46":20061,"047e0a86":20062,"19264bc2":20063,"eecc4f90":20064,"bd253d01":20065,"f99e0ac3":20066,"76748d19":20067,"3f4559c7":20068,"e29e3c69":20069,"bfcee479":20070,"9ff1663d":20071,"e1eb5d2b":20072,"a2ea6ef3":20073,"ab451550":20074,"ed385a08":20075,"3e285db3":20076,"b691a63a":20077,"c6e5ba4b":20078,"64e14d65":20079,"5047cda9":20080,"b099f392":20081,"f6cf48ec":20082,"52d3c4a5":20083,"3c4141fc":20084,"4722ae42":20085,"e0db76d8":20086,"95a162a2":20087,"2739d1bd":20088,"fb6d2dc7":20089,"42a04b7e":20090,"e25bacb3":20091,"494ff308":20092,"c61814b9":20093,"725af698":20094,"da93ad53":20095,"e0f71395":20096,"163239e6":20097,"14cd7cc4":20098,"bcbfccc5":20099,"ec2e0640":20100,"bbe1247c":20101,"e949d459":20102,"a0e54a9d":20103,"773bbb3c":20104,"f71b2364":20105,"14de32c8":20106,"c85671b9":20107,"19e5b2a8":20108,"1771c8b2":20109,"e8789541":20110,"34301e36":20111,"e8aa82fa":20112,"d0c521eb":20113,"1421f480":20114,"4077fd2a":20115,"b94993bc":20116,"6dccd38e":20117,"ee8378ce":20118,"bdac6f76":20119,"524ecba2":20120,"7fad7a59":20121,"a966c132":20122,"8e34ffbc":20123,"be83cd49":20124,"e5c57e8c":20125,"7708547f":20126,"f26d3685":20127,"0a82c1dd":20128,"61d18973":20129,"e6720933":20130,"d8367ea0":20131,"ad1da140":20132,"493f3720":20133,"95b4abb1":20134,"21b6397b":20135,"859ec882":20136,"cf496695":20137,"40be32be":20138,"029073e3":20139,"0f8d8aa6":20140,"5ab20cd1":20141,"b27870e5":20142,"981fe50f":20143,"e1f6b6d4":20144,"efb608ad":20145,"eac3769b":20147,"e8cb386c":20148,"fe253084":20149,"a7915114":20150,"dc203cf7":20151,"b67a3561":20152,"a2e2f83f":20153,"b342e8a4":20154,"230a54be":20155,"da740ce6":20156,"f5fe39dd":20157,"e3828c7f":20158,"c69e06ca":20159,"9227ae10":20160,"5eaa4bf5":20161,"b602cd60":20162,"b3761555":20163,"9252f054":20164,"45076fe8":20165,"d5f15b3c":20166,"fd987c92":20167,"94765e49":20168,"72cca1ec":20169,"f5da73b7":20170,"50a90fa5":20172,"487bafd2":20173,"743526f3":20174,"4e39e774":20175,"d12a6c0d":20176,"1a61c505":20177,"b0c0bfd3":20178,"61bd7ca6":20179,"911f3e51":20180,"c4f36262":20181,"c5846240":20182,"66d84bdb":20183,"64d02537":20184,"7fa32857":20185,"8290b268":20186,"7cfb7fa2":20187,"80a630c6":20188,"cced72dd":20189,"d19c4681":20190,"3f03bb8b":20191,"54d0974f":20192,"61e0b6e1":20193,"d68a0ffd":20194,"f859b46a":20195,"2e82ed0e":20196,"b8f14b89":20197,"e80ac4c9":20198,"842b45d3":20199,"a7bcbe92":20200,"289b10fc":20201,"fdc68361":20202,"fd56fd2f":20203,"511f8ce2":20204,"f3193db9":20205,"ac9749cb":20206,"90efed93":20207,"171a8972":20208,"ce7dc00c":20209,"9ae63363":20210,"0601d0a4":20211,"6347d3b7":20212,"a514d7ae":20213,"e834e606":20214,"74bce1b8":20215,"2ccdc435":20216,"339a70cb":20217,"12f6b8f9":20218,"4ce2ccbd":20219,"c21f905b":20220,"4c284304":20221,"031907d9":20222,"6afe0a49":20223,"649fce1b":20224,"a94d2033":20225,"74f85e9e":20226,"7968d5db":20227,"daa70ddd":20228,"6d6a5481":20229,"956e2b9b":20230,"7e6c6345":20231,"d4f6770a":20232,"a4eda84e":20233,"68f0e3c7":20234,"b3cf7473":20236,"b79de2c0":20237,"6ce89be7":20238,"2d0e3527":20239,"50b71735":20240,"8c5b9d15":20241,"c27acee3":20242,"b3238806":20244,"a24a22b4":20245,"dfacd070":20246,"5ddf50b4":20247,"bc741867":20248,"328b6e34":20249,"71e98f99":20250,"d7b998cb":20251,"6db6be17":20252,"9d795dce":20253,"4138cf5e":20254,"a3448361":20255,"8df74323":20256,"c9bfb39f":20257,"1062aa7c":20258,"08455b6b":20259,"0553e630":20260,"4c21bcc4":20261,"46f47e07":20262,"4a14de61":20263,"6982a7bc":20264,"c70c2e23":20265,"95f54ccd":20266,"a19f0b7b":20267,"e4acf5f7":20268,"f76abe0f":20269,"9bd6d97d":20270,"2824bf15":20271,"c10565d9":20272,"bd3f31f9":20273,"6f2477ec":20274,"7adbb40e":20275,"db9d1fcb":20276,"5b7df6e2":20277,"4c1ff346":20278,"922a7efb":20279,"81e04053":20280,"35fe8dd6":20281,"2b7edfcb":20282,"fb9cf065":20283,"6f3bad0c":20285,"3d3ae76f":20286,"271450a1":20287,"593c5270":20288,"8c30c995":20289,"b6d1e6a2":20290,"17bd8085":20291,"cd41c279":20292,"bf159fa7":20293,"765aa80c":20294,"e33f9298":20295,"f25b51d4":20296,"bf167cc4":20297,"5f47d423":20298,"e8c0d9e2":20299,"f893ec8d":20300,"9530adb2":20301,"f02b94af":20302,"5f39709f":20303,"bd4bd76a":20304,"ba6fba8d":20305,"23e2c384":20306,"24adffb9":20307,"53f734e7":20308,"7aae1fb0":20309,"2bfbebcf":20310,"edf0b410":20311,"007ceb4f":20312,"fc4e316c":20313,"651bce6e":20314,"6058ead3":20315,"c9a3f520":20316,"53bbced8":20317,"e4cdb16c":20318,"e1576ce9":20319,"2d9ac771":20320,"61b621fd":20321,"7d377853":20322,"988d58fd":20323,"8ee6c8d4":20324,"d35e41e2":20325,"0bc40b83":20326,"8fb11966":20327,"49aea407":20328,"943658ea":20329,"6d12f97a":20330,"d03a1726":20331,"10f4569a":20332,"2ade2f25":20333,"3f9be41d":20334,"ba6dcbcb":20335,"6547936e":20336,"0b3739f1":20337,"8057ef45":20338,"49cc7038":20339,"d651770d":20340,"e4dd84ab":20341,"da7503b0":20342,"7d1b2ae5":20343,"cb991957":20344,"c5caf5a0":20345,"bb47b767":20346,"3ba8d3d8":20347,"85228ce0":20348,"ac86ac4e":20349,"59a5eb72":20350,"c13bf665":20351,"903cc6ca":20352,"f8c6d7d1":20353,"7471732d":20354,"ad176886":20355,"2d62febe":20356,"dd97724b":20357,"6602ddb9":20358,"cd704691":20359,"820bec91":20360,"68424bfa":20361,"5c0d06a1":20362,"62e5254f":20363,"967f2d47":20364,"d27e1ede":20365,"dd61eb96":20366,"67cba514":20367,"cab8639c":20368,"8450903a":20369,"35b0b466":20370,"3d5fc9df":20372,"7bfe356d":20373,"1d13c7ca":20374,"9a7dc4ad":20375,"220bdbe3":20376,"5540190f":20377,"71e420f2":20378,"3b61bb3c":20380,"308022e2":20381,"ab127c54":20382,"3c88cea7":20383,"22a87cc0":20384,"23c01903":20385,"bfa8511e":20386,"6ac03420":20387,"1dddb5ec":20388,"dcd27bf7":20389,"c3b2789f":20390,"accd2d2e":20391,"f7e87a3c":20392,"138522e4":20393,"e26dd71b":20394,"f8b10d29":20395,"b81d9bb6":20396,"fc639dbc":20397,"98a9dc59":20398,"7613a424":20399,"2aca09ac":20400,"0081e987":20401,"7ce944de":20402,"7ae698d7":20403,"467fe35f":20404,"8fddfa3e":20405,"40539f40":20406,"bfca77e8":20407,"5d89db80":20408,"2b5bc199":20409,"5293076d":20410,"0dcd1f13":20411,"a8cb03ef":20412,"15ed6bdb":20413,"702db76b":20414,"1d3e405c":20415,"efe7f227":20416,"783fa269":20417,"e6c474a1":20418,"6c5de269":20419,"61214ae3":20420,"37267a19":20421,"96171c29":20422,"eb0dce6d":20423,"de9750c0":20424,"2e71f864":20425,"d62c2fed":20426,"ff5bcf41":20427,"f83e2041":20428,"7d59cd2b":20429,"fb266615":20430,"8f1d03a4":20431,"e66007af":20432,"508431d9":20433,"f95e199f":20434,"b999993f":20435,"0c752a83":20436,"56765e08":20437,"e190c3ee":20438,"fdbd174b":20439,"e6e7ecf2":20440,"4809daf6":20441,"f424f8fe":20442,"c8b75279":20443,"33cdcf6a":20444,"6c5545d8":20445,"c5c4bfc3":20446,"54a4598a":20448,"1e10f56c":20449,"c8b5d8b8":20450,"b3a18311":20451,"86ad7cbb":20452,"49b6b80a":20453,"168f03ee":20454,"7e113784":20455,"00ac30eb":20456,"a94a5323":20457,"1db553bb":20458,"b246b00e":20459,"035782fd":20460,"1e4fd3b2":20461,"82d45ede":20462,"65f23da5":20463,"9e88c475":20464,"01eb1928":20465,"19feb91d":20466,"a50d567a":20467,"f1ebe37d":20468,"ecece5d0":20469,"0d97c71a":20470,"700a404d":20471,"9d988cb3":20472,"328df7af":20473,"b31cffed":20474,"b56861ba":20475,"d3507076":20476,"76eb9a73":20477,"c0f0a417":20478,"10cb137d":20479,"ea5d5a66":20480,"1d69848f":20481,"f6305098":20482,"78acdfe1":20483,"a86d8e2f":20484,"05504c02":20486,"862e7de5":20487,"efc8a9b0":20488,"158c000f":20489,"6f269f34":20490,"e0a3bab6":20491,"237c2f68":20492,"67e11cc7":20493,"1c1cbae3":20494,"267b784b":20495,"23844bf7":20496,"6727b88e":20497,"6fde760a":20498,"5a281452":20499,"435b2cf8":20500,"08d40b22":20501,"ffdf7161":20502,"ca7ee8b1":20503,"7d01cc32":20504,"01a7be1a":20505,"28e2d6ec":20506,"ea989fd7":20507,"364e1cb8":20508,"cf33b795":20509,"15db3cce":20510,"649f1635":20511,"9c080237":20512,"55f7aee4":20513,"9f27987b":20514,"0601b1f4":20515,"62c8d03a":20516,"c7a07e6d":20517,"ffb1b1fc":20518,"3c374179":20519,"3a5c69cf":20520,"77e6c42b":20521,"8071d5d3":20522,"9c411cae":20523,"d547a2b0":20524,"9f7a89bd":20525,"620398e2":20526,"e34ca114":20527,"ee7687db":20528,"36f204da":20529,"d9492113":20530,"c3481099":20531,"0384e030":20532,"063cd4e1":20533,"5430f3fb":20534,"33616e21":20535,"d6a12db2":20536,"9e0d368e":20538,"331b7ff4":20539,"b23183d2":20540,"78ad6537":20541,"62da3246":20542,"6c13dfdd":20543,"63e27227":20544,"6fc3b940":20545,"34aae022":20546,"85bb1daa":20547,"da0205f4":20548,"a693659f":20549,"c0cac761":20550,"1f14061d":20551,"c2539553":20552,"527f3c81":20553,"779b29c3":20554,"33f3d04a":20555,"02b64208":20556,"88f10e62":20557,"466b42e5":20558,"f2a0b6c0":20559,"1e71a7e7":20560,"8b3a1ccc":20561,"a73688bf":20562,"44c401b1":20563,"f558d5ce":20564,"02a3a1e4":20565,"2ed40408":20566,"175015e2":20567,"c3b6117a":20568,"859f4a35":20569,"8d6d3ccf":20570,"084603de":20571,"f39f6c9c":20572,"76aa724d":20573,"2d704a4a":20574,"409e4368":20575,"656358b5":20576,"bfd48587":20577,"402d09d7":20578,"0d0c48f0":20579,"42756a59":20580,"7da201b1":20581,"2c194ed6":20582,"0792202b":20583,"a9709fd6":20584,"54313f8e":20585,"19f9be5b":20586,"17e21faa":20587,"8e81dc9b":20588,"574c54f1":20589,"7fc59693":20590,"ef71d7fd":20591,"294eb8b0":20592,"e468ca13":20593,"b5e1760f":20594,"56082f3d":20596,"a149c656":20597,"3dbee039":20598,"b7626bee":20599,"e0e2287c":20600,"99707d9b":20601,"d45132b5":20602,"290c95b9":20603,"c494ddb0":20604,"e7c39a63":20605,"5af749e2":20607,"4fc6c61d":20608,"f274c62f":20609,"84b588b2":20610,"788fa188":20611,"918e8e8c":20612,"2b46ccfc":20613,"6b4ebffb":20614,"a2c2af3a":20615,"28916b94":20616,"44b5727a":20617,"af5d568e":20619,"82ac9ddf":20620,"585a4191":20621,"f55ad2ff":20622,"7fe1ce7b":20623,"e91161b2":20624,"6f57e70f":20625,"4174180d":20626,"8496565f":20627,"f692d3da":20628,"3fdddeca":20629,"d640011d":20630,"abadd2e6":20631,"71b6896a":20632,"63dde935":20633,"3d86101e":20634,"c61bdafa":20635,"5a12ea9c":20636,"aa826bde":20637,"674214dd":20638,"9f2e2884":20639,"f59e2495":20640,"630c456b":20641,"762ff8a3":20642,"8883848c":20643,"04f76134":20644,"56863ee2":20645,"5c603675":20646,"966bc696":20647,"c59acd48":20648,"aba96ef7":20649,"4795654c":20650,"70ea2996":20651,"681c43d6":20652,"8c114b01":20653,"fc1d553c":20654,"1c6e6b00":20655,"830d0712":20656,"cd153f93":20657,"7ec72b6e":20658,"4c95db04":20659,"4c92afab":20660,"e15a8fc9":20661,"ab1a6262":20662,"07768488":20663,"aab73e34":20664,"7881c9fa":20665,"0b531827":20666,"036b06ac":20667,"5eadc519":20668,"abaf7003":20669,"0ced37b2":20670,"b392c95b":20671,"c8ba6848":20672,"b8fc3e9d":20673,"8e1e5dad":20674,"d6348de5":20675,"ff9db15d":20676,"df8d3818":20677,"bf3bddb8":20678,"63a009f0":20679,"92ea2435":20680,"e4896267":20681,"6ed2670f":20682,"177da206":20683,"33a58a26":20684,"bc5f4ddb":20685,"d1a83173":20686,"0bc9a2bd":20687,"3c66707a":20688,"f01c042e":20689,"328b8a89":20690,"f836a442":20691,"4a7570b8":20692,"488c6a9e":20693,"b3d82837":20694,"05931f11":20695,"54e0394f":20696,"62b79906":20697,"30df4ec9":20698,"f705a63e":20699,"4380e780":20700,"16eafd75":20701,"7794e72c":20702,"7d6a892e":20704,"6ab64fea":20705,"cbaf20ec":20706,"ba5ac474":20707,"2cb1fa7b":20708,"12e536ac":20709,"1b90b7b4":20710,"1125f171":20711,"0d5bb811":20712,"c94d3a2b":20713,"85dc7e2e":20714,"619b47d3":20715,"d6090bcb":20716,"deec09ce":20717,"197ab81f":20718,"39922d87":20719,"6c148760":20720,"72d7382f":20721,"5421b91a":20722,"20dce5a3":20723,"595dd807":20724,"6aa6a877":20725,"67ed9de8":20726,"992dad05":20727,"2cc3cccb":20728,"4b8b37d6":20729,"0cdfa443":20730,"c1255305":20731,"0a72940b":20732,"9e4cd2c0":20733,"a4c2dde9":20735,"9ee5c120":20736,"592d6153":20737,"a1602e74":20738,"33d11a21":20739,"6fa87c4a":20740,"be6fd2db":20741,"45b6eec7":20742,"146d2850":20743,"ce98f8f6":20744,"5804684b":20745,"ccbcab06":20746,"77b7c4a0":20747,"72f0e904":20748,"781272a3":20749,"6be942c7":20750,"4729a870":20751,"40c04dec":20752,"1ecfd705":20753,"01be4286":20754,"c0558145":20755,"80611f5c":20756,"dfd38f31":20757,"2e97e61a":20758,"912fc27d":20759,"11e0d374":20760,"015ab8c7":20761,"440fb351":20762,"e53bfa61":20763,"7c254991":20764,"e9865710":20765,"323ade7b":20766,"7221beb8":20767,"1cf5ee86":20768,"a734f523":20769,"79b613aa":20770,"2ec26f2a":20771,"92354bfa":20772,"7fb1a9c7":20773,"c0cf7454":20774,"a175567c":20775,"706318f1":20776,"4a3ffcfe":20777,"8682df13":20778,"2b59b42f":20779,"bbf065b3":20780,"9ca364d0":20781,"e5e42501":20782,"e5e82fe1":20783,"4e37c035":20784,"fe5a5f45":20785,"1e051959":20786,"225caf99":20787,"bb05c046":20788,"0b1f765c":20789,"ac038a6a":20790,"7ae7f5c7":20791,"ee76a002":20792,"339b97c3":20793,"90c63137":20794,"aced6bc5":20795,"bc674915":20796,"8f5f8d61":20798,"82edc518":20799,"45a87d09":20800,"9b4e51d9":20801,"931efa66":20802,"95fd7e22":20803,"e12bb546":20804,"6773e952":20805,"af128a26":20806,"7697968e":20807,"fba436b9":20808,"75cedd60":20809,"79b6e3b7":20810,"eb455f95":20811,"617167fa":20812,"d4cb9789":20813,"649ff295":20814,"105f037c":20815,"8da2a5cf":20816,"56fe9adc":20817,"4bfdb427":20818,"0377e1cf":20819,"79b7aada":20820,"8da68dad":20821,"0abd3b1b":20822,"089cd912":20823,"8138a5af":20824,"fe938b69":20825,"3562e40e":20826,"22c598c1":20827,"4c397742":20828,"eabfa06d":20829,"9d291ab5":20830,"49d7be33":20831,"bce0baf8":20832,"8f5f1f90":20833,"f7270a64":20834,"6ea8261d":20835,"7d363bc0":20836,"0d2f208d":20837,"a3acafab":20838,"a6b2c504":20839,"84fad335":20840,"d301a2e6":20841,"0e68aef0":20842,"320a92fb":20843,"c1db0a94":20844,"5795c0e0":20845,"8dc6d0e9":20846,"f4083dfd":20847,"bc105864":20848,"3c304f18":20849,"4f70af34":20850,"776e12ef":20851,"58ee0792":20852,"03d88fcf":20853,"8ac755a9":20854,"c6cb1e64":20855,"c011ca81":20856,"042767fb":20858,"c3332c4f":20859,"afc6f2ff":20861,"207a1369":20862,"cfc310f2":20863,"3bae1739":20864,"fadcb92f":20865,"c0f45ae9":20866,"6300db2c":20867,"52af3bda":20868,"6e47a652":20869,"1683ed8a":20870,"f801cc79":20871,"2c6735a8":20872,"c5c73720":20873,"c53307e7":20874,"2949d5e1":20875,"6cff1f95":20876,"d629629f":20877,"6b45b93c":20878,"23a9535d":20879,"ea33ed21":20880,"e7954eba":20881,"41f7fcdf":20882,"5d9d7996":20883,"f22748dc":20884,"3c1fc31f":20885,"b971b5e4":20886,"e482de8f":20887,"29df6a89":20888,"36ed5732":20889,"aa20da75":20890,"0240aee3":20891,"adbc1502":20892,"c28085a4":20893,"d03ec2a2":20894,"b0acd56b":20895,"4db6bbf1":20896,"a636938d":20897,"156b12fd":20898,"dc28a7bf":20899,"a0359314":20900,"944c6550":20901,"ba2060bb":20902,"44a19a3a":20903,"b4081869":20904,"8a8c8fc5":20905,"d6f8a955":20906,"36c78685":20907,"6812314c":20908,"1c92766a":20910,"361f3cd7":20911,"c4bf01ce":20912,"658f1f33":20913,"68ac6a14":20914,"7d74eb8a":20915,"0d4e37ea":20916,"02170c50":20917,"f7be511a":20918,"9430f039":20919,"60b406e6":20920,"b10d473c":20921,"225c694a":20922,"06960b5c":20923,"0f2e21f7":20924,"4808fdf7":20925,"06b1a9a7":20926,"427f8e30":20927,"c802925f":20928,"e7826432":20929,"2ae9a387":20930,"e010ad71":20931,"764612d3":20932,"82fab289":20933,"5431faeb":20934,"5498b998":20935,"f472760f":20936,"0cb5f0a7":20937,"6fb976ac":20938,"7843e0b0":20939,"00348289":20940,"c2df62de":20941,"12fe55cc":20942,"24b8c259":20943,"a45b4f39":20944,"857e2695":20945,"ffc9e7c0":20946,"5f05c8ae":20947,"a01363b9":20948,"3501db0b":20949,"fe1445f1":20950,"03276937":20951,"98f10a49":20952,"34b9358a":20953,"22efe6bc":20954,"0dfac8ba":20955,"99037c69":20956,"ee6b30c5":20957,"c7ca3f73":20958,"6ffa4766":20959,"c6acba93":20960,"b19005eb":20961,"34464dfa":20962,"a4836a12":20963,"9b732b8a":20964,"dff8d0de":20965,"724dac55":20966,"4e60ba04":20967,"f2f45c7b":20968,"f9105d60":20969,"d8b8c646":20970,"0612e846":20971,"d699337a":20972,"39a050f8":20973,"5a659601":20974,"6483c57e":20975,"d6e92bc1":20976,"8a49d460":20977,"cf5eb5ab":20978,"368f1d01":20979,"b9b3dd2e":20980,"093683f4":20981,"33fc2402":20982,"0e35ee63":20983,"fcf56633":20984,"fcb4f778":20985,"467c2664":20986,"87b94fcf":20987,"a7612084":20988,"934bde0f":20989,"d5cdab2c":20990,"e8c0dafc":20991,"b4f0a22a":20992,"6210e1d9":20993,"4fda9623":20994,"6b3a3bda":20995,"bb6a9db8":20996,"ddcf9d70":20997,"aae156f4":20998,"ee95a37a":20999,"5773cd22":21000,"0b43de50":21001,"93b5dd3f":21002,"6058ddc1":21003,"c2a3f1ca":21004,"11afa126":21006,"00fb9a88":21007,"abc2f651":21008,"a9c3edd4":21009,"dcc79fe2":21010,"be646e53":21011,"282d9a9f":21012,"d762c2dd":21013,"f06b0942":21014,"09f267db":21015,"d895b3da":21016,"1bc7f009":21017,"23945e71":21018,"60d70318":21019,"5d32e698":21020,"156b3877":21021,"e2d03ba1":21022,"ab452d6f":21023,"1891071f":21024,"773c4710":21025,"afe0bc29":21026,"7134e01e":21027,"0787205d":21028,"44ed0812":21029,"76c1a485":21030,"a41ed5e8":21031,"5b47058f":21032,"428e5dca":21033,"8a69f639":21034,"351eb313":21035,"30dee93a":21036,"ab5e01c7":21037,"0311a66f":21038,"012e2aff":21039,"f03e469f":21040,"dac72ada":21041,"77a1821e":21042,"04dc47bc":21043,"96100cfd":21044,"f3aaef75":21045,"3ff05dce":21046,"080bc1cf":21048,"c4700cb6":21049,"9c9f977f":21050,"9fb7e83d":21051,"4f85ac93":21052,"7bb97e0a":21053,"7a5f8b60":21054,"2db8bdcb":21055,"5ae88cda":21056,"d6481c9b":21057,"4e499af2":21058,"d2c0e4ce":21059,"402a8a63":21060,"128bcd89":21061,"58cc2869":21062,"24e243e7":21063,"4ee0f691":21064,"6f6e162f":21065,"4d44d54d":21066,"13f15fa1":21067,"3aa533a8":21068,"94fccdb4":21069,"5e966043":21070,"39d7944f":21071,"d417e9a5":21072,"f4e7cad1":21073,"36cdd2dc":21074,"ae2550de":21075,"9221ee1b":21076,"b7a24a31":21077,"f684a779":21078,"fb53c630":21079,"bf0b5f9e":21081,"5db6b153":21082,"d4c4dd46":21083,"ff0ffd01":21084,"7f4f0c05":21085,"afa2a7b4":21086,"1d7461ae":21087,"577ca1aa":21088,"dc0f41bb":21089,"6f6787ad":21090,"af0f50e6":21091,"0110aa00":21093,"58606fc5":21094,"97018f2c":21095,"f98bcc51":21096,"d8ad44f0":21097,"9027b770":21098,"55dd7c44":21099,"313ae82a":21100,"f8042f4f":21101,"4988b1c1":21102,"7c975982":21103,"b89404a5":21104,"1883eac3":21105,"0564ecd3":21106,"1d4dfae4":21107,"8510c3fa":21108,"290f0fc1":21109,"ef979e1a":21110,"4427578d":21111,"5e43b177":21112,"2676f5ec":21113,"38ad1cd3":21114,"7dbcdeb0":21115,"7a63c05f":21116,"ca0b94c1":21117,"20ae586d":21118,"255faec8":21119,"5b8959cb":21120,"d516e3c3":21121,"7fc99706":21122,"ecc8dfb3":21124,"7ec51d91":21125,"e3dfe996":21126,"ee995bed":21127,"38a608d5":21129,"09f09a88":21130,"6d44b4eb":21131,"2a83935f":21132,"4b071a76":21133,"44c6f33d":21134,"ffcccf4c":21136,"9014e03a":21137,"a1f698f6":21138,"908372c3":21139,"396e2d2a":21140,"19dbc076":21141,"b15052d6":21142,"44fe8adb":21143,"6150742a":21144,"4c2280a0":21145,"fd74387b":21146,"10d01a04":21147,"bcbe40f1":21148,"e474fa8a":21149,"fa04dfa3":21150,"37ec93db":21152,"3eaaddd4":21153,"89ea3175":21154,"f7b8b716":21155,"0338b16e":21156,"3728b744":21157,"f2df65e8":21158,"c344aa83":21159,"f2fe367c":21160,"a0c6f440":21161,"b78c8053":21162,"b3fedc74":21163,"851ef46f":21164,"5b390056":21165,"031323a1":21166,"052cd9d6":21167,"b1db443e":21168,"1a312cb9":21169,"ff0ec425":21170,"35faf966":21171,"2d6783ce":21173,"ae95423c":21174,"ea401f49":21175,"5b668ac0":21176,"54e8fbff":21177,"86a2fa59":21178,"9ee97fa0":21179,"a74ae0e9":21180,"b9c5703a":21181,"ae010ef9":21182,"9bdff9f4":21183,"7c00d562":21184,"28c72067":21185,"0b4d0488":21186,"7194c5fe":21188,"40a427b7":21189,"a60ed50e":21190,"106334d2":21191,"23ea96ba":21192,"6957c4ca":21193,"398c134c":21194,"f7b051b6":21195,"e9659434":21196,"1600ba16":21197,"42b77581":21198,"07f06490":21199,"0516e9e2":21200,"cf2829d0":21201,"853bc852":21202,"829b8d29":21203,"1d0802db":21204,"5bc18e2a":21205,"358230da":21206,"9cebe23e":21207,"ad9f53dc":21208,"092c9e33":21209,"62a452e8":21210,"738d6bf2":21211,"0f718ba8":21212,"57fdd4cf":21213,"38a13681":21214,"ac56897b":21215,"79eb6171":21216,"939b9d7f":21217,"f4bde1be":21218,"50e1a27a":21219,"fc27f9b1":21220,"dc1ec3f1":21221,"367e291e":21222,"d3c1c847":21223,"090e9edd":21224,"bd0a83d1":21225,"4e6d1441":21226,"a79c266a":21227,"8db0fee6":21228,"d1506203":21229,"28d3e73d":21230,"d59df461":21231,"b607c79e":21232,"5d5e8865":21233,"da5a500e":21234,"52a339d6":21235,"f671a563":21236,"80f1b4ab":21237,"28bf3db7":21238,"56a40cd3":21239,"d9321243":21240,"54538c43":21241,"93178ffd":21242,"58a6770d":21243,"79ee99e3":21244,"db45bbc9":21245,"1385c9e2":21246,"4a32302d":21247,"9200833a":21248,"3343c828":21249,"fbf32d9a":21250,"6f224f6b":21251,"714ddabd":21252,"ab1d58bf":21253,"ae25150a":21254,"9234471a":21255,"4b48998b":21256,"4d18ab48":21257,"69ac237e":21258,"58d02255":21259,"15f3dd6f":21260,"5c5b109e":21261,"c3af3314":21262,"9d36b562":21263,"b060d151":21265,"dbce66a1":21266,"a32941ad":21267,"09fade8d":21268,"da441cc4":21269,"202f0cfa":21270,"ad63b586":21271,"86ea5e32":21272,"51c0cbb2":21273,"f3e222b8":21274,"78fa4c19":21275,"c9da56c4":21276,"90752a30":21277,"a8d40075":21278,"68795ebf":21279,"fe763628":21280,"5fd9f2fc":21281,"23ef8b23":21282,"9ec3b2d8":21283,"79d737d7":21284,"867db4e0":21285,"0e6b9a5a":21286,"088b7e57":21287,"dadd063b":21288,"54d5ccba":21289,"329f426e":21290,"c8479437":21291,"0d911fed":21292,"ce9e9e54":21293,"a0da3e2c":21294,"f68a4317":21295,"982f3476":21296,"604a7937":21297,"c65d65b5":21298,"2edac46e":21299,"02cea0c3":21300,"776d48ca":21301,"c79af542":21302,"d4a50796":21303,"e2860fd4":21304,"1b9c2bcc":21305,"37ac7a5c":21306,"891b65c6":21307,"8505bbd3":21308,"a5b85fd8":21309,"ef99b8c4":21310,"fbf27960":21311,"0867009d":21312,"0ebb5d39":21313,"9a0d5aaf":21314,"97ba4fbf":21315,"7305bf4a":21316,"9f3348e4":21317,"8d1d8666":21318,"b09c08c7":21319,"e983b90d":21320,"27674ac1":21321,"774c948b":21322,"a936ce04":21323,"03029a85":21324,"f9005202":21325,"35b3dc5d":21326,"8ee275dd":21327,"9b5caeb3":21330,"1b20cde4":21331,"8262612d":21332,"6af738fe":21333,"648626d3":21334,"1912f0a4":21335,"a4de62d4":21336,"295b28d1":21337,"678525c7":21338,"1fb31ae5":21339,"1bda339b":21340,"d01009e0":21341,"bfe15257":21342,"8a4ef5d5":21343,"0062da43":21344,"9e101398":21345,"1602bc58":21346,"cf000d95":21347,"bd1f1f6f":21348,"2eba9d5b":21349,"c6efb7a8":21350,"345c9bbc":21351,"173e905c":21352,"34727a79":21353,"4b371d6c":21354,"0686fbec":21355,"e924107f":21356,"1a3f73a1":21357,"f33bb8d7":21358,"48d6596c":21359,"91ea248b":21360,"5f5f5920":21361,"5bd713a6":21362,"6d8e42dc":21363,"5d7e3222":21364,"94c51709":21365,"d10888dd":21366,"ea6efc69":21367,"948754d6":21368,"82d554a9":21369,"aca9c8e8":21370,"0bae5be6":21371,"23d317c9":21372,"4dd323ff":21373,"5727ec7d":21374,"3e5acbd0":21375,"bd6c607a":21376,"2a9505fa":21377,"ea9df4ca":21378,"81af386b":21379,"13d3e4ba":21380,"b3e000ce":21381,"011d04f2":21382,"02f4e8dc":21383,"2cf91702":21384,"9e3ffc1c":21385,"11054eab":21386,"6c8eb893":21387,"8e756757":21388,"b808d1ce":21389,"cdffe776":21390,"2425100c":21391,"a962f8c2":21392,"6b62aecd":21393,"767bdfc5":21394,"62a9186d":21395,"922c2b99":21396,"fe8bb723":21397,"88bf3315":21398,"32499fc3":21399,"65266bfa":21400,"1785e590":21401,"9f140f68":21402,"bf4c6295":21403,"b732b74d":21404,"55694aaa":21405,"98b207e9":21406,"afbb42a9":21407,"227eba57":21408,"2f64cec3":21409,"14c5d088":21410,"e5722066":21411,"252a20b7":21412,"3b97ba79":21413,"60524cc7":21414,"724d43ae":21415,"abd7a3cd":21416,"c0dc626c":21417,"6cf86d0a":21419,"a27da881":21420,"2bac391f":21421,"48a8642b":21422,"1734fb75":21423,"d38e0e23":21424,"5757ffff":21425,"4069104f":21426,"1adab9ab":21427,"9374df89":21428,"de0f2fff":21429,"f514c08a":21431,"8123e815":21432,"2c972e79":21433,"302bbdbd":21434,"6a46b25a":21435,"7d6b109d":21436,"10b8dd63":21437,"26d4e984":21438,"8fc5885d":21439,"b980e9d3":21440,"72f9fad6":21441,"a5569e1f":21442,"7af43664":21443,"e99775fc":21444,"7de1c462":21445,"4779c25c":21446,"37a47e9c":21448,"6ca61135":21449,"cfbf4b8c":21450,"69b66820":21451,"8413d840":21452,"3447b2a8":21453,"cad1f365":21454,"a047b47d":21456,"397ceec0":21457,"9b819736":21458,"eb8ff289":21459,"34bc4448":21460,"5d002c96":21461,"a1d96952":21462,"01a6a61f":21463,"d3b465ee":21464,"6c0e9171":21465,"b3c30ff3":21466,"27b1e43e":21467,"2702e0d2":21468,"48e01204":21469,"74f48db9":21470,"4ca88fc4":21471,"e0d9f5ef":21472,"8b17928c":21473,"766877e9":21474,"bc69b0dd":21475,"ec873a3c":21476,"0be08035":21477,"3451a37f":21478,"07e95e6d":21479,"97013c87":21480,"8c40b31d":21481,"8a5a8ab4":21482,"a10482c2":21483,"4c7be8e4":21484,"0808e837":21485,"28e4f002":21486,"f0d1d189":21487,"eb548bc0":21488,"84994b87":21489,"777db139":21490,"3a5042f9":21491,"128b4f23":21492,"def22d32":21493,"ce021f88":21494,"f2610a68":21496,"fd5b1c7d":21497,"4e4abe80":21498,"9d5d7a20":21499,"3fa65c7e":21500,"5c210ce4":21501,"1a559277":21502,"a1ba93d4":21503,"deed66c1":21504,"4a219e83":21505,"fb089275":21506,"60f36b57":21507,"e6b245ac":21508,"067925c5":21509,"be77c8dc":21510,"72fee441":21511,"6ac50906":21512,"aac67701":21513,"6bd62a6f":21514,"71dc40e8":21515,"cae9df58":21516,"ba4ce41d":21517,"51a2418c":21518,"56343dc8":21519,"7958907d":21520,"3f10e202":21521,"afbbe283":21522,"6bb1ae1b":21523,"38426e4b":21524,"8962ee47":21525,"c599bc03":21526,"82100ac8":21527,"ea2883ab":21528,"bab590a4":21529,"dd58cbcd":21530,"d169afec":21531,"827779f0":21532,"8e3b2df1":21533,"18d0f9e6":21534,"4ecaef2a":21535,"27bcfd01":21536,"1ef0259b":21537,"a2bd7b6f":21538,"409a8591":21539,"4d6d2591":21540,"65b1c332":21541,"7f15947b":21542,"ed8d949a":21543,"e667a062":21544,"8b2ce2b0":21545,"6d49de1b":21546,"47c24c68":21547,"7d47b44f":21548,"8bbbc4dc":21549,"3c993f7d":21550,"8c18c053":21551,"a2d0656a":21552,"c33e4c4e":21553,"7bf30dc0":21554,"388d17a1":21555,"da57bd08":21556,"a4e7042e":21557,"0307024f":21558,"96d01f53":21559,"84cbc711":21560,"a0dfbe4b":21561,"0b20a23d":21562,"cf4b2dc3":21563,"a62e8259":21564,"9cd13999":21565,"3125419a":21566,"c4b63cd1":21567,"85eb2285":21568,"f5d44dfa":21569,"979a8c8f":21570,"a987a048":21571,"aa3792aa":21572,"2e5cbf5d":21573,"145f47c3":21574,"0941a980":21575,"2fde11d9":21576,"76143b85":21577,"30b536da":21578,"fb5e2b8e":21579,"490d11e6":21580,"9f169364":21581,"9fe3d1f3":21582,"609d9b27":21583,"74763f81":21584,"311dee50":21585,"9af1222d":21586,"63ccc0d1":21587,"eb966bb2":21588,"e3023c3f":21589,"f4ec53f1":21590,"7882293a":21591,"2650519a":21592,"f1c39ac3":21593,"f737a980":21594,"b3fb8ac0":21595,"aa3d3281":21596,"37c457f2":21597,"b81ca779":21598,"ed710b16":21599,"ee253523":21600,"016fd252":21601,"ee3b362e":21602,"5ebb1507":21603,"382e57c2":21604,"752fb7d1":21605,"acd3050e":21606,"79d13a09":21607,"c15d808b":21608,"2029bb5a":21609,"d9be1435":21610,"cf40c931":21611,"199e058e":21612,"ac7635ea":21613,"004733e0":21614,"2a90e054":21615,"f31bbf98":21616,"a7e14473":21617,"9c75e91f":21618,"b65ce619":21619,"235bc06d":21620,"ec4970ef":21621,"55ed0238":21622,"6619955b":21623,"0a890395":21624,"c4cc2797":21625,"b3422e37":21626,"41c61495":21627,"572ed85e":21628,"d912d1b5":21629,"2ccc4e0e":21630,"1849e221":21631,"9607b504":21632,"09bbb5ba":21633,"d7e3f6b7":21634,"9fa298bb":21635,"cbfeae0e":21636,"3cf6dd3d":21637,"54eba9ea":21638,"cbb27618":21639,"cfdcb07a":21640,"a74ffb74":21641,"bb313833":21642,"78494bce":21643,"546c51db":21644,"dfe8eabe":21645,"bf148520":21646,"ba31bc44":21647,"57362b99":21648,"60555b6e":21649,"e1a7359b":21650,"0639e958":21651,"acf2c7f9":21652,"26512d2d":21653,"688809b8":21654,"36ff2f35":21655,"f6382d3a":21656,"78bed812":21657,"b7faa59e":21658,"662096c9":21659,"6e299078":21660,"054e711e":21661,"2f751ff7":21662,"d9d09c62":21663,"dfb1d6c4":21664,"3699f879":21665,"2568fb85":21666,"d034c3f9":21667,"cbb8e34e":21669,"bc209310":21670,"830ac408":21671,"406c102a":21672,"f503d957":21673,"39dccabe":21674,"db397636":21675,"538324a5":21676,"c148eaf7":21677,"e306fc80":21678,"54324f2e":21679,"cda91a9d":21680,"727d2977":21682,"d660593c":21683,"d2223566":21684,"85239f72":21685,"01888813":21686,"6e25a280":21687,"f009eafd":21688,"0cbf156f":21689,"f610d761":21690,"d29561f6":21691,"3ddab580":21692,"9bbd4235":21693,"518fa591":21694,"c8be057e":21695,"6420daec":21696,"ed3ccec3":21697,"e3c884c0":21698,"f6a2fe4b":21699,"81b8d767":21700,"244c0dad":21701,"ec39d998":21702,"26f538ea":21703,"d26c12bc":21704,"76b0c2bf":21705,"6f221620":21706,"247e4696":21707,"980b7c2c":21708,"0bdc6ecf":21710,"3328d45b":21711,"592ce3d5":21712,"69ce1780":21713,"9fcdb1b5":21715,"a0a6aae1":21716,"18b2cbb9":21717,"e6c53384":21718,"160f0252":21719,"df6d0e5c":21720,"1e7d9fa2":21721,"1201f3de":21722,"cc5f3766":21723,"1bf16f9f":21724,"d18f123f":21725,"bf8b1f67":21726,"20e075e4":21727,"9a8206b9":21728,"0dae63d8":21729,"ab631eb4":21730,"576c8bec":21731,"f456d716":21732,"e09233a7":21733,"77e62166":21734,"e9e18911":21735,"c2d94e95":21736,"dc979167":21737,"98bd4209":21738,"fe57200e":21740,"cbc03370":21741,"1322fb2f":21742,"366617e1":21743,"9dc913a0":21744,"e503574e":21745,"e7244802":21746,"b677af35":21747,"7b68ff2c":21748,"d1b358c0":21749,"9e1d92c8":21750,"32a23a80":21751,"6103e375":21752,"31b5a9cb":21753,"b0e4d446":21754,"f86b8ae8":21755,"69ca3ab2":21756,"b0cf51d0":21757,"5d1ed195":21758,"5231a453":21759,"e75be8ec":21760,"96fa7386":21761,"c81a695f":21762,"eb6daf6c":21763,"1d243883":21764,"db851600":21765,"725b6b9d":21766,"1c6f2171":21767,"522dc268":21768,"9a13e925":21769,"a947c3ad":21770,"913aa80d":21771,"cfd405f8":21772,"33e4a61f":21773,"9237b230":21774,"f598fffa":21775,"f32c6386":21776,"f5d4fdc4":21777,"4a76f0f3":21778,"d8bb1847":21779,"fbabbfb9":21780,"0f117732":21781,"e0bec416":21782,"a9554154":21783,"43a4516a":21784,"c3f24ca1":21785,"672ce299":21786,"4d7f89c6":21787,"a8d59f13":21788,"55f49a72":21789,"077ceb92":21790,"a82ff342":21791,"4272ef28":21792,"642259b7":21793,"09defe48":21794,"18e285b8":21795,"5045026c":21796,"0de6ecac":21797,"fca90042":21798,"2a8476da":21799,"a72f366d":21800,"25851ec6":21801,"4b6c0d1b":21802,"9c289d86":21803,"f3bf1c4d":21804,"c19c3186":21805,"66495cfc":21807,"78c06112":21808,"94d09ac7":21809,"9e392f5b":21811,"a4664bbf":21812,"b9a3884b":21813,"3438006d":21814,"23d8a3cd":21817,"babcb087":21818,"c6a1632d":21819,"afc4a493":21820,"537081ec":21821,"660ebb94":21822,"8790559c":21823,"a5380a41":21824,"0a68d0ff":21825,"b46ec78d":21826,"b664c925":21827,"d0d7023c":21828,"03599179":21829,"2d7f6294":21830,"b88753a7":21831,"1fea794f":21832,"326b1371":21833,"872f28af":21834,"76695a2b":21835,"8d96b188":21836,"31b0a368":21837,"31024fa7":21838,"58dc405c":21839,"9626891f":21841,"973d95d3":21842,"c7b51e31":21843,"c22aad72":21844,"aa461ba4":21845,"8cbfb697":21846,"a0b6e867":21847,"94f22376":21848,"418a96b6":21849,"00f79166":21850,"1d783147":21851,"c5cc72ab":21852,"82d145c7":21853,"7e301d6b":21854,"8970e4b3":21855,"9d206adb":21856,"cf6d1fbb":21857,"3328350e":21858,"a6ba04c3":21859,"e5e9c76f":21860,"b3149049":21861,"7812b4c2":21862,"e9407b07":21863,"64a32fa2":21864,"50ad7526":21865,"c94a27d8":21866,"d3ecdf30":21867,"7e5b0bfd":21868,"3d6654cf":21869,"494259f9":21870,"ee7c54fb":21871,"aec61c55":21872,"14a472fa":21873,"5513570b":21874,"cfe6d9e7":21875,"b8879ba3":21876,"f8068f90":21877,"2f4ac2ea":21878,"bdc332e1":21879,"ad065872":21880,"2d6bf402":21881,"6e378d04":21882,"96fe04d6":21883,"8f868805":21884,"a4c896c6":21885,"cdf406f5":21886,"985d08a8":21887,"8a0fb9eb":21888,"3bdee723":21889,"bf7c19ed":21890,"7c3d822f":21891,"939e5a3a":21892,"522f4ddb":21893,"ab7e2175":21894,"15f219b4":21895,"43c79bc3":21896,"770b20cd":21897,"989dfd15":21898,"e2973a3c":21899,"88d14f80":21900,"fbcf550b":21901,"b6500a1c":21902,"065013ea":21903,"17b3c1ac":21904,"95362b94":21905,"569042f4":21906,"641beca7":21907,"1cb9ebae":21908,"b76e58af":21909,"b7b2c14f":21910,"81976ba8":21911,"4740ba2c":21912,"977b05dc":21913,"7d9d6401":21914,"ea9289c8":21915,"ca2b0e80":21916,"98eefe05":21917,"6e076839":21918,"b7c030b4":21919,"b9b22faa":21920,"c47ae7ba":21921,"5c80cddf":21922,"4f3a5a33":21923,"526c66c8":21924,"5d8850a6":21925,"6fc3915f":21926,"3b6440af":21927,"fa91227c":21928,"54ce1401":21929,"91592baa":21930,"a74b4fed":21931,"f4f8e892":21933,"48d62495":21934,"54774c27":21935,"eb7d9892":21936,"86f9ae53":21937,"b4941226":21938,"ff1f0ad3":21939,"fa778dab":21940,"f7c56193":21941,"106a2716":21942,"7f916b4d":21943,"2b9d907e":21944,"038ab269":21945,"0f08503c":21946,"8de106eb":21947,"bee61249":21948,"2f3310b0":21949,"3169c2ac":21950,"e26e8b3f":21951,"9165532e":21952,"f964dacd":21953,"3db935af":21954,"09c11804":21955,"bc5c298e":21956,"d0a7f8df":21957,"36dbad24":21958,"d700337a":21960,"a7965ac0":21961,"aff1f53d":21962,"b6ae5bf2":21963,"cfe9e398":21964,"c4b84822":21965,"b588b998":21966,"3d55cb38":21967,"54b71f3b":21968,"14a36f03":21969,"2da92586":21970,"c2432ee4":21971,"ddf09fbc":21972,"5ee3e140":21973,"c3034335":21974,"1b9b25a5":21975,"6caf6c8c":21976,"8194abcd":21977,"cac9ca9e":21978,"875ceb81":21979,"14bd5213":21980,"0fa8353f":21981,"4d726082":21982,"931fa7f3":21983,"d5647494":21984,"eb06dc0f":21985,"fbf29735":21986,"c69ecb28":21987,"63c2297d":21988,"76a17ed9":21989,"18160ebd":21990,"b7f17c52":21991,"186086bc":21992,"d4d14be8":21993,"7dce5f1a":21994,"14d8080e":21995,"1bf4b67c":21996,"2936f6b4":21997,"29a55297":21998,"0ffb7c58":21999,"ae4c7085":22000,"2023d52c":22001,"1afd3b6f":22002,"d4fc6722":22004,"ecb38867":22005,"aece06c7":22006,"16b2c4f7":22007,"e2e8f72c":22008,"a80cd2ed":22009,"d020d1e7":22010,"aab983f7":22011,"2c41391f":22012,"1b677a7a":22013,"8d161d73":22014,"b63d3bef":22015,"0259ef54":22016,"52a44459":22017,"d7293981":22018,"999baed7":22019,"6e9c3bee":22020,"41b331e5":22021,"fc070d1b":22022,"05bce756":22023,"b25bbfb8":22024,"8e45a3f5":22025,"4f50f575":22026,"954178c1":22027,"bb6d3400":22028,"9009eabb":22029,"e5e779da":22030,"b649961f":22031,"286b497e":22032,"57c7e830":22033,"8776fe03":22034,"cfafad6c":22036,"8017617f":22037,"b77a9c5e":22038,"7905daa5":22039,"c98c0691":22040,"62607e97":22041,"28ce0e76":22042,"40a376e0":22043,"1a734631":22044,"3b5efabc":22045,"0d723db7":22046,"3b93ed24":22047,"dae69caa":22048,"2b59eef3":22049,"c0e1bfcc":22050,"594de979":22051,"c7d2564e":22052,"b3445c56":22053,"1e78cfe2":22054,"ece640d3":22055,"7d40ca28":22056,"46739ae4":22057,"6e5e78f3":22058,"5d39e472":22059,"3826df56":22060,"72e55ace":22061,"611e4cf7":22062,"fc7c21a5":22063,"766aac51":22064,"0dc84bf7":22065,"db7ab1ec":22066,"157488bc":22067,"f09f92aa":22068,"8d6528cd":22069,"20ee0591":22070,"faa23787":22071,"b25e42c1":22072,"70973f33":22073,"67cd494f":22074,"526cdb60":22075,"fd747559":22076,"c69194cb":22077,"e657f075":22078,"3ed9ad31":22079,"245486fe":22080,"f3f926f2":22081,"a865b185":22082,"f5dbeba6":22083,"0644ac41":22084,"2ec85778":22085,"13aa8d35":22086,"68bb6c89":22087,"e1703da2":22088,"547fb695":22089,"ca5ab64e":22090,"a583800c":22091,"12248a77":22092,"b7b8562c":22093,"d4ed2829":22094,"b1730c5a":22095,"7d244cac":22096,"85c7cb75":22097,"446ba738":22098,"67dea639":22099,"3bb51b90":22100,"221fd233":22101,"c598fecf":22102,"95aa0511":22103,"3af11909":22104,"68bd31f1":22105,"1b169781":22106,"812f3055":22107,"2235ac55":22108,"b8009eeb":22109,"f80101c2":22110,"e0ea0d02":22111,"55f6b1e3":22112,"a7154392":22113,"3cefa79e":22114,"5f27ecd4":22115,"85816d8a":22116,"008c3fd3":22117,"dea2e592":22118,"5f6b62e4":22119,"e85b2543":22120,"958a3dc2":22121,"27936a27":22122,"c4b891d5":22123,"4f0bf038":22124,"0d017b70":22125,"97d2bac1":22126,"1db49729":22127,"be0e96e6":22128,"8e562354":22129,"372ef506":22130,"7af76300":22131,"f923e291":22132,"70f887a0":22133,"87dfbfea":22134,"b8246d3d":22135,"1f49ff94":22136,"fd3dc8eb":22137,"d318565f":22138,"b59ecb5f":22139,"d69eac19":22140,"dcc32d39":22141,"f11e1900":22142,"0ea1e313":22143,"4dc0e593":22144,"3229321d":22145,"ac983a95":22146,"ed79267d":22147,"cc3cfe9d":22148,"6459e421":22149,"b107b5ea":22150,"0187c2ba":22151,"966fd7bf":22152,"070fc75e":22153,"1f1bc4cb":22154,"3038cfc4":22155,"9174796a":22156,"5c84854b":22157,"1f1587d8":22158,"70ea8ec4":22159,"8cf8e600":22160,"3ddd9fab":22161,"b381a371":22162,"1e423013":22163,"9a01ab54":22164,"da65eb8b":22166,"7aaaeb33":22167,"d74a0108":22168,"4d9be9e5":22169,"04d44c91":22170,"5a1a6389":22171,"4805f3ed":22172,"5bfc51ce":22173,"5ac1c3db":22174,"03298b4a":22175,"29e39d4d":22176,"1293cce2":22177,"c1e6dea2":22178,"a85f7c3f":22179,"606602e7":22180,"118ab616":22181,"4c5015b9":22182,"1cf725db":22183,"25a78bc9":22184,"7a25ecab":22185,"5e1ff132":22186,"21eba815":22187,"c2f7f0b0":22188,"cd322099":22189,"1cb2983b":22190,"a4b0e014":22191,"f7bfc5ed":22192,"1d77f9b7":22193,"49c93039":22194,"296413f9":22195,"93d9490f":22196,"1d0775a3":22197,"dcf5f244":22198,"a1971fd6":22199,"dc6f26b4":22200,"2e049257":22201,"ba75faa3":22202,"af28b0c6":22203,"20797d31":22204,"3cec8b98":22205,"b0edae76":22206,"715ef712":22207,"6c54a545":22208,"8cf3ac12":22209,"f71f83ed":22210,"0280fc0d":22211,"0a30e5cf":22212,"81ee25f8":22213,"fbfb26b0":22214,"87bd28dd":22215,"8d058979":22216,"f21d5b1d":22217,"1c121e38":22218,"a025c70e":22219,"267d866a":22220,"3d075982":22221,"26b345c1":22222,"8bd91dc0":22223,"2e8fb9b1":22224,"32e3cb5c":22225,"1cc5b2ad":22226,"74e546e9":22227,"56ffc095":22228,"14b4fed9":22229,"c19da61c":22230,"46b7bac1":22232,"155a8d50":22233,"bc34cb34":22234,"2c0e0f60":22235,"46f63548":22236,"75ad81d5":22237,"d5fc5685":22238,"8134317c":22239,"4ffb0be3":22240,"db4d7a06":22241,"1efd6683":22242,"3bcb17d4":22243,"5dc68e7c":22244,"074775b6":22245,"e7a25284":22246,"ddbcccdd":22247,"b7e7bf3f":22248,"dee926e1":22249,"82fd0ab1":22250,"ce78946d":22251,"f543211c":22253,"fc90a9fd":22254,"9e7c923c":22255,"18a454a7":22256,"6578d0e7":22257,"9475edb1":22258,"5f60b73d":22259,"c2a580aa":22260,"0d61b958":22261,"c0fa31be":22263,"f80483d7":22264,"92061eda":22265,"ace2538c":22266,"48768fa0":22267,"8eda354e":22268,"86e12a97":22269,"a9980037":22270,"1d1926fd":22271,"932b33cf":22272,"a1a2ca6a":22273,"130867e7":22274,"a5336d3b":22275,"d09df21c":22276,"f3621dd1":22277,"236d2ce3":22278,"fd81deca":22279,"12f85c32":22280,"04d123a6":22281,"7b4c768d":22282,"8b1429fc":22283,"c6e63ce5":22284,"f7d960ce":22285,"2723b2c9":22286,"9248dd31":22287,"21d839e9":22288,"f160a182":22289,"cf6b8a00":22290,"05ab0235":22291,"3cd09642":22292,"8a2733ac":22293,"da854ced":22295,"c4b6a37f":22296,"7caa26e7":22297,"4beeeeaf":22298,"dec8b607":22299,"43b52684":22300,"c7ccbd96":22301,"c6743b39":22302,"236c1b59":22303,"07068de6":22304,"464e5d67":22305,"bec9da97":22306,"d721af8f":22307,"89e2a013":22308,"7ad34843":22309,"618c0312":22310,"83155b3d":22311,"0fb3692c":22312,"c252d6d2":22313,"141a1a84":22314,"88bc1cdf":22315,"d230e82d":22316,"5bfc79fb":22317,"708eafbc":22318,"e97f78e5":22319,"26d1bb3a":22321,"475bedb0":22322,"2866667c":22323,"310bdc8e":22324,"f79fe1ca":22325,"3fad0d93":22326,"4c37385f":22327,"d469f5b8":22328,"dd40d6f7":22329,"61ef33b1":22330,"5bd51133":22331,"6fa20e1f":22332,"b29f3e5a":22333,"184b74bb":22334,"f0b119e1":22335,"3764771b":22336,"9b4823c8":22337,"d44ff180":22338,"1c20bf91":22339,"1311e8d1":22340,"e5452c42":22341,"56b79bdc":22342,"df314478":22343,"cde60051":22344,"a8963ab1":22345,"b00b7bcd":22346,"bbe9041b":22347,"614e2da9":22348,"532b0b40":22349,"ae776156":22350,"77e011d9":22351,"3e21e520":22352,"27d74d27":22353,"8489ddf1":22354,"cc0f665a":22355,"4053e033":22356,"3797a6af":22357,"dace123d":22358,"9607880a":22359,"7ff63c42":22360,"cddca90f":22361,"92dc23d0":22362,"c576686a":22363,"78c70a9a":22364,"c06df147":22365,"92c1217f":22366,"398b4caf":22367,"4379e32c":22368,"c0ef3acc":22369,"9f5a7046":22370,"f108b463":22371,"a534374c":22372,"85c55894":22373,"cb728479":22374,"0ad91ec8":22375,"a84a5acf":22376,"1d8d1982":22377,"af949e42":22378,"1dc94b45":22379,"ba11147e":22380,"1c131512":22381,"c4ce1e87":22382,"bcaa14d0":22383,"e527eac5":22384,"b26ede8e":22385,"cb210895":22386,"1ed77175":22387,"7dfbfdea":22388,"1cc1df3d":22389,"a36917d1":22390,"6b34adbf":22391,"2c69ea8d":22392,"b0115615":22393,"f760d75d":22394,"bb097e6d":22395,"ca71b98b":22396,"a02cd762":22397,"291172ce":22398,"54899f43":22399,"63368f92":22400,"9d7a1ce2":22401,"ca08664f":22402,"f4929ae9":22403,"c5ae329c":22404,"5dfe6ea7":22405,"cab92abd":22406,"84dfc103":22407,"9ed46081":22408,"620710a5":22409,"a50f1e19":22410,"0d695565":22411,"0e5feee9":22412,"f21e5a39":22413,"3aadcbf4":22414,"a06e2c06":22415,"e8c19af6":22416,"7dede7a3":22417,"89cfcc9f":22418,"92d97ab0":22419,"07f8e9c7":22420,"23d4b4aa":22421,"d7a68c4f":22422,"a0e3295b":22423,"e7703232":22424,"91fd5272":22425,"85ac5a3f":22426,"c844dc06":22427,"7d7ac664":22428,"477fc3dd":22429,"adafaa10":22430,"261aebb1":22431,"643c1d92":22432,"0a1fbc6d":22433,"715c4eac":22434,"0cbbfb65":22435,"5d7e8f28":22436,"c284a4ce":22437,"33dd3877":22438,"14d77f19":22439,"07c8b4bd":22440,"83210ee7":22441,"90e66215":22442,"bdd8347e":22443,"8733a21c":22444,"79d16c34":22445,"0761ad0e":22446,"819e27c7":22447,"c92a39fe":22448,"9a910d5f":22449,"8f721a65":22450,"ac26daad":22451,"6ebac937":22452,"2a7f554b":22453,"3b8ad9b4":22454,"db941bb4":22455,"2a896e55":22456,"a3c85f0f":22457,"a9b48966":22458,"3b88859d":22459,"c0b2085d":22460,"b08f52b9":22461,"9ffea3f3":22463,"eb06ae7a":22464,"a362e8e9":22465,"c9ee52fa":22466,"2e51610e":22467,"9ffbdc0e":22468,"27f942fc":22469,"1c304774":22470,"3c3e89c7":22471,"9af1abcd":22472,"2082287f":22473,"ec415590":22474,"6fadcaf4":22475,"5f5c8b9c":22476,"a4b4ca53":22477,"ec535fd4":22478,"7874b581":22479,"0dc2341e":22480,"d35bf12d":22481,"4c7b0292":22482,"9a915c9d":22483,"fe2d206b":22485,"e64970fe":22486,"01dde7de":22487,"59b7dad7":22488,"c9932072":22489,"863329a3":22490,"a695329f":22491,"5af4ead2":22492,"6e8002c0":22493,"bdc81971":22494,"6b13c5ba":22495,"6fd6bc65":22496,"7c4c0b32":22497,"b1667ace":22498,"53431dad":22499,"5d03f95f":22500,"47c47cef":22501,"495dfd67":22502,"b2a483f4":22503,"abd53a7d":22504,"3e51049b":22505,"f3ebd37c":22506,"16c13232":22507,"3dc0ac0e":22508,"5c4252c6":22509,"f7583694":22510,"289c72ea":22511,"70801d05":22512,"a714aff9":22513,"e9fea7ca":22514,"a07ea188":22515,"c49a53fe":22516,"20e2f948":22517,"58323a08":22518,"60b428f1":22519,"fc954b5b":22520,"a5dde822":22521,"50529d11":22522,"f451686e":22523,"fd307dd9":22524,"3e9dc4bc":22525,"4a88da1f":22526,"07b7101d":22527,"6a9a595e":22528,"c640a131":22529,"9ca53ec2":22530,"284806ad":22531,"7893d53a":22532,"3d640c1f":22533,"f3a68e5a":22534,"69967ac8":22535,"ccbac879":22536,"179b2377":22537,"1bb2dc58":22538,"8c4895d5":22539,"d8a14df3":22540,"079419d7":22541,"61141cd8":22542,"0a041d55":22543,"99192dd7":22544,"5078ae38":22545,"78740aef":22546,"5db0381a":22547,"c1425343":22548,"a6213fdb":22549,"bb236d2f":22550,"ce8192e9":22551,"55db1f62":22552,"a02f4e8e":22553,"ff81554a":22554,"f305805e":22555,"832c1c02":22556,"a731563e":22557,"bf21b558":22558,"73a74a0d":22559,"d1f99fb4":22560,"3bc39c51":22561,"41b57b5a":22562,"33840a2f":22563,"7b570265":22564,"74578bd0":22565,"1dcbb297":22566,"e4af1d1b":22567,"be5cdba0":22568,"72b03185":22569,"13c021a5":22570,"1961e114":22571,"08198a45":22572,"78f41298":22573,"20885a9f":22574,"cd503b9c":22575,"f9757dde":22576,"1eeffe1c":22577,"8f720746":22578,"e06e7e49":22579,"3351ac31":22580,"8ed726b8":22581,"e9a89eb7":22582,"37584e3f":22583,"384393b9":22584,"689c7230":22585,"3e222b63":22586,"59f99e8e":22587,"6f2855be":22588,"3348aeed":22589,"238168b6":22590,"15b8c366":22591,"07cd71fa":22592,"87ef72fb":22593,"55a56a70":22594,"19c5af50":22595,"8ed83022":22596,"e70c73f6":22597,"1b93f8ef":22598,"7817c299":22599,"e6a65bd0":22600,"5d67791c":22601,"33c6bb4c":22602,"e7893557":22603,"f32c956b":22604,"1af7b264":22605,"c8e7ab38":22606,"152445c9":22607,"09b0df99":22608,"3fb94664":22609,"6c8da548":22610,"7eb77a44":22611,"f6fe22b9":22612,"57a4d187":22613,"498640d7":22614,"6d50ca2d":22615,"59c6ce73":22616,"7794fbbf":22617,"3e860a60":22619,"9285221a":22620,"2cccba13":22621,"656a05a1":22622,"e17995b3":22623,"9573e8c4":22625,"949eeee6":22626,"1541f296":22627,"e15a9286":22628,"260e66f2":22629,"c2064190":22630,"705b247a":22631,"e5849cf6":22632,"fff19dc2":22634,"9e202316":22635,"b05c8a59":22636,"1d07b472":22637,"ccac9262":22639,"b27f46f8":22640,"554c6e27":22641,"e3b7931c":22642,"eaa3522d":22643,"fcbddf79":22644,"a5077949":22645,"1612e9a3":22646,"ed9c75c8":22647,"a41f91c5":22648,"92cc0b01":22649,"56de0dda":22650,"4b3066ba":22651,"4ac2d9bf":22652,"58a7cf9b":22653,"34bf6d44":22654,"78a491ed":22655,"c3fee48c":22656,"ad11f9ac":22657,"dc142780":22658,"32f57bc2":22659,"9e99f86b":22660,"5e3bf00d":22661,"c6c6a99b":22662,"7f528a56":22663,"583a00bf":22664,"8b139cb9":22665,"2862243c":22666,"67729f88":22667,"337d1b74":22668,"01fb20f6":22669,"0e2b37e6":22670,"e96cf35a":22671,"9f6ba155":22672,"3853db57":22673,"7c3c1fad":22675,"6f91b5b6":22676,"8362f981":22677,"ae5b0d59":22678,"1ece24a9":22679,"d69d10bb":22680,"1d99e8bf":22681,"a8690543":22682,"ae1a2f54":22683,"7be6cb5b":22684,"0bdb0331":22686,"52bccee0":22687,"51afb119":22688,"a7a14ad6":22689,"920f1e2e":22690,"4454f0be":22691,"6ffa25e9":22692,"f7415afd":22693,"34c2fb82":22694,"51359a30":22695,"a6a3111d":22696,"f046fbf0":22697,"d56de800":22698,"11012b99":22699,"785828d4":22700,"05a0148e":22701,"eb60b6a7":22703,"22efe468":22704,"8d0e90da":22705,"d5d1cd69":22706,"8de8ac96":22707,"b7b32ad3":22708,"743826d1":22709,"3dc78cf2":22710,"67d754d6":22711,"2dba5e57":22712,"3849dda5":22713,"4e5c1958":22714,"32c3b5f9":22715,"f37d75ce":22716,"8ad0233f":22717,"e9e3e4dc":22718,"b074086d":22719,"66fdaa50":22720,"4bd1da22":22721,"04ad90b0":22722,"538f0836":22723,"f8d0daed":22724,"0ea10438":22725,"7a3bc59b":22726,"6d8a7194":22727,"55432a8d":22728,"685b5ca1":22729,"d5400c51":22730,"20e904d3":22731,"ee32f26f":22732,"3ac6662b":22733,"66fd5e1c":22734,"8061303f":22735,"f1207593":22736,"5d3fafed":22737,"08ed724d":22738,"c2d02129":22739,"a564aae6":22740,"6ef70034":22741,"ae2c877c":22742,"7e4dc95b":22743,"a2625cd2":22744,"d0f52829":22745,"2d72780d":22746,"c17e9a23":22747,"e02daf59":22748,"d3359784":22749,"53a9dc2d":22750,"b0568260":22751,"cb9352bf":22752,"4d6a58f7":22753,"2d898213":22754,"d0594f7e":22755,"f407f7c1":22756,"2b394264":22758,"2fb7aa93":22759,"ada438c9":22760,"f779f46c":22761,"334b3b61":22762,"6b1aa2e9":22763,"484c2cc4":22764,"3b654f10":22765,"0ab3ec3d":22766,"8a97001c":22767,"278b844a":22768,"b7e68ebe":22769,"8942316f":22770,"d5e4e2fc":22771,"2ccef477":22772,"e94b98f4":22773,"0139f636":22774,"e68997bc":22775,"0e604597":22776,"e83d7a42":22777,"38c6cdbd":22778,"3ce59d71":22779,"a5e0e29b":22780,"e1d68f45":22781,"342e3aa6":22782,"4f86ad0e":22783,"60864fb6":22784,"7361a1aa":22785,"d4dd4efe":22786,"669f11d0":22787,"a6d6b68a":22788,"d28bea9e":22789,"138cd0bf":22790,"f247c0bc":22791,"5aeb663f":22792,"023f9596":22793,"6c5fd33d":22794,"9c055701":22795,"c744c059":22796,"96a430dd":22797,"d26f8f35":22798,"4143cb1e":22799,"94f19638":22800,"19e468bc":22801,"8d428782":22802,"9328b67d":22803,"2c91ac03":22804,"83c8ce91":22805,"55f32feb":22806,"250052ee":22807,"feae3d2a":22808,"136911e2":22809,"6c6dc5f0":22810,"120d7182":22811,"055f89f9":22812,"32d018d4":22813,"10f22dbe":22814,"bb32c20a":22815,"6511b901":22816,"3f7a2bc5":22817,"108be30f":22818,"9d4af41f":22819,"97a018df":22820,"3d01786e":22821,"9af0eeaf":22822,"d94b954a":22823,"d083afb2":22824,"e6202978":22825,"1cac7fcb":22826,"fdb07c22":22827,"5e224f6b":22828,"48b67c79":22829,"4206146f":22830,"4810cf51":22831,"4e1f5cf9":22832,"f9f66fdd":22833,"fa5f50f2":22834,"db9c43c1":22835,"8bd45fbb":22836,"def2bcb0":22837,"67aa9be4":22838,"b3c68ab1":22839,"78cb379e":22840,"8381abcd":22841,"aa7eef35":22842,"b6b5a85b":22843,"35cfa12a":22844,"16ee6c9d":22845,"9c17b3db":22846,"5c8f61a6":22847,"97dab143":22848,"65745f49":22850,"419518e0":22851,"6334e8f1":22852,"b76d8212":22853,"3f0307ab":22854,"1a2b8719":22855,"3a9dcdab":22856,"ba936356":22857,"bbb635eb":22858,"559e74de":22859,"9dabba70":22860,"ecae74a7":22861,"dc799b40":22862,"d0b6e4f4":22863,"7128feab":22864,"00a3c5fa":22865,"541eeca9":22866,"46a95966":22867,"6fa8a564":22868,"3f640af9":22869,"8fa7c70f":22870,"30e9302b":22871,"0c8db607":22872,"e8cadcfd":22873,"0310690f":22874,"56a5e052":22875,"2027ef0f":22876,"a339b2a8":22877,"cf1cf8f3":22878,"88748bb7":22879,"3a354369":22880,"19389d01":22881,"23ed6d40":22882,"932db7e2":22883,"adb5ae56":22884,"d53db523":22885,"9a4fb540":22886,"dcc92b0a":22887,"ae521b41":22888,"5c0edc4e":22889,"d73cbf9f":22890,"8a8d9e98":22891,"72f1f7c4":22892,"7fa6f0b7":22893,"89bf3e51":22894,"e57eac0b":22895,"dddc7d2b":22896,"9c15ff0d":22897,"2c9d4675":22898,"8cdf1897":22899,"1123b26b":22900,"0ccfbd4e":22901,"9cceb493":22902,"94730a06":22903,"8e6b24be":22904,"cb17dd5a":22905,"2e5c055e":22906,"48f44696":22907,"0e0130d5":22908,"cd428512":22909,"d7ebdf53":22910,"52f3dc0c":22911,"a9ca6932":22912,"2f6424d8":22913,"378c7f55":22914,"0635a2c0":22915,"3f6878e2":22916,"ed3b571e":22917,"fc608458":22918,"7da5429a":22919,"afe0a597":22920,"02a51e34":22921,"88d0a16e":22922,"4f9a50e8":22923,"8cb31a08":22924,"0e8ffc83":22925,"c4df3d21":22926,"02577e8b":22927,"ecebeed0":22928,"4fa4666b":22929,"0d540383":22930,"aba62116":22931,"c44ceb76":22932,"2e9643ab":22933,"20d65338":22934,"07633877":22935,"268e4150":22936,"72bc2c4b":22937,"d733bb4c":22938,"b8bce1cc":22939,"7627b2cf":22940,"bbb7e093":22941,"e84ea19d":22942,"beecc167":22943,"88b119a0":22944,"c4f07a17":22945,"cb71abb8":22946,"7f1b1ccf":22947,"cc238591":22948,"1ad9d32f":22949,"2a964cb9":22950,"5f8ea871":22951,"7bcf3873":22952,"35365ca8":22953,"6226bcf1":22954,"a1c421c8":22955,"9d1f3aec":22956,"98d74986":22957,"72030c57":22958,"2dfd1947":22959,"0522f919":22960,"37f1114c":22961,"44e68033":22962,"55ad8f94":22963,"561058fc":22964,"c5798f0c":22965,"c35e3901":22966,"28d5f30d":22967,"ff5f03d3":22968,"90c59b08":22969,"28bc1817":22970,"775395f5":22971,"57153f5c":22972,"4f2e4293":22973,"1b7f7870":22974,"691f1286":22975,"46464af0":22976,"bab907ab":22977,"a5599a1c":22978,"1d46a6b7":22979,"6ad8a8d2":22980,"b790c8c5":22981,"49f8e8ac":22982,"464b5861":22983,"c5a29fb6":22984,"2d9b32ad":22985,"c73482c2":22986,"89b6a8a0":22987,"b9d1ad92":22988,"c164b6c0":22989,"7b239bd9":22990,"2e1cc5aa":22991,"d28d4262":22992,"e74b0644":22993,"5e4e4c1c":22994,"ca184bc3":22995,"1181d821":22996,"421471ba":22997,"0048511c":22998,"a2cdfaac":22999,"83db900c":23001,"c833a57c":23002,"5fa428ff":23003,"5b70a54a":23004,"22e3a9b1":23005,"b90a224b":23006,"12f4b9cd":23007,"e3e550dc":23008,"04791072":23009,"cc24b335":23010,"e935d2a7":23011,"891405d1":23012,"9c4baad9":23013,"b996b13f":23014,"4a6816c5":23015,"467d9844":23016,"b4275647":23017,"97c16a00":23018,"b6df08be":23020,"396fe413":23021,"a96b725f":23022,"a85ba74a":23023,"8227dd3b":23024,"db8f537d":23025,"d3f9cbda":23026,"b7f05b39":23027,"dc1f6d7f":23028,"8d9327b4":23029,"89de570e":23030,"f6ad3a15":23031,"71d84575":23032,"b7444e15":23033,"c9452233":23034,"3fe0880f":23035,"85e146e6":23036,"3a6f5602":23037,"fa3613b7":23038,"84591ad7":23039,"87c00e03":23040,"406ca832":23041,"09dd5cf4":23042,"792a8f65":23043,"78f982b8":23044,"17375d45":23045,"e7d86844":23046,"e09aff47":23047,"4bae2b71":23048,"8abde4de":23049,"de00603f":23050,"3c7ff37a":23051,"28794b3e":23052,"251c9bd2":23054,"856f3288":23055,"b321cf5f":23056,"b8594252":23058,"d5f9bbe9":23059,"d1322af8":23060,"2783be25":23061,"4baaa5e5":23063,"041808be":23064,"d2f445e9":23065,"a4eb29aa":23066,"836f9921":23067,"c094bcff":23068,"06ef9f87":23069,"792e9bce":23070,"b4093dce":23071,"c664ed2c":23072,"2786d10d":23073,"3adc954e":23074,"b686872b":23075,"a129562b":23076,"1688ad82":23077,"569761f3":23078,"5c0f439e":23079,"481bdd92":23080,"259c1592":23081,"d922e1cd":23082,"73696b3e":23083,"dbf99d2b":23084,"f5a0e5e2":23085,"6891c5ef":23086,"15eec99c":23087,"9d140fe0":23088,"ea58c3a1":23089,"7ae50cd3":23090,"fb4ecfb7":23091,"d0377829":23092,"7bb2273c":23093,"0654ec8d":23094,"72d76454":23095,"66f4b7ea":23096,"28f57aae":23097,"6b4d51ca":23098,"b0691af2":23099,"b685438e":23100,"00bdcbb5":23101,"96aa466b":23102,"02fa2014":23103,"d0d22a0e":23104,"f0405a85":23105,"3a5bf209":23106,"f81608ed":23107,"3acf742d":23109,"ac960c71":23110,"9040f0a6":23111,"95c54334":23112,"91cb326f":23113,"4de6ddd2":23114,"4b3c17a8":23115,"2e860e1d":23116,"87ecd75a":23117,"68e73a35":23118,"e888f31c":23119,"9ea41ea7":23120,"a6648035":23121,"6c5d919e":23122,"16e75235":23123,"1f4c0926":23124,"f56058c0":23125,"eac5e417":23126,"d3e81206":23127,"64f04a0e":23128,"ffecbed9":23130,"957317da":23131,"63472ba4":23132,"17aef62f":23133,"92068d9c":23134,"bca4550e":23135,"c8cc37e8":23136,"6a88a0cf":23137,"b6ed376c":23138,"b023d6f1":23139,"4e6c173e":23140,"fcfab0a1":23141,"4276e22b":23142,"9200c881":23143,"6957474f":23144,"b6df9ec5":23145,"6754edbb":23146,"817266c3":23147,"38b37c49":23148,"3ba32c64":23149,"5322d2b0":23150,"16b90ebd":23151,"ace20368":23152,"b160f17c":23153,"4ceeea2b":23154,"8bd4cbf7":23155,"6900d8ef":23156,"a7b23b7f":23157,"3d4f5222":23158,"a7549e39":23159,"e44df658":23160,"41b0e8f3":23161,"254d7ea6":23162,"9e4e63f9":23163,"dd4f6567":23164,"bc6e6677":23165,"3db039af":23166,"bb7223e4":23167,"6c9fd029":23168,"b5880fbc":23169,"60b78ce1":23170,"7c1716ec":23171,"84c24c1c":23172,"33d03f07":23173,"4a401970":23174,"8b6e810e":23175,"cfb70e0b":23176,"9a52c0c7":23177,"604e923f":23178,"322b1538":23179,"fca167db":23180,"95a6f049":23181,"3fdf5904":23182,"c781980b":23183,"e64ceea6":23184,"5b39f956":23185,"7b443634":23187,"28eb4ca9":23188,"501bd53c":23189,"ca65de6a":23190,"a7ebaab2":23191,"59ac984f":23192,"f6560a8a":23193,"68d9ede9":23195,"ea0f8974":23196,"77e0fa24":23197,"970f3f4b":23198,"253d65ec":23199,"f087c101":23200,"945b38a9":23201,"7cdbabfc":23202,"e2bff370":23203,"bfb8322f":23204,"22b96b10":23205,"c521078f":23206,"cf01f1d3":23207,"4f084e4a":23208,"8ba0ff2e":23209,"b409ab63":23210,"3e8db4db":23211,"842ea4b9":23212,"2d3b851d":23213,"cc0850d2":23214,"c7fade72":23215,"90df290b":23216,"b9d41606":23217,"f380fbc9":23218,"5ad15913":23219,"138f86e0":23220,"16c739e4":23221,"48fc2802":23222,"a5c1c7e4":23223,"750f6f58":23224,"336e4d18":23225,"572b282a":23226,"e490e9a5":23227,"34b60f2e":23228,"cc631d31":23229,"c1612df4":23230,"0f7462e3":23231,"3cfa6d3a":23232,"a84ea6e7":23233,"e709a4b9":23234,"e8254c2c":23235,"cbcf29c1":23236,"4f5105cc":23237,"132fe584":23238,"07767326":23239,"6286fe06":23240,"e2441208":23241,"d2eedb57":23242,"930d8d3b":23243,"ce4b6144":23244,"e73cec35":23245,"e6218049":23246,"6f7523f2":23248,"e4334c96":23249,"eabcf48d":23250,"9834443f":23251,"0b15934d":23252,"f33a8d31":23253,"84fa0d07":23254,"e923b0f0":23255,"9ef3f99e":23256,"0073c311":23257,"d56f45fb":23258,"51671f01":23259,"67fe78d6":23260,"0ead68b2":23261,"5b270594":23262,"b216f81e":23263,"0b5bd512":23264,"2c0603d0":23266,"7d91f4a3":23267,"30368ae7":23268,"08a46819":23269,"1febaced":23270,"9377a220":23271,"1c387568":23272,"e897494b":23273,"51fde529":23274,"61e613d2":23275,"a2a5c766":23277,"aee670a1":23278,"788ef69b":23279,"be84fdbe":23280,"09a1dfeb":23281,"e041144c":23282,"7f7838ed":23283,"eca8cb79":23284,"cbc3cd97":23285,"ab02cb38":23286,"9bdd42b4":23287,"bfa1884f":23288,"86ce0a31":23289,"e9615d3f":23290,"c726eba8":23291,"b0f08332":23292,"2949271c":23293,"280ec5d0":23294,"b5a51326":23295,"446471e4":23296,"be341695":23297,"2149db1e":23298,"644eb9b1":23299,"d17abbd0":23300,"6d9407c8":23301,"f4cb9065":23302,"c7e9ebaf":23303,"ff2774e1":23304,"6ff5f064":23305,"e26c6d39":23306,"e02ec1ff":23307,"ee697378":23308,"62def233":23309,"4a06e4fb":23310,"12f0ab4b":23311,"fc77a37f":23312,"207b6cac":23314,"1558d06e":23315,"2917389c":23316,"e9d43e46":23317,"93a7ed5f":23318,"f4315668":23319,"34b4abe1":23320,"9e91632b":23321,"261121f0":23322,"dc257a26":23323,"37254be7":23324,"a6695ff6":23325,"4dc90a83":23326,"7f787b51":23327,"f8990392":23328,"e5f4e948":23329,"9a9da89e":23330,"affdc1a8":23331,"87d59dd3":23332,"10e351cb":23333,"519f83c5":23334,"ab9b8d02":23335,"9b2d3096":23336,"b7ff5f80":23337,"a24dde06":23338,"73f80873":23339,"d35d6ef5":23340,"433e654b":23341,"c21b4e37":23342,"c841b3fc":23343,"f69a7432":23344,"9042daae":23345,"9da791af":23346,"470d64ee":23347,"f28362ca":23348,"643096f3":23349,"69453a52":23350,"ecf04fa7":23351,"00332724":23352,"f7223c88":23353,"8a78526b":23354,"f9024302":23355,"bb754f15":23356,"73af483c":23357,"4fc34ea8":23358,"6664884a":23359,"ab874f27":23360,"a3d6c455":23361,"eda097cb":23362,"5f665f73":23363,"c9b450db":23365,"8efbc063":23366,"9368e0ac":23367,"b1bb46c0":23368,"7d9dded0":23369,"9bb527e1":23370,"563cd9fe":23371,"46857a52":23372,"4d0179a1":23373,"93e2257a":23375,"f0784a67":23376,"77501bf2":23377,"246f0d12":23378,"6aa7afd3":23379,"0b36d393":23380,"ce01f3a2":23381,"c5826888":23382,"c9365fdc":23383,"7f4b27a7":23384,"f6a279b6":23385,"aed7faa3":23386,"289031a1":23387,"40e67d78":23388,"d60ee9da":23389,"4ebe181a":23390,"7f028a18":23391,"61a1ec04":23392,"139d6338":23393,"f5501301":23394,"a501f459":23395,"30e0af90":23396,"a4bd3ba8":23397,"15a17692":23398,"5cc3ba4e":23399,"fae67aea":23400,"4349f679":23401,"aee47f5d":23402,"4b72a11e":23403,"c8577074":23404,"3a1c25da":23405,"5388400d":23406,"259d1cc2":23407,"82020e46":23408,"c64e3937":23409,"939122d6":23410,"25477e65":23411,"b5162b9e":23412,"a7c00f67":23413,"2a82e5de":23414,"906211d1":23415,"65f827d3":23416,"03a3bcbb":23417,"1ea652a7":23418,"489e108c":23419,"3c069c47":23420,"c43c4e83":23421,"72a037d5":23422,"6256ad9f":23423,"737c39d8":23424,"1e82184e":23425,"351883d3":23426,"4bf2681e":23427,"44bbc21a":23428,"0bf88605":23429,"d83b5116":23430,"6be2eab0":23432,"128c7bd9":23433,"04e75d3e":23434,"d47e5fb3":23435,"1211499a":23436,"7760e098":23437,"496616b8":23438,"ddc46a7c":23439,"1c56d7b7":23440,"1ce681e1":23441,"b104ca57":23442,"46dde3ec":23443,"2aca5c0a":23444,"5944adff":23445,"447bfbef":23446,"c624f12d":23447,"56627eed":23448,"7f1b99fd":23449,"208583f8":23450,"e9d877b2":23451,"d1a4e825":23452,"59088d0c":23453,"3cdd675e":23454,"a9114d57":23455,"d03be789":23456,"839458b1":23457,"db24fd71":23458,"de95473d":23459,"7763830a":23460,"2e049d2e":23461,"c504aa44":23462,"5d7345e3":23463,"735aa59f":23464,"7b0cb0c9":23465,"8c6638f3":23466,"8aa74b59":23467,"8e674745":23468,"b8722802":23469,"abf08e08":23470,"0c414d40":23471,"b1f1f7c2":23472,"29b15ac5":23473,"e4998312":23474,"d69412b3":23475,"77f9cbef":23476,"4bbba865":23477,"81265ce6":23478,"642424bd":23479,"1c291f2a":23480,"0eb0de69":23481,"b3435c86":23482,"8d4d8a78":23483,"8fd4f0a5":23484,"ecea9e25":23485,"6e854dbe":23486,"38dacdb1":23487,"4afcd9bb":23488,"17483e41":23489,"7fdc3405":23490,"5107f656":23491,"b60bf1f7":23492,"a9929c27":23493,"8b1e2d73":23494,"1c2248f7":23495,"22a84238":23496,"3ef586f5":23497,"1184ac17":23498,"cfa0cb58":23499,"13d0d16c":23500,"6cbd5246":23501,"640d54a4":23502,"ede773fd":23503,"8210e910":23504,"7da9adbb":23505,"37afaa43":23506,"357b2e23":23507,"ba1c1fc3":23508,"93e9531f":23509,"63ed95b8":23510,"37b56227":23511,"ada0c6d0":23512,"fcd1691e":23513,"ba3a560c":23514,"2762f93c":23515,"d2695631":23516,"58f95be8":23517,"f49a2ffb":23518,"889b01f2":23519,"ca937f23":23520,"d1761752":23521,"990d279f":23522,"adeac0b8":23523,"babf60a6":23524,"746722b0":23525,"2b658585":23526,"9a3337ac":23527,"b58bd6be":23528,"089d6cff":23530,"6c8abca8":23531,"c69f8609":23532,"2f95b13c":23533,"247c6644":23534,"99d09953":23535,"ff212fe3":23536,"12bc7d79":23537,"fca7d1d3":23538,"1a93f912":23539,"050d9729":23540,"62385c2a":23541,"f655a840":23542,"2e565ace":23543,"2dfc0a5f":23544,"8bfebc3b":23545,"503596ca":23546,"bec1c466":23547,"5694a690":23548,"79303d64":23549,"3784426b":23550,"a06c57ac":23551,"3861af2b":23552,"afe9d74a":23553,"b2c71b9a":23554,"f2ff5c2a":23555,"8391da26":23557,"18d9e50e":23558,"e35570a6":23559,"8feb7f95":23560,"1aab7722":23561,"e08071c3":23562,"755a4604":23563,"08defd9a":23564,"f65ada9e":23565,"e3d81b95":23566,"abc88a97":23567,"0610e9be":23568,"772932c8":23569,"a91a6a76":23570,"d75efd09":23571,"21f1b201":23572,"5c311d2d":23573,"717ebaee":23574,"e2db242c":23575,"833d648a":23576,"f45ed4ac":23577,"008f54c5":23578,"449e62fd":23579,"c33b0ed8":23580,"5545b4eb":23581,"1b990122":23582,"bcf54c0c":23583,"e8f9c05f":23584,"50cd7da3":23585,"217c2ab1":23586,"c93dfc10":23587,"cf7b9e48":23588,"fbc9565c":23589,"64f62a49":23590,"a4b62c71":23591,"12c37b94":23592,"89fdbb50":23593,"cc1bf91c":23594,"b6eefbe5":23595,"a48eb893":23596,"04160631":23597,"59a44bd1":23598,"bea1b09f":23599,"5742decc":23600,"85b27ed3":23601,"36c089e5":23602,"6f81fac2":23603,"9903fc41":23604,"e93a7a30":23605,"e887d25f":23606,"512fc810":23607,"0a5d89b6":23608,"8409ea87":23609,"3dd83cb2":23610,"56c817a3":23611,"0ebe6180":23612,"b4383863":23613,"06010298":23614,"ea68416a":23615,"ec9b09ae":23616,"efafcd0a":23617,"b53ba0b7":23618,"4c74fffc":23619,"044a86df":23620,"9b321306":23621,"4d150fc8":23622,"bbad959b":23623,"a0040103":23624,"bfd24f53":23625,"c42d4e1e":23626,"740c42d5":23627,"7fe3e1c0":23628,"1d163e2d":23629,"fda81e52":23630,"5da5bbd5":23631,"8cb6cbf2":23632,"9bf7121a":23633,"e69d0f05":23634,"d12bd231":23635,"36072ae9":23636,"a8501f8c":23637,"4bf72bea":23638,"dda8e616":23640,"ee09261d":23641,"83d0adce":23642,"0fc4dd9b":23643,"f773a82c":23644,"5e672e57":23645,"092435ad":23646,"ed982ae3":23647,"5069ea44":23648,"7b9299db":23649,"7a92d967":23650,"e5962931":23651,"29497ad8":23652,"2069e193":23653,"49bad7a2":23654,"243f141e":23655,"cebef8d7":23656,"f625318b":23657,"8e59b638":23658,"7d50bbdd":23659,"f69707e8":23660,"edcbd9fe":23662,"4fd09598":23663,"ff8ca3ab":23664,"2ee05739":23665,"a948d8e4":23666,"3142f544":23667,"75d1c850":23668,"482782e0":23669,"9199ddae":23670,"a9c2bf6d":23671,"e4a6a655":23672,"9fcef835":23673,"306bc234":23674,"30495d70":23675,"615f82bb":23676,"53e2d826":23677,"adc6d253":23678,"ecefe14f":23679,"5d351d3c":23680,"ea7cf047":23681,"f6a589ce":23682,"4c477f77":23683,"962ff896":23685,"e07b4dfd":23686,"4fab2da1":23687,"562f9920":23688,"11c0c082":23689,"4e4a3fe8":23690,"45f82c8e":23691,"ae49d46c":23692,"1bf828f8":23693,"168a7b77":23694,"7863c524":23695,"1de461ce":23696,"3e6fc303":23697,"2e8b26f1":23699,"0111a0a8":23700,"c93d2633":23701,"60ed75d3":23702,"1747efd3":23703,"d77ae4ba":23704,"9718fde3":23705,"8c9bcc8c":23706,"6accfab1":23707,"23562fe4":23708,"16ffec3d":23709,"59e28637":23710,"e1ddb38f":23711,"3a58ad01":23712,"5b49251c":23713,"4a85f8f4":23714,"972b1273":23715,"b9725ff2":23716,"a1b49680":23717,"d740f66e":23718,"b4ce579c":23719,"f097bd6f":23720,"de567390":23721,"447d5b2e":23722,"3a7c6db5":23723,"3e719a94":23724,"2766b13f":23725,"efcf5555":23726,"a17386d2":23727,"10bbbcca":23728,"c167b724":23729,"3ab952b1":23730,"4f6d0965":23731,"10a7026e":23732,"89d476e8":23733,"d8d605ff":23734,"3e8c3ac3":23735,"7dbba088":23736,"f3a8db3f":23737,"e0ca0535":23738,"afd942e0":23739,"682e2d4c":23740,"6180e47e":23741,"0f9ffc86":23742,"321ed29a":23743,"459824a8":23744,"1a22ae45":23745,"e4bc8d6c":23746,"d2ee81cb":23747,"c19483ac":23748,"8b79a4bc":23750,"a513651c":23751,"e0851800":23752,"7ac603ac":23753,"f1f57ce4":23754,"a7676830":23755,"e2e1d768":23756,"63dbf248":23757,"08a3f805":23758,"922c0e95":23759,"4e3219fc":23760,"688a3523":23761,"4e6073cd":23762,"4122187a":23763,"ebb79784":23764,"e1f9ba40":23765,"2c96ed20":23766,"abd6c455":23767,"976f93c0":23768,"0d9b2a2f":23769,"a4aadc69":23770,"2834726e":23771,"04c51ab9":23772,"e155f668":23773,"3034587b":23774,"7006b88d":23775,"c8fedec3":23776,"0f8da2d3":23777,"33aaed44":23778,"7629329f":23779,"164ab048":23780,"57f16553":23781,"021a8134":23782,"e16bbe8c":23783,"2b26455e":23784,"139085d0":23785,"1b760e83":23786,"62ae3b9f":23787,"1729c2df":23788,"eb2f21f3":23789,"dc491ba6":23790,"98b76f68":23791,"0f8b76ea":23792,"18f0617d":23793,"1c4fd27e":23794,"fbd1069b":23795,"00deba9e":23796,"5e0a1a01":23797,"3dbab48e":23798,"68293e86":23799,"d7844682":23800,"f998ea80":23801,"85e700ac":23802,"aa0302f7":23803,"e703a643":23804,"1af28e49":23805,"effe1e39":23806,"f88de5a8":23807,"5c9abc77":23808,"e9c7a054":23809,"d9244261":23810,"a2bec425":23811,"07e90149":23812,"07e675e4":23813,"1c2e2c3d":23814,"c540084a":23815,"e5c6ba2b":23816,"5507a007":23817,"506ed3ed":23818,"91c592e9":23819,"aebb17b7":23820,"b45d7d20":23821,"78da6784":23822,"b4fde89b":23823,"384f3160":23824,"0c118102":23825,"060d74d8":23826,"f7328686":23827,"2abaf6d5":23828,"f6199ffa":23829,"3d26456a":23830,"eba8c683":23831,"42bbd135":23832,"9117cb2b":23833,"33ac7bd6":23834,"3b3cb322":23835,"d5ed4e8b":23837,"6975ca5f":23838,"6c3e109f":23839,"32c235b3":23840,"c70eb5ed":23841,"c90405b6":23842,"ee5f2ca9":23843,"acc70728":23844,"94891b0b":23845,"81c88387":23846,"9a3b3d04":23847,"e4909fe8":23848,"82bb03b9":23849,"3b94f44c":23850,"931fbf0f":23851,"0fdd8b0c":23852,"99eedee0":23853,"4530a05f":23854,"08ec0b86":23855,"df6b45cd":23856,"749a4f14":23857,"c7081c8f":23858,"5d31055a":23859,"d13b4dd4":23860,"6bbda22b":23862,"dd2a9e5e":23863,"d1ae79e8":23864,"d7085e00":23865,"f852ce4c":23866,"26b57030":23867,"a54c7b65":23869,"6d088ddc":23870,"7a64ad1c":23871,"bbc5abc9":23872,"f0123ccd":23873,"905a87db":23874,"27c4edc7":23875,"70d1d723":23876,"856f8b7a":23877,"4f89e69d":23878,"cf686bdb":23879,"b2444cc3":23880,"d9dcf29d":23881,"13d36a8b":23882,"e4976556":23883,"ce04200e":23884,"9f8dc7e5":23885,"1aaed767":23886,"8e27b609":23887,"ec105454":23888,"cc5ac3a1":23889,"9be2d860":23890,"f1dd714f":23891,"31a2b3aa":23892,"28d1219c":23893,"cdc1b21a":23894,"4996784e":23895,"90aff1a3":23896,"2bb73a9c":23897,"a7648541":23898,"bbbe86d9":23899,"ca1a92cb":23900,"d9efd544":23901,"5c9eab14":23902,"4b8195f7":23903,"f1f49645":23904,"943dc18e":23905,"100ae88c":23906,"e8cf851c":23907,"3f1a9bf6":23908,"e6db482c":23909,"4f5444ce":23910,"ca63a006":23911,"79b09df2":23912,"ac01a97a":23913,"5a1a061b":23914,"500bc0c1":23915,"386da2c4":23916,"227cd802":23917,"625d96ce":23918,"cc3413c7":23919,"8843e97c":23920,"704904c2":23921,"311dbbc6":23922,"3077ba14":23923,"997e3f78":23924,"ea63f0cc":23925,"24b37d27":23926,"1969f20c":23927,"5ab6707c":23928,"dd2a0e07":23929,"e67e5ec8":23930,"d25d5f3a":23931,"46a0340e":23932,"9966169d":23933,"9a3d14c8":23934,"7cb9807f":23935,"5bce2bd6":23936,"10cd452d":23937,"a69ae54e":23938,"0faae560":23939,"1bbeb12d":23940,"185cd561":23941,"5cbf6eca":23942,"0ea76d28":23943,"375b59ad":23944,"8a18de0c":23945,"8c499ef4":23946,"f619076c":23947,"bc04b166":23948,"59b2348d":23949,"c9a7a2df":23950,"bd14c299":23951,"4c1e6bd0":23952,"8d65bc9a":23953,"4cfc3bf5":23954,"2ec070dd":23955,"cda5029b":23956,"093d8fe6":23957,"ec6b2dfc":23958,"e9255be1":23959,"d201abdf":23960,"28f36c6f":23961,"1f48b51c":23962,"9828a6da":23963,"a7101ab0":23964,"958e4b12":23965,"7341d439":23966,"a72cd32e":23967,"0a8acf15":23968,"157aea2a":23969,"5dce56e5":23970,"03cc8329":23971,"2a203551":23972,"3f2ebbb4":23973,"1f51d376":23974,"14f6b0bf":23975,"8dbce573":23976,"40cb658e":23977,"45baeb70":23978,"58e79c92":23979,"742f4d22":23980,"5227deff":23981,"2c31ad04":23982,"398eda50":23983,"1c091983":23984,"ce816587":23985,"613a2025":23986,"bcbd44b2":23987,"91119ed6":23988,"1eaafb3a":23989,"977e8f0d":23990,"21057cb4":23991,"37282d05":23992,"6a074951":23993,"bd1e2e96":23994,"a6d34d4d":23995,"6be1206c":23996,"2d689deb":23997,"07382986":23998,"ffc15f0e":23999,"5c99e847":24000,"99735b33":24001,"54f28511":24002,"17b59795":24003,"0e816967":24004,"9cc4c18f":24005,"077bc869":24006,"4082ec20":24007,"3890f5ef":24008,"cac764b7":24009,"1af0bdb7":24010,"d16516ab":24011,"3ab988ca":24012,"8d985e84":24013,"0dc8590e":24014,"372b5a03":24015,"2bc2e655":24016,"cbe2a153":24017,"dc994c0d":24018,"2202d545":24019,"274a8118":24020,"acf9dd90":24021,"f754fe94":24022,"5acd6ae8":24023,"e47dd42f":24024,"8b8e756f":24025,"266ebcc0":24026,"172a210f":24027,"400f170e":24028,"bbd6225f":24029,"4bb4ed54":24030,"d969e0db":24031,"ddfac72f":24032,"e0c7c6c9":24033,"c5e411b5":24034,"e80d0d0a":24035,"337cd6f6":24036,"e6435405":24037,"00a40d43":24038,"f08703cf":24039,"352008a6":24040,"a20d9508":24041,"2d16f01b":24042,"ab19ba88":24043,"bfd0271c":24044,"a57c9c61":24045,"e52cf749":24046,"c22127d5":24047,"c6e7cd13":24048,"d61a27ca":24049,"550ce27d":24050,"e127841f":24052,"e4e332a8":24053,"62fb0909":24054,"46257c7f":24055,"35c17905":24056,"216567fb":24057,"062fcdd2":24058,"fd3a70e3":24059,"aa44b96a":24060,"a9e39692":24061,"7530d738":24062,"a428eb9b":24063,"657a2541":24064,"f4a981fb":24065,"4bdcc25d":24066,"e81c383d":24067,"975dc08a":24068,"ce1efe24":24069,"3557f77b":24070,"d1815600":24071,"0c89c975":24072,"d339b86f":24073,"f918eb81":24074,"83cc5656":24075,"2ca6c1a6":24076,"8df090e4":24077,"c8932d1f":24078,"63c58515":24079,"52b423f6":24080,"3e38c582":24081,"eb83e35f":24082,"1621bab9":24083,"2e1105c8":24084,"04740ca6":24085,"bb6ed319":24086,"95afc04f":24087,"d00bf3cd":24088,"e4711c3e":24089,"79a0136e":24090,"aff8700c":24091,"968fdec9":24092,"0efba863":24093,"5fafa34d":24094,"d5cb817a":24095,"fb13d0b9":24096,"dac1e612":24097,"c638c24d":24098,"6ca6c79a":24099,"8ecbf8f3":24100,"8e637eae":24101,"563a7d76":24102,"fd82ebd3":24103,"0c3caf77":24104,"526fb114":24105,"802e0986":24106,"f8a04aa2":24107,"e633bf50":24108,"1c0055c2":24109,"9eb2461d":24110,"1fe25b09":24111,"c6483cc8":24112,"2a1b2a4b":24113,"1e29c78a":24114,"b54951f9":24115,"890c7d96":24116,"1e21fe1b":24117,"eca805b2":24118,"84e3ffea":24119,"966d9340":24120,"57fe89eb":24121,"1b29f3ee":24122,"7f6ec3f1":24123,"51d3e485":24124,"19f494bc":24125,"0cbeec79":24126,"87590c87":24127,"5a53b526":24128,"9fd8bc3d":24129,"682a0aec":24130,"ecfeceee":24131,"47feeb0b":24132,"209c586f":24133,"2ad3579e":24134,"7a7d4507":24135,"42a68ca3":24136,"f0ba442d":24137,"68260c07":24138,"c4255887":24139,"7b2662c0":24140,"5ce6655a":24141,"35dd890a":24142,"36536c20":24143,"b57e1373":24144,"b5ee75de":24145,"485f0b20":24146,"6a7934a4":24147,"7f3603ad":24148,"5924bb76":24149,"66dd8fea":24150,"45c7d1fa":24151,"50dfd43e":24152,"35313f21":24153,"48c80d99":24154,"ac0227fa":24155,"1f2c1b7f":24156,"a36b585d":24157,"61833ea8":24158,"60f5c4c0":24159,"da6efdbb":24160,"b42643f0":24161,"f5e7a84c":24162,"b1b7c6f3":24163,"ecb7d017":24164,"0b0969ca":24166,"b86935d3":24167,"2d8672e5":24168,"8b9a7fda":24169,"b6bd56b3":24170,"52132abe":24172,"e5f064a5":24173,"490c55d5":24174,"da51bc14":24175,"2a956e26":24176,"bb48da70":24177,"3c4c21df":24178,"6b8afa51":24179,"78c70509":24180,"f35901aa":24181,"6ba8742d":24182,"cb9d61e9":24183,"13e955de":24184,"1dc5c236":24185,"2ef171aa":24186,"e5122003":24187,"ac94a8cd":24188,"4fe3763e":24189,"614588a7":24190,"8fccf79e":24191,"06072cc9":24192,"52d51762":24193,"9efed77f":24194,"b52aef91":24195,"9872d877":24196,"e62b9772":24197,"9aa4c039":24198,"62cf16cd":24199,"ef5ecf79":24200,"fb78c3f4":24201,"619125a8":24202,"a454bfd2":24203,"74683a69":24204,"9c807341":24205,"73f56d80":24206,"e472e0df":24207,"ce944fd0":24208,"4a27b256":24209,"88dfb32b":24210,"523af5e3":24211,"c8ce7a0d":24212,"f611ced0":24213,"f6a70cc3":24214,"7e40d7a8":24215,"e21b5f31":24216,"bcad9d5a":24217,"46c5f0d5":24218,"e8055c55":24219,"3e49cced":24220,"20e6b9e0":24221,"93aaf6cc":24222,"75e0d4df":24223,"ade2b153":24224,"8dfbac2c":24225,"a16085b0":24226,"d4255fd0":24227,"bbcc9187":24228,"131ded10":24229,"544beab5":24230,"9240922d":24231,"f6f7267f":24232,"a637be9e":24233,"cc3c61fc":24234,"468ec9d8":24235,"5c4b4add":24236,"30238d09":24237,"206300d7":24238,"0bb55c66":24239,"eedcd4da":24240,"7e28e2a0":24242,"f2eb9a84":24243,"3dedf4e7":24244,"61368f81":24245,"0bf3d02e":24246,"98dea7d7":24247,"15bfb2e3":24248,"760017f3":24249,"e37fb3aa":24250,"98649c7f":24251,"e504b1bc":24252,"367a77e1":24253,"9a61eef6":24254,"57a3132f":24255,"38d0f6a6":24256,"31d5ca7f":24257,"0cc27409":24258,"9b7cf565":24259,"141031fb":24260,"2a28bfc1":24261,"7a6dc837":24262,"a9b8e262":24263,"46dfcad9":24265,"6e094200":24266,"34a4cd4a":24267,"a102dc2c":24268,"9f51718d":24269,"6ca70767":24270,"25b7f313":24271,"cd15b6ba":24273,"25f39304":24274,"e44999e7":24275,"06aba839":24276,"d7e1cdf9":24277,"02b26141":24278,"a4d4a474":24279,"4120cf23":24280,"b393c21e":24281,"0d54cc8d":24282,"562bf808":24283,"67fcabc7":24284,"b4e8de39":24285,"35d09c7c":24286,"660b4a50":24287,"3d50a4e2":24288,"c82838d8":24289,"e41f2f00":24290,"84826c0a":24291,"0b715eec":24292,"35a20b35":24293,"82aae1fd":24294,"3a3b7927":24295,"24312f47":24296,"c448fa96":24297,"034cfe46":24298,"629453c4":24299,"50b5e3de":24300,"41b8f19a":24301,"ab2003f8":24303,"d3b3df3e":24304,"8636750c":24305,"e95b420f":24306,"93922f63":24307,"ebb8c23d":24308,"7e60ad90":24309,"6bbf3bad":24310,"0e0161da":24311,"2bde80b7":24312,"10cd93c7":24313,"89890a77":24314,"7a3b0802":24315,"9ecd78c1":24316,"5863e277":24317,"c2ecfc46":24318,"b89b778a":24319,"c5acd279":24320,"b30c75b4":24321,"6846a3a8":24322,"cbf66088":24323,"f66eaa35":24324,"955dfa2a":24325,"50fa5f46":24326,"b7bfb226":24327,"f31d3134":24328,"8fd2f133":24329,"8aa5d4ab":24330,"4a4a73e0":24331,"416dbef0":24332,"9536962a":24333,"5ba3c24c":24334,"0904d967":24335,"6f4592ff":24336,"13176b4c":24337,"3d4bc704":24338,"883ad1f5":24339,"fc1a3f6f":24340,"d7af2055":24341,"8198fb53":24342,"600dc03b":24343,"b9152f99":24344,"b1077f0e":24345,"1c402efa":24346,"b9c40886":24347,"68ce7bdf":24348,"1d8d0a45":24349,"f25f2423":24350,"6f4a214f":24351,"6b0e7b9f":24352,"efadfb0d":24353,"89f81cf0":24354,"32b49e06":24355,"0dae3013":24356,"b302039e":24357,"59d98708":24358,"5dc1abcc":24359,"8e0ce228":24360,"e2dd39ba":24361,"22a2a1e0":24362,"75c8a568":24363,"0bd52b92":24364,"4ffdeed2":24365,"577d1e63":24366,"891801c5":24367,"379905c1":24368,"3ca25932":24369,"cdaa74d3":24370,"053d31c4":24371,"f646a217":24372,"f01222db":24373,"8d18cb97":24374,"0f70dffc":24375,"371fee0f":24376,"7dde62f4":24377,"4f7825b7":24378,"d889d751":24379,"c7820589":24380,"993dd31f":24381,"cf64be06":24382,"b83394d8":24383,"30e1134e":24384,"662aafe0":24385,"018988ed":24386,"0dc3f838":24387,"7b3c1cf2":24388,"7eecdfd6":24389,"4dd0cf54":24390,"fc255563":24391,"d5976825":24392,"f6f55368":24393,"acc93e5c":24394,"e960ad5c":24395,"ece852e4":24396,"ae6dcafa":24397,"840dfeef":24398,"ce9fdf20":24399,"12bf02aa":24400,"fafb43d3":24401,"eaef808e":24402,"8943e495":24403,"9ba2a6e2":24404,"f3a3ede7":24405,"855f3fdf":24406,"1dbb03cb":24407,"84944f60":24408,"fda956fd":24409,"0f55bb16":24410,"8635bd40":24412,"25c83f74":24413,"7828d76d":24414,"e34f1d8c":24415,"007f17ce":24416,"6375434e":24417,"aefba251":24418,"d54ab853":24419,"d896bfbd":24420,"6809632d":24422,"34e69dda":24423,"398d3fd8":24424,"26c46cf7":24425,"efdf6436":24426,"945de9d9":24427,"b23da6bb":24428,"182fda55":24429,"087eed59":24430,"6a622513":24431,"f148b6a9":24432,"4080ff26":24433,"db9be03b":24434,"067544b2":24435,"d99173f9":24436,"f2839a7d":24437,"0bfea24c":24438,"74b48fef":24439,"79017e3c":24440,"3a9d9010":24441,"7967338f":24442,"0549d3ff":24443,"64f6811f":24444,"9333ef3d":24445,"5846452c":24446,"25d16d9f":24447,"434e6b40":24448,"ae926e42":24449,"be667a33":24450,"269dea9d":24451,"e50298d2":24452,"cd0d1722":24453,"a6121396":24454,"9443ebcd":24455,"dd13dc45":24456,"ba5e4de2":24457,"1ef9983f":24458,"586217a5":24459,"9d501759":24460,"77d060c2":24461,"b17bf00d":24462,"4eec58bf":24463,"088af5b9":24464,"603cbbee":24465,"feff461d":24467,"7923ca22":24468,"1763d31c":24469,"60a0761a":24470,"c51e8a8d":24471,"d49bee1b":24472,"a15d69b5":24473,"c213dbf7":24474,"ef764213":24475,"ec051003":24476,"c10915e2":24477,"a26c571a":24478,"1aad8bc6":24479,"423d67c7":24480,"5a8e5dd4":24481,"f96d7103":24482,"6ac6d2d7":24483,"4c524284":24484,"176fc1e1":24485,"42f83b30":24486,"daa210ae":24487,"da0149d6":24488,"f7772830":24489,"3ef3605e":24490,"7872cd32":24491,"3c840143":24492,"91a0dce0":24493,"b16a0cb9":24494,"e056f19b":24495,"c38257b5":24496,"9b8b20e5":24497,"2e2e03e4":24498,"8af9b79f":24500,"bbdff186":24501,"c6736521":24502,"647611e7":24503,"51257a6e":24504,"b4d5d35d":24505,"5cd2d42d":24506,"2d54d0f8":24507,"2802a761":24508,"1d6fbf87":24509,"94dedd44":24510,"ba3d2645":24511,"dd000bae":24512,"5e4532d7":24513,"828b7a19":24514,"0709067b":24515,"371b42f9":24516,"8723fc58":24517,"0942b883":24518,"cfb7cae0":24519,"ae9e5c4a":24520,"d366b0f3":24521,"04c83fa4":24522,"530da1ff":24523,"e8e73977":24524,"15a95f1a":24525,"3aedab44":24526,"f681b470":24527,"6d0ab587":24528,"177738f4":24529,"8a5e5686":24530,"e1b69138":24531,"bbbad97d":24532,"a6566753":24533,"51bafe6b":24534,"f0dc63ca":24535,"cf3680f6":24536,"d8816075":24537,"4e222401":24538,"31cd3887":24539,"b29bef82":24540,"3c34f856":24541,"45af7990":24542,"e1ea2df0":24543,"8bd384c2":24544,"4e1f4079":24545,"1eeee5ea":24546,"0d66036c":24547,"f3281741":24548,"6bf03d9b":24549,"045b3051":24550,"77ee96b3":24551,"7933ddbf":24552,"bb8801f9":24553,"4a81bf3d":24554,"0f28277e":24555,"b4fba236":24556,"5f9c4500":24557,"d0276deb":24558,"a7554023":24559,"94deeaa9":24560,"454dff0d":24562,"e64cf779":24563,"9cd9bd9a":24564,"06c7a110":24565,"5014687d":24566,"e24d3055":24567,"0b486101":24568,"9e0589f5":24570,"0e2da241":24571,"ae759448":24572,"c221eb26":24573,"05c18ebf":24574,"6fae2f4a":24575,"dc88c47a":24576,"bc90f816":24577,"981d7452":24578,"091e1841":24579,"cd7dea64":24580,"ccc04829":24581,"b6c01c03":24582,"9386abad":24583,"a67e1ff6":24584,"87afb951":24585,"f04a1afe":24586,"ed063d81":24587,"49bf0743":24588,"89d0c8ad":24589,"47af9de8":24590,"0dafb6aa":24591,"b9d11517":24592,"d10dcb9e":24593,"d7c8d3d4":24594,"34443a70":24595,"81088fd0":24596,"1ec8bd0d":24597,"5d135aa4":24598,"9aa97789":24599,"43182b60":24600,"1738a172":24601,"d8975f28":24602,"170388f5":24604,"72b2d5b0":24605,"26071ae3":24606,"13142b96":24607,"fc121b96":24608,"2e634d3c":24609,"2394171b":24610,"f963bdb2":24611,"b3cee480":24612,"04593b0c":24613,"3907df26":24614,"a966705e":24615,"0f8e79ec":24616,"8a552965":24617,"84ca0eac":24618,"afa87f38":24619,"33d38c03":24620,"988ad5f7":24621,"f77ea2d3":24622,"255fe555":24623,"db64d0f2":24624,"cf9d028c":24625,"db25f61f":24626,"ba182d82":24627,"309b6f3c":24628,"dc0bb58d":24629,"d4d3a89b":24630,"4d89f78f":24631,"a55302f4":24632,"b4cf97e6":24633,"8e704061":24634,"e8a3d588":24636,"6be7d65c":24637,"4628861f":24638,"ffc5eb95":24639,"c6613cf0":24640,"04b375ef":24641,"8d1598e2":24642,"5f3ed2a7":24643,"199feb2a":24644,"bf024c2b":24645,"0db575ce":24646,"95dd4c43":24647,"76de6192":24648,"74fc5280":24649,"25bf7b13":24650,"fc22da6a":24651,"ff20c280":24652,"e298ea8d":24653,"15f05d65":24654,"ac1eaee1":24655,"94034cc4":24656,"25785cea":24657,"aced9489":24659,"64a01d65":24660,"a2e67a2a":24662,"9202d864":24663,"253b7d03":24664,"19218e94":24665,"dea791b9":24666,"94b797f1":24667,"76d884a3":24668,"1e68b569":24669,"1be9bc48":24670,"6540e417":24671,"dc5f1faa":24672,"97d09732":24673,"308141b5":24674,"1f20b463":24675,"0c3abad2":24676,"f37b0507":24677,"de4d7a53":24678,"b6f5e08a":24679,"8be67342":24680,"cc40d018":24681,"15a2296c":24682,"f93d8b9e":24683,"562dba40":24684,"e9143cca":24685,"87a3b664":24686,"ef5aa225":24687,"1e44d01f":24688,"dcdf3816":24689,"35975a8d":24690,"1004980a":24691,"b200f5c6":24692,"1460af28":24693,"dd2d6329":24694,"1d7cccbc":24695,"3591f252":24696,"ea2ad3ec":24697,"d5c6dc0d":24698,"23c5d92e":24699,"6011a391":24700,"62e34ba6":24701,"43ddd686":24702,"2631f998":24703,"729c4ea2":24704,"ce0dd63d":24705,"b37dbad1":24706,"c78bb32a":24707,"f66be740":24708,"f8be9b61":24709,"5cec22ff":24710,"1296c04d":24711,"0e07c2c7":24712,"1f95bb52":24713,"f5e731f7":24714,"8afd0fcc":24715,"505faf38":24716,"356a8c24":24717,"58acf769":24718,"c8e5a03e":24719,"10230d8a":24720,"c7c5d8a1":24721,"38f924f1":24722,"e295b7fe":24723,"2305c572":24724,"7f3fcede":24725,"47fc4394":24726,"62893e8c":24727,"057f0a04":24728,"0a8671e9":24729,"6d39c952":24730,"2ddc2343":24731,"6ff8f69c":24732,"57598a15":24733,"c7c900f6":24734,"29c5333a":24735,"d8d78abb":24736,"b6b3e8c2":24737,"14203c2b":24738,"b731061d":24739,"9e92fbd3":24740,"e52c8fb4":24741,"0984509c":24742,"9f7b7792":24743,"6351ff9f":24745,"f9d87ac8":24746,"0bdb1574":24747,"3a7b524b":24748,"b408dcbe":24749,"492a7612":24750,"ae33854b":24751,"06294771":24752,"fedcf09f":24753,"b2358dc0":24754,"2d0fcd57":24755,"35eb6eea":24756,"7334eb1f":24757,"977f1edd":24758,"ef7e1f71":24759,"04d8a4d5":24760,"6b51608e":24761,"4e5a194a":24762,"0c2e0fd2":24763,"1101df86":24764,"3f07c582":24765,"967cf33b":24766,"05d9de56":24767,"75c3573f":24768,"51d01da0":24769,"c0a9d873":24770,"6f72bf1b":24771,"05df68b5":24772,"f8d69283":24773,"70916f0c":24774,"8faf2f30":24775,"e8eee7ac":24776,"945b00cf":24777,"2f5e423c":24778,"b5100d3e":24779,"dfbed559":24780,"f68e991e":24781,"aecd0ec2":24783,"4301ed92":24784,"e8ebf2cb":24785,"ac2c9053":24786,"a096aaf3":24787,"a7a845de":24788,"9b0bc943":24789,"2f4cf3f0":24790,"6994760f":24791,"0fce8bdd":24792,"d47a0bd0":24793,"79b63521":24794,"5211daad":24795,"4915e357":24796,"9e20d6d4":24797,"babb75b3":24798,"efbb7b64":24799,"46a4c1f9":24800,"6dd3f388":24801,"ed48e70c":24802,"82a4faef":24803,"32968be6":24804,"9140a139":24805,"b3192896":24806,"17225e2a":24807,"f9e6f74b":24808,"c36c2007":24809,"a4d4b64d":24810,"039e04a8":24811,"4bb3f2e0":24812,"a1dae12c":24813,"0f03a911":24814,"242dcd5a":24815,"f0191b6f":24816,"989402bf":24817,"cc7eecc4":24818,"ded0dc70":24819,"17320bbb":24821,"8011f887":24822,"5354de96":24823,"d189beb2":24825,"dc96df0a":24826,"5d6869f9":24827,"45ca09ae":24828,"48f66294":24829,"7ad56688":24830,"4ba1ecad":24831,"186a0cea":24832,"71fdf0dc":24833,"ccd37053":24835,"a76bb2a7":24836,"8436cdcf":24837,"41094fc1":24838,"45a1db0b":24839,"e5d06740":24840,"f8836cf0":24841,"5a533ce1":24842,"1903dbc8":24843,"fe9ba693":24844,"a4d84c64":24845,"8235c67b":24846,"0b8ede27":24847,"da321418":24848,"4d785d38":24849,"fa024d32":24850,"4c962699":24851,"db55eee5":24852,"46c54c7b":24853,"ed3d3059":24854,"1c6aeced":24855,"8ecb88eb":24856,"4cd43824":24857,"e44de8a5":24858,"90fb019e":24859,"f5782504":24860,"028231e9":24861,"1caa2caa":24862,"e6c4c1e0":24863,"65c6d9bd":24864,"99f3fc5d":24865,"4fd55473":24866,"33783f5f":24868,"7670baf5":24869,"98985f67":24870,"0f1bba12":24871,"6debace2":24872,"abeadbb1":24873,"f919a702":24874,"a2f8dbd2":24875,"1a202128":24876,"1027fd5a":24877,"8742d7d5":24878,"00681e93":24879,"f0554996":24880,"64fcc177":24881,"cfedae8f":24882,"8e2e22b8":24883,"3047e73d":24884,"2984725b":24885,"b5bb8280":24886,"281ea9b6":24887,"f1072aa1":24888,"099c2a62":24889,"a525cc23":24890,"f44c08bb":24891,"442db947":24892,"fe253441":24893,"d8258d7f":24894,"4a0b044b":24895,"15aa8c67":24896,"4eb8fba0":24897,"e5298b3a":24898,"468d4ea1":24899,"15e30f84":24900,"9d07096e":24901,"cac92960":24902,"3724d3c7":24903,"5e91046d":24904,"d33c6092":24906,"0162421d":24907,"768d46c5":24908,"b819cdf9":24909,"095a30bf":24910,"8021a59a":24911,"b78017b7":24912,"65807def":24913,"246230a4":24914,"5b5eb05e":24915,"dba9a25d":24916,"ba765a1a":24917,"c2bd77a8":24918,"a703d3ba":24919,"2ea30506":24920,"7b52aa2c":24921,"8edd5f30":24922,"da6aaa83":24923,"c3de16ff":24924,"f205c470":24925,"86bd7b24":24926,"5e1c29cb":24927,"207357be":24928,"c321b8a2":24929,"97a45374":24930,"a8c5551f":24931,"677e06f3":24932,"7c89c942":24933,"566fd54a":24934,"459443c0":24935,"c00c65c7":24936,"6c3bb990":24937,"f998a3d1":24938,"4773484a":24939,"b6d77672":24940,"160deb62":24941,"26b2be2c":24942,"3b776abe":24943,"216eaec8":24944,"7b27ad6e":24945,"eeb03282":24946,"55a993ac":24947,"61c795f3":24948,"a356608f":24949,"c5837516":24950,"ff7dd719":24951,"391312a4":24952,"56d994b1":24953,"76302ce0":24954,"af7cec22":24955,"46ddf621":24956,"b35b2de6":24957,"408d217e":24958,"f9f9449c":24959,"2a97c566":24960,"2bd9c3ee":24961,"66497edb":24962,"02360e97":24963,"64ba2ca9":24964,"40c0f033":24965,"a9c95be4":24966,"6653c69f":24967,"fb013773":24968,"c84dcb1a":24969,"6a6c3e25":24970,"3dcc33cd":24971,"99d67037":24972,"57de79af":24973,"5c8513e4":24974,"8454e0da":24975,"b100c109":24976,"8a8884ad":24977,"bb4f8923":24978,"8b3b56f2":24979,"f15f792b":24980,"e0e1025a":24981,"ac3ec3cf":24982,"0686ae64":24983,"1cfa3fdc":24984,"e369f71b":24985,"d5ea1287":24986,"41548faa":24987,"44738d46":24988,"c44c2b86":24989,"a7d64ffa":24990,"b4132f7a":24991,"aeb1e2cd":24992,"c2ac5c57":24993,"b98e3e9f":24994,"0e8515e9":24995,"9d7f3002":24996,"7e2f481c":24997,"8af31679":24998,"8e048679":24999,"3a0ca080":25000,"dc0051b4":25001,"cf39fc69":25002,"561aa87c":25003,"d53fe918":25004,"a21a1c91":25005,"e93adb15":25006,"3d558471":25007,"64c2042a":25008,"72730bee":25009,"251c0f1e":25010,"c51fba82":25011,"0f8e8798":25012,"062f0ec7":25013,"8847e99b":25014,"fe8f9b56":25015,"4fcdf99c":25016,"b78fea45":25017,"c6c04266":25018,"3f0c676e":25019,"09ccb576":25020,"ac233bc6":25021,"c4f4a0a8":25022,"2923325e":25023,"78cb7b35":25024,"134ba19f":25025,"0c6c0557":25026,"2e4cbcbe":25027,"fbc66e6a":25028,"0e4acc72":25029,"74a25dc9":25030,"da11fc0c":25031,"9513ff0b":25032,"d197654a":25033,"17637afb":25034,"f46a8c7a":25035,"5d03e703":25036,"9c00574c":25037,"acb3d94e":25038,"fde86c86":25039,"4ad41e04":25040,"97246d11":25041,"d10e89a0":25042,"a0f8874d":25043,"fbc3e2d6":25044,"aaa8b799":25045,"9a31ea51":25046,"21033dfb":25047,"8f919e87":25048,"b46ba2a5":25049,"6c5a4949":25050,"b92c0de0":25051,"2c6d7b53":25052,"f4b224b1":25053,"425eada4":25054,"655661db":25055,"85d41d55":25056,"ab9a1d95":25057,"ca0571c5":25058,"580036c9":25059,"eee3bb79":25060,"3deaa889":25061,"16fd0be6":25062,"a58f2353":25063,"58f15325":25064,"2b861f67":25065,"345cc1b6":25066,"4cb2f9dd":25067,"335980bd":25068,"a35d1ffe":25069,"446f765e":25070,"44a5f8f5":25071,"b70d28fd":25072,"312f5023":25073,"8a749678":25074,"b94d05ff":25075,"5fef3afc":25076,"4b9d6882":25077,"71acdfa9":25078,"997cb92d":25079,"c667f85b":25080,"4f5e0858":25081,"2ca30f24":25082,"c664b07d":25083,"8d86ff40":25084,"c444ed67":25085,"8f3131d7":25086,"efb10e8c":25087,"4e18aa8d":25088,"8fc7ce25":25089,"6cb9b261":25090,"1962faf0":25091,"601c79d9":25092,"2d828863":25093,"e4cbdc2e":25094,"075db0a1":25095,"0324ecc0":25096,"ba61dd77":25097,"372197ff":25098,"1c6bb516":25099,"32adeb98":25100,"af2425d0":25101,"29f33585":25102,"faf1f1dd":25103,"14cb466c":25104,"f625c8dd":25105,"74b546c8":25106,"af948f98":25107,"a13406ab":25108,"4c0c2bba":25109,"b6b9af93":25110,"4ab7663d":25111,"5d13fa00":25112,"6ea2fa76":25113,"bdc5f2d9":25114,"1f3161db":25115,"0872b209":25116,"53638e43":25117,"447e0b03":25118,"d4113e58":25119,"ce65dd8d":25120,"b4e83dcc":25121,"32a303be":25122,"b006e573":25123,"4556f735":25124,"c99b1791":25125,"614666b3":25126,"a54057ee":25127,"24d9734c":25128,"69832c50":25129,"eff6a39c":25130,"250caf17":25131,"db94ca03":25132,"7fd123db":25133,"0c49d714":25134,"969ac410":25135,"6bad0518":25136,"8c5fb5a8":25137,"e0fe4469":25138,"9d3ac1e9":25139,"4abe3ea5":25140,"99361fea":25141,"feb046e7":25142,"814a25de":25143,"06837e0d":25144,"fad92851":25145,"1366c6e8":25146,"6f34be7c":25147,"6d244fa8":25148,"79c9de42":25149,"2a416e84":25150,"5924c94b":25151,"18be6004":25152,"6d8faa07":25153,"6f83ca9e":25154,"583119e5":25155,"32114f70":25156,"4c9c7149":25157,"020756fc":25158,"e3054631":25159,"15ab14a7":25160,"2c4fa40a":25161,"916275a4":25162,"b802e6a2":25163,"25cff370":25164,"76d7ddd4":25165,"51d0bb02":25166,"8b442084":25167,"2a50e6dd":25168,"bb361424":25169,"f59ce9f2":25170,"90d9eafb":25171,"1996e131":25172,"af8c315f":25173,"c922a2d3":25174,"757facf3":25175,"4f12852e":25176,"443076c1":25177,"9971567e":25178,"c739d16b":25179,"d27d4eab":25180,"ed9ac037":25181,"0ef85df2":25182,"9b80c82e":25183,"afff2897":25184,"39982b0c":25185,"e0f861f2":25186,"85c99674":25187,"33a955dd":25188,"80e0034c":25189,"1573598e":25191,"c0eb1e49":25192,"91fc6c28":25193,"f8964cb3":25194,"7459035e":25195,"c6c4fd44":25196,"73c82263":25197,"05878c06":25198,"ef723078":25199,"ffaeb700":25200,"ef2fa63a":25201,"db3d316b":25203,"4b47ce69":25204,"07a6412f":25205,"97d2c902":25206,"998cea22":25207,"463a4145":25209,"a0391fd0":25210,"4a623957":25211,"271a168e":25212,"30fad3df":25213,"3908a1d8":25214,"f7c5a9e8":25215,"dfca13e6":25216,"4c5fa4a2":25217,"eea663e4":25218,"0ba408b5":25219,"c7d13b7e":25220,"b52245c7":25221,"953b21e0":25222,"f716a337":25223,"85d7c497":25225,"8d7e601a":25226,"a9dfcc65":25227,"8d914461":25228,"8bed833c":25229,"8de36b79":25230,"923660b8":25231,"14d03229":25232,"643c774e":25233,"1a3dc564":25234,"aae7b870":25235,"9e0035f2":25236,"900c75f4":25237,"703326cd":25238,"0c0e3a41":25239,"ae00baa8":25240,"2aa6dbcb":25241,"f12733c6":25242,"343fea46":25243,"38ab3e57":25244,"1416033c":25245,"607e3d61":25246,"b69ec3ac":25247,"b49348f3":25248,"4852ddd1":25249,"5e2a42d2":25250,"c4ccb153":25251,"9140886e":25252,"00bfdfb4":25253,"2ffb058d":25254,"893e4fee":25255,"549a8748":25256,"1ceaf54e":25257,"d5521b9f":25258,"7fb39aea":25260,"418a73a5":25261,"568b81d8":25262,"8260155b":25263,"4384a85f":25264,"d9638a01":25265,"aa8671ae":25266,"bbf8fdc7":25267,"10e6954f":25268,"89e8038b":25269,"4dfd472e":25270,"e1119354":25271,"b12e59d7":25272,"a8d9aa85":25273,"d313bd27":25274,"ce073149":25275,"c91c2cf9":25276,"f8d28b19":25277,"1b067e24":25278,"07f64693":25279,"4d8b01a6":25280,"b10e667f":25281,"807e3145":25282,"1cb4b3d6":25283,"652dd325":25284,"2babeac1":25285,"07f24fae":25286,"f046c759":25287,"86ff3a7d":25288,"0af8ea84":25289,"67b11bad":25290,"9d1cc9c8":25291,"cc3e2267":25292,"8e4392f7":25293,"7092c984":25294,"7c38161c":25295,"8bea2497":25296,"73d4a3d6":25297,"f9c9081d":25298,"d40698fd":25299,"f98c215f":25300,"563f3ccd":25301,"afd0eb59":25302,"580f91a4":25303,"b4e3d53b":25304,"bd99dd39":25305,"8e0fae85":25306,"43275f10":25307,"ac8b36b5":25308,"557c9536":25309,"ba7fd54d":25310,"929db05d":25311,"d2460f85":25312,"7770c080":25313,"cefcd6b4":25314,"6bf1a8b3":25315,"de604899":25316,"d89bba97":25317,"338f61b0":25318,"5c0c26bf":25319,"a0a7b27e":25320,"f614f532":25321,"0ceb7f8b":25322,"8161fd11":25323,"dcfe231e":25324,"5114f6f9":25325,"8cf56d8b":25326,"5d770393":25327,"842e9a28":25328,"26f67ad5":25329,"82770e1c":25330,"204ea9ee":25332,"0e62554a":25333,"e92d21ac":25334,"80253ad8":25335,"3711742a":25336,"134831f0":25337,"6752e82e":25338,"ae1c5f83":25339,"f82c7e46":25340,"e7eba181":25341,"46474cc7":25342,"4db183bb":25343,"fac8deae":25344,"424728b2":25345,"722f61a8":25346,"9518c922":25347,"bdc4225a":25348,"bb055353":25349,"ab85af25":25350,"0fd7a8dc":25351,"8204a7e1":25352,"e393df63":25353,"07813ebb":25354,"6d4a4f40":25355,"9ef08693":25356,"6496cb61":25357,"e3103d92":25358,"7babd30d":25359,"bf568cd0":25360,"bfb91ade":25361,"e22be2cc":25362,"0ce00bf5":25363,"c7508054":25364,"b48b7da3":25365,"888b8768":25366,"c901e651":25367,"dda74342":25368,"5fa09071":25369,"50e1f157":25370,"559ae83a":25371,"fe639283":25372,"6decd031":25373,"3ac8ab44":25375,"1663b9d7":25376,"7f7e7b55":25377,"169b2562":25378,"54ed2d43":25379,"7adce05d":25380,"17c44882":25381,"a938f841":25382,"ec510585":25383,"5da669c2":25384,"9478e3b0":25385,"391fdba5":25386,"e4fce6f9":25387,"687c98b7":25388,"6ae617a9":25389,"87c65dca":25390,"ad7cfce8":25391,"e24257c7":25392,"1514a3ef":25393,"dcc64ba2":25394,"e4f376a0":25395,"69a34177":25396,"bf596bad":25397,"2f1ce74d":25398,"9a7559d2":25399,"8a90af61":25400,"1315a67f":25401,"a1a90927":25402,"6361bae8":25403,"bc2b689c":25404,"d4590ded":25405,"4ca442ca":25406,"56cdf2a6":25407,"763bdc12":25408,"a85d730b":25409,"a895b6ea":25410,"9bf53f8f":25411,"4dfabdeb":25412,"2ff1bd7f":25413,"8c15970b":25414,"2b066d81":25415,"231f3a1a":25416,"bb558685":25417,"ed6416ab":25418,"9fd80dd0":25419,"b2590f3a":25420,"53f4a64e":25421,"d0e3a9da":25422,"de56873b":25423,"6efff89a":25424,"1caff66d":25425,"24c863f0":25426,"fd3c20a5":25427,"6295badb":25428,"e980b778":25429,"35a696f6":25430,"84169d47":25431,"06674332":25432,"7b317f65":25433,"f4bd98b9":25434,"154a9e49":25435,"ba9a2eca":25436,"13cfddfc":25437,"5a68a0c3":25438,"162c4059":25439,"c71883db":25440,"a9147b86":25441,"80d20c3f":25442,"d1b85e69":25443,"fe67f9cf":25444,"d3de4bff":25445,"cd81d3a2":25446,"95f046b7":25447,"762d324a":25448,"58fe4123":25449,"31d745f0":25450,"802e4896":25451,"64d3ce87":25452,"f4a72cee":25453,"51ae8e6e":25454,"ef4c90ae":25455,"8160fb57":25456,"190328f2":25457,"450c2724":25458,"ea80c9d4":25459,"640c4f70":25460,"3b63388e":25461,"f0927975":25462,"5110c6d7":25463,"7e241725":25464,"2d735362":25465,"98d900a5":25466,"5009389d":25467,"ac2acdab":25468,"d5bc08f4":25469,"a0061df3":25470,"4e6743a0":25471,"779f5b67":25472,"30cb213e":25473,"e993e348":25474,"ad208652":25475,"3b024392":25476,"e1835059":25477,"57cb31df":25478,"ce6adbc7":25479,"98caaeb9":25480,"600835d7":25481,"b79417a2":25482,"fc594ae3":25483,"cb36da4c":25484,"0609d65f":25485,"f2cecfe0":25486,"7874cc20":25487,"20000d69":25490,"b568188d":25491,"7aa30df9":25492,"b1ec120c":25493,"0f6344bd":25494,"f695472e":25495,"9d6f63f4":25496,"5456a641":25497,"2da16669":25498,"7b3eb380":25499,"3aaa5349":25500,"c1f344e6":25501,"d6b520ea":25503,"bab6cca9":25504,"22f21f54":25505,"f27ea714":25506,"ee0e8f76":25507,"269fe7f9":25508,"4a1f9968":25509,"e955baa7":25510,"672a42db":25511,"b2837905":25512,"240214ee":25513,"996f76a1":25514,"a05569ea":25515,"3e1b2966":25516,"c7f125db":25517,"dd82ba1a":25518,"5cf50019":25519,"2685af47":25520,"eb84aff7":25522,"8de97f0a":25523,"9fb23d71":25524,"640a244a":25525,"5206eece":25526,"c1cac008":25527,"68f77a72":25528,"0477c810":25529,"f047dc4a":25530,"053ff5f1":25532,"e231e567":25533,"9b5f584d":25534,"dd7e1bfc":25535,"b120471f":25536,"d4df3dd8":25537,"f028e19f":25538,"ba37e40d":25539,"def3b493":25540,"02ace20d":25541,"b5107de4":25542,"edd8eb1f":25543,"7f312ac2":25544,"55162a10":25545,"d604fc16":25546,"e3fd933d":25547,"86279ad2":25548,"3041714d":25549,"2e23e954":25550,"2389b95b":25551,"573e3b2c":25552,"4875478a":25553,"62ed5c7b":25554,"f07b2c33":25555,"bdc12792":25556,"c3b6f338":25557,"de1dd869":25558,"449f1668":25559,"ea555cbe":25560,"5bd368a7":25561,"a7d8a855":25562,"3d6e15ec":25563,"249c5e7f":25564,"e8a4688f":25565,"09072dfa":25566,"3ef01b05":25567,"ced0f5fe":25568,"af5ad371":25569,"5313e3f2":25570,"181e9b3c":25571,"c2b8c830":25572,"4bf090f8":25573,"6d636fdd":25574,"57be4689":25575,"62fc6fb0":25576,"383beb6f":25577,"cf375d96":25578,"06fd5a73":25579,"a30ccec6":25580,"9e3e5fda":25581,"b95462b0":25582,"23e94380":25583,"b1df9842":25584,"4c079aea":25585,"6d6c3aef":25586,"fd6d1637":25587,"6a59c8cd":25588,"1112c2aa":25589,"831f642c":25590,"175927f9":25591,"4db9b5bb":25592,"fdf3e11d":25593,"7b5ebb58":25594,"fe2da6fd":25595,"4eec9aa3":25596,"8ec169b4":25597,"863aad85":25598,"f64b6e30":25599,"102ff474":25600,"ce1d2a8f":25601,"977761bb":25602,"40e232da":25603,"95a7ab6e":25604,"0e836151":25605,"05db16e4":25606,"8a9c13ad":25607,"0985208f":25608,"f1d28f66":25609,"a755528d":25610,"40aa9162":25611,"27123aaa":25612,"1b516b4f":25613,"8d2411d0":25614,"f50658e7":25615,"a02e0a38":25616,"66c0ec23":25617,"1796a4e9":25618,"d8aec74f":25619,"790c1683":25620,"c6a4badd":25621,"4d94b891":25622,"50651b80":25623,"418162f3":25624,"50d73e68":25625,"c805c577":25626,"dce34e6b":25627,"4f4c39e1":25629,"beb75b89":25630,"b8a59dc8":25631,"fcb66c29":25632,"914bfaa1":25633,"e8421184":25634,"657d7997":25635,"9c9bb547":25636,"13aff1d1":25637,"455cec3b":25638,"87b05d0f":25639,"40fb6cda":25640,"72462a0b":25641,"9f3784c5":25642,"4ac36347":25643,"706718a3":25644,"f2f6f150":25645,"16b9acfd":25646,"06d53420":25647,"08e00bf2":25648,"b0ddf567":25649,"437ee899":25650,"d34ba476":25651,"08795657":25652,"3dbaeb23":25653,"5f59502a":25654,"165ced51":25655,"bd329a1f":25656,"9814be9d":25657,"94e0ee49":25658,"c7e9105c":25659,"8b3f29f2":25660,"26f877a2":25661,"afb4f115":25662,"d5c953a8":25663,"27467f2c":25664,"80d0ebc6":25665,"afd67d99":25666,"eb945476":25667,"24e23a4b":25668,"89b12333":25669,"d0b93c7a":25670,"eae71494":25671,"480c8451":25672,"e0abf3fd":25673,"c8d9ac13":25674,"a4303a49":25675,"e7d0509b":25676,"2984c8fa":25677,"81d77c87":25678,"7b13dd05":25679,"bab0da59":25680,"8dd53ebf":25681,"3e0e9324":25682,"d566f76e":25683,"3a440aa4":25684,"8e27b122":25685,"7f3ccf00":25686,"c0ea6a5c":25687,"a4fd2c74":25688,"e582556d":25689,"d768631e":25690,"d1634986":25691,"83d50fa5":25692,"46c50e81":25693,"e68a67c1":25694,"ec3543c5":25695,"51d13aa8":25696,"fcfda3e2":25697,"aca92185":25698,"b058a421":25699,"91edb4ad":25700,"505cdf38":25701,"87ef7cc9":25702,"1df983b2":25703,"850b765c":25705,"7d9ba185":25706,"91aa5cfa":25707,"8e130a39":25708,"018e68d1":25709,"17e0c6e4":25710,"78f40965":25711,"d555031c":25712,"146149f5":25713,"412b40b4":25714,"68c75002":25715,"00a1ff4b":25716,"d71ca484":25717,"1ef5ddff":25718,"9cdaa826":25719,"d42d0f49":25720,"8adfb6d4":25721,"90c98146":25722,"c8fac5c5":25723,"7d36a348":25724,"d7123a62":25725,"ec83c93f":25726,"692b17fb":25727,"6b67e378":25728,"d52b8bfe":25729,"59b22a26":25730,"cba271fd":25731,"9d058787":25732,"578c579b":25733,"1745ab2e":25734,"74b2b9d5":25735,"bbd38ecc":25736,"5cf49ac4":25737,"2202d0f8":25738,"b902cef4":25739,"486249f1":25740,"1c28c203":25741,"9f1ba00d":25742,"b94ca442":25743,"cfbb75ca":25744,"cef54b2a":25745,"5dd78965":25746,"1bac2a3b":25747,"8821210d":25748,"8029e33b":25749,"4a0fb5b6":25750,"88d9b60a":25751,"657953f9":25752,"98301e93":25753,"42dcff6f":25754,"a26a29bf":25755,"11792c08":25756,"92affb0e":25757,"24883d09":25758,"7d9ba000":25759,"6f3db14c":25760,"d7f63b34":25761,"3e8ca24c":25762,"c50b5dab":25763,"ad0341f8":25764,"08c2d2db":25765,"288fd220":25766,"422dae87":25767,"0aed1bef":25768,"1bd46dc0":25769,"012bc12a":25770,"ff05ae97":25771,"4b508133":25772,"6d4b5644":25773,"b86e8cb6":25774,"ba08c6e4":25775,"ab602556":25776,"38ccd4c7":25777,"daea33d2":25778,"0756114c":25779,"64634ae6":25780,"e1053b7a":25781,"a7342384":25782,"ea59a632":25783,"850e5704":25784,"949d76bf":25785,"f803cccc":25786,"44249eeb":25787,"943cfb5d":25788,"af6542bc":25789,"f7636154":25790,"b155b09c":25791,"4569dce1":25792,"0330d5e5":25793,"e8c03916":25794,"4537d1a0":25795,"9f444d94":25796,"d0288f9c":25797,"b49db893":25798,"6b4ae3f4":25799,"78d829d7":25800,"a1da8274":25801,"20d27020":25802,"a0cc8fd3":25803,"441648b4":25804,"05519956":25805,"8d56b682":25806,"755cf5df":25807,"3a05efbb":25808,"ef243663":25809,"f10714f7":25810,"ed8aafa1":25811,"c6aa9088":25812,"4ebab234":25814,"d02215a2":25815,"c5cb5924":25816,"37bbd749":25817,"3304fd1d":25818,"e1c1d8b7":25819,"be58cfa0":25820,"a448f578":25821,"1e1ebcfa":25822,"331f7810":25823,"3f950074":25824,"ef6c38de":25825,"5aa432d1":25826,"d04b1c10":25827,"f98e199b":25828,"067330a1":25829,"3c8a1909":25830,"7a6bdb69":25831,"e588901b":25832,"5e152a8f":25833,"0eb0aaa9":25834,"179016e2":25835,"fb4aed84":25836,"5903b338":25837,"5f1ff813":25838,"25099a0e":25839,"66df700f":25840,"80be2ff1":25841,"46c5671d":25842,"c031010f":25843,"cc3a7bbd":25844,"eb4dbf2d":25845,"f62f2168":25846,"9343f2cd":25847,"20efd004":25848,"fc1e9648":25849,"7bae2bd3":25850,"5aeb7637":25852,"5599e897":25853,"1b47f306":25854,"90d472ce":25855,"04876882":25856,"6fffa412":25857,"25d435b3":25858,"794a8963":25859,"efcaa879":25860,"d9da4168":25861,"74c2e4a8":25862,"b68f5369":25863,"5a430aa2":25864,"55556c8c":25867,"1bbcd60a":25868,"1fbf80af":25869,"f2fcd072":25870,"069b4a6c":25871,"e3b329f9":25872,"a25e9b83":25873,"994fca60":25874,"0a360c68":25875,"cc2f32bf":25876,"de6979eb":25877,"74ea0a9c":25878,"f740620b":25879,"a5072b51":25880,"18ede4c4":25881,"608d5112":25882,"9e92abaa":25883,"6ca888f1":25884,"86b4f764":25885,"835b1370":25886,"4e463b5b":25887,"2bc0f6fd":25888,"54db3fe0":25889,"a368cf73":25890,"781d79a1":25891,"caca7f18":25892,"88e3690e":25893,"9be73227":25894,"444c8325":25895,"ac0c4991":25896,"6d71fe18":25897,"196c9090":25898,"ec65278f":25899,"84e14ea9":25900,"1a4aab78":25901,"7c1eedde":25902,"a2145056":25903,"a3e29212":25904,"a4974f5f":25905,"7b6b3c2c":25906,"a3d3c3d9":25907,"e117797b":25908,"be34575c":25909,"db0db72c":25910,"23b43f3d":25911,"9206af0c":25912,"d7899321":25913,"3a423788":25914,"816209c8":25915,"f15031ff":25916,"b69de4e8":25917,"348b0fea":25918,"60e6e449":25919,"1c1e61d4":25920,"bf6f1428":25921,"bc7ad642":25922,"bec9b455":25923,"f59a898a":25924,"77f5df8f":25925,"099f5868":25926,"3fa2a2cf":25927,"bc9437bb":25928,"bdd60822":25929,"e45debb6":25930,"9e31d1cd":25931,"f4f3f9b4":25932,"5e52dafc":25933,"35890aef":25934,"3d3e9445":25935,"baa245b4":25936,"f127d62e":25937,"2881554b":25938,"d627f6a5":25939,"d943440a":25940,"18a71d4a":25941,"1db191b9":25942,"9e73909d":25943,"6730f68b":25944,"021c19f7":25945,"e032c7c7":25946,"d749f2d3":25947,"2b4b2e2b":25948,"ff243730":25949,"d440b205":25950,"66bd2c41":25951,"0c86eb98":25952,"b051c330":25953,"2a9a4fd2":25954,"0ba0d706":25955,"4a606a51":25956,"13f9513f":25957,"487bf5e7":25958,"3c897792":25959,"9a1db257":25960,"00f109e8":25961,"3c7dde68":25962,"5af73d5b":25963,"e67deaf6":25964,"d23affdc":25965,"740a612e":25966,"62e67a71":25967,"f1a70a5c":25968,"fb29236a":25969,"c48435da":25970,"7eff10e6":25971,"f95a9b46":25972,"7a8c3bfb":25973,"f61422db":25974,"3b6c3e3e":25975,"138b9dcb":25976,"95f76f25":25977,"b90b409d":25978,"e2e19587":25979,"96854b0d":25980,"fcde9c7d":25981,"7a56d118":25982,"91da8dac":25983,"ada1c17f":25984,"e02995b3":25985,"94ee4461":25986,"3f0464f2":25987,"f7676362":25988,"0cfe731b":25989,"34bc5c46":25990,"1448e724":25991,"6ea2d610":25992,"ebe1bc36":25993,"5b3d7db6":25995,"7a06e026":25996,"8997d325":25997,"54e62f43":25998,"6258f072":25999,"dc2c8263":26000,"445e0b5e":26001,"aa256584":26002,"81cd3589":26004,"4e10e851":26005,"72c326c4":26006,"e3f56bc6":26007,"e2b3a81a":26008,"63846d13":26009,"facf41a1":26010,"a4378807":26011,"fd34d2c5":26012,"5f958bea":26013,"82302cb9":26014,"8bec43f0":26015,"24074cbc":26016,"e0dfa6d2":26017,"e192003b":26018,"2a883f38":26019,"63e6757c":26020,"9a7b4a0c":26021,"e975cc6d":26022,"38245ae0":26023,"671924a6":26024,"26dcc0cf":26025,"ab4a59e3":26026,"ca060353":26027,"80600b69":26028,"93fcddc1":26029,"2d79c6a1":26030,"0ad27d8c":26031,"995c223c":26032,"346afedd":26033,"6d1e8411":26034,"c6d09975":26036,"789d66b9":26037,"a741a500":26038,"43a9a171":26039,"153259a1":26040,"515abd7a":26041,"414101bc":26042,"0cb0a822":26043,"b9fc3115":26044,"16c78858":26045,"c3f2cb1d":26046,"94ce518d":26047,"ba6682af":26048,"b088bdb8":26049,"ff631bd4":26051,"a07542f9":26052,"10d62641":26053,"47b47a35":26054,"28c5c2c2":26055,"5bb9120c":26056,"2891a503":26057,"865f2e7c":26058,"76af6b24":26059,"37dad959":26060,"10b9a7d2":26061,"9892f534":26062,"5c523134":26063,"eb383782":26064,"509294a1":26065,"87d10e77":26066,"d318587e":26067,"c5aa191f":26068,"b565da84":26069,"db5bc58d":26070,"503460db":26071,"defa6be0":26072,"b6b3deb3":26073,"9eb5820f":26074,"b9c94985":26075,"c2dd199e":26077,"1c7cd640":26078,"17940a98":26079,"729fab10":26080,"ab6c40f6":26081,"bcec08d7":26082,"81c7ec6a":26083,"5a08355f":26084,"7624b4e4":26085,"313decb4":26086,"793bbbcc":26087,"f34d669a":26088,"df12df48":26089,"f1b9c788":26090,"79c940e6":26091,"bd663b13":26092,"aa4f8c3b":26093,"73b11eb0":26094,"5918f986":26095,"7fb8c75f":26097,"1e4c85c8":26098,"26059c92":26099,"82330d15":26100,"f1702e17":26101,"56db851f":26102,"d5b963ba":26103,"65c9cbeb":26104,"68862d93":26105,"4b7f08c2":26106,"f8107900":26107,"26f95f80":26108,"36b7d7e0":26109,"2eb14ffd":26110,"56c63586":26111,"f2eb0826":26112,"48709b9d":26113,"18049f3c":26114,"937cbb46":26115,"f09fe5b5":26116,"914c80f5":26117,"217845dc":26118,"b72b2127":26119,"62594db1":26120,"bbedbd91":26121,"bfe4594f":26122,"6130e1e3":26123,"760ddc26":26124,"b3dee9c3":26125,"f0231818":26126,"40e93e41":26127,"6fd41dc9":26128,"267546bd":26129,"a254d7fd":26130,"ca4a624d":26131,"889422bd":26132,"10bd360b":26133,"dbd41af9":26134,"37aef30c":26135,"d782ffb3":26136,"b77ec254":26137,"55a21e61":26138,"ba6a964f":26139,"3867c691":26140,"f9250be8":26141,"3432991f":26142,"356db8dc":26143,"080481d3":26144,"974cfb7f":26145,"edad7c5e":26147,"aae7a9e8":26148,"6d7f2595":26149,"2f6de205":26150,"7c115e07":26151,"76d7c5d5":26152,"add00cb0":26153,"a8d3d479":26154,"0ca53b72":26155,"1213841d":26156,"a26cb530":26157,"c3bd9fe4":26158,"e55cc110":26159,"5714b2cb":26160,"9fc79a98":26161,"6765ef13":26162,"ae44c03b":26163,"9f5d694a":26164,"71749b45":26165,"af71eb2c":26166,"4c89c07e":26167,"fd9bbad3":26168,"905cf5fe":26169,"21037d8f":26170,"869944e5":26171,"5ecef8b7":26172,"9a9c2c38":26173,"f6acca51":26174,"2668d7e6":26175,"0a3ba1b3":26176,"a8bd66f8":26177,"238a4e90":26178,"cb545ea9":26179,"f35d5b65":26180,"d44b1175":26181,"06db0285":26182,"92e0feea":26183,"620df716":26184,"57b48b5c":26185,"ee0c2731":26186,"5ff0a8a3":26187,"dd62d6cd":26188,"bd8a1d10":26189,"60228fe2":26190,"0d5f2b85":26191,"ab0eeb11":26192,"8be95ae1":26193,"c6a38f90":26194,"ceec78b8":26195,"539bc5a9":26196,"8f4aa515":26197,"e9ff32f0":26198,"5ee28108":26199,"ffc54575":26200,"416bd1bd":26201,"5ce2e033":26202,"3e8adf5a":26203,"3c37ceba":26204,"74052d7a":26205,"46b79629":26206,"3ead4ba3":26207,"ba20f369":26208,"b29e4b6f":26209,"8c23c6db":26211,"d2c8ea0d":26212,"61bd8b1a":26213,"0e2e8036":26214,"82ab310c":26215,"5d6fc1a0":26216,"e65db4f8":26217,"a9a7a7d1":26218,"67e942d3":26219,"cde93f73":26220,"dab42905":26221,"ce023c31":26222,"012d0861":26223,"3bb0554f":26224,"4a1ca15c":26225,"7d3a74ed":26226,"fb1b3561":26227,"20d9362c":26228,"6d015873":26229,"02b85390":26230,"4b497c01":26231,"b53b1745":26232,"60b7b8ee":26233,"b36639d0":26234,"e9733cbb":26235,"85f12c72":26236,"00fd47ef":26237,"104866ea":26238,"f6277d94":26239,"939ae2b5":26240,"02688bcf":26241,"701363ee":26242,"e728f63d":26243,"3d7f5944":26244,"dcf01b24":26245,"c371c52a":26246,"43a58fdc":26247,"53ed81f4":26248,"ff4b940d":26249,"6ea7ccff":26250,"dc278f72":26251,"e9a544b3":26252,"9d3f6b18":26253,"8bdde4bb":26254,"c7630826":26255,"a9de38c6":26256,"23521de2":26257,"ada2f579":26258,"31fe6a61":26259,"d3bed9dd":26260,"0d499ec9":26261,"b9b8f78f":26262,"18dfe4fe":26263,"d4dca44b":26264,"e53820ba":26265,"99e8b5f0":26266,"340f428e":26267,"2535e890":26268,"bd8b9a1f":26269,"38da09c9":26270,"7c29f1c5":26271,"813194b2":26272,"85ec06e5":26273,"10fe122d":26274,"8a07bb48":26275,"8cd63dc0":26276,"055b672b":26277,"e1a290d9":26278,"3bcff78b":26279,"b6c58ed2":26280,"83d3def2":26281,"db86843d":26282,"13ede5a6":26283,"45f1d9ce":26284,"a3fbdfab":26285,"e5e85dba":26286,"b792d6b9":26287,"b37d64d7":26288,"947b3fe8":26289,"a14c4dc0":26290,"87a5f266":26291,"4298d146":26292,"906efedd":26293,"9e3c0c12":26294,"26f352a3":26295,"3eb6daff":26296,"cfcba8c1":26297,"bb3cbcee":26298,"756f6df6":26299,"fe4c7e60":26300,"f5e31d0a":26301,"09cd5c68":26302,"cca9c4f1":26303,"5cdbbc0e":26304,"fde33bff":26305,"f17fd52e":26306,"c366aee0":26308,"bc8afddc":26309,"b68fb65e":26310,"a199ba14":26311,"ea32cada":26312,"0d2cf4ee":26313,"0b425a58":26314,"e7210b11":26315,"81ac5390":26316,"3ecb66dd":26317,"e442ba68":26318,"80af7fc0":26319,"30406b2b":26320,"4edc8a00":26321,"9904a23c":26322,"446ad4eb":26324,"716317a1":26325,"b6841fe3":26326,"a3778422":26327,"55f9b94e":26328,"c0baaf8d":26329,"867f046e":26330,"e171fe22":26331,"2473ee4b":26332,"f94d9ecb":26333,"44e39d64":26334,"25f2edce":26335,"91d33e95":26336,"2d73834f":26337,"ad9ebcc8":26338,"c2083974":26339,"f4334f34":26340,"68275a1a":26341,"d77826ef":26342,"d31f0136":26343,"88d37d7f":26344,"1f7e5493":26345,"65afcbef":26346,"b9e7d071":26347,"d9094a15":26348,"a2fb1638":26349,"cf09ac2e":26350,"6fa70e60":26351,"457cc3c5":26352,"589c82d7":26353,"c69ed0c3":26354,"d6ca1918":26355,"fe98bc8d":26356,"8a54d777":26357,"425656e7":26358,"419ef3c7":26359,"e5d40299":26360,"ad015416":26361,"5b3f667c":26362,"a4613d3b":26363,"d60be816":26364,"7499671f":26365,"f24e227e":26366,"f285d892":26367,"df328642":26368,"8dd60522":26369,"f23bb239":26370,"b0b8ac78":26371,"9535e893":26372,"ed53156b":26373,"e62103a7":26374,"698c87c8":26375,"8f99f1da":26376,"e65206a5":26377,"84ac4b9d":26378,"693ecacb":26379,"55c7c1b6":26380,"c4db3877":26381,"3ca2ef78":26382,"cd998a11":26383,"64dc7be5":26384,"ea11d228":26385,"aab750ef":26386,"8e1c3d18":26387,"05bb3f5d":26388,"1c0c017c":26389,"fedfd151":26390,"9387446a":26391,"5f786e82":26392,"2890fabc":26393,"9de6afe3":26394,"2e68c578":26395,"2e6d98e8":26396,"c8a2457c":26398,"8d6b6320":26400,"68e5726b":26401,"277b8a60":26402,"c0c6fc7a":26403,"bf9af91e":26404,"5492df08":26405,"2c8ab682":26406,"7afa937b":26407,"890cd609":26408,"3a1d358f":26409,"c512fd86":26410,"5eca95d5":26411,"48f1ef58":26412,"9aeaa315":26413,"60530f4d":26414,"720f3c5e":26415,"7967cfd1":26416,"472ca25f":26417,"732ea641":26418,"8226db6d":26419,"17477f7f":26420,"1f9e8b50":26421,"ac6c2d4b":26422,"a902a735":26423,"799a0af0":26424,"5b45efc6":26425,"cf89d088":26426,"b0f21ee6":26427,"de7da19c":26428,"0e1b5216":26429,"e345d905":26430,"525710a5":26431,"45f90590":26432,"cf1ec096":26433,"0d48f51b":26434,"f89dcd89":26435,"16117ed9":26436,"1f1f8640":26437,"1f15e76d":26438,"46e802c1":26439,"cd2c4550":26441,"93977de3":26442,"fac38abc":26443,"37771f48":26444,"a040fdea":26445,"3f219154":26446,"a6a4eeeb":26447,"ccde74b2":26448,"5b5dd587":26449,"7b497242":26450,"41bade92":26451,"0ee5759f":26452,"06686eff":26453,"520455ed":26454,"299de028":26455,"0e9b609e":26456,"7489599a":26459,"d2c5c32d":26460,"8019bcc2":26461,"af5e3aa3":26462,"03b3e25a":26463,"e656e77f":26464,"215f4bba":26465,"bca5f210":26466,"9c1f3518":26467,"3a677763":26468,"339e9f34":26469,"968a70fd":26470,"ed003cd3":26471,"ff912e92":26472,"7db3948b":26473,"c1647221":26474,"1cb2e8f6":26476,"9f868931":26477,"4046bebf":26478,"9f492d6b":26479,"1a379e86":26480,"34b9de61":26481,"54bbeaed":26482,"55af8981":26483,"4df469c1":26484,"46271c61":26485,"1ef5215f":26486,"759e9fb8":26487,"33235f50":26488,"23c4ae29":26489,"6746d917":26490,"75cb3646":26491,"b3d65bd2":26492,"fb212cbb":26493,"ec6a2523":26494,"6aa8ecd9":26496,"ee891385":26497,"dca6ffdc":26498,"391d64b2":26499,"6222fc98":26500,"25f426f6":26501,"8803aeae":26502,"d1340716":26503,"d607809b":26504,"7bbfce97":26505,"6efab6c0":26506,"34fe4954":26507,"afc53a45":26508,"53ac2ae6":26509,"1abd09d0":26510,"b9497878":26511,"f8ea1c75":26512,"ecf31450":26513,"ce3c372f":26514,"d6ba1295":26515,"4b69cc1c":26516,"f92fd795":26518,"9d2ac3e7":26519,"234d3c4e":26520,"b5a60fa5":26521,"5a7deec0":26522,"e52f179e":26523,"564f1939":26524,"6f50cce8":26525,"ce411d5b":26526,"e211796d":26527,"5f249627":26528,"26336f9f":26529,"cf5ea301":26530,"907285f3":26531,"f3095565":26532,"26dfbbb6":26533,"887dc2ce":26534,"803a85dc":26535,"acb452ba":26536,"2ba148f1":26538,"058e1db4":26539,"941255df":26540,"1e3eb96c":26541,"6d655ef2":26542,"eaa623d0":26543,"0d300ef0":26544,"253432e7":26545,"bae0904a":26546,"7ecb4abb":26547,"6367b0c7":26548,"d56af8ad":26549,"4f7bd705":26550,"6e9c428c":26551,"5c2d3a56":26552,"910d2706":26553,"05e30aa7":26554,"7b267f59":26555,"b2c32059":26556,"0c7e436f":26557,"6401ba8b":26558,"3150f1b9":26559,"ce2a8a97":26560,"9392f506":26561,"acfb0e4e":26562,"d3e4d174":26563,"28a78cba":26564,"2e67a0c2":26565,"f6216be6":26566,"4116962e":26567,"ec2c9095":26568,"923a3a5f":26569,"03f5ecee":26570,"49f8cfbe":26571,"36c17491":26572,"6c97d018":26573,"72d9acf0":26574,"76d8596a":26575,"54853a75":26576,"7be7f03c":26577,"7ed596d3":26578,"ae59e0ff":26579,"3375db5f":26580,"729af459":26581,"d3fb630b":26582,"388d202e":26583,"eec7712a":26584,"c3ec40db":26586,"85de8949":26587,"7e12f571":26588,"d6556e3f":26589,"e3d9984e":26590,"6b2bc63d":26591,"9372b109":26592,"1be39189":26593,"784496a8":26594,"7b9126b0":26595,"24b8b3d3":26596,"b8eef3fe":26597,"44d261e3":26598,"781a8361":26599,"f975da99":26600,"c52ab2a5":26601,"b8d0b1e0":26602,"334d9a42":26603,"0c8ed217":26604,"13019ca9":26605,"3acac049":26606,"d6cc4b4f":26607,"a2c7b2b5":26608,"767c1070":26609,"93dc1821":26610,"3a50e3d7":26611,"0471f892":26612,"2db0e81b":26613,"6f9ba383":26614,"1a6e519d":26615,"8bfa6528":26616,"51a47d56":26617,"dc3aaed8":26618,"002f5065":26619,"5bb12364":26620,"e4ac89ba":26621,"33c18359":26622,"3c600c81":26623,"0dd70ce6":26624,"57c3554e":26625,"8a1a24d5":26626,"d3a1a33d":26627,"80f4ae93":26629,"b64870a4":26630,"424f2797":26631,"98322cc1":26632,"334bf476":26633,"9c905e32":26634,"f887955d":26635,"7bea7827":26636,"d1d398f5":26637,"633ab21d":26638,"436cf2b0":26639,"4bbf48a5":26640,"1657aa78":26641,"7c319535":26642,"df0629fa":26643,"9ba2c154":26644,"f6f2c6ce":26645,"c763c1e7":26646,"da51ec77":26647,"de497459":26648,"37e8198b":26649,"cef63989":26650,"b1d176f1":26651,"446b622e":26652,"02fa8bc7":26653,"4662d217":26654,"7104bc35":26655,"5c23fbdf":26656,"b966c62c":26657,"9c7498d7":26658,"56b7ea22":26659,"b38ccc5b":26660,"a57eec7a":26661,"28627cb9":26662,"4d41efbd":26663,"ec3d1d30":26664,"e3ecb470":26665,"73770f57":26666,"1408b82b":26667,"6506b662":26668,"4b250a7c":26669,"8a7c6ad7":26670,"470139d9":26671,"e4742f52":26672,"8ed5199a":26673,"76dc82f4":26674,"32d3fa0d":26675,"611388d2":26676,"540cc558":26677,"d48757a7":26678,"973cd71d":26679,"da9b453f":26680,"34b25da0":26681,"342c21b5":26682,"3ece69b6":26683,"e8717741":26684,"8da591c8":26685,"47d37336":26686,"dd032c77":26688,"ae6469d9":26689,"de7696b4":26690,"5bbd0792":26691,"b635634b":26692,"77e9f6c9":26693,"cb187f7c":26694,"16a651f9":26695,"45417d0b":26696,"6dd8fbee":26697,"5e639ad4":26698,"8d009112":26699,"a7e583d4":26700,"4899e083":26701,"8691c329":26702,"5b14fe7e":26703,"e813c713":26704,"c3863ae7":26705,"e74d6c5a":26706,"05814503":26707,"6d8ca681":26708,"390728b4":26709,"0ccbde05":26710,"0f248d59":26711,"9867fbac":26712,"d0b5c3a3":26713,"7aaaa22b":26714,"005696b9":26715,"f9acf9bf":26716,"a4c1a6d2":26717,"a1feb964":26718,"60d529fe":26719,"c8f7296e":26720,"eb1e7ab5":26721,"63673a03":26722,"fcb37710":26723,"bc23e486":26724,"66998ed1":26725,"81f914c2":26726,"f0ea1b13":26727,"9749010e":26728,"90ad51f9":26729,"013e22dd":26730,"353c0e9e":26731,"da0072c4":26732,"4edee2ba":26733,"9778ae04":26734,"f870ff70":26736,"f5ee2c37":26737,"c145d766":26738,"6bfb3423":26739,"4d179b50":26740,"33a0a208":26741,"31121e29":26742,"8878e5af":26743,"9bb107c9":26744,"14ed23d0":26745,"90f9f779":26746,"a2c476c0":26747,"48be23a5":26748,"8b09aae0":26749,"2e77a43f":26750,"7aefd6b3":26751,"27913e17":26752,"5c88a61e":26754,"14f15fe3":26755,"9986a623":26756,"3f6638da":26757,"a064e739":26758,"e6973976":26759,"e95942ae":26760,"8e8577cd":26761,"25cadd92":26762,"8d1d3d82":26763,"d1e7cdca":26764,"96c121ee":26765,"af24e242":26766,"4296d70c":26767,"e2482576":26768,"6a75bb19":26769,"f3db28dd":26770,"b630b5d0":26771,"415f7a02":26772,"2ec469d1":26773,"33274fdf":26774,"682c0f32":26775,"5e735c08":26776,"1f8bfbf6":26777,"dd469c5f":26778,"55d40d17":26779,"22f8fb52":26780,"ed93b61c":26781,"47cc45c7":26782,"7c3ae9ff":26783,"031b1101":26784,"f149965e":26785,"a7ca5124":26786,"0320764e":26787,"a572523d":26788,"8bfb9add":26789,"5425af71":26790,"90e9cfc7":26791,"86002c65":26792,"4aee6097":26793,"e6b92d59":26794,"b6ba63fc":26795,"393053cd":26796,"85296fd4":26797,"c720f753":26798,"a2e61bb6":26799,"ab9e414c":26800,"cb09cfe3":26801,"6775f032":26802,"ea822521":26803,"644b6b21":26804,"f89c1790":26805,"843d8199":26806,"9787d420":26807,"b064347b":26808,"3d53c0e1":26810,"47072c2c":26811,"bc8ac54b":26812,"ee48c7c6":26813,"32edb1b8":26814,"cf699a66":26815,"7e364e04":26816,"5f1141ba":26817,"a7d22313":26818,"38411ff5":26819,"56a96f9d":26820,"4196cbe2":26821,"413532f8":26822,"a308c7de":26823,"c2759e2f":26824,"4f8c89bb":26825,"e5c36936":26826,"5b17cda3":26827,"23b9d3b7":26828,"ce7c8019":26829,"f6f25480":26830,"459cd71d":26831,"02c27769":26832,"7a0c4734":26833,"8bb861d2":26834,"78f0f79c":26835,"d473f619":26836,"5337a972":26837,"e1d50aee":26838,"5e2d6f5f":26839,"bc37ff62":26840,"0e4071be":26841,"29b982d4":26842,"fd1e290a":26843,"71747ac6":26844,"01a4200e":26845,"f0b58307":26846,"79a3a9a7":26847,"ba280001":26848,"f61e0998":26849,"64511ae6":26850,"2e1d0f96":26851,"9d416385":26853,"beb5f3ab":26854,"313ac70a":26855,"a8d69351":26856,"69ad7e50":26857,"13900eba":26858,"834aaf70":26859,"9819b762":26860,"5fcf1449":26861,"9eb3f018":26862,"221c524c":26863,"b95f9e5b":26864,"07f42d5b":26865,"7116c040":26866,"b1a05923":26867,"3f26f8bf":26868,"2e31b060":26869,"1b71d568":26870,"e6e1898a":26871,"0ba8c1e0":26872,"bc5beb68":26873,"acacf4b7":26875,"f80fff9e":26876,"40d7e5ef":26877,"448352df":26878,"d2973a5c":26879,"353c679b":26880,"24d7898e":26881,"ede4dea8":26882,"c2ad2d68":26883,"87a6211d":26884,"476d4946":26885,"4abe87e0":26886,"3089ab73":26887,"4fc1fb40":26888,"1a8e5fb0":26889,"0758cae1":26890,"6b4ddc32":26891,"698f2eb0":26892,"274ba06c":26893,"e26c934a":26894,"c6467971":26895,"23f9a966":26896,"b09d977b":26897,"cc2f1165":26898,"7bfa6610":26899,"9a1cc51f":26900,"eb74efdf":26901,"1657aba1":26902,"83dedb5d":26903,"ab57b313":26904,"ce400802":26905,"9f665ffc":26906,"0a2865c0":26907,"043bb45a":26908,"9d581dfc":26909,"8a9cdfc6":26910,"0370c1bc":26911,"4df7db97":26912,"560240a8":26913,"5104d137":26914,"f419a51c":26915,"0753f3d7":26916,"95e220f7":26917,"a15aff25":26918,"26e1db40":26919,"05fc8d0c":26920,"d65f9b05":26921,"3925a247":26922,"1259a5b6":26923,"ad5a78d3":26924,"1961d66e":26925,"c61239db":26926,"27a8a46c":26927,"35083eba":26928,"686d4815":26929,"6d7a93d5":26930,"8e19ea25":26931,"5022d146":26932,"55d68b30":26933,"e40ae97d":26934,"d3986982":26935,"4f44b5fc":26936,"916b1fa1":26937,"1ec3b963":26938,"8347a3df":26939,"3f290786":26940,"7766d5df":26941,"206e1769":26942,"404e3ddd":26943,"6f709f18":26944,"a5d472d1":26945,"5437b32c":26946,"b1bec15b":26947,"bd735b2e":26948,"0595d6e9":26949,"e5b24a89":26950,"e68f0997":26951,"b5bb1830":26952,"ccd537a7":26953,"f16efa1d":26954,"fd1aea07":26955,"886193b3":26956,"6be8a99c":26957,"2b65ef78":26958,"65f0b2db":26959,"b989b100":26960,"9a6d72c3":26961,"f9b3c6d4":26962,"b6c664dd":26963,"1f862ad0":26964,"25c2ea89":26965,"280cb757":26966,"dbee333e":26967,"7d52fad6":26968,"6ae404de":26969,"426dc9c4":26970,"70bb8198":26971,"912bf295":26972,"ecdc7a69":26973,"e03b1290":26974,"0f57dcf7":26975,"efcaaf09":26976,"1ea08ff3":26977,"7d8450de":26978,"21eff167":26979,"986ac817":26980,"c07f467a":26981,"04c3c726":26982,"05ac43d9":26983,"0ed118a9":26984,"98ef8e03":26985,"706037a8":26986,"ee357f0f":26987,"5ed6cd1e":26988,"9a9aef46":26989,"33ef85bf":26990,"deb1669c":26991,"0cad0095":26992,"fbb237cc":26993,"b7b6ae0c":26994,"dea3b187":26995,"6525b454":26996,"18de9c71":26997,"13c61bbd":26998,"02026ae2":26999,"1627f69c":27000,"f5cfc27d":27001,"454ec23e":27002,"cf4d86cc":27003,"56e6f0a4":27004,"4b5fe138":27005,"a258fb87":27006,"859d00ef":27007,"b9956f19":27008,"1faaedd7":27009,"b10b0926":27010,"c6b37fd9":27011,"9071cc9a":27012,"539fc23f":27013,"294ba2c4":27014,"ac0e6aa5":27015,"6462bad3":27016,"60a2c781":27017,"28b57b2e":27018,"89c1a315":27019,"34ad7ddd":27020,"507c48ac":27021,"c9c32fc0":27022,"1c82f6f2":27023,"b11a60b2":27024,"4780362d":27025,"66d6e24f":27026,"a5160e81":27027,"f83e302f":27028,"1a7bc0c1":27029,"3f1d4ec9":27030,"ac4e9146":27031,"e70d1938":27032,"95591a8c":27033,"c2c7bac5":27034,"9da53928":27036,"2ba48d4b":27037,"656e3714":27038,"d73429bc":27039,"29df975b":27040,"3521b8a4":27041,"db58618a":27042,"b251ad6c":27043,"1146d890":27044,"e95e1fa1":27045,"6df0e01a":27046,"07efca02":27047,"41f5a89e":27048,"d38bdb0a":27049,"9f2e7fb2":27050,"7e4378e6":27051,"a0733df3":27052,"38c5dd1a":27053,"e26681c4":27054,"5f0083fc":27055,"9be37b44":27056,"4d17996b":27057,"8edd2b76":27058,"2abef5a2":27059,"a7dba046":27060,"66ef6ca2":27061,"dc8852e2":27062,"8fe35b0b":27063,"f9901f01":27064,"27f51a77":27065,"e81be4e4":27066,"9e0b48c0":27067,"ce78104b":27068,"8abb70c9":27069,"6b3999b1":27070,"3862486a":27071,"4726ba69":27072,"ad0e5e46":27073,"0ad86284":27074,"3b822f82":27075,"3b015801":27076,"13aed6fa":27077,"5d7820d5":27078,"2997f37c":27079,"2619184f":27080,"ab37b19e":27081,"5f26bb95":27082,"cad60dea":27083,"3c9b30e1":27084,"f73b0d9f":27085,"ed7ae7b2":27086,"64e10210":27087,"6700ed5b":27088,"9ac02ef6":27089,"8260111a":27090,"2e3e2580":27091,"b0a3e448":27092,"0bb4e410":27093,"51ccd77d":27094,"85d98b1d":27095,"124b8e9d":27096,"d0300fbf":27097,"f86adc04":27098,"dc1943db":27099,"8d076fc1":27100,"d39a7f7a":27101,"1b8c83c0":27102,"c576a45c":27103,"1501c408":27104,"f4e3f246":27105,"81e86ec6":27106,"7dc2dbd8":27107,"b71c0dae":27108,"b79a3709":27109,"0bad08b5":27110,"a6d9a875":27111,"5e8458e8":27112,"0508453a":27113,"bc87238a":27114,"a4e39578":27115,"de3e33df":27116,"73aaaf6d":27117,"91a3dfca":27118,"4da8d3d4":27120,"f7b99ec6":27121,"037fc72d":27122,"54c510e1":27123,"2a3adfc8":27124,"86fb73a7":27125,"5b798f44":27126,"ae32a938":27127,"ee520adb":27128,"04db39d6":27129,"a732aa4c":27130,"aef460aa":27131,"f801a64e":27132,"a15a5e70":27133,"453733f6":27134,"4def4a4d":27135,"d672e60d":27136,"b41da7d3":27137,"930d366e":27138,"eab2845e":27139,"123b07c2":27140,"baaa09e3":27141,"a5e43bf2":27142,"0dae20d5":27143,"dbd17175":27144,"581eb985":27145,"05704043":27146,"55d58a05":27147,"90e92742":27148,"19f6e157":27149,"24c3c680":27150,"8b42f6b7":27151,"1265699f":27152,"cae0a15a":27153,"e39283ea":27154,"a3b09d71":27155,"2028d22b":27156,"b28c95c9":27157,"d403e7f4":27158,"1a890d5e":27159,"4061afd9":27160,"ccaa22cd":27161,"9948cc15":27162,"d66ccdf3":27163,"c9fee8e7":27164,"f5af0b1e":27165,"825648ea":27166,"2e90a807":27167,"18a20295":27168,"cef7ef8f":27169,"9b25736b":27170,"2e40b08f":27171,"f0844b8b":27172,"f02c4626":27173,"0d16c311":27174,"9c8d5a62":27175,"5cf67842":27176,"5c705245":27177,"cbefd810":27178,"28e2904d":27179,"80ce5e4f":27180,"84a0c4d4":27181,"4b8bdbbd":27182,"803f12e4":27183,"4aa59428":27184,"d1f76752":27185,"8a8ee4f4":27186,"fd0b49b5":27187,"45d2315a":27188,"79372c3d":27189,"8ffcb7f5":27190,"44514f41":27191,"4703f85f":27192,"e188d7b5":27193,"c7fdf2c6":27194,"044c22a2":27195,"d2159052":27196,"a305aae3":27197,"75873aab":27198,"420aa05e":27199,"fb9d36e3":27200,"99c1cbd3":27201,"0f6e1e75":27202,"57b7e22f":27203,"9f670f25":27204,"bfbfb428":27205,"c7fa1482":27206,"f35080a5":27207,"81e0ed31":27208,"8ce57cf3":27209,"ace21ccd":27210,"9b4bdf3b":27211,"571aeb5a":27212,"6bb4ce65":27213,"7f297b89":27214,"1219f9ad":27215,"2a9b3440":27216,"49b566bd":27217,"7f31679e":27218,"7be1b57f":27219,"ccfd77dd":27220,"4e2f5251":27221,"ea8c36b1":27222,"54485bb0":27223,"c44b68b1":27224,"ba2b7803":27225,"16c0cae5":27226,"70ef05a4":27227,"787c330a":27228,"f7856d13":27229,"086176b0":27230,"f8cb6d3c":27231,"3151ac41":27232,"7bb18e4e":27233,"5e3067bd":27234,"4bc9f313":27235,"c5a370e6":27236,"af412b7e":27237,"5fbefc95":27238,"59dbe89a":27239,"704848f1":27241,"95d58eaa":27242,"e5c9d312":27243,"af9aee14":27244,"c19cf830":27245,"c41087c7":27246,"3cd60b52":27247,"7d88adcb":27248,"b50fff9c":27249,"06e09112":27250,"a6c5530c":27251,"834619ba":27252,"b446a23b":27253,"d55bb25e":27254,"17ebd32a":27255,"40ce16fc":27256,"e6ba35da":27257,"c3bd77b8":27258,"68867a7b":27259,"4f9e767a":27260,"6ee6dece":27261,"b2237691":27262,"bdeb735e":27263,"bbc4135c":27264,"e7021805":27265,"eb3b02ef":27266,"b92484f7":27267,"46034a3c":27268,"9a25a109":27269,"242704e6":27270,"04a19063":27271,"42e52237":27272,"c78a1a72":27273,"2b6246e8":27274,"5f7232ac":27275,"f9469efb":27276,"a4d709f2":27277,"689017a5":27278,"3f526653":27279,"16703d85":27280,"1fd98df7":27281,"6cb0665b":27282,"39e5e93a":27283,"015f4257":27284,"d82a8ac9":27285,"0a8b29ee":27286,"b09d0a9e":27287,"1f274759":27290,"b45f7c2c":27291,"8382a929":27292,"55a73afd":27293,"4f510fb2":27294,"15a37251":27295,"2be697d4":27297,"9b59f6a8":27298,"a87b0ae5":27299,"ff180525":27300,"98a6d8f4":27301,"7af34323":27302,"45b6480c":27303,"828d36a4":27304,"1572376d":27305,"9b883692":27306,"835dc7b6":27307,"7ca465e6":27308,"a7b7b2c2":27309,"5f65f28d":27310,"99b39768":27311,"a6632e78":27312,"3683f2d9":27313,"e089c3aa":27314,"0c41eead":27315,"1c32f2cd":27316,"78f08ca3":27317,"7e352606":27318,"2aa96409":27319,"6c0ef064":27320,"3b2c3dd8":27321,"2daf2615":27322,"7e132ba4":27323,"89f5bbaf":27324,"4355f262":27325,"3e556a6e":27326,"4e09ed7d":27327,"0ff000b7":27328,"2f42640d":27329,"f6130454":27330,"fc8f772e":27331,"5ae28828":27332,"8d9ab98c":27333,"ae9b89d6":27334,"6d7bab85":27335,"3b89affc":27336,"edd2bb72":27337,"3a1bc5d2":27338,"56420fe3":27339,"c1e8c064":27340,"b0745fb5":27341,"0ed01f58":27342,"ab262d36":27343,"b491a161":27344,"07228eaa":27345,"277d54e9":27346,"2181fa71":27347,"74be14d9":27348,"68dd4eb9":27349,"7360cc01":27350,"ac378733":27351,"49b311ff":27352,"ad2d1a78":27353,"091ed42b":27354,"87a44573":27355,"d7413e9c":27356,"cafb0c2e":27357,"ce93776b":27358,"dbe70416":27359,"d4fa4a7b":27360,"5db4d70e":27361,"1a787fee":27362,"b9dbb0bd":27363,"c55eff92":27364,"7b9696af":27365,"2f791d9b":27366,"0dc49c76":27367,"a2d6d5a0":27368,"189f2775":27369,"5b57d89b":27370,"174be350":27371,"db4ea6d0":27372,"5f59838a":27373,"275aca59":27374,"23ec8f93":27375,"3d8e4f5e":27376,"6aa34fb2":27377,"aac4642d":27378,"04770fe8":27379,"6313286a":27380,"60e76a43":27381,"7ad791b9":27382,"028e4966":27383,"fef35ab0":27384,"e67b987d":27385,"c96b854c":27386,"7fbcdb26":27387,"c26825b3":27388,"88e17eb3":27389,"6a2913c3":27390,"5a601866":27391,"e822c780":27392,"05b2c668":27393,"24c795ec":27394,"fb413e0c":27395,"fc7adb8c":27396,"a69445ab":27397,"5428f3d6":27398,"7acddd5d":27399,"c6208e7a":27400,"8f9817a9":27401,"4080437c":27402,"d44660b5":27403,"89bf0d46":27404,"37974ea4":27405,"564d0812":27406,"d61275c4":27407,"5509b694":27408,"dbe43e15":27409,"663794fe":27410,"1a2c858a":27411,"22e7b50a":27412,"39d69fc5":27413,"820a0b32":27414,"6d0e775d":27415,"6a8bae0a":27416,"39e306c5":27417,"c9a5a9e6":27418,"bb2ff6e7":27419,"2fefefb7":27420,"48b32bdc":27421,"d8874878":27422,"26ec0041":27423,"6c3d9b46":27424,"d8fa9fbe":27425,"90eac62c":27426,"77d57a4d":27427,"e09dd148":27428,"33daad99":27429,"3852ccf2":27430,"72644e6e":27431,"f87cd6bd":27432,"76bf5c2a":27433,"d68d0b7c":27434,"6057e65c":27435,"4535a247":27436,"bd537c06":27437,"db93ad37":27438,"1855ed20":27439,"c246cb4a":27441,"e23f1c7f":27442,"4a90db83":27443,"cd654a18":27444,"b981d9f9":27446,"141b1a6d":27447,"92c09e47":27448,"cea4ace2":27449,"9588dc45":27450,"741973a8":27451,"3e634fae":27452,"3292a57d":27453,"c7d13407":27454,"ec35a4b0":27455,"26da55ca":27456,"b797e7cf":27457,"6b30c6f9":27458,"ae4747cd":27459,"2b22804b":27460,"a4e10654":27461,"781c63d1":27462,"3c5da043":27463,"9171e6d0":27464,"171d0ddc":27465,"881b6069":27466,"a89c2510":27467,"714c277d":27468,"19d7e85f":27469,"b92a78ba":27470,"7ed0ab96":27471,"ac0337be":27472,"ccf0754e":27473,"1510510f":27474,"49f55b7f":27475,"413b6113":27476,"7d5033cb":27477,"4e38f961":27478,"99fdc803":27479,"f5424e6d":27480,"d93ce946":27481,"b3e5edea":27482,"fbe9966b":27483,"a3df77aa":27484,"655cee8d":27485,"3be9326e":27486,"a1c3fbd4":27487,"2360128f":27488,"9c651b1a":27489,"09f9a957":27490,"1a0901f3":27491,"152aaf09":27492,"f2671d3f":27493,"0a23522f":27494,"0b505209":27495,"5732a880":27496,"0eae3b07":27497,"c48035df":27498,"0c1ed104":27499,"3882b18b":27500,"2b71891b":27501,"5eb16e75":27502,"0985d4f6":27503,"f10be068":27504,"6be9e04a":27505,"ac57282e":27506,"b424c792":27507,"aefaf3e0":27509,"8f367e78":27510,"ded9fa31":27511,"f2b7a1cb":27512,"0b105d23":27513,"5c34b660":27514,"1c02c0a9":27515,"fcd40ee6":27516,"abc1b31a":27517,"1bed511a":27518,"8815f3df":27519,"656f2c16":27520,"9fa6c250":27521,"b8cbce3b":27522,"2f341d6a":27523,"57a37b47":27524,"0f63589f":27525,"f3d17ccf":27526,"2eae8f58":27527,"a293f8c6":27528,"b77061d5":27529,"092a205f":27530,"0d7dfdaf":27531,"a5117e39":27532,"c18d5c3a":27533,"7a61801b":27534,"aca4f6d7":27535,"d3a3073a":27536,"0882b6b2":27537,"cd10da72":27538,"c9e6f769":27539,"4eb06e5b":27540,"05514ff0":27541,"356fe3e9":27542,"e0d86f67":27543,"c5725de7":27544,"1a9e67f7":27545,"d9a1f687":27546,"8fe060f1":27548,"92e1e1e2":27549,"bcbf575d":27550,"27c90e2b":27551,"6618dd63":27552,"4e90db09":27553,"a7a9c36c":27554,"1327dd9d":27555,"66b9f51e":27556,"f583959e":27557,"c78f449a":27558,"ba398141":27560,"ceb98a21":27561,"91525f8a":27562,"a74ea6b7":27563,"ff3ed1ec":27564,"23fd3909":27565,"a658387f":27566,"db283c78":27567,"bf2e08c5":27568,"36b4395d":27569,"eb1d2a10":27570,"958463de":27571,"b49c8c00":27572,"c30f9715":27573,"b5a2f981":27574,"d390cb3f":27575,"01d780b5":27576,"1362d14e":27577,"d8c9ecb1":27578,"443e82e9":27579,"a66a14a0":27580,"d753edae":27581,"0d6878f8":27582,"683d0748":27583,"f2cacbc0":27584,"58262e02":27585,"4b4e852a":27586,"0b884529":27587,"c4f200cd":27588,"f45c1305":27589,"5d976cfc":27590,"23c3b5cd":27591,"e55f59ed":27592,"71ea99d7":27593,"77ddf4cd":27594,"3949456a":27595,"3a1fc022":27596,"5deddc69":27597,"396c950f":27598,"aa9333c8":27599,"536fbcec":27600,"784cbeff":27601,"a62046e6":27602,"8043b0f9":27603,"a3630e9c":27604,"e5b6a411":27606,"daefdb6f":27607,"aaa98332":27608,"6b2b98f2":27609,"40fe0a76":27610,"646550f8":27612,"3c0463f9":27613,"1f5422aa":27614,"3cfdcbb8":27615,"57ff8b29":27616,"35f799fb":27617,"07382b75":27618,"4d0dda92":27619,"201457c2":27620,"b5a81e5e":27621,"1d5c4a16":27622,"aa32169d":27623,"321d3d17":27624,"a9193eef":27625,"026df8b7":27626,"925f47b3":27627,"c6090a82":27628,"07503d42":27629,"13b72784":27630,"c7f73ce1":27631,"b5aaa7ed":27632,"c03d9159":27633,"7bcf24a6":27634,"cf153939":27635,"e6823913":27636,"439677e1":27637,"e51a16d5":27638,"3ae35596":27639,"1517c6d7":27640,"9a179086":27641,"302bcdf5":27642,"e6e7d607":27643,"d1d22391":27644,"35ff426b":27645,"3e764aae":27646,"7954b02b":27647,"ebd588be":27648,"8ecfaf66":27649,"2f7789e6":27650,"24327a79":27651,"6be3ede5":27652,"e6b63099":27653,"28faeb6e":27654,"7af64b50":27655,"3aa0430e":27656,"781e4843":27657,"9c943b92":27659,"d53b5ba8":27660,"5be61ce4":27661,"c77cfc2c":27662,"dfd88cc3":27663,"026f9509":27664,"db880ace":27665,"625257a4":27666,"928ddc50":27667,"3f2d7111":27668,"c98c66e1":27669,"60d892d2":27670,"290725b6":27671,"f3e29915":27672,"c6c49bb9":27673,"79b61936":27674,"494638b6":27675,"ef5bb1d7":27676,"e6a4710c":27677,"552871ce":27678,"05acdd88":27679,"8cceeb34":27680,"a749d35d":27681,"0aae8fc6":27682,"d27e0897":27683,"8cd62788":27684,"2786740d":27685,"2b6bb6a5":27686,"fa9aec15":27687,"645c2037":27688,"84e98718":27689,"9fc280da":27691,"f10c7833":27692,"83c97e86":27693,"3003abef":27694,"192e30a1":27695,"dfa99bf0":27696,"f42361ca":27697,"ab828384":27698,"4e4e08fe":27699,"284986c3":27700,"c716c920":27701,"573563f5":27702,"916ce695":27703,"1f562a25":27704,"83692a96":27705,"0bf338cc":27706,"7b3ac6c9":27707,"7b88e66b":27708,"aa8d6bea":27709,"5d901483":27710,"88da828c":27711,"7bbd7eac":27713,"a3963fee":27714,"7b925b20":27715,"3e269c0b":27716,"e2e1423e":27717,"a00d2803":27718,"1d0f9c04":27719,"9ed1780f":27720,"64d08538":27721,"493d7289":27722,"ced6d07f":27723,"58462da5":27724,"4af9b478":27725,"edacc9aa":27726,"55ee7440":27727,"cb62aa1f":27728,"13729f36":27729,"d4ce6608":27730,"dd38b187":27731,"be23e663":27732,"da793ab9":27733,"5bd85010":27734,"3178ded9":27735,"a7479980":27736,"923ccf5b":27737,"566133bc":27738,"2bf3a103":27739,"e372a39d":27740,"711262a3":27741,"896525fb":27742,"38620b55":27743,"915f0322":27744,"e17bbebc":27745,"dbaceaed":27746,"541b06f7":27747,"3ebc9a22":27748,"ff3f76f2":27749,"80f95a17":27750,"399209bd":27751,"320694d0":27752,"5058c194":27753,"583dbea2":27754,"b207b40f":27755,"747b9d1c":27756,"5bc92e25":27757,"166a67ab":27758,"daace93d":27759,"ad1ce116":27761,"1a276f26":27762,"91c65a16":27763,"562e3590":27764,"a48d7218":27765,"3b151542":27766,"04eacaa7":27767,"29a0d3e7":27768,"c5345c41":27769,"e7fd3d23":27770,"ea50a39e":27771,"4d92ce8c":27772,"ae5d11ce":27773,"27dcb85e":27774,"58eee07b":27775,"5871edac":27777,"e1d7bda2":27778,"fcd4b0b8":27779,"027e47ba":27780,"edada677":27781,"0f766c19":27782,"2ba2e04e":27783,"56a06456":27784,"e16f6371":27785,"7ecadeb0":27786,"84b757a2":27787,"8b39f5fc":27788,"5131015f":27789,"d8a9cbe0":27790,"a67c49a5":27791,"3b9cb9d1":27792,"7331d856":27793,"3de89634":27794,"59b00b54":27795,"085eb121":27796,"e77f48b5":27797,"1d0ac184":27798,"0af8d2b6":27799,"43434aeb":27800,"2820bc1b":27801,"a5cd47bb":27802,"7f64fda5":27803,"274d3897":27804,"be720c8c":27805,"c1389d69":27806,"ba721f8f":27808,"332db0e6":27809,"bc3ab086":27810,"0ee448e2":27811,"5c98742d":27812,"c01fa6c6":27813,"2a0e7ca4":27814,"d27b9d6f":27815,"589fbb33":27816,"b0145fef":27817,"b3ac06aa":27818,"b06106cb":27819,"31f4f068":27820,"13ca736a":27822,"cc547030":27823,"cb4a7dde":27824,"10e2dbc3":27825,"5e8ba783":27826,"102bab7c":27827,"813b18c5":27828,"bbae4e3f":27829,"05d728ef":27830,"0806c08c":27831,"ffc7729c":27832,"e37869df":27833,"1fe1a6f1":27834,"5a602bde":27835,"e00628c2":27836,"aad46cb7":27837,"3c765b15":27839,"3dbbeafb":27840,"a199938b":27841,"231b1054":27842,"c51663f5":27843,"4ab82bb7":27844,"a24bbfaa":27845,"baa61845":27846,"ec98050e":27847,"c0f76155":27848,"9fb2d65b":27849,"9198e53b":27850,"90a52f8a":27851,"e14884f1":27853,"eabed044":27854,"91b75040":27855,"3261fa5e":27856,"c57b6843":27857,"454f9e24":27858,"eb223b1b":27859,"9e91f68e":27860,"d78712ca":27861,"72b6b45c":27862,"c30830e9":27863,"6bcc7023":27864,"f28a8664":27865,"d8796493":27866,"a5c71243":27867,"71974d4b":27868,"4c3d4292":27869,"5652bdfc":27870,"b30cdc16":27871,"a4b762dd":27872,"0dccd3af":27873,"ce52962c":27874,"4d397f35":27875,"1c4c146e":27876,"0e3bac39":27877,"744c9ffd":27878,"5be296a8":27879,"bff64776":27880,"da4e0837":27881,"94812da3":27882,"dae01702":27883,"a5ab6745":27884,"baa3206c":27885,"22c3d511":27886,"3ca30379":27887,"86a40015":27888,"8625e9f6":27890,"1de9f271":27891,"7531bb60":27892,"d86da79f":27893,"ca127470":27894,"41abd9b7":27895,"4792f146":27896,"ff29d98b":27897,"4d42d7d5":27899,"5f64b10f":27900,"848e10f4":27901,"8b422919":27902,"ad526373":27903,"554905aa":27904,"e96dde2a":27905,"eeb0c560":27906,"5dd238cd":27907,"6a305faf":27908,"d70ae5bd":27909,"7736ce24":27910,"559120f4":27911,"efe595d2":27912,"06be2c54":27913,"c14ae9b9":27914,"771f8e5b":27915,"4c50bdb0":27916,"4ee81114":27917,"7a10ab5f":27918,"6d3d1c8b":27919,"6eb77a88":27920,"e3c9afd9":27921,"c2161f62":27922,"bb0ed3c0":27923,"52a3e9c0":27924,"b49d386e":27925,"a29a669e":27926,"93a8858e":27927,"5eefd0e3":27928,"1c976dc5":27929,"2208921a":27930,"c76138b5":27931,"0a49db93":27932,"6c67e0b3":27933,"0e4ba2cf":27934,"579baee7":27936,"fec9c486":27937,"f1f984ea":27938,"e5245eb8":27939,"131ef7fa":27940,"6f5ec340":27941,"0e4f202c":27942,"633630e8":27943,"bb65b2a6":27944,"8d1226d6":27945,"4e3c7796":27946,"e7e6abf6":27947,"ac0516b0":27948,"f0d5ddea":27949,"0ff38edc":27950,"29159a96":27951,"5e3f32d9":27952,"6c1e5da6":27953,"b02886bb":27954,"5f7c829a":27955,"ea0888d3":27956,"066ca04f":27957,"2a2ec099":27958,"bdd0ac24":27959,"1902c1cf":27960,"a91b825d":27961,"c7f2a2f9":27962,"e6d13b12":27963,"2adcb712":27964,"3ad36010":27965,"376f18c3":27966,"a1de9705":27967,"e355fa23":27968,"925d2d62":27969,"8e5d2d1c":27970,"fac7e6e1":27971,"80780bd2":27972,"89684c72":27973,"3b673b0b":27974,"ff694642":27975,"2c9be1d2":27976,"64d625a5":27977,"03865ffc":27978,"98ce857d":27979,"51e91268":27980,"7ad3463f":27981,"91e5dbdd":27982,"91c18588":27983,"225b22dc":27984,"6d939071":27985,"53af839a":27986,"b4dd671f":27987,"a1f17865":27988,"38ac6c1d":27989,"7a0f5297":27990,"b2f0a7a7":27991,"8ddb2429":27992,"4fc0307c":27993,"dd481ef5":27994,"5dbab6a0":27995,"1046bf45":27996,"02f5813f":27997,"be0031a5":27998,"3cb74ad3":27999,"51dc3e74":28000,"65ed2280":28001,"0179ea59":28002,"1c295b19":28004,"e41afd80":28005,"136953b2":28006,"798604dc":28007,"94c4d0bd":28008,"f06c09db":28009,"373e8287":28010,"99f23e16":28011,"34db2015":28012,"17ca042f":28013,"9536d1b2":28014,"8719ba47":28015,"81f8217e":28016,"1b4b956c":28017,"de2d82eb":28018,"47e03377":28019,"1632ea9f":28020,"eb4dfc2c":28021,"4280bc67":28022,"e0574372":28024,"09885edf":28025,"3ab7dfcb":28026,"edc1a82f":28027,"e46d8ad0":28028,"c2a455ee":28029,"39d030a2":28030,"bab7da21":28031,"077e84a4":28032,"94d878d5":28033,"09614029":28034,"7cbe2461":28035,"e06c85ba":28036,"48f7afb5":28038,"cf831a8f":28039,"4c7f3134":28040,"195de89c":28041,"6750d41e":28042,"756b8e79":28043,"b64d78d5":28044,"004cc6cd":28045,"01db1b38":28046,"8c68b1bc":28047,"5ae76383":28048,"15a7adf9":28049,"b17d3036":28050,"cd3eb691":28051,"212c97d4":28052,"8c7016b9":28054,"f6d7ffb7":28055,"a35a19ae":28056,"32722a70":28057,"9db62c04":28058,"144d9890":28059,"1c7bac7b":28060,"d91a0f29":28061,"3fd1c5a1":28062,"d199cd66":28063,"22ce2b32":28064,"ea460627":28065,"642b4a25":28066,"a0578c06":28067,"05877bb7":28068,"b5594d2b":28069,"081442a3":28070,"901dc060":28072,"49edea56":28073,"c83952b2":28074,"ba26a0cc":28075,"2eb1450b":28076,"fad80ef2":28077,"2247acb6":28078,"4210e401":28079,"6e838aee":28080,"cc4d962f":28081,"beb60dac":28082,"61810b76":28083,"728a25bf":28084,"efc90e55":28085,"b5865bd5":28086,"510ac020":28087,"f914fcc8":28088,"79aa9a1e":28089,"df522cf4":28090,"d8c289d6":28091,"3a792022":28092,"678d757e":28093,"b19b95ab":28094,"37d17759":28095,"2b0264d3":28096,"298ca0df":28097,"0396e5fa":28098,"677be446":28099,"ad53b3da":28100,"c230c96f":28102,"0612183e":28103,"cdf94e91":28104,"0e279f26":28105,"7bd81582":28106,"c32a676f":28107,"601baf10":28109,"9b1912d5":28110,"e21fb3ff":28111,"4c50804d":28112,"6efcb48e":28113,"76aad253":28114,"8b2b1d3a":28115,"c15b6227":28116,"dc145cd7":28117,"8e3f697b":28118,"10340d24":28119,"5dd6084e":28120,"98653b6e":28121,"eca9483b":28122,"92b7c77e":28123,"f52aafbc":28124,"73078bef":28125,"e1f385f3":28126,"136277f1":28127,"9748123c":28128,"47c6f8ce":28129,"e129fb07":28130,"32a0ed92":28131,"540d060d":28132,"49f19f43":28133,"e36c541f":28134,"89d422a2":28135,"d4eee673":28136,"7d47e90c":28137,"97c973dd":28138,"7d2496b1":28139,"9e03a6a2":28140,"4470793d":28141,"bc130f80":28142,"a0a191ef":28143,"aa303049":28144,"ad853d9f":28145,"3548c99b":28146,"6cba9b64":28147,"5819813d":28148,"5e8ffe16":28150,"55248b1a":28151,"02f8a6c7":28152,"68b80e48":28153,"dfd10d2d":28154,"097d9445":28155,"d0a5c9b5":28156,"0a2f80ef":28157,"505f746f":28158,"0e6899d7":28159,"8feb4ac2":28160,"cb080023":28161,"9542ec0f":28162,"a782e704":28163,"ee89fed7":28164,"302b791b":28165,"611dd718":28166,"550dc71b":28167,"bc9a3628":28168,"c63afd3e":28169,"f1afe620":28170,"1a23244e":28171,"7c1ebed5":28172,"690c81d3":28173,"0f08dca9":28174,"e464a3a1":28175,"a3cf2600":28176,"f6013e9a":28177,"9625a55c":28178,"65af8e10":28179,"dbb1d1e2":28180,"9b532b58":28181,"28fd42c2":28182,"05071c82":28183,"a8349945":28184,"e3c37952":28185,"a64d2f80":28186,"e7c2ebff":28187,"6fcc4f8c":28188,"1642f232":28189,"58eb6251":28190,"26d06191":28191,"b4ea90b8":28192,"c6ec2383":28193,"726fa632":28194,"0827fd75":28195,"2640a468":28196,"be73e867":28197,"4f2d1b44":28198,"c2a1d9fc":28200,"2d1f9e36":28201,"c38c0500":28202,"501d14b3":28203,"061fd0c0":28204,"c7b1b804":28205,"31844b55":28206,"92d4ea6b":28207,"11b79238":28208,"e6632e43":28209,"bafeae01":28210,"b8f22165":28211,"54a7c89c":28212,"9ab76124":28213,"15c2869b":28214,"fd8faaaa":28215,"da229c49":28216,"326837b7":28217,"d5d3b47b":28218,"61f1d638":28219,"8d250d59":28220,"6fd29443":28221,"da55c24f":28222,"c5c44843":28223,"b349c41c":28225,"0bfc3b81":28226,"2ea68578":28227,"2ddb7941":28228,"3ee9b1ea":28229,"5d803beb":28230,"7248ccea":28231,"08765b22":28232,"320eb437":28233,"2778854e":28234,"87f5ea80":28235,"d141b2f7":28236,"49f384ce":28237,"ef4cf365":28238,"ca485aad":28239,"3038ed1b":28240,"4404574e":28241,"858c35dd":28242,"1560d2e3":28243,"42462a2b":28244,"43f0bb4c":28245,"fc91e854":28246,"869c09c2":28247,"eb412f80":28248,"2004b29e":28249,"0f4384d0":28250,"b1b2571f":28251,"66763ec8":28252,"c7d8ed91":28253,"1237c65f":28254,"fb8c263f":28255,"00dd7cd1":28256,"af85d070":28257,"cf4a1401":28258,"9c20c9a6":28259,"d4838f3b":28260,"d984d465":28261,"75aeb47b":28262,"e17a1401":28263,"e71df54b":28264,"ab38fdbe":28265,"49f2e565":28266,"41efb7e7":28267,"51f6f742":28268,"c0dd5a66":28269,"9e1cb389":28270,"1207f6a2":28271,"454c07a9":28272,"78f4a952":28273,"86ae13a4":28274,"0c38eb55":28275,"25f32556":28276,"1459bdd4":28277,"ce1b9a87":28278,"acc65748":28279,"8f60076f":28280,"ca3f7cc7":28281,"ad76f42a":28282,"21a3f3ab":28283,"37b76094":28284,"6029319c":28285,"f0b96b53":28286,"ae12c504":28287,"c21aaadf":28288,"27ba5ca7":28289,"62fa373b":28290,"f2ce4f53":28291,"518a8689":28292,"3f9f30c1":28293,"1cfb4028":28294,"a3d23e8e":28295,"cc282a8b":28296,"9bbf3c34":28297,"65420f1b":28298,"4b449143":28300,"8770ecb9":28301,"5874d383":28302,"c3069f1d":28303,"9900ece4":28304,"00d86caa":28305,"b3b5789f":28306,"685c8cff":28307,"6f4f14ed":28308,"e79df8fb":28309,"78a109fd":28310,"82ebf892":28311,"80c3c101":28312,"0942701b":28313,"8515ee29":28314,"efc69859":28315,"a6b648ad":28316,"e3df6527":28317,"c38f8af4":28318,"e3fde748":28319,"f2ebe4ff":28320,"3927954b":28321,"c574a5d0":28322,"0a08c6a6":28323,"700fb363":28324,"24f63b9c":28325,"5b54354f":28326,"dfe9b7f5":28327,"3305eb3f":28328,"dd3b80ef":28329,"9326d344":28330,"5693ae26":28331,"be3f26ce":28332,"c69739b8":28333,"23c5c62e":28334,"0fea94c3":28335,"6955388f":28336,"f3d7822a":28337,"aa312a0c":28338,"427a00fd":28339,"3beae682":28340,"b204be34":28341,"7e485920":28342,"0cc94805":28343,"0db7f984":28344,"c1b27aab":28345,"1b3e3104":28346,"ce86bd3b":28347,"b4c00ef6":28348,"7ab68ae9":28349,"35bbca59":28350,"ec91e866":28351,"f9da753c":28352,"a41332a1":28353,"b01cad45":28354,"35bc0fd8":28355,"8970bd42":28356,"2101c760":28357,"dc140726":28358,"6c45f113":28359,"0f1a9fd8":28360,"aa7ca631":28361,"a64d9045":28362,"fcb37327":28363,"8683b83c":28364,"6eacb982":28365,"046d4d99":28367,"d0eadcf2":28368,"e4fc44ad":28369,"a82ce14c":28371,"187ca503":28372,"f6f4c55f":28373,"a0a7d718":28374,"30c67eb6":28375,"c9954129":28376,"7e9318e7":28377,"bfd56fd5":28378,"d39d5b60":28379,"cdccd910":28380,"03269978":28381,"c99db6d9":28382,"935a0188":28383,"cc1ef2c0":28384,"35fc7ccd":28385,"b94d8a27":28386,"1a8f724d":28387,"835bc54c":28388,"d42a03ea":28389,"e37a0273":28390,"a64188a5":28391,"c386b00f":28392,"e8c59f01":28393,"6a928d31":28394,"6a3a1267":28395,"3f38f917":28396,"fc5702bc":28397,"e05bc557":28398,"4508fe98":28399,"0b57c05c":28400,"e75d8214":28401,"4e51dd62":28402,"b30f7ba0":28403,"e252df88":28404,"00e7a0f0":28405,"314711ed":28406,"40e11e1d":28407,"22e991c2":28408,"37a5d33d":28409,"eb3943d2":28410,"aeb97a23":28411,"640ebc44":28412,"fc35b4c5":28413,"69a8df9f":28414,"40564cef":28415,"39d7f3ca":28416,"a0d293de":28417,"c11ab05c":28418,"2179182b":28419,"a5f59c60":28420,"d2cb03bb":28421,"edfffb00":28422,"8f1b59e8":28423,"b157e590":28424,"2b7ee3f9":28425,"9ab4043a":28426,"19a86f36":28427,"441c173f":28428,"67959a7d":28429,"8e97ba8b":28430,"a48d77c5":28431,"9a829c39":28432,"b7d9c18f":28433,"6b83417e":28434,"6985016a":28435,"999f2b8b":28436,"cf7b32f1":28437,"d87d3e5b":28438,"3441b983":28439,"7821a100":28440,"4fca43db":28441,"b740b4d8":28442,"a3f212b9":28443,"7d2c8b0e":28444,"90b8c34c":28445,"bbef199e":28446,"880bfc8a":28447,"e9452701":28448,"996f9699":28449,"4b92bef4":28450,"7ac7d78b":28451,"33c4cedb":28452,"e8e57d65":28454,"0d9af094":28455,"5331e3b2":28456,"f9ad261c":28457,"ff5831dd":28458,"719f96d5":28459,"4caf44da":28460,"3af93fae":28461,"4e0359b5":28462,"e19c00e7":28463,"77ecc170":28464,"a5804aef":28465,"aaee27e1":28466,"8cd92a4b":28467,"c0b33619":28468,"6dfab8b8":28469,"8d484dfc":28470,"36937aff":28471,"4c5ce99f":28472,"36e0b7a6":28473,"b3d25b0f":28474,"3761072b":28475,"d74f95b6":28476,"c1401e49":28477,"3b5192a7":28478,"5f570a0b":28479,"3993836a":28480,"09dff93a":28481,"9e5fe266":28482,"ce2405eb":28483,"b7f4d007":28484,"4614a9c9":28485,"8998efe1":28486,"f6533005":28487,"0ed89287":28488,"8ccb00c4":28489,"9323889f":28490,"05437fcb":28491,"490d5d26":28492,"eb8ed65c":28493,"bb6e4c1d":28494,"82a62561":28495,"71d0cd98":28496,"5c35e350":28497,"2c7cd159":28498,"3d113f51":28499,"2ac4224d":28500,"d0e035d3":28501,"0d15aeb9":28502,"142cf794":28503,"604631d6":28504,"f88fbcf6":28505,"4511544a":28506,"6f4f7b43":28507,"7f8c2d52":28508,"752a2860":28510,"c0de87fa":28511,"9b8b2628":28512,"dd33f531":28513,"6b0e304f":28514,"3b06e4e1":28515,"a8eacfa5":28516,"7c85edbb":28517,"79d965d4":28518,"913134a7":28519,"062a0d71":28520,"ecde17d3":28521,"1d174135":28522,"f8a88361":28523,"1c6e2bdc":28524,"94ed0b88":28525,"74efa86d":28526,"306a4e5b":28527,"5e817283":28528,"c4db11fd":28529,"775a5acd":28530,"1bde7a54":28531,"2cf255fc":28532,"0d8d4d44":28533,"3baee9b8":28534,"539a5211":28535,"babef681":28536,"37fad096":28537,"a9c09826":28538,"a6f4aa00":28539,"9b1508a6":28540,"4808755a":28541,"6d960220":28542,"aa178989":28543,"4d1af4df":28544,"8b2f7452":28545,"a3b8e189":28546,"a27f13c9":28547,"a7a2d064":28548,"1838fb13":28549,"10dd853f":28550,"a57fe914":28551,"6e2dddc1":28552,"3f2ee9dc":28553,"8b291bf5":28554,"b367aa36":28556,"fee1d5dc":28557,"e6a879bd":28558,"4589730e":28559,"6a6d4e8e":28560,"897bc5aa":28561,"ba3efcc6":28562,"b9b3f8ab":28563,"ba6c85ff":28564,"2ea6cff7":28565,"9ab1a153":28566,"6fe5cc62":28567,"f107be1e":28568,"270986b6":28569,"48f6da21":28570,"6c709649":28571,"7b487aee":28572,"13c12c47":28573,"21baccdd":28574,"358bfe88":28575,"2e95a7a3":28576,"3c367711":28577,"517bf19f":28578,"e7e3377f":28580,"a367f9cf":28581,"862ed816":28582,"18f81ea9":28583,"3081d5c5":28584,"14d296a2":28585,"78d92deb":28586,"34a8d6d9":28587,"57ba7e08":28588,"d8caee9c":28589,"8514adf7":28590,"90ec0430":28591,"157bddb2":28592,"a8ccb985":28593,"12ab244c":28594,"fd28dd42":28595,"3a23cefc":28596,"9d253077":28597,"93bab1de":28598,"297054ae":28599,"3757ef2e":28600,"922de9ce":28601,"7d3ebc67":28602,"33e8fe5b":28603,"97c234ae":28604,"800cd355":28605,"a775eeac":28606,"1cc9874c":28607,"a53159a5":28608,"afb3c4fb":28609,"8e28ef93":28610,"d0955780":28611,"f27903c3":28612,"3b25b92d":28613,"bd08524f":28614,"72fa8e36":28615,"7702f41f":28616,"81ece8d1":28617,"51743db2":28618,"c4d8a9dd":28619,"06210c54":28620,"c4c05806":28621,"8ae25fde":28622,"82f8a6b6":28623,"7e2dc66c":28624,"4925209f":28625,"db2affdb":28626,"551fedd6":28627,"c6fdc0f4":28628,"7d491af2":28629,"3024862f":28630,"4c90db8f":28631,"7c73c964":28632,"aa84f10b":28633,"ff89a86d":28634,"04571d98":28635,"016937f9":28636,"0269c384":28637,"ee0f02a3":28638,"5b64ba14":28639,"f0e9b62b":28640,"cf89387c":28641,"8bfac15d":28642,"6878ae01":28643,"2ef5b04a":28644,"090cc12f":28645,"c5068967":28646,"9f165a81":28647,"2e1b5377":28648,"623f6fd8":28649,"8389f247":28650,"fd676a50":28651,"5684a8fb":28652,"9fbbf93d":28653,"7f88d398":28654,"a9eaf6ef":28655,"830ae4b6":28656,"63bdf078":28657,"df328984":28658,"a03f0e8c":28659,"73e9c2d7":28660,"815d93ac":28661,"173bcec9":28662,"835c4ef5":28663,"07872e44":28664,"e48fccda":28665,"6e6edc15":28666,"91aec717":28667,"8dd1f9b0":28668,"73df4d28":28669,"f1e5d2c1":28670,"fa0c4b3f":28671,"c30a1bb4":28672,"d5dcfd3e":28673,"7eebbb39":28674,"3b6e26f4":28675,"ad581c6a":28677,"177bce23":28678,"9f7969bb":28679,"27430fee":28680,"046b958c":28681,"a6b716d5":28682,"945fd039":28683,"0b743f32":28684,"e616f823":28685,"b3617ffa":28686,"ef3a1b2a":28687,"c08693f7":28688,"7618de86":28689,"5ac32903":28690,"6e458959":28691,"df60ebb4":28692,"12cd0907":28693,"02e16ac3":28694,"b9e2b440":28695,"9a00cc08":28696,"9b216f45":28697,"5614a1a6":28698,"afe2c6db":28699,"eff0ea36":28700,"7e24babf":28701,"77df105a":28702,"9ae7aaef":28703,"fc30c051":28704,"6a9eae23":28705,"eb28af99":28706,"0853cc21":28707,"baeb2df2":28708,"514af34e":28709,"615c86ab":28710,"70165e53":28711,"59e127bd":28712,"5d7427ac":28713,"501402f0":28714,"6295f57d":28715,"a2ef76b6":28716,"2c6ff606":28717,"8413fe05":28718,"a05832a0":28719,"71404ec7":28720,"7b211763":28721,"05e3eb08":28722,"1e3db1af":28723,"b1641e55":28724,"4d1d74c9":28725,"e493fc93":28726,"db097909":28727,"d486e41a":28728,"b1f10f10":28729,"93e6e37a":28730,"4ef6b065":28731,"1f168b60":28732,"187a925a":28733,"927c85d0":28734,"91c49220":28735,"820adb6e":28736,"8aae0d10":28737,"d5a16d63":28738,"7d7f9e2e":28739,"38aaf8f0":28740,"b016dcf9":28742,"1688597f":28743,"d3830e2a":28744,"15b904f7":28745,"e732d10a":28746,"228553d8":28747,"38df7590":28748,"695ff692":28749,"2bc0ab48":28750,"162c085b":28751,"a72326ce":28753,"88a7d80f":28754,"44a12ac9":28755,"92190bdc":28756,"f207daf5":28757,"8a7ce284":28758,"00d3481e":28759,"7c8650f2":28760,"1327bf42":28761,"dc235ba6":28762,"ea70abd3":28763,"86bb397a":28764,"2ba34918":28765,"5f3c9d52":28766,"4cac1ea2":28767,"6d4e3f49":28768,"7c03897f":28769,"22e2894f":28770,"47483a59":28771,"f427cfcf":28772,"36bbcab6":28773,"ae062453":28774,"f6200e99":28775,"2f306093":28776,"d039d734":28777,"6ba3a21c":28778,"ad3aed01":28779,"ae49b2a5":28780,"ae148fbc":28781,"0252b2e5":28782,"a97a2fbe":28783,"1c9c03b1":28784,"7ec7ceff":28785,"b7613176":28786,"a6c7f4ad":28787,"ad8ce7c1":28788,"4d9997b4":28789,"677dc1fb":28790,"ae03ea38":28791,"0adad4cb":28792,"b5a92713":28793,"e8304d14":28794,"84fd27b7":28795,"7114fb22":28796,"8bf979b9":28797,"7e44d2e3":28798,"c4b5b1e2":28799,"da4e168a":28800,"3fd3504b":28801,"614775c1":28802,"75d890a1":28803,"36f44c52":28804,"97d06b99":28805,"a571acc9":28806,"d4c2fcbb":28807,"d9e5fad0":28808,"039579a0":28809,"b6835aa9":28810,"99efe0e5":28811,"3486c33f":28812,"392aab5f":28813,"e4a62eb5":28814,"62db1d6a":28815,"b0f53c94":28816,"707a3af5":28817,"d0e9bddb":28818,"27881a89":28819,"9b0e8635":28820,"14ec1967":28821,"c65c8244":28822,"7762987a":28823,"8619c2d4":28824,"523e533d":28825,"56afebc7":28826,"4f3da5ae":28827,"2e62befc":28828,"eea07f0a":28829,"2055c061":28830,"6afdbc73":28831,"ade259a3":28832,"b6d4afa4":28833,"3ef45924":28834,"397d54a2":28835,"e6a681e9":28836,"e9df715d":28837,"aba0b625":28838,"a712c5e0":28839,"ba01bd53":28840,"82b9d20d":28841,"6849706c":28842,"e77462de":28843,"b1f36c75":28844,"b2a8259d":28845,"89381b71":28846,"f104fd11":28847,"7ac5d1a6":28848,"76f13d7b":28849,"4535040e":28850,"34d4186a":28851,"28553bec":28852,"c18ce1d6":28853,"a8eb12d1":28854,"ca34b605":28855,"84c3d581":28856,"07710559":28857,"e2bd8c19":28858,"c73cc48c":28859,"86e196ec":28860,"4f733481":28861,"579a7d7b":28862,"170f66ca":28863,"894f7358":28864,"9b6298e0":28865,"7a892683":28866,"07f4bbff":28867,"b190cd32":28868,"4fd87edc":28869,"ae821e8d":28870,"1c621896":28871,"a7ab4cc5":28872,"0405d68f":28873,"2f524223":28874,"093fc323":28875,"0b114009":28876,"001b1dca":28877,"8ac2def1":28878,"cb1b5867":28879,"58832c0e":28880,"b57f6fbb":28881,"c0673438":28882,"8191b79a":28883,"ea1a08cd":28884,"ab079b77":28885,"b15b0c10":28886,"716892b7":28887,"945d7ca6":28888,"0259e147":28889,"4c6e9d6c":28890,"4959ad2e":28891,"88a2f70a":28892,"b5b71dbf":28893,"21ac6ab7":28894,"2dfaaef7":28895,"604c879e":28896,"b8fcebb8":28897,"1a8e7a7a":28898,"3ac0dac9":28899,"d581d72b":28900,"fe3cc581":28901,"1bab8190":28902,"92714b56":28903,"fadff7f1":28904,"1bd0a8f2":28905,"f08aae35":28906,"b59431c8":28907,"126496f9":28908,"7907099c":28909,"7d67ab11":28910,"fdb574b1":28911,"a3e865a6":28912,"f72cb4d3":28914,"f874159f":28915,"8cc3d730":28916,"7ba5b9ef":28917,"feb9c2e5":28918,"562e36f9":28919,"9ce47e09":28920,"6eb69c6b":28921,"f98fb91a":28922,"abcbad6a":28923,"a72d0464":28924,"580d9669":28925,"9ec47162":28926,"f0984bf4":28927,"70b0f00d":28929,"91ffe9c8":28930,"cb93aa7e":28931,"badbc9b5":28932,"135170dc":28933,"d53e4c34":28934,"303138f1":28935,"2b9aee94":28936,"815de952":28937,"6efe1188":28938,"6feb5394":28939,"7e7f27f7":28940,"e857d394":28941,"be8c219c":28942,"7c8e4172":28943,"4547ca4a":28944,"84dd5dad":28945,"cb0bdc85":28946,"929307a7":28947,"e1f1364b":28948,"d0ab39c5":28949,"ee138377":28950,"c280c3b3":28951,"d7fe254f":28952,"77fd31ac":28953,"5000acbf":28954,"3f37597a":28955,"151abf8e":28956,"0bdad5dc":28957,"7082cc57":28958,"da3b4f53":28959,"00795916":28960,"f203935b":28961,"a04936cf":28962,"cea57d57":28963,"fa264eb2":28964,"b8e2a237":28965,"4c69f1b0":28966,"a5d89e59":28967,"a53157cf":28968,"9573d9d3":28969,"abb27891":28970,"d2b12281":28971,"7db7c936":28972,"1cc17bf3":28973,"9fc0e65a":28974,"9db144de":28975,"4e1eb11d":28976,"0507ad2f":28977,"0ac00dc7":28978,"b58af8b9":28979,"c957356a":28980,"e446f1b8":28981,"e043fad7":28982,"c11984d2":28983,"099fe60a":28984,"82cb1867":28985,"eef92b5d":28986,"7cd2527f":28987,"c3b75561":28988,"9d034eb4":28989,"b96a546e":28990,"f8f4819f":28991,"8144380f":28992,"0e53635e":28993,"4804b358":28994,"85bfa8ca":28995,"c80f1d32":28996,"e8177dc2":28997,"53ddc732":28998,"344d4ee5":28999,"3fed7595":29000,"66940e5f":29001,"1ea3db56":29002,"3517c04d":29003,"1196b8ce":29004,"c154e2ab":29005,"bb4a1f05":29006,"2102f92f":29007,"f939edf5":29008,"2b998ba6":29009,"07c5c4b5":29010,"283d4752":29011,"e5cbc337":29012,"0783e099":29013,"2cc1df4e":29014,"9afea3ea":29015,"496d511f":29016,"0888f80f":29018,"65c7a9d7":29019,"72bc5500":29020,"9c005f51":29021,"1640c91a":29022,"1610e5f1":29023,"7b48bb49":29025,"8c2f9665":29026,"123d341b":29027,"8406401e":29028,"d6419d0b":29029,"c73f71ea":29030,"dc915426":29031,"ed53138e":29032,"774250fb":29033,"7e53aaf2":29034,"6cd45b8a":29035,"cdc81073":29036,"b08a14c4":29037,"a780a16d":29038,"0d3085f9":29039,"c37666db":29040,"5a39eb51":29041,"c218faf4":29042,"841a9f34":29043,"79e8508a":29044,"41415a3c":29045,"f989461a":29046,"b64f5b59":29047,"8d7e1d5e":29049,"42ea9ade":29050,"322ac9ac":29051,"78fe4bb7":29052,"06874f54":29053,"f9f0b2b3":29054,"3b1391a0":29055,"3cbd817e":29056,"5e14ede2":29057,"138e2f3a":29058,"9020424f":29059,"ed2c154b":29060,"fcf0fbea":29061,"62d7e03a":29062,"3d203f2c":29063,"67678c16":29064,"5008e6e9":29065,"c9f84608":29066,"a8514c5d":29067,"3fed11c7":29068,"3376224d":29069,"f1230fa6":29070,"f8fc41f4":29071,"c50688c0":29072,"c3e95853":29073,"26b83790":29074,"221c9799":29075,"5fd62732":29076,"fd0942ad":29077,"9bd57276":29078,"9f76b8dd":29079,"9e58662b":29080,"b6661681":29081,"460645ff":29082,"e3aa70f8":29083,"8fd0c7a1":29084,"49cd17e9":29085,"02b64d82":29086,"038dc55b":29087,"a87eb37e":29088,"1b0d45d5":29089,"3ab526e5":29090,"5510ab03":29091,"1372820c":29092,"a9d5123b":29093,"a9569182":29094,"32d1ee85":29095,"a1c0aae3":29096,"e5c46333":29097,"e80a55e7":29098,"ec9a2962":29099,"dd2378a7":29100,"6416657b":29102,"3f996db8":29103,"568d800d":29104,"66de9978":29105,"9b3ba523":29106,"1b5d8fde":29107,"2773fbde":29108,"f7b3f8c3":29109,"dd5099cc":29110,"1993853b":29111,"9e828aad":29112,"c9e0b531":29113,"6a66d1d9":29114,"88840fba":29115,"97c63a71":29116,"6ad18747":29117,"57646d98":29118,"57a09af5":29119,"68df0bc6":29120,"02502592":29121,"68b98afe":29122,"6d9cf17b":29123,"f322bab3":29124,"bd67796b":29125,"268d9345":29126,"d3d9da6f":29127,"ef0c6312":29128,"34eef4ff":29129,"240efa30":29130,"f4d097d2":29131,"324549cb":29132,"7291e4b8":29133,"0a405fbc":29134,"860861ec":29135,"eb201a56":29136,"57b47136":29137,"1bf591d5":29138,"726638f6":29139,"978725e6":29140,"8bd0feac":29141,"57f326eb":29142,"46dadbe7":29143,"2b497967":29144,"d8380c7b":29145,"d30c600f":29146,"2002a9af":29147,"3fdb1da2":29148,"83db39ca":29149,"ed8366c9":29150,"87701fae":29151,"f01d5798":29152,"917eb684":29153,"b0f9c7da":29154,"809f22d7":29155,"031b2b6b":29156,"a68f443a":29157,"aa5b6c8d":29158,"c4ff322d":29159,"41701bf6":29160,"41a73370":29161,"fbc2cad5":29162,"7ee1c8f9":29163,"e8c6ec46":29164,"d8f51c54":29165,"856ed555":29166,"e9e24b9a":29167,"0cfd3c28":29168,"0c052e20":29169,"a6b13ebe":29170,"286c8c44":29171,"6a71dee7":29172,"83ac4706":29173,"f9c71ce1":29174,"5a17e617":29175,"d3cf3756":29176,"a97933af":29177,"34f7622a":29178,"b501063d":29179,"7b06b8b2":29180,"67a98880":29181,"e1d873ed":29182,"1b4d52ac":29183,"67a0d1d6":29184,"9fd78e6e":29185,"ef0b27f3":29186,"03bfd5e6":29187,"55ba981c":29188,"c2011b32":29189,"e7f3be10":29190,"c100ac1d":29191,"79e91333":29192,"6035bf8d":29193,"4fd86764":29194,"621fea78":29195,"a2b2fa39":29196,"6bed3c5d":29197,"cf23c55f":29198,"af66e72f":29199,"3c48f9c4":29200,"a2035359":29201,"5348f1f1":29202,"2b4ec209":29203,"755cf045":29204,"5d8e52c0":29205,"27e25046":29206,"1166e254":29207,"28ae86ed":29208,"12c06e9e":29210,"180131f2":29211,"bae90861":29212,"b7cfb33f":29213,"e1c5a50f":29214,"9503c2ec":29215,"de004a2e":29216,"5694f319":29218,"a245d47d":29220,"d27aebd1":29221,"52d37bf4":29222,"debb2718":29223,"c149e63a":29224,"2fea4359":29225,"27cc17c6":29226,"1546754c":29227,"45ebcf71":29228,"1c681e6b":29229,"92865ad8":29230,"b8f55236":29231,"ee658990":29232,"f4258d62":29233,"41d9b301":29234,"969fa85c":29235,"aca6cce4":29236,"b372ff70":29237,"19adadbe":29238,"7c2c7527":29239,"24976b1d":29240,"696321dc":29241,"cfe97407":29242,"643a30bd":29243,"929e2ca7":29244,"17a121f6":29245,"99e1a958":29246,"bd2f921e":29247,"a1041e98":29248,"74ae7584":29249,"33e31be0":29250,"f365ab93":29251,"30b15209":29252,"42a71c27":29253,"88d93226":29254,"2850f47f":29255,"e6f14f86":29256,"0ca32d4a":29257,"169c648e":29258,"932f1aa6":29259,"f4e8cedb":29260,"af07171b":29261,"57560f4f":29262,"aa308982":29263,"c57aae27":29264,"dce62206":29265,"01c83b24":29266,"e4c650c4":29267,"a7eae518":29268,"e731ade2":29269,"7f67fbed":29271,"1190c4b2":29272,"1a76656b":29273,"13b0989a":29274,"32c81a39":29275,"59ba416a":29276,"ebd3b680":29277,"55eb14ad":29278,"caff0b87":29279,"d2161066":29280,"1bc924bf":29281,"1ab14bd0":29282,"3273c3eb":29283,"7fc60b99":29284,"7b3e00e1":29285,"044b51a3":29286,"be6e8541":29287,"56750df7":29288,"dc08e480":29289,"602af651":29290,"c96d3881":29291,"63f447b1":29292,"6f55fbfa":29293,"6c9f26bd":29294,"05a68cad":29295,"54010b71":29296,"e9caeb76":29297,"28e864a6":29298,"2955e020":29299,"8051c2bc":29300,"28f0fa8f":29301,"ba834b89":29302,"3d2a690d":29303,"68bb5aba":29304,"ffd2235f":29305,"fde8c3e9":29306,"93d574ec":29307,"51c5d8e1":29308,"95bfe3a1":29309,"ed5e74b8":29310,"5ee726c9":29311,"baa56f3b":29312,"844208ec":29313,"dd943c17":29314,"f941f01b":29315,"621c2f35":29316,"ad0c0bee":29317,"7f2c52d6":29318,"0918ae8c":29319,"cb839e4a":29320,"bf2191b7":29321,"231e0ec4":29322,"f1df7a91":29323,"b60efbf7":29324,"62739e69":29325,"52e4dd15":29326,"d13a3ea3":29327,"8e8aafe7":29328,"376bc081":29329,"f0d02c7f":29330,"609cc46c":29331,"eb5a3bfb":29332,"8cac6df5":29333,"9a1bf054":29334,"ecb05fe6":29335,"bfba849e":29336,"82e6b0fe":29337,"d85d19c3":29338,"0b54ccdf":29339,"f8efb321":29340,"80725b59":29341,"a90f0ad4":29342,"562aa8fb":29343,"46e17f1b":29344,"17780d3b":29345,"49222ac1":29346,"8d75b786":29347,"8186f20c":29348,"19576ac3":29349,"7f18080f":29350,"81a23044":29351,"8ed3f819":29352,"42aee128":29353,"8ab007d1":29354,"391b9891":29355,"832ff13c":29356,"88fe14a5":29357,"c474d6e4":29358,"7454961f":29359,"42d7d1bc":29360,"695009ac":29361,"d1982b4a":29362,"e6185f95":29363,"2712b1ba":29364,"71c6af5f":29365,"c654a87a":29366,"662454ec":29367,"5137544d":29368,"747f17aa":29369,"bfe43e87":29370,"026f5bba":29371,"fbd2cb1f":29372,"27898e17":29373,"b921bec8":29374,"ff14182b":29375,"14184d0c":29376,"60864d8d":29377,"b4ad3245":29378,"0c9f81e5":29379,"d4a17985":29380,"573d7da2":29381,"941b7987":29382,"99501e01":29383,"b91c899a":29384,"04c3eb4a":29385,"ab3489c2":29386,"b9898d8e":29387,"0a770227":29388,"16fd76b4":29389,"aa705846":29390,"811b70fe":29391,"49473d07":29392,"0c1f01d4":29393,"6f208818":29394,"34702c90":29395,"c1f57123":29396,"a0c7fbf3":29397,"7a7937e7":29398,"9986aa83":29399,"75c7e10e":29400,"b47d89a8":29401,"0580e592":29402,"5e128c70":29403,"b064c103":29404,"b1426ff6":29405,"dc0b08a1":29406,"342ed6c3":29407,"769b122d":29408,"010cd0a6":29409,"1f67766e":29410,"63dc2181":29411,"bfde0955":29412,"95b74b09":29413,"1be63434":29414,"c7a1ec36":29415,"fd24c4ad":29416,"5009b95c":29417,"b1e71827":29418,"d36cf9b4":29419,"ec93237b":29420,"2ace4e99":29421,"0675eb76":29422,"ae776fb1":29423,"41f8756c":29424,"8c1c6ed8":29426,"e53048c1":29427,"2a8781c7":29428,"ea714084":29429,"eaebd9b9":29430,"6390af0c":29431,"02a817ee":29432,"7f92d8b6":29433,"137db8e3":29434,"f2738973":29435,"ecb258dc":29436,"8b7425b9":29437,"774b04fc":29438,"cd056a17":29439,"77a9a1b3":29440,"0cd9c806":29441,"5d0bd362":29442,"c3f58f4c":29443,"80bdc6ac":29444,"a0dff283":29446,"c6537d37":29447,"e92063c7":29448,"752d7369":29449,"49bb6948":29450,"1dcadd66":29451,"0da8ff98":29452,"d25083ee":29453,"7cdecfad":29454,"72a058cd":29455,"58e66e83":29456,"61c6144e":29457,"26dbd15d":29458,"a18dc1ef":29459,"5ff84dcf":29460,"ac6bc768":29461,"ab86ec28":29462,"2d8baacb":29463,"99d1a25c":29464,"25d32ba4":29465,"48a3a5c7":29466,"5e48b5e5":29467,"a85dcb77":29468,"4d27f5ab":29469,"c4bb30bd":29470,"67fb184d":29471,"0402dcdf":29472,"4cd57c95":29473,"c58660ee":29474,"40b033b3":29475,"0f2bcd89":29476,"95826bef":29477,"d33d4ff7":29478,"6436003a":29479,"4e552bf2":29480,"1764bcb0":29481,"a059fb8f":29482,"b0e7f938":29483,"52b5689c":29484,"9b8fd7bf":29485,"20a07649":29486,"182fc568":29487,"35ec9e35":29488,"06836e01":29489,"0ab9037c":29490,"59e9a098":29491,"2cb6f0ad":29492,"aacf2ab1":29493,"aa90da16":29494,"81f0df2c":29495,"086d82d7":29496,"f76245f1":29497,"6c4e8fab":29498,"6cb1fe0c":29499,"c31a1e64":29500,"871010b6":29501,"7f49d4e5":29502,"b67fecc1":29503,"d2649292":29504,"7b124ce4":29505,"c9873dd3":29506,"74a79731":29507,"bcf7243f":29508,"990b3e78":29509,"288407df":29510,"c1302939":29511,"039985a0":29512,"7f068caf":29513,"cf39000d":29514,"2683c980":29515,"eeefeb07":29516,"aca2865f":29517,"b7ad8493":29518,"4b0284c9":29519,"515cde0c":29520,"57549c67":29521,"4b204056":29522,"3a247b1e":29523,"1a5f2ceb":29524,"1e7e0e0b":29525,"2f630a98":29526,"9afef4db":29527,"e33e66f4":29528,"e9e32c54":29529,"b4329677":29530,"4d3dae07":29531,"8d141711":29533,"8c4e51ab":29534,"cab0b944":29535,"e3e77d73":29536,"df0fa7fe":29537,"7c4f70ba":29538,"765bd41a":29539,"e5dac93c":29540,"ed2eb6d7":29541,"88e33382":29542,"b4864fc2":29543,"9b01da7d":29544,"54eb1404":29545,"278be78a":29546,"8ca68977":29547,"085e62ad":29548,"c7bf6c0b":29549,"3b38a618":29550,"7846e4a2":29551,"5503e7f8":29552,"9d8e845a":29553,"dd91d87b":29554,"abb95b02":29555,"2650542a":29556,"900133fd":29557,"6ac02e11":29558,"3d5d9742":29559,"ecbc8d4e":29560,"2b50abba":29561,"8b1fdf46":29562,"eacdd026":29563,"4867d8ae":29564,"f9389a4a":29565,"9b5eedc9":29566,"498def50":29567,"25fb0dd9":29569,"2f56d35a":29570,"dba0a1f0":29571,"d9fc3f58":29572,"4daf61c9":29573,"09481191":29574,"61ea9ef2":29575,"26e50db6":29576,"107784e6":29577,"f671ab0b":29578,"4c0ef7c7":29579,"a58b262e":29580,"bfba1eaa":29581,"086a1731":29582,"00cbec2e":29583,"80c1dbfb":29584,"5ac264fe":29585,"3107d094":29586,"0df8bb8b":29587,"c2e9fa28":29588,"896405f1":29589,"78591be6":29590,"f6d5c36f":29591,"3bb0a731":29592,"55db891f":29593,"89e07c61":29594,"4dcd1aeb":29595,"98af80f6":29596,"dd9f3d65":29597,"b95448bf":29598,"916edb36":29599,"aa136f27":29600,"a2661b9d":29601,"375faeb3":29602,"a33b2c17":29603,"ef18873e":29604,"12c331a4":29605,"1ab98b34":29606,"80e473de":29607,"479f55ed":29608,"82ac28ee":29609,"c66c0423":29610,"858908b2":29611,"9cfd414e":29612,"4b95b22f":29613,"257f6a57":29614,"5da444f4":29615,"a8433e69":29616,"45825d9b":29617,"d2875508":29618,"e3374772":29619,"568235c8":29620,"5e83ec28":29621,"e3e7064f":29622,"a4275f09":29623,"f40dab63":29624,"84134bc1":29626,"66e41185":29627,"a4edb493":29628,"69e21f7b":29629,"4421068e":29630,"798301f2":29631,"6fdbc03a":29632,"adfca870":29633,"13b71992":29634,"2189b795":29635,"a23cc443":29636,"5bf569db":29637,"6629410d":29638,"e41fb2cd":29639,"5702d034":29640,"b6a6efdd":29641,"7352e29a":29642,"361fc99e":29643,"37fa6f0b":29644,"90cebe33":29645,"59df7fb2":29646,"e476fd8e":29647,"4046de41":29648,"2dfb58df":29649,"0e2c691b":29650,"8e6f6469":29651,"4cf93107":29652,"d131c013":29653,"bf404028":29654,"727c66bc":29655,"8aa84641":29656,"eff3ae33":29657,"e96b1fc9":29658,"61fef407":29659,"7a51561f":29660,"3e88f85f":29661,"0b978b2c":29662,"2287567d":29663,"4c00c234":29664,"cb74d82e":29665,"b6a4b5f4":29666,"8f7acfd5":29667,"5cc4f0d2":29668,"ee0b714b":29669,"85b8b234":29670,"f70b8bdc":29671,"e1346640":29672,"30936e55":29673,"1299e558":29674,"26044fa9":29675,"d624198e":29676,"aaf0e95d":29677,"6610fb59":29678,"5680aafd":29679,"50616d30":29680,"c2ef97b2":29681,"954288c4":29682,"0f257649":29683,"ebbd2e0a":29684,"6036bf4d":29685,"5488f1c2":29686,"718a58ac":29687,"1d0d5c8a":29688,"e08de4bb":29689,"d655fbf9":29690,"b642074f":29691,"a9e0fe2b":29692,"9206313c":29693,"c8dc6f57":29694,"9e8e19ba":29695,"6e959cdf":29696,"260cc16f":29697,"b8d1b33c":29698,"d23a011d":29699,"5fe37dba":29701,"b2433b76":29702,"7ceeb177":29703,"bfffb48e":29704,"adc68d1c":29705,"31dbe86a":29706,"c3a3065f":29707,"3f85ba8c":29708,"f1022e16":29709,"4c1feb34":29710,"44c7cf5f":29711,"005e5727":29712,"1ea7d54e":29713,"4eec6159":29714,"4e68be43":29715,"ee77e4fd":29716,"9b865a1a":29717,"776174e8":29718,"2a80adce":29719,"3217b29c":29720,"1df97b4e":29721,"34f7a4a1":29722,"564e0673":29723,"5260e882":29724,"99adbac1":29725,"6e255da2":29726,"0cc20d9b":29727,"c8a9b037":29728,"acc55a98":29729,"1227b88d":29731,"4b15e86c":29732,"e74311a0":29733,"fc53600f":29734,"176a407a":29735,"3332c7a1":29736,"63236c78":29737,"f631810c":29739,"fc200032":29740,"d454d3b6":29741,"fbcc4df1":29742,"438cb2af":29743,"32d424ea":29744,"b061876f":29745,"43ed7a23":29746,"c93b42f6":29747,"9ae353aa":29748,"2309281f":29749,"0dfe225f":29750,"25c4d266":29751,"eac7dc21":29752,"8dc4e62b":29753,"ea7b8e31":29754,"3b20bf47":29755,"e18246df":29756,"0ed029cd":29757,"abeb139a":29758,"f98acb26":29759,"ef4436fc":29760,"b731545a":29761,"2b4aadb0":29762,"78f02a8e":29763,"cda47218":29764,"2b3b3880":29765,"e29202c5":29766,"f561f484":29767,"4b8026c8":29768,"e5c9d9fd":29769,"0f6121c1":29770,"dff3250d":29771,"7be7b6d9":29772,"2064183d":29773,"04d95d6c":29774,"c4354667":29775,"8849fe48":29776,"6d8f6141":29777,"2f59afc8":29778,"4f606534":29779,"252ac282":29780,"0b2da261":29781,"818860d5":29782,"c47bd1a3":29783,"e433d0ee":29784,"358b4999":29785,"53decef3":29786,"6e45012e":29788,"efbf86c3":29789,"e4982fcf":29790,"4791e0d8":29791,"5a99d57b":29792,"510df449":29793,"c5e384c3":29794,"1582461b":29795,"fea44d15":29796,"a5b7b8b2":29797,"f4b2000f":29798,"cb016465":29799,"f5de405d":29800,"4f4a0eb8":29801,"87cf306f":29802,"5982206c":29803,"2ff49b3c":29804,"fc753b9c":29805,"0d741649":29806,"959f2bac":29807,"597f9116":29808,"692d3a2f":29809,"8497a89a":29810,"193bb0e2":29811,"3d446718":29812,"c07e0ce5":29813,"a4f15cdf":29814,"f83c4337":29815,"e1e26593":29816,"3589bd4c":29817,"cbbf070a":29819,"879d5d33":29820,"47de2999":29821,"6bdaa847":29822,"63e79346":29823,"5e424780":29824,"e28a1cf6":29825,"2a31db79":29826,"1e5ebf04":29827,"f4457800":29828,"5212c985":29829,"780055f4":29830,"2fda0e88":29831,"2f22d8a4":29832,"224a3c67":29833,"a5425d64":29834,"2b9d126e":29835,"e9783d9e":29836,"21761b24":29837,"6219df65":29838,"edad5047":29839,"cda339ab":29840,"1ad59ffc":29841,"e07f368c":29842,"6fff959a":29843,"46ecc120":29844,"e2a02e1c":29845,"22cd20a4":29846,"61186e3c":29847,"93dce5e9":29848,"4815c05f":29849,"fd50595f":29850,"7fcffb60":29851,"794c4866":29852,"ce0cf5e3":29854,"02e9797d":29855,"fe353590":29856,"90cbfb11":29858,"19b1030d":29859,"adf304d0":29860,"0171fb4f":29861,"fc250746":29862,"92b6f398":29863,"eb43e79d":29864,"c581a773":29865,"5b72b640":29866,"35955ccf":29867,"9b64c50e":29868,"f7f4f85c":29869,"a3cff0ec":29870,"4762c5cd":29872,"baf2a87f":29873,"5e0b9b6e":29874,"5bd19f08":29875,"d7d4e714":29876,"54d3b391":29877,"638d7ce3":29878,"7777a10c":29879,"d1b7d637":29880,"ac2d9a2b":29881,"909446ad":29882,"3e7780b3":29884,"1f087dc2":29885,"7a535a4e":29886,"ad448e85":29888,"4a411eae":29889,"7d991385":29891,"bb16d840":29892,"5d8688fc":29893,"1f620285":29894,"a92f2c73":29895,"5d58670a":29896,"9bf0df2f":29897,"551b466e":29898,"c8ccb2db":29899,"565d00de":29900,"320f20ca":29902,"4933bd4e":29903,"a58a2110":29904,"2cdf2bbe":29905,"ba09f9b2":29906,"61e41a4f":29907,"b6c7835b":29908,"1a3bf391":29909,"72ab1939":29910,"befd7382":29911,"c9331137":29912,"6ca32cd0":29913,"0f657b29":29914,"d3a8ae37":29915,"fd0084fc":29916,"ee27dc4d":29917,"e1b5357b":29918,"38d2d578":29919,"73e8b3e7":29920,"c669b9d7":29921,"e03f03ee":29922,"97e95acb":29923,"dc01ec6a":29924,"357950bb":29925,"0621efd0":29926,"2b04be59":29927,"e2ee77fe":29928,"305320b0":29929,"5a84762d":29930,"b7376390":29931,"629e01e8":29932,"064f2196":29933,"fb734112":29934,"d7b69ecf":29935,"ff0d18fb":29936,"a20ad7f0":29937,"3b682617":29938,"0cc057dc":29939,"d3f1aeb2":29940,"318fb452":29941,"610aefe9":29942,"c9d07498":29943,"411ee989":29944,"f6cd56d3":29945,"921edb79":29946,"125bcf63":29947,"df943482":29948,"94dd4634":29949,"a577cd66":29950,"5297fdb4":29951,"7689b133":29952,"53b9679e":29953,"2279eaf8":29954,"ef10310a":29955,"49cebd4c":29956,"5c956fc9":29957,"b1c9c7bb":29958,"4d6e9ea6":29959,"89840ccb":29960,"3ea02089":29961,"253b58b9":29962,"ce851924":29963,"c1d8d7e1":29964,"133eb16f":29965,"9c17da30":29966,"4459e124":29967,"e1be8374":29968,"b1d01a74":29969,"8b7ddf88":29970,"0b071af4":29971,"101e4872":29972,"893f36fc":29973,"49796d2b":29974,"4c6dd666":29975,"e42ad58a":29976,"8d9507fc":29977,"705f0b7f":29978,"f95676e0":29979,"06b82d4c":29980,"29d7af85":29981,"9d486fd0":29982,"cdae65e8":29983,"7635a728":29984,"9674a7b7":29985,"0ce15d9b":29986,"7f99fb2f":29987,"abc81d5a":29988,"f976f0af":29989,"3b12f999":29990,"25c16f76":29991,"90b23a5c":29992,"78e8daa2":29993,"edde93c6":29994,"a1d984fb":29995,"b95c731b":29996,"d2d34d67":29997,"37a59b1d":29998,"860d0f3a":29999,"3c47276d":30000,"8eb66d58":30001,"935898bb":30003,"b463ee18":30004,"51d6c61e":30006,"5b965a79":30007,"2c814e41":30008,"beda300d":30009,"7d84be86":30010,"755fad0c":30011,"fa39b435":30012,"d6707eba":30013,"c0c0c066":30014,"e1550922":30015,"69e74af3":30016,"f2fd20ca":30017,"b08e6323":30018,"5b17ffc9":30019,"0fc5d4e4":30020,"1141b93a":30021,"dca323fc":30022,"6a70af14":30023,"72c51e7c":30024,"67ddf2e5":30025,"4a6316f2":30026,"432a7712":30027,"786f95d6":30028,"8788df0a":30029,"65c6cc15":30030,"01607f49":30031,"bdd36248":30032,"9443235a":30033,"f301a203":30034,"f8858d70":30035,"bed309ec":30036,"2870e78b":30037,"49e3dd4b":30038,"39e945a0":30039,"af93d753":30040,"cf24eb15":30041,"4ed4579a":30042,"5fe3b543":30043,"36f33811":30044,"bc86c98f":30045,"10ad4bdb":30046,"425257a2":30047,"67da6382":30048,"302d740f":30049,"ab19b7d6":30050,"ede5084d":30051,"5faf2f73":30052,"a24e6d4c":30053,"2831ccc9":30054,"f6fc088d":30055,"40a32dda":30056,"bc4536b3":30057,"837d0dea":30058,"d8e61919":30059,"4e6b63c1":30060,"35cfcc99":30061,"5d23152e":30062,"fabd279b":30063,"c6d97483":30064,"9534f753":30065,"8e5506a8":30066,"9ca9faa3":30067,"206a3f31":30068,"c2798bde":30069,"e197d256":30070,"5b3a36d1":30071,"0723dbab":30072,"90ce7296":30073,"4ec6b353":30074,"14fe9024":30075,"4990cafb":30076,"fb04e76a":30077,"094ffe59":30078,"d7dcd0d5":30079,"f6a3107b":30080,"ccb624f6":30081,"c52caa36":30082,"fadba059":30083,"9091249a":30084,"20ca39c3":30085,"257f24fd":30086,"8756ea82":30087,"5de28899":30088,"bd974481":30089,"b7b24d9e":30090,"811672fd":30091,"00aa3be5":30092,"f09ea095":30093,"08d8c9f9":30094,"ed087027":30095,"b04f30db":30096,"6bb0745f":30097,"e6c958ed":30098,"75fdf809":30099,"ec9f3ea4":30100,"ba010597":30101,"c1b65550":30102,"fc4293e6":30103,"63b056b4":30104,"0ad3ceb2":30105,"224efa52":30106,"811588b1":30107,"5dec1392":30108,"c651d737":30109,"3ba54cac":30110,"d105c497":30111,"b23eea45":30112,"67d445da":30113,"04a6b3ac":30114,"e0792fea":30115,"c500ad31":30116,"31830cc6":30117,"1cd7e073":30118,"bfa92e38":30119,"c4eb7459":30120,"4c22b030":30121,"6c6ff6db":30122,"ed89b84c":30123,"f7413744":30124,"5b78b8ab":30125,"8dbf5ba4":30126,"a5585290":30127,"c0b6826e":30128,"e5c7afa0":30129,"39f61f85":30130,"c85f79e5":30131,"2a8353d0":30132,"346243b6":30133,"4c3e943c":30134,"f6d70d24":30135,"6952e833":30136,"89394ed8":30137,"f4376548":30138,"f98139a1":30139,"8205b129":30140,"04bda30d":30141,"3eff344e":30142,"ca56c8f9":30143,"f896f874":30144,"2aa0f8b5":30145,"1fd04d48":30146,"eb9c38fb":30148,"8fe2a717":30149,"8d32a5ba":30150,"cd08ac86":30151,"d5bf98e2":30152,"c9b29b61":30153,"aa530dfa":30154,"ede3f428":30155,"3115398c":30156,"a2cbac2b":30157,"6413d210":30158,"cd5601b5":30159,"91e31b3f":30160,"9c603a53":30161,"020dd1aa":30162,"1531b9eb":30163,"219545a9":30164,"c3d89505":30165,"3b93adbb":30166,"16dd7a4d":30167,"99632a86":30168,"f548dce5":30169,"7b8e6643":30170,"3d19f43b":30171,"c672a275":30172,"51d9964b":30173,"0eec2c92":30174,"bb094896":30175,"84f4937c":30176,"894d3753":30177,"bc5763f7":30178,"4994402c":30179,"2acf6827":30180,"be66f349":30181,"49122c1a":30182,"0314f3bd":30183,"f0f3344d":30184,"3feec5fd":30185,"86d1e6aa":30186,"cc27dacb":30187,"e32d9415":30188,"1a0dbdee":30189,"f668389e":30190,"56f8cd17":30191,"e47e79a1":30193,"d470d707":30194,"020ee7d9":30195,"3d43027a":30196,"cb64def9":30197,"8c64b16f":30198,"7d48f307":30199,"c5d6afcb":30200,"fb3965b1":30201,"ac1bbcf9":30202,"4feeebd3":30203,"253177f2":30204,"9e97fe20":30205,"4808e8d4":30206,"33e6ebcb":30207,"4e9faaa2":30208,"8778b20f":30209,"7bae550c":30210,"1c9d7a35":30211,"98d3f265":30212,"2987092e":30213,"c44ea591":30214,"9b372f45":30215,"2e9daef7":30216,"ddf6bd0e":30217,"eba89c0e":30218,"6bd522a7":30219,"0a661b51":30220,"a3c2782b":30221,"081a236c":30222,"c24bd7af":30223,"9687a275":30224,"763f9280":30225,"62b7b121":30226,"6eca500e":30227,"0aab4e29":30228,"4799b45b":30229,"df1f5e32":30230,"3801b02d":30231,"9aaa9c2c":30232,"8429561d":30233,"3768e92e":30234,"43b09e52":30235,"0051078a":30236,"ec0545c6":30237,"b03f0cdf":30238,"5734d69d":30239,"c728fdb3":30240,"371f6c1a":30241,"544adfb8":30242,"751e1b7d":30243,"a0945b27":30244,"4f3aa30c":30245,"09a42d9e":30246,"5c81c751":30247,"55a33345":30248,"123a5be7":30249,"0533c2c5":30250,"3193b64a":30251,"dd474b8a":30252,"ca3425f9":30253,"12f8e0a1":30254,"9efbdaae":30255,"32058f97":30256,"42fd57e0":30257,"50ac9dc5":30258,"5100324f":30259,"83555f59":30260,"d665cba0":30261,"408234ce":30262,"22c6dfff":30263,"7329d68b":30264,"2763e23e":30265,"3b9d9b9f":30266,"855f8ffe":30267,"c7865da6":30268,"a1a8e0c7":30269,"94e6e3bc":30270,"2e4e0fdc":30271,"d4f52644":30272,"f652e1e4":30273,"6ac3a346":30274,"6b9d7c9d":30275,"3cdcfc31":30276,"bbf54e66":30277,"3eb31f43":30278,"732953fc":30279,"62fec1d2":30280,"ee538a51":30281,"fc02f40d":30282,"44d5d304":30283,"f44176b1":30284,"07e6ce7e":30285,"436ef205":30286,"5dbabf97":30287,"300db4c0":30288,"5cb21c8c":30289,"210bde70":30290,"20c5476b":30291,"d2b7e7b9":30292,"75be464d":30293,"46c4aa2e":30294,"bd8853dc":30295,"f8f915f6":30296,"af456e06":30297,"9b7f497d":30298,"93a5ae67":30299,"d054581d":30300,"f51f316a":30301,"53fbb898":30302,"f90ca184":30303,"c754f770":30304,"1869c44f":30305,"f34a53a7":30306,"3e027997":30307,"2e895a86":30308,"6ae59864":30309,"a041e1e6":30311,"17e1c8f4":30312,"543c2c94":30313,"1ea410b0":30314,"9589cb29":30315,"ee5fe89d":30316,"2c03a0e6":30317,"a8313678":30318,"e4d3a3bc":30319,"24c6d076":30320,"56bcfd11":30321,"78d4bd23":30322,"16f07e6f":30323,"bec19dfc":30324,"582f9de3":30325,"6af3bd9e":30326,"8d421f4a":30327,"76846bfe":30328,"dcc8f3ee":30329,"62e01299":30330,"5ea7cd9a":30331,"fd913b65":30332,"f3a3196c":30333,"ecc75448":30334,"00bcc60a":30335,"d26f04c7":30336,"2810f39a":30337,"7ac60b7e":30338,"6e6f694d":30339,"11ae360f":30340,"8f448110":30341,"8feddcb5":30342,"860bb4bb":30343,"dda10510":30344,"415e7f1c":30345,"cac107d1":30346,"75c2a89d":30347,"e3e933b6":30348,"9bb44e6e":30349,"c4d99b09":30350,"cc00fb94":30351,"f4afab02":30352,"aece6ed4":30353,"c32eb650":30354,"33ebdd43":30355,"c86a39f1":30356,"a983e28b":30357,"22a7ac98":30358,"a180664f":30359,"487f72f7":30360,"fd394673":30361,"7eec5fab":30362,"45031ec8":30363,"af042aeb":30364,"d92e6462":30365,"04e680e4":30366,"934b952d":30367,"652cb0a7":30368,"3a35267a":30369,"a7edd9ba":30370,"1b8c852a":30371,"f0a45b6a":30372,"8cf19596":30373,"a61a5c96":30374,"5c72206f":30375,"964517ee":30376,"db9359fe":30377,"88bcd949":30378,"918dd127":30379,"e0546f74":30380,"6dfb56be":30381,"b72c66c5":30382,"5922a6d8":30383,"31e62828":30384,"ffc6a6b7":30385,"4e2e9051":30386,"41dd448e":30387,"410956e9":30388,"8783d9fe":30389,"e119a5c8":30390,"961c314e":30391,"ee2243c1":30392,"f3e2d584":30393,"d3a658b2":30394,"518cbdac":30395,"06182c95":30396,"e46bae31":30397,"e0bec32c":30398,"4415eb33":30399,"178d152b":30400,"7c77be5b":30401,"ea78c902":30402,"853c454c":30403,"24a9b964":30404,"0d58098a":30405,"d61d7e80":30406,"559e3b75":30407,"e0faf86b":30408,"51fad339":30409,"b266b7c8":30410,"65be87b9":30411,"ab20b48f":30412,"585e9690":30413,"8be1ed33":30414,"14ce73d0":30415,"468a2a9a":30416,"0b7fe296":30417,"ee3efa32":30418,"052292c4":30419,"6cb7f65b":30420,"54a74b27":30421,"320746d5":30422,"399dccd1":30423,"882a40d5":30424,"6053664e":30425,"399ed6b0":30426,"863f5ca6":30427,"09cd97e2":30428,"82e61cba":30429,"340c2666":30430,"bc4b255e":30431,"e26bfc30":30432,"a1a21448":30433,"2c3d54a0":30434,"ac748134":30435,"24df2294":30436,"f8145faa":30437,"1aeb5602":30438,"31d468ed":30439,"e849c6a5":30440,"46303d21":30441,"ded4331d":30442,"24fd20e8":30443,"f1c0c037":30444,"fab64848":30446,"552e3448":30447,"67e95079":30448,"1a6c8c36":30449,"d0064df8":30450,"17be493a":30451,"92a5ca96":30452,"c4847b6d":30453,"fa068b9e":30454,"d9000d96":30455,"bbe9e4bd":30456,"a9d05447":30457,"66f0c5c2":30458,"162e6b4a":30459,"7c1f9715":30460,"a46090f2":30461,"a34ee2f6":30462,"5bbfe709":30463,"76bea33c":30464,"ba87d6b9":30465,"807a96be":30466,"870e0ac9":30467,"1b4cd718":30468,"dbd638bf":30469,"ce5d9add":30470,"2b2cfb0b":30471,"c662a8d2":30472,"0dcb39aa":30473,"6a8f4bf0":30474,"4f366f34":30475,"94a6aa5d":30476,"227d0c82":30477,"64dcdc7d":30478,"dd753ccd":30479,"6e799804":30480,"73a2bc37":30482,"75b88e05":30483,"79597fd0":30484,"b01ef03a":30485,"9705a6c1":30486,"e9b4de9a":30487,"5e85dc86":30488,"9715395b":30489,"82816a79":30490,"0773f9d7":30491,"8173e7f9":30492,"6681dc75":30493,"2b63b151":30494,"cc86fea7":30495,"e645da60":30496,"6d2a97a0":30497,"adea2e74":30498,"fc7c40c9":30499,"5b3e6079":30500,"1b941f26":30501,"178d38bb":30502,"fd300444":30503,"a077df78":30504,"c61d2048":30505,"860fd88f":30507,"19e79a30":30508,"c9b868bf":30509,"0147c211":30510,"876dbf01":30512,"cca2697c":30513,"b8351fa5":30514,"ba21133d":30515,"bda9d6b6":30516,"fe82f0f1":30517,"b373c365":30518,"e7c77e2b":30520,"9c00731e":30521,"7094c5b6":30522,"57724e5b":30523,"6a2aeaa1":30524,"f6913414":30525,"ec78a92f":30526,"91828f78":30527,"82f8c07a":30528,"924936e5":30529,"90e88fd3":30530,"de630150":30531,"f3aa09ff":30532,"5a961802":30533,"6bda2ec6":30534,"3fec27de":30535,"9303b309":30536,"d6b96459":30537,"f4ac9e97":30538,"cc45e1c4":30539,"66cc9dfc":30540,"516b29e9":30541,"9b8fc7fb":30542,"c91ac4a0":30543,"10193db8":30544,"dd834b0c":30545,"31bd47c7":30546,"09abd8df":30547,"a4e5828a":30548,"d202e65e":30550,"5f011951":30551,"55a94fb1":30552,"dc0a7559":30553,"f3d11fa5":30554,"6861a2be":30555,"11a49877":30556,"e2501651":30557,"ee911399":30558,"21c0be40":30559,"b4273724":30560,"b21b5424":30561,"13b7796b":30562,"9b57dab5":30563,"2df72d97":30564,"a2add78b":30565,"47444bbc":30566,"f1afd42d":30567,"6a47193b":30568,"d49a4ea2":30569,"5900b220":30570,"805e9984":30571,"79cabe31":30572,"14f5c1d7":30573,"91e18beb":30574,"f55bdaac":30575,"42724fb1":30576,"b55e541f":30577,"cc84b4fc":30578,"cd842a31":30579,"611b30e5":30580,"0a8a3973":30581,"5780bbae":30582,"0a012057":30583,"dcefaeba":30584,"47f66fe2":30585,"54638c61":30586,"1a419ec4":30587,"8cc62152":30588,"c3a5f37e":30589,"8234ce6e":30590,"16b2448d":30591,"a9acdd47":30592,"eba392e0":30593,"2fcc98f4":30594,"3b4dec38":30595,"c778334e":30596,"5a351969":30597,"e52ec1fb":30598,"fc4c22b1":30599,"1fb0e451":30600,"7a97ec98":30601,"bc65aab9":30602,"7ee73638":30603,"0442e126":30604,"5778d711":30605,"e8e1c7f2":30606,"a7b593da":30607,"ed9888c1":30608,"942c3646":30609,"40448dec":30610,"2a9137ca":30611,"e5af0e0b":30612,"4a684a18":30613,"0e83f019":30614,"02e0daff":30615,"76d6a3d7":30616,"79d25c95":30617,"46e15060":30618,"275b097a":30619,"08d7d57b":30620,"91846fde":30621,"13b87f1a":30622,"9c258389":30623,"336515f0":30624,"81d683dd":30625,"7555d0b5":30626,"bc23a7a4":30627,"01774889":30628,"7f88d1a0":30629,"d3ecf5ef":30630,"c4e13b3a":30631,"3237fed5":30632,"df5b812a":30633,"27ef9708":30634,"14fdd354":30635,"b4d2d4c5":30636,"86d571f7":30637,"00e82672":30638,"49d56029":30639,"eddbff4f":30640,"655cacb4":30641,"167fe596":30642,"69935aeb":30643,"228ad104":30644,"96e86d3b":30645,"70a9dd79":30646,"f7637aea":30647,"752b5db3":30648,"a1fe86db":30649,"0d1cddf4":30650,"fd9e713c":30651,"b81964de":30652,"aaa1dd3f":30653,"822528b4":30654,"aa30c514":30655,"a0724198":30656,"1f036f05":30657,"69a4f1cf":30658,"fdea6086":30659,"0fd2fe01":30660,"bc0b7af6":30661,"82e28fd0":30662,"0b24da1b":30663,"02b25281":30664,"18cd91b7":30665,"9829f412":30666,"f9ce4ed1":30667,"a527d6ab":30668,"981259a9":30669,"d6584e55":30670,"f403eebb":30671,"d8e916fb":30672,"b06e310d":30673,"254c3f5a":30674,"30eac455":30675,"a1e3e99f":30676,"d70a0bf4":30677,"8ee50e2b":30678,"84a2e191":30679,"a34c20db":30680,"1b46c5ed":30681,"021a69f3":30682,"047ca429":30683,"3c50a11e":30684,"1e8e9383":30685,"1a9923d5":30686,"46069ef9":30687,"92db9ea1":30688,"b3756560":30689,"375f2312":30690,"71a92910":30691,"609d4705":30692,"09d4f28c":30693,"95a44b8e":30694,"7cf4a485":30695,"11b5a4fd":30696,"95d4145c":30697,"2cd9fe24":30698,"7fe8a265":30699,"9a28f193":30700,"39d7d384":30701,"2a396d5c":30702,"f18a5997":30703,"56ae82ea":30704,"e31819c0":30705,"8ad5804c":30706,"547b5cdd":30707,"4670570d":30708,"78046a19":30709,"4feb0263":30710,"4a399aed":30711,"d89c494e":30712,"d8bc6b54":30713,"61ed145a":30714,"6b14b732":30715,"3added02":30716,"d881bde1":30717,"d6396837":30718,"5406cd1f":30720,"ddd12a9d":30721,"cd67b8d3":30722,"64ce06fc":30723,"53e4a94d":30724,"a2fe5944":30725,"cc0762f1":30726,"43ac90e1":30727,"b5249906":30728,"f7121ba2":30729,"345f66c6":30730,"e5af51e4":30731,"ba4d29da":30732,"6a51579d":30733,"1682b4df":30734,"30f8c01a":30735,"14be4088":30736,"3c461cc3":30737,"cbbe9b51":30738,"feddb10a":30739,"fbac26ce":30740,"d151d162":30741,"fd7398d3":30742,"729b5daf":30743,"94c96b9d":30744,"d412c011":30745,"cc2e1df5":30746,"3f898d56":30747,"bd693c2f":30748,"b49365bf":30749,"ea349860":30750,"bca0626b":30751,"206006a4":30752,"bd8a8a87":30753,"8796b3ec":30754,"ba86190f":30755,"b96b63ed":30756,"9ea0ad90":30757,"c26c1a7f":30758,"9a6ee4bf":30759,"9bb171ea":30760,"abaab700":30761,"a2c24159":30763,"5a7dfa1b":30764,"886b766d":30765,"2d010346":30766,"876149c0":30767,"7e3514e0":30768,"3d47846b":30769,"31ae4097":30770,"14ecd2f2":30771,"b2d3c576":30772,"44bfa317":30773,"c2f3cee8":30774,"0a4996ea":30775,"1fcb7ba0":30776,"6c2bb983":30777,"f84d09b0":30778,"2e947db2":30779,"424f722c":30780,"93762c38":30781,"236686aa":30782,"5b10da14":30783,"fe5b005c":30784,"a1300b5e":30785,"b6ffbfd0":30786,"803ef3d5":30787,"026e7f47":30788,"1d15b4b9":30789,"5fbf8c3e":30790,"21e65b65":30791,"d2731a72":30792,"b737120d":30793,"ab34700b":30794,"26bb7679":30795,"8c708eb1":30796,"65b2bd6a":30797,"3a15cf80":30798,"9b1a53ba":30799,"a33f523c":30800,"57fb8271":30801,"b4d63dff":30802,"7b37261b":30803,"cd6bfa57":30804,"a218c69a":30805,"52423d12":30806,"31507b57":30807,"f31da5f5":30808,"63f8d763":30809,"c89d637f":30810,"0ab0c2ac":30811,"8243199e":30812,"38af51c9":30813,"0170182f":30814,"c28b67ec":30815,"24bc8f9b":30816,"6f2e5bb7":30817,"86c712a2":30818,"ed670f0e":30819,"ee3842b1":30820,"3fe8b8d8":30821,"fb868c47":30822,"6efacda6":30823,"fe4eccec":30824,"849c094d":30825,"c22919fb":30826,"a483c810":30827,"16ab0f24":30828,"58a50140":30829,"3ccac9d0":30830,"546ae27b":30831,"70bdfc35":30832,"f2e261d5":30833,"f18834fa":30834,"9f0fd2c1":30835,"67c008f4":30836,"662b841b":30837,"c50afd93":30838,"e88c4cd6":30839,"9f1e68ee":30840,"517482ca":30841,"577a9ae6":30842,"2dd53f55":30843,"cb6f3aa9":30844,"3bf49163":30845,"1e10b5e0":30846,"6b836f5b":30847,"f353ab83":30848,"e6c3fc86":30849,"1b1a0295":30850,"f9b1cbe4":30851,"212fbdce":30852,"4e9fcb83":30853,"b2542b80":30854,"a3dcdaee":30855,"bc890c17":30856,"009d72f2":30857,"5acb06ea":30858,"a9d9b9e4":30859,"dac9e05e":30861,"f2efab70":30862,"490e01e6":30863,"daf57350":30864,"48e8969a":30865,"0539aa4d":30866,"fbb84d78":30867,"6f8c633c":30868,"387865db":30869,"0e76ab28":30870,"5fef9d60":30871,"b1b97e55":30872,"4d5f1529":30873,"52faba15":30874,"b5336ae8":30875,"1fd9ef5b":30876,"a5c09087":30877,"ba433ac4":30878,"42829e55":30879,"5023f26f":30880,"c168abfa":30881,"07d7d032":30882,"60964e32":30883,"8a8ec5c8":30884,"664abbf9":30885,"d5898c1e":30886,"19c6571d":30887,"35d5dc6f":30888,"77be357a":30889,"0fb06ed3":30890,"e607dd48":30891,"781ec769":30892,"0b56a2f1":30893,"1f305bac":30894,"3d0def69":30895,"e4ae5b4c":30896,"71a481a4":30897,"b878a157":30898,"9f14c45a":30899,"c30cadc3":30900,"ba2b59c8":30901,"72d06eeb":30902,"dfb4aaaa":30903,"02aadce5":30904,"7bc5402f":30905,"fc468225":30906,"6e7a54d5":30907,"8e8be443":30908,"5cd1aa4f":30909,"b9f763cd":30910,"fa583160":30911,"b78e4b33":30912,"2693faaf":30913,"1f985288":30914,"2b346897":30915,"49faf5d2":30916,"2880c087":30917,"bf858317":30918,"bacd8458":30919,"ff870f73":30920,"b44e9323":30921,"8b3a36cc":30922,"01a17b04":30923,"bd891a69":30924,"8c455e0f":30925,"bbb3d08e":30926,"3f86a7ed":30927,"574be493":30928,"f0aacbed":30929,"53c34338":30930,"2a91b5e3":30931,"cad756f3":30932,"6c84b5df":30933,"9c9fa270":30934,"79a60291":30935,"571cfe73":30936,"482ec0f1":30937,"5c146044":30938,"c8e7f4b0":30939,"34a7bbf9":30940,"a3f81065":30941,"183a0828":30942,"352d850a":30943,"8afaf667":30944,"ac143d1e":30945,"c8c7120f":30946,"f6513295":30947,"122e0147":30948,"e620ea03":30949,"ee6f8726":30950,"6920c1bf":30951,"3644da5e":30952,"305a21ac":30953,"a0e64cbc":30954,"6fcb9000":30955,"6f1e93d7":30956,"7015c778":30957,"cfb293fd":30958,"68f76988":30959,"c64e13e5":30960,"cc7ecec2":30961,"0c7588ab":30962,"21fc49e6":30963,"12f95876":30964,"326782d7":30965,"56706f7c":30966,"15baed53":30967,"de9ef150":30968,"3723e9fa":30969,"59cdbf1b":30970,"c02ddd0c":30971,"1dc0f557":30972,"689431b2":30973,"3317afec":30974,"fb75c616":30975,"2e6c49ed":30976,"bb794aba":30977,"d19d1721":30978,"105e8bac":30979,"de5d604c":30980,"25b3b4f8":30981,"4792bb31":30982,"1e35c039":30983,"088c7997":30984,"d347a13f":30985,"6e7c0516":30986,"88dd2ff6":30987,"36bf107a":30988,"2fac4157":30989,"e7644166":30990,"bbe61a58":30991,"0dc608ac":30992,"97b46263":30993,"118437ab":30994,"086b877d":30995,"9a4b0045":30996,"5322e1c2":30997,"a208d3da":30998,"c95a7ad4":30999,"5f831d0e":31000,"31ab75d4":31001,"e36dd879":31002,"681f7553":31003,"e9f41511":31004,"e1eb4b0d":31005,"8840677c":31006,"d0bb2745":31007,"5171020b":31008,"1f7820aa":31009,"620d0e0c":31010,"2f496ed8":31011,"11a424cc":31012,"4419b091":31013,"576c0409":31014,"530593f9":31015,"344c0107":31016,"7daab922":31017,"4ca9d190":31018,"92547da8":31019,"2f44842e":31020,"0523d2cc":31021,"4c140660":31022,"f4a6de11":31023,"5776595c":31024,"ed851852":31025,"d1e6cb3c":31026,"598fb858":31027,"68f43e59":31028,"d5bbdc5b":31029,"587fb80b":31030,"7a26564d":31031,"30739f82":31032,"4a39c4cf":31033,"84f1b862":31034,"df880d4e":31035,"04b16ae7":31036,"b1436085":31037,"b2b5496b":31038,"29bc9ee0":31039,"0cb50cf8":31040,"6789665d":31041,"ddcb78f7":31042,"7cecb2d7":31043,"1ddb7a26":31044,"8fd0475e":31045,"6dc62896":31046,"8578547b":31047,"aa829fb3":31048,"c30df763":31049,"5f875e42":31050,"7b8d7a67":31051,"1d70202a":31052,"2aa31108":31053,"315fac84":31054,"c5b2df2b":31055,"a2aa34e0":31056,"cbf1a2c7":31057,"a52a6f4e":31058,"4ab4b019":31059,"7b7398b4":31060,"61c46048":31061,"117ba070":31062,"11152cca":31063,"078f35de":31064,"4438894d":31065,"90cf4833":31066,"c3ca471e":31067,"99825db5":31068,"0157b3d5":31070,"5ecffb53":31071,"75b50131":31072,"60966f97":31073,"14cc19fe":31074,"a4e794e2":31075,"6dfc6e3d":31076,"361db74a":31077,"f26ea35d":31078,"c3f03f29":31079,"5f4e550b":31080,"6c6e292e":31081,"cccaa22e":31082,"218ba7be":31083,"242478e0":31084,"26df3a7a":31085,"4b640491":31086,"e82904ee":31087,"541603b0":31088,"f97c637d":31089,"e46cd2d0":31090,"5d6bf687":31091,"11e0d0bf":31092,"f697d616":31093,"a4b7ff55":31094,"a079c2cc":31095,"152151e4":31096,"4214db69":31097,"d5dfe9fd":31098,"6893d5a3":31099,"9608db7c":31100,"020b140b":31101,"0609e2f7":31102,"1508d772":31103,"4b70708a":31104,"78db604d":31105,"8143c7c4":31106,"3f76f68d":31107,"95c7ba54":31108,"4e08530e":31109,"6003f62b":31110,"c96171cf":31111,"653cf1f9":31112,"9d5a1988":31113,"01f9cff0":31114,"d44055dd":31115,"b8457e26":31116,"9ee7c43e":31117,"cfb09ea1":31118,"2ccc0f8f":31119,"dc279b6d":31120,"939decc4":31121,"d251a9f7":31122,"4c139f94":31123,"2a09743d":31124,"76bc5891":31125,"ef182046":31126,"27c80d0e":31127,"9a14dd8b":31128,"7216f0f0":31129,"d81abac5":31130,"4340021e":31131,"f996d625":31132,"7935b43e":31133,"0107d329":31134,"d00e6c42":31135,"b61a52ca":31136,"43c8e3fa":31137,"d5f64143":31138,"3943f190":31139,"ec6516de":31140,"5f8199c0":31141,"bf7ddfde":31142,"33b709c5":31143,"ecf2240d":31144,"271be54e":31145,"c14ce81f":31146,"c8474023":31147,"f2373aa6":31148,"325eb0dd":31149,"5e01243b":31150,"95d03114":31151,"a7ec1d73":31152,"f1598996":31153,"113355d2":31154,"27d8d3ad":31155,"e834f0c9":31156,"11c51272":31157,"0c3bb575":31158,"cb523a39":31159,"6a137412":31160,"79a41bab":31161,"6261b388":31162,"b3b88947":31163,"35699a58":31164,"86fb57ff":31165,"f6218cbe":31166,"5c0d57de":31167,"2e9cd11a":31168,"28d6277d":31169,"bc9bce98":31170,"b9393792":31171,"91d5a56b":31172,"c32dd2af":31173,"15bda0ee":31174,"9f504d4a":31175,"8df816b7":31176,"a1927534":31177,"4c230dd3":31178,"b3923f97":31179,"9936716d":31180,"4ac1303d":31181,"7d256a44":31182,"99e0c80e":31183,"d2b07c0e":31184,"ea34e698":31185,"f9bbbecd":31186,"8dcb4f74":31187,"ae8488c1":31188,"698c8e2e":31189,"5de39f35":31190,"7be08760":31191,"d6bfd982":31192,"2a799329":31193,"866c44e3":31194,"69968ec6":31195,"85ac64c5":31196,"276fddf9":31197,"d3427737":31198,"f612c8c3":31199,"b98c26ba":31200,"84fe08f0":31201,"44789e76":31202,"1151cff6":31203,"9c33a3b6":31204,"3b273b01":31205,"740af2f5":31206,"3b58658b":31207,"539b9881":31209,"a9dd0679":31210,"69b0a369":31211,"f576aed5":31212,"3803e36b":31213,"e4b33506":31214,"90c1ff46":31215,"ce47b3da":31216,"5a0b1e6f":31217,"0c900d18":31218,"3b27315f":31219,"856bca97":31220,"e7266a51":31221,"2f5cb098":31222,"9497973e":31223,"5e48e862":31224,"c40f8316":31225,"7f98013f":31226,"05e26d0a":31227,"3bd2abc8":31228,"3e375e90":31229,"b84466cc":31230,"130b273d":31231,"19b88ccc":31232,"4641a35e":31233,"2b05c487":31234,"d4ee9524":31235,"9f9ae687":31236,"870eba29":31237,"10bca166":31238,"ce1c6cc1":31239,"415a1545":31240,"e1aaf244":31241,"d847ad32":31242,"9b22a34f":31243,"4ca634af":31244,"cbeb0a1c":31245,"33617dfb":31246,"0d25715e":31247,"fd34ded2":31248,"1d1fd168":31249,"d542e7ee":31250,"4a92a962":31251,"36dd223c":31252,"1b1b672a":31253,"549ef78a":31254,"a357ec1c":31255,"ad1e8d1d":31256,"2b0797cd":31257,"bcb31384":31258,"5aa5bc15":31260,"7fcbf00a":31261,"7643bb7a":31262,"85dc51e5":31263,"82b66681":31264,"7245927f":31265,"335f3acb":31266,"dacba865":31267,"b01945ad":31268,"d86de96a":31269,"2a37f414":31270,"3d6ae1db":31271,"018a3f8f":31272,"5b2f05f7":31273,"f88131d6":31274,"9c71e7d0":31275,"2014ae37":31276,"d9802bbd":31277,"e1a520bf":31278,"ca33b64a":31279,"ef62784a":31280,"bc19a62d":31281,"ba88f5af":31282,"052a8943":31283,"2fd83ad8":31284,"250c10ee":31285,"68d47b1d":31286,"f3dd7eec":31287,"1d9a0ebb":31288,"a752c009":31289,"eb708a71":31290,"ee9f27c9":31291,"71ecd1a3":31292,"ffff2a1c":31293,"8a843944":31294,"f1fac172":31295,"fb180f63":31296,"3380537e":31297,"c7cef2f4":31298,"c7be4ae4":31299,"6bf8daef":31300,"03e3e008":31301,"da26a109":31302,"7ef782ff":31303,"c9632d90":31304,"d256cc3f":31305,"ceaedd86":31306,"9abb4e1d":31307,"fc51d228":31308,"7790bac2":31309,"1c1fa913":31310,"978ff219":31311,"16532e63":31313,"305362f2":31314,"00c91189":31315,"6d2d7c89":31316,"ad6c213c":31317,"35b328a6":31318,"040861b3":31319,"dc404892":31320,"b6c035b8":31321,"157e36d8":31322,"7ebf9cad":31323,"4ad529fd":31324,"19e708d1":31325,"16c42f27":31326,"55507f7e":31327,"b24ead4d":31328,"bed07a8f":31329,"5bf6f47f":31330,"bd6bc040":31331,"51eeaf7a":31332,"0a1db7dc":31333,"fa7122ef":31334,"c8a816e8":31335,"1216fe5f":31336,"12ca447a":31337,"24a16803":31338,"97deb2c1":31339,"07022239":31340,"1e834085":31341,"5c52e5b6":31342,"9a2c19b4":31343,"f3826229":31344,"55ea2c56":31345,"a863c3e1":31346,"a63d82f4":31347,"2fa8b901":31348,"63a2ad16":31349,"f2c85b56":31350,"014ad4f2":31351,"b8c169c7":31352,"c01aae55":31353,"af507c34":31354,"f1adfc2a":31355,"78b11829":31356,"dafe2e82":31357,"1fb4f2d4":31358,"b3e75521":31359,"8f730898":31360,"1ab6d01c":31361,"512c08fa":31362,"4db9ea4b":31363,"e4367a77":31364,"f5749a10":31365,"36090d22":31367,"bbda75c3":31368,"9c5a6e27":31369,"a7b045d9":31370,"f8e3453f":31371,"b241956e":31372,"3cd52f0f":31373,"ed6bb69a":31374,"0499ab32":31375,"e5740b28":31376,"b79c33da":31377,"548b0e4e":31378,"d70a3bc4":31379,"a481eda9":31380,"266c6d41":31381,"2188a638":31382,"d757d555":31383,"6cd43ad1":31384,"115cc781":31385,"cd374cfe":31386,"2948ca66":31387,"a5405782":31388,"3c46e123":31389,"af729abb":31390,"88569eb9":31391,"b00a23d7":31392,"da5a99e7":31393,"fa636790":31394,"ceca1e51":31395,"9f4e71ee":31396,"33e435e1":31397,"9853f4cb":31398,"8b5374f4":31399,"38f77464":31400,"110fab38":31401,"ce1cc057":31402,"dfd5767e":31403,"27d6148c":31404,"67079ec2":31406,"53fe8b7f":31407,"2a183aee":31408,"a2da3711":31409,"3f3d9661":31410,"29d563f1":31411,"849e95a8":31412,"bd265acf":31413,"bc78b233":31414,"ba461170":31415,"debda7d3":31416,"a984559d":31417,"3503a837":31418,"5ead3221":31419,"b37467b4":31420,"b2c73fe9":31421,"dfa51776":31422,"825dc25b":31423,"ab9cff4a":31424,"7ec1ef77":31425,"ff7a1796":31426,"6c64b8ab":31427,"53aa87c2":31428,"c3e8dbb6":31429,"379b9d65":31430,"6207a27c":31431,"65aa298c":31432,"65a01fbd":31433,"b816540d":31434,"7de1b0d5":31435,"510ab782":31436,"76688f54":31437,"bbd8e944":31438,"06784b8c":31439,"77239f59":31440,"a952dc30":31441,"18c3457c":31442,"d2bc8ccf":31443,"5f040fd6":31444,"6235727d":31445,"f66d9dd0":31446,"2afb7ea3":31447,"b7e2c01d":31448,"ef0d292c":31449,"4fc922aa":31450,"8a433909":31451,"1424a43c":31452,"3a292a9f":31453,"f12d0cbe":31454,"77b07c12":31455,"8fcb5e2e":31456,"b19824d1":31457,"2c261d5a":31458,"cc97426e":31459,"a9542980":31460,"4b71488e":31461,"2be57d1a":31462,"98780fc7":31463,"8f7693d7":31464,"8737a6ce":31465,"acf267b7":31466,"efd17791":31467,"634414f3":31468,"d83e7cad":31469,"ba53718e":31470,"9de592b8":31471,"a93a2303":31472,"f5540d24":31473,"bc6dfd5c":31474,"05acf83a":31475,"47402dce":31476,"73d2275f":31477,"df7a3984":31478,"ef1d975c":31479,"9c4a00c5":31480,"adf2c3b5":31481,"05e623fc":31482,"efc1443a":31483,"abaa9bd0":31484,"3addd366":31485,"1e89e347":31486,"6d23d2fb":31487,"6ea729de":31488,"6372aa2d":31489,"1b5dc8bd":31490,"70a310c3":31491,"f278fdcd":31492,"2d1387cb":31493,"eb3d1fc8":31494,"fcb32737":31495,"4cf2391c":31496,"dcc12676":31497,"6c1e87f2":31498,"c216820c":31499,"725fe10c":31500,"51bc01f0":31501,"2ed4a3d9":31502,"3b7f7af3":31503,"f4b0a721":31504,"505bbcba":31505,"0d69812a":31506,"38f2f070":31507,"f1bdfdc0":31508,"1d4d3e7d":31509,"432a53ae":31510,"5a9b6a85":31511,"582d4849":31512,"ee933c87":31513,"2cf93c3a":31514,"03f983e8":31515,"4adee9d5":31516,"25c66f42":31517,"3b240543":31518,"4cb8b55a":31519,"638b69ea":31520,"b49f7563":31521,"f854cc43":31522,"2c7b86ca":31523,"729947f5":31524,"cd8ae105":31525,"f32b7ba8":31526,"164febe0":31527,"d7cbf356":31528,"64151dfb":31529,"611d30a9":31530,"ffdc5f92":31531,"b9c33b5a":31532,"ac67581a":31533,"098b53c0":31534,"500a588c":31535,"b47a3367":31536,"48338c30":31537,"c7272ef4":31538,"87cb158f":31539,"e0a3de49":31540,"3072cc4d":31541,"42e643c6":31543,"cdbad3d0":31544,"4e9adf8f":31545,"a3ef00da":31546,"fb030c30":31547,"31d2aabf":31548,"1889b2c6":31549,"4c83d40f":31550,"4e5d8633":31551,"9b7b2e5e":31552,"35e968fc":31553,"12c2bad3":31554,"de7cc384":31555,"88a6ebdf":31556,"8dd8d5a1":31557,"aac95864":31558,"a34c5827":31559,"680d1a77":31560,"9ccbbf5c":31561,"b6c13a6e":31563,"11d2d362":31564,"7f623f8a":31565,"3826eb31":31566,"6ab3f018":31567,"d14ac836":31568,"fbf911ef":31569,"aaccbdce":31571,"781da7d1":31572,"9bed1806":31573,"6f22fc7c":31574,"1f11f8c4":31575,"569ad020":31576,"624fbd09":31577,"99a5c9c3":31578,"51b10e3a":31579,"c939ae73":31580,"bc1aee7a":31581,"c4979d07":31582,"3e32eac8":31584,"5e002570":31585,"81401ea0":31586,"347c746c":31587,"ac03f51e":31588,"f9d6a2b9":31589,"c3bb870c":31590,"32a8e26f":31591,"ecb50d9d":31592,"ce6b3e02":31593,"24b7526a":31594,"d7a199c5":31595,"f9c10465":31596,"3371cfd1":31597,"88099bab":31598,"886fcc4c":31599,"98def251":31600,"865e3136":31601,"601fe1b0":31602,"1f101303":31603,"09c0683a":31604,"6dd0ea77":31605,"9eaac52c":31606,"2f051149":31607,"ebfc50c7":31608,"2bc61884":31609,"e5748450":31610,"c0a5570d":31611,"c982da86":31612,"311060ab":31613,"ee816c28":31614,"d0210784":31615,"96d24445":31616,"65f5d079":31617,"1c12220c":31618,"27e7027e":31619,"06262369":31620,"c4c3ce2b":31621,"c0ae2de3":31622,"2926be36":31623,"0142cea4":31624,"fdb2c912":31625,"824ae025":31626,"38f956ff":31627,"b3ced4ca":31628,"fb71919c":31629,"ee83e360":31630,"0d305c38":31631,"7afd051c":31632,"d4bfecea":31633,"407c8f90":31634,"c282096d":31636,"5b39ce42":31637,"fc7a92a7":31638,"e73fe6de":31639,"76188ba2":31640,"e93e473d":31641,"ef72b1e6":31642,"12baee5a":31643,"c8fa6eac":31644,"aeb7d8ee":31645,"6d8f7b5f":31646,"b5539743":31647,"32a1aa97":31648,"85399f21":31649,"156fd5f1":31650,"63e38bb5":31651,"03c562ee":31652,"da05a386":31653,"39168de4":31654,"5b23d557":31655,"02dc599a":31656,"2e5a59cc":31657,"3ae555ee":31658,"fa2543be":31659,"0157503a":31660,"d099275f":31661,"0bab0a11":31662,"def2db7a":31663,"d2cdfa93":31664,"df399474":31665,"01d25269":31666,"f710e895":31667,"a1ffd983":31668,"9c17dad3":31669,"31a59ec0":31670,"56e1654f":31671,"65aeecd3":31672,"869b58d9":31673,"0076b62d":31674,"dcb623e0":31675,"d3dc524f":31676,"d1253790":31677,"5cb820ad":31678,"339cd6eb":31679,"d80bfd73":31680,"eb78d3e7":31681,"8fef1793":31682,"8c599114":31683,"f73d13b3":31684,"6cc4d53a":31685,"f01708d8":31686,"d6b3b570":31687,"96aff379":31688,"9dc2cb71":31689,"80411c21":31690,"83ce018e":31691,"14c23393":31692,"f8c6a2e2":31693,"39f283f9":31694,"5246fb7c":31695,"4d572c9a":31696,"61aa8480":31697,"7e8fcbdb":31698,"be3c6b0b":31699,"b19eb4cc":31700,"0cfe9f19":31701,"5c9eb477":31702,"33f10ca8":31703,"a70dfddd":31704,"c4a53aa5":31705,"1851aa7e":31706,"479ab269":31707,"8bd8cacb":31708,"12e7f38e":31709,"ab34bb15":31710,"34d3b0c8":31711,"61a10c66":31712,"9bf1b822":31713,"2944915e":31714,"01193d89":31715,"c6be5d5b":31716,"3539985d":31717,"5dbd7a20":31718,"1aee9497":31719,"9348f464":31720,"e9ce9b7b":31721,"006f69f3":31722,"998d0c46":31723,"8d91694e":31724,"379568ab":31725,"4c395cb3":31726,"f52bfa31":31727,"4a22b51e":31728,"9721588a":31729,"d2f48425":31730,"2a06fb06":31731,"9794e151":31732,"08f19f64":31733,"4d943a22":31734,"e8711d17":31735,"8f0a0ae8":31736,"27f77d11":31737,"3f65db59":31738,"2c644003":31739,"9011b709":31740,"a7f1042d":31741,"11bab2e3":31742,"fb90f50f":31743,"3926f66c":31744,"f21be087":31745,"9cc5e824":31746,"7ffee927":31747,"2c8d2040":31748,"bc44dfc5":31749,"350fd1c5":31750,"4a35f489":31751,"fa24c0d3":31752,"b334644e":31753,"d1281a06":31754,"c9010f1c":31755,"39149c19":31756,"554b6bff":31757,"93d8c09f":31758,"438c0c0a":31759,"98b4ad28":31760,"9605167f":31761,"f2ce5a3b":31762,"4d35c9d0":31763,"36a42fff":31764,"de0dbe82":31765,"b5b92c60":31766,"27670c39":31767,"2cb9bebe":31768,"b7fb77b5":31769,"144e2be5":31770,"84a16dd8":31771,"dc2e8448":31772,"4ae54ede":31773,"5790dc36":31774,"9b2c410c":31775,"fa9b1797":31776,"575b2027":31777,"ea527dc3":31778,"197b917f":31779,"3f950cf8":31780,"dc6a65a3":31781,"36e42129":31782,"0f3117e0":31783,"d0fba58f":31784,"b3170493":31785,"971ca31c":31786,"e7de0b19":31787,"eac7d299":31788,"5e65ab75":31789,"70ef8d32":31790,"404a75da":31791,"ab4af0fd":31793,"5c24fb60":31794,"44cfdc17":31795,"fd0d983b":31796,"fb10bd20":31797,"aa7cac03":31798,"9ce9f504":31799,"521ce782":31800,"2abff6cc":31801,"0fff98ca":31802,"92b47e4f":31803,"181ae19c":31804,"e44a3739":31805,"c8494227":31806,"5fd3991b":31807,"acfbfa78":31808,"0c07475f":31809,"0596f299":31810,"ceb2c788":31811,"635add3a":31812,"d3604bec":31813,"80c55411":31814,"d5384a6f":31815,"e3a97fed":31816,"c55d4c8e":31817,"f2c78f5d":31818,"66d713a2":31819,"e8b8f570":31820,"02734b35":31821,"3ccf6624":31823,"25b4de3f":31824,"67493e60":31825,"c70794f8":31826,"dd47463f":31827,"e06f1524":31828,"5ebc5b92":31829,"8115c8bd":31830,"944cc2a8":31831,"399b7d1c":31832,"046885b1":31833,"571f5c02":31834,"84882cfa":31835,"2d6cd966":31836,"eac7b90e":31837,"8c7a85c7":31838,"34538b21":31839,"6ed86bdb":31840,"27584a86":31841,"98a0d200":31842,"71b9f178":31843,"9e8a032e":31844,"f18603bc":31845,"cc43edfb":31846,"64ba512d":31847,"88d5baf1":31849,"c390526f":31850,"abcc9638":31851,"73b7d196":31852,"591331f3":31853,"8d4e1a28":31854,"42a02eac":31855,"b7c05c67":31856,"be1df8e0":31857,"c9aacd56":31858,"beb37131":31859,"d2662d32":31860,"65f16849":31861,"afd5a102":31862,"bb74c313":31863,"f349c34b":31864,"097ca768":31865,"7c8cc625":31866,"371626ba":31867,"848dd149":31868,"bbfb4834":31869,"8de7bf13":31870,"8c911bbb":31871,"71a447fa":31872,"665e3cd0":31873,"90cd5ddb":31874,"7725b072":31875,"d75874b7":31876,"5ed86fef":31877,"c10cc507":31878,"5ddeaedf":31879,"2041f08a":31881,"9d0d519d":31882,"eb82fd94":31883,"ecab1dd4":31884,"79fe660c":31885,"78cd2a2a":31886,"0b2ef315":31887,"60de54fb":31888,"65ef215c":31889,"ac8827f5":31890,"38c479ba":31891,"c4ebd883":31892,"59992dbb":31893,"25646e66":31894,"e0704f82":31895,"1ab20162":31896,"9b22ee23":31897,"33cbb314":31898,"f3af107f":31899,"ca352709":31900,"03ce8204":31901,"484afdc9":31902,"e9123b19":31903,"96eb4f29":31904,"a492796f":31905,"4b6e598c":31906,"a7f3799d":31907,"02e399c1":31908,"87e5bffc":31909,"17a7046d":31910,"d8817338":31911,"8418d151":31913,"0ea50edd":31914,"12ae2393":31915,"859c37d9":31916,"e7cb5beb":31917,"a4f1b956":31918,"d2da9256":31919,"3434e336":31920,"d7daf326":31921,"29e344c6":31922,"940ad896":31923,"edc8c7f9":31924,"1fcfa586":31925,"8c778a1f":31926,"9f70fdeb":31927,"6c6729ee":31928,"7915d974":31929,"77de98ee":31930,"903c9f75":31931,"d2f9d160":31932,"6e2038e9":31933,"ade26225":31934,"6b3151e3":31935,"b138c17d":31936,"d452d242":31939,"b2708adb":31940,"810b8176":31941,"c6173f96":31942,"a9c9990e":31943,"0e57c0fe":31944,"85ff6283":31945,"ae9b7294":31946,"be123e8b":31947,"52a22bcf":31948,"4432bac2":31949,"5478c10e":31950,"2561a9bc":31951,"d81c6482":31952,"932410a6":31953,"7a9aa626":31954,"0ea600d3":31955,"08219296":31956,"12e0dc27":31957,"0df5c940":31958,"11d3e5e6":31959,"2da63f15":31960,"b6aa602b":31961,"c6dbb541":31962,"4d379a3e":31963,"0d172737":31964,"c52e65a5":31965,"c2f608e7":31966,"2d1633cb":31967,"7e212e92":31968,"86a95a87":31969,"26a5d7bb":31970,"48bed0a4":31971,"9d9cdcd3":31972,"f63bd6c3":31973,"d4275bed":31974,"6439882a":31975,"4614b4a3":31976,"db4f6536":31977,"f85181b4":31978,"a0dc7263":31979,"91b680a8":31980,"e95b859d":31981,"4ba21aa7":31982,"bea4c3d2":31983,"ac2e0dbd":31984,"97cbb53d":31985,"16c0b050":31986,"da34cf50":31987,"14c5c25b":31988,"97fd890d":31989,"7ecf53ab":31990,"93022bb7":31991,"a05edf79":31992,"bbd15bd6":31994,"a2d7c10b":31995,"cf0d734e":31996,"9b406834":31997,"b8b82b8c":31998,"ca9f7350":31999,"c2453f72":32000,"8ad1c7e8":32001,"e639fe5a":32002,"f6d9c1fb":32003,"5c81c47f":32004,"d219a0eb":32005,"6b7858bf":32006,"b1e651f8":32007,"da9d8c81":32008,"f10780c9":32009,"be7746c2":32011,"bf2c8f66":32012,"3dbf509b":32013,"66379e5d":32014,"af4c558f":32015,"8ea2c71a":32016,"97d56b81":32017,"1a0dd37f":32018,"34e24d5f":32019,"c95e2ddb":32020,"37d7ead7":32021,"dfcadca1":32022,"d74a83f8":32023,"0c21968e":32024,"b14d1f7f":32025,"031435e9":32026,"604a8110":32027,"bf0fb226":32028,"bfc1cacb":32029,"8081f7f6":32030,"af25c5d1":32031,"84784c09":32032,"13f4016a":32033,"a41e987e":32034,"ab9be03b":32035,"08f41636":32036,"def0fb44":32037,"61327ab6":32038,"d6bb69b8":32039,"564af281":32040,"0ddb40ee":32041,"2a76d05d":32042,"410eb531":32043,"298aa621":32044,"928bda9d":32045,"2b46b316":32046,"178bfa46":32047,"440cf258":32048,"21ca66ce":32049,"49363a2f":32050,"9ce5e116":32051,"e981eb58":32052,"bb8eae83":32053,"95a68709":32055,"0ba1b8fe":32056,"e3ca569c":32057,"ccc18565":32058,"119b0a22":32059,"4464b8e7":32060,"ed41de20":32061,"f24e70e7":32062,"5da19ac5":32063,"d9939941":32064,"76c4c78b":32065,"2fb5354c":32066,"6ca9ced6":32067,"7032b910":32068,"453bf272":32069,"735e7910":32070,"01f2aac6":32071,"c60518e1":32072,"7061e9a5":32073,"26872f98":32074,"453148be":32075,"aa2fbe55":32076,"e146614d":32077,"93039dc2":32078,"64863eba":32079,"f25f8eaa":32080,"019eb4dd":32081,"0635e0b7":32082,"f7e7456d":32083,"fd097d4b":32084,"676e98b8":32085,"24c10274":32086,"b6887e08":32087,"b3fb8760":32088,"8468c155":32089,"f8afad10":32090,"c0ac7f49":32091,"bcee8b5e":32092,"79daf45d":32093,"cb33a55d":32094,"eef9afca":32095,"e301e243":32096,"dbeb77b9":32097,"e7f9390f":32098,"d9451a8c":32099,"1c059208":32100,"bf131bb3":32101,"72dd9afc":32102,"36ce6b11":32103,"2f3b044c":32104,"d72c6d41":32105,"3d11a490":32106,"d26f4412":32107,"013ff15c":32108,"968d2a13":32109,"305fdef0":32110,"ee4a4706":32111,"71a89f37":32112,"bdb300d3":32113,"70880c87":32114,"1b8b6e71":32115,"c3fce12f":32116,"636d0c32":32117,"4b58f03b":32118,"21704e2a":32119,"25ba7663":32120,"087fbe94":32121,"0a1433ca":32122,"5deb657d":32123,"435cd349":32124,"aac16beb":32125,"09977197":32126,"4fe64b07":32127,"4f24c434":32128,"2345a96f":32129,"3dafffcb":32130,"ec34b152":32131,"838f1e0b":32132,"1a2b3031":32133,"fa33b982":32134,"412025e1":32135,"6272a8e7":32136,"828607ac":32137,"fac24231":32138,"01d86be9":32139,"d9bd5234":32140,"904c7162":32141,"98a21b9b":32142,"5d8bccad":32143,"a56e6973":32144,"ca7472ac":32145,"f0216ae5":32146,"94be9a7b":32147,"7da339f1":32148,"7c00bfd1":32149,"52ed4df7":32150,"8c0a8e49":32151,"0a3bcb6e":32152,"386fdcb7":32153,"db1d7afe":32154,"3d0f6ab8":32155,"f997f9c4":32156,"aadf5f83":32157,"74cab10c":32158,"c8daf89a":32159,"54d18c9e":32160,"9a379b92":32161,"7ca9c1f6":32162,"cb175326":32163,"0bc4fb96":32164,"5ab12f2a":32165,"54964ecc":32166,"b7feb411":32167,"b7039653":32168,"1a68fa55":32169,"30def7db":32170,"61810cd2":32172,"4269354a":32173,"62c4801b":32174,"fd826c43":32175,"46c74498":32176,"deac27e7":32178,"27f8c23f":32179,"625eda15":32180,"f6bfb1be":32181,"3d9cbd81":32182,"ff520720":32183,"c233fc74":32184,"fb53afd4":32185,"96f4b348":32186,"24b8b2d5":32187,"0fcfc899":32188,"4315d774":32189,"9de18086":32190,"a1803920":32191,"39974ad5":32192,"46ffc8a7":32193,"caf2f399":32194,"4e668352":32195,"5d53723c":32196,"7262485f":32197,"52e31d78":32198,"c96a7e51":32199,"f0d42a06":32200,"4a882050":32201,"aeee9bde":32202,"3829c1c4":32203,"75d5a7ba":32204,"baaf225d":32205,"08700102":32206,"787099ef":32207,"3849aacb":32208,"cca47749":32209,"00dea433":32210,"327baed1":32211,"21d50e58":32212,"479c33a5":32213,"acc17fd6":32214,"0c130aec":32215,"d8467e98":32216,"0a3e7a26":32217,"64c9d2fc":32218,"a739c68f":32219,"eababc30":32220,"5524ca66":32221,"7b152637":32222,"67cfc98a":32223,"da60987a":32224,"88d5fd3f":32225,"30af039e":32226,"cd3e47e6":32227,"b10d0aad":32228,"ebc8eb12":32229,"d3c83e28":32230,"29e41467":32231,"958881dc":32232,"a1131d3a":32233,"6fe8d7dc":32234,"f067af33":32235,"d3ff9a39":32236,"f4f4a2f7":32237,"fc21a9a3":32238,"7f66b2e9":32239,"c09bfd5f":32240,"628881b5":32241,"7d5fa437":32242,"708767d0":32243,"8e26ed95":32244,"aca0aea5":32245,"6501734f":32246,"4a166255":32247,"fc7572af":32248,"f59c1d5f":32249,"74febc0c":32250,"e1d4adff":32251,"36a2a81f":32252,"1c5959db":32253,"1ec1c01c":32254,"d8e4fad0":32255,"754acb80":32256,"8f4e0d15":32257,"86a0c815":32259,"3d7a2b3d":32260,"e4ff47b5":32261,"8273468b":32262,"8c23b91d":32263,"5518be87":32264,"21f78659":32265,"478feb4f":32266,"b0d20920":32267,"17c36a55":32268,"e339ce4e":32269,"f503fd26":32270,"e83ef93c":32271,"00fcd8c0":32272,"1260ca8d":32273,"6d61e68b":32274,"8a9f08af":32275,"c2334251":32276,"bcaf37b4":32277,"146d05f2":32278,"024451d7":32279,"4a7cde9a":32280,"8e4c3ee2":32281,"4c5e4a4a":32282,"f59ad499":32283,"9c3bda26":32284,"b179426c":32285,"058d5e7f":32286,"bef74110":32287,"e2e3ae9f":32288,"e46057ae":32289,"1195480a":32290,"e75e51b1":32291,"d0f25620":32292,"d54d3bcb":32293,"f3aa1a59":32294,"e6fd083a":32295,"9aa68df8":32296,"7e7e4758":32297,"2ed11853":32298,"34907c10":32300,"0906ec3f":32301,"bd7330aa":32302,"f28cf758":32303,"c6beaeaa":32304,"c2af3299":32305,"db73cd9b":32306,"41fea30b":32307,"53bf4da5":32308,"bdc1e2e0":32309,"78c96d13":32310,"67ab7d80":32311,"331c4931":32312,"69439ed0":32313,"f471a212":32314,"a736fa30":32315,"69ec7a00":32316,"5c51ec32":32317,"fb5fc64a":32318,"60d9cabd":32319,"60b78591":32320,"e617358f":32321,"b53c7d7b":32322,"d6d93612":32323,"a9b0dc65":32324,"2dfb06c7":32325,"b14e5ffe":32326,"f0c4f3ea":32327,"2f1dc5db":32328,"ad226578":32329,"3b471b18":32330,"61d48c7a":32331,"eb90b744":32332,"a4129b63":32333,"880dc12a":32334,"ee9c092b":32335,"ac22705f":32336,"1ae63f3e":32337,"e8fe91e6":32338,"2a9d812f":32339,"2782128f":32340,"b9eecc82":32341,"31e610f2":32342,"55048a4c":32343,"343c1f78":32344,"2d0905bb":32345,"f5d47bde":32346,"299972bf":32347,"9289dbc3":32348,"9aec0c2e":32349,"305d6aea":32350,"44eecc94":32351,"bf1658a7":32352,"7e9e3a6a":32353,"607e8310":32354,"42e8029f":32355,"b21e967a":32356,"46e75b1e":32357,"fbf5de7a":32358,"5a640a3c":32359,"7497391a":32360,"9a9245d8":32361,"302374bc":32362,"4931f4ef":32363,"c3e269e1":32364,"ce2613e3":32365,"26fd409b":32366,"95ada7c6":32368,"f88cfa58":32369,"cab67e2b":32370,"ef6eb013":32371,"8a066dec":32372,"cda43a5e":32373,"8309286d":32374,"4fede7dd":32375,"71544ee1":32376,"6da23994":32377,"aa9c52be":32378,"aaa54e80":32379,"60146e54":32381,"2dc13504":32382,"2da4403c":32384,"9609c34f":32385,"edb1647b":32386,"5dabbc3d":32387,"f221852f":32388,"712eac36":32389,"36e58f48":32390,"07dc100a":32391,"421a8503":32392,"70e242a9":32393,"0c0a7921":32394,"d2380e17":32395,"7f215fbe":32396,"81fcb8c7":32398,"f5e6ab7f":32399,"8300fa5e":32400,"3fcc42e4":32401,"c38a0bbf":32402,"095e6b91":32403,"0e0fe6bd":32404,"c544a547":32405,"35b70e46":32406,"93f3fdfa":32407,"dcf95405":32408,"6beaae10":32409,"b33c8e4a":32410,"436fdeb2":32411,"20d6aeb9":32412,"c0b5be53":32413,"45826b51":32414,"61607b64":32415,"7a3d85cf":32416,"e20f60ee":32417,"6167d09b":32418,"5faeb829":32419,"9b1881a0":32420,"119738d0":32421,"b89387c3":32422,"5e616672":32423,"35dc0a5c":32424,"735d5c7d":32425,"38c45068":32426,"3814b7ec":32427,"bcd454d7":32428,"d4cc6f01":32429,"8fe2200d":32430,"70defe95":32431,"bd53ec6f":32432,"82892de0":32433,"4c4cd544":32434,"a587c2f9":32435,"910fe863":32436,"09a0327f":32437,"84c188a3":32438,"08a5ca6c":32439,"ee788990":32440,"0c86fba7":32441,"715eae22":32442,"311bc3cb":32443,"1e5f1be2":32444,"f56b3b0c":32445,"c7f42c47":32446,"e5339b05":32447,"8ba30b66":32448,"a3825128":32449,"d718f59c":32451,"dc7168c7":32452,"203daad0":32453,"4ea08465":32454,"49909aeb":32455,"e62a1ea9":32456,"dcadda15":32457,"6457b644":32458,"d4a17192":32459,"97211cc4":32460,"d30c0a33":32461,"59aee443":32462,"6d16eae6":32463,"9cd59d31":32464,"2ac6a8c8":32465,"8186be36":32466,"388bfea0":32467,"f23e06ad":32468,"10f9cfbe":32469,"e243635c":32470,"6a0ecaec":32471,"9218b328":32472,"fe8ff61d":32473,"924f8b9d":32474,"72a75c5b":32475,"c72b6d7e":32476,"9e87afc9":32477,"6244c79c":32478,"7964bf68":32479,"979adf0e":32480,"cee2eab2":32481,"b31874bb":32482,"c246a632":32483,"a63165e9":32484,"e0a605fd":32485,"2b4a6192":32486,"5688b420":32487,"05ddd509":32488,"08cbee7a":32489,"e000f95f":32490,"07244040":32491,"617352fa":32492,"fa69a380":32493,"6158d325":32494,"e855ac06":32495,"47afb63d":32496,"e09c94bb":32497,"a709dd47":32498,"102ebde1":32499,"166e0666":32500,"c15f49cd":32501,"67d8dd42":32502,"6b13d96c":32503,"a2a33c18":32504,"48a71075":32505,"79eeb781":32506,"918e0a7b":32507,"38a2f1f6":32508,"118b3873":32509,"03bdd5a1":32510,"a32d6c8b":32511,"0a64aec2":32512,"97149c66":32513,"40027f40":32514,"4f9d61e1":32515,"ac948dee":32516,"0cb10e30":32517,"8ffb444b":32518,"bda693a1":32519,"14d5c936":32520,"2e7a4277":32521,"99d94ddc":32523,"6d122f0d":32524,"291f9d9c":32525,"d94cb21d":32526,"847b5210":32527,"a771ad61":32528,"8c94ca7e":32529,"475ea2fd":32530,"9f67b6a3":32531,"ec210a6c":32532,"3394656c":32533,"393c84a7":32534,"78b6a5ae":32535,"0d3eda59":32536,"c28305f7":32537,"12b15a9c":32538,"872a2929":32539,"d2b9287b":32540,"a3405e39":32541,"08c46c65":32542,"1906a38e":32543,"bcd1eeb3":32544,"79ac75db":32545,"3f128f44":32546,"0dbb2100":32547,"3292feb7":32548,"4c1fd2c6":32549,"790323ae":32550,"e727162c":32551,"36ac7f7f":32553,"a1c48087":32554,"1d3c4a51":32555,"a889c116":32556,"b3dd6b55":32557,"c6573fb6":32558,"f6749751":32559,"17a1bace":32560,"9595e88a":32561,"9e9b7952":32562,"c87d8ae6":32563,"aa174134":32564,"6e996fbf":32565,"58ac6207":32566,"c2bb4efd":32567,"d1707f42":32568,"a39b6e4f":32569,"8a981cf6":32570,"577d019a":32571,"e9c6c52d":32572,"291a1dd4":32573,"1cd127e9":32574,"c7695dce":32575,"a006c14a":32576,"d61a2c3f":32577,"659463e8":32578,"e84940de":32579,"379d1d35":32580,"21db3abc":32581,"b3a99948":32582,"12e774b2":32583,"259ef286":32584,"fb9b1317":32585,"e34696dd":32586,"1d00212b":32587,"f63fc931":32588,"f96bfac3":32589,"82039c6e":32590,"3c48c401":32591,"89e99397":32592,"b333a838":32593,"3e439d31":32594,"11c47ab7":32595,"fdc31d4c":32596,"f25acb21":32597,"852f61af":32598,"3e8e59be":32599,"d341dc2f":32600,"11dab918":32601,"69360aa9":32602,"bbae833d":32603,"feeb19b0":32604,"ed6914a3":32605,"c7f5f62e":32606,"8c1467dc":32607,"f9e2a290":32608,"ad02a3f3":32609,"165a7faf":32610,"f792953e":32611,"31c67659":32613,"c2caaf97":32614,"14e88bc0":32615,"37061eae":32616,"cfe1cf73":32617,"7160d578":32618,"df98be46":32619,"47d4aa84":32620,"d33c88ea":32621,"7dd9b8c6":32622,"4488a9ab":32623,"e6f6dfc3":32624,"c61fba64":32625,"a37554a2":32626,"53ce9713":32627,"0c5b7545":32628,"2b3de698":32629,"f8085eb5":32630,"e4075bf4":32631,"4ebf223a":32632,"021829f5":32633,"a4959b52":32634,"090256a5":32635,"633bf4db":32636,"3ff0052b":32637,"d979a134":32638,"1a0b12ee":32640,"5428a322":32641,"afe72afa":32642,"a022c78c":32643,"21e96864":32644,"64dc7e18":32645,"e670875c":32646,"8d539d8a":32647,"c8dbf077":32648,"1a121984":32649,"7d556a4c":32650,"ac5e4f00":32651,"42e7fb4d":32652,"20f1a240":32653,"6d05c04e":32654,"73040eae":32655,"0dc361fa":32656,"e856e523":32657,"3e9985da":32658,"0d129105":32659,"8b6138f1":32660,"ba569164":32661,"c8ad7ee1":32662,"37c55801":32663,"cb910f3c":32664,"560ff321":32665,"d90fc0b6":32666,"64d30130":32667,"cbf74922":32668,"671c524b":32669,"4ab783b3":32670,"1154c84c":32671,"210d1b01":32672,"6f47ec1a":32673,"c8bc07e3":32674,"a4ab3dd1":32675,"caac335d":32676,"0bf97eaa":32677,"0f0127ff":32678,"dcc15f47":32679,"3cc0d367":32680,"5721ebb3":32681,"15e19991":32682,"de54e6b5":32683,"158e488b":32684,"ed11c548":32685,"fb197349":32686,"98b28fdd":32687,"3d6ab7cb":32688,"a7c907c5":32689,"6e7e701b":32690,"82cbc793":32691,"bee983ba":32692,"bee650fa":32694,"59a7edcd":32695,"df364e07":32696,"bbdbbd14":32697,"8d448fc7":32698,"cc2e058c":32699,"22d2e496":32700,"af17a8a2":32701,"e08d9ff2":32702,"d8b296f3":32703,"a99803bc":32704,"a0905b5d":32705,"b4bbbd74":32706,"bd36d77b":32707,"22c4bc14":32708,"7b256f9f":32709,"57e937e6":32710,"f5503a66":32711,"f72371a5":32712,"16bfdc1a":32713,"34de7c0e":32714,"1e7d0805":32715,"dc90e3e6":32716,"9724a1b5":32717,"4f9d6af5":32718,"a2c2d135":32719,"4fc82349":32720,"901930d2":32721,"a1e9ab9a":32722,"737cdc29":32723,"921ee9c2":32724,"95dbc30e":32725,"ee5f4584":32726,"2fd12ae7":32727,"1d42421a":32728,"afc69c1b":32729,"2e1beed4":32730,"efd865a1":32731,"91e62649":32732,"b47c8388":32733,"4973e221":32734,"fcf7795e":32735,"788d49ea":32736,"d25b31cc":32737,"67a8dd67":32738,"b9b8cad0":32739,"7425b03d":32740,"27e15800":32741,"0042b63f":32742,"78d20d18":32743,"019bca52":32744,"85f91e37":32745,"4c228422":32746,"9aafb7e6":32747,"a18a2a7d":32748,"f98db5ad":32749,"a5f44cb5":32750,"2377316c":32751,"c314638b":32752,"5230e4f6":32753,"1d833d1a":32754,"b366dc55":32755,"f8e06276":32756,"6e3ea512":32757,"9180349e":32758,"6f9e36e9":32759,"8fb7240e":32760,"aeebbac6":32761,"aa7af0bd":32762,"8adfc4b4":32763,"cbcbfb1c":32764,"2f3e4221":32765,"6362d3bd":32767,"2a331df7":32768,"f94a786c":32769,"93dd312b":32770,"8dc3ae10":32771,"9aee4abb":32772,"13622fc7":32773,"5b01a67d":32774,"721b82c5":32775,"0314d2a1":32776,"b4fba317":32777,"465ec4ee":32778,"f2effabb":32779,"ad96b82a":32780,"499640f0":32781,"1e9f2b0b":32782,"4c2706c7":32783,"dd927072":32784,"235cfb6b":32785,"c856aa25":32786,"3fd61e05":32787,"192546cb":32788,"400df45d":32789,"2a7ea1c1":32790,"e4ceba74":32791,"d2e7ac85":32792,"f4ca45eb":32793,"0d0b666f":32794,"1195dbfa":32795,"a84e87c2":32796,"387aaa66":32797,"ee2657c6":32798,"fe1101d6":32799,"0efb2be7":32800,"39486be5":32801,"4e4472bf":32802,"34a3f715":32803,"15dc7aa0":32804,"d0900bff":32805,"9208b12c":32806,"5fc843b8":32807,"892c5dfe":32808,"3231f58f":32809,"20323eae":32810,"1a18dc4e":32811,"6bc62615":32812,"a501b0c0":32813,"05da98aa":32814,"0cb3694b":32815,"e5e99c6a":32817,"2ff34bfc":32818,"01faad32":32819,"73fecc95":32820,"2871efc5":32821,"8e806411":32822,"2a4c86b1":32823,"f3a44f09":32824,"7bb62fb8":32825,"d8c184c3":32826,"b42d1903":32827,"76914ed0":32828,"5cef7cad":32829,"020c19df":32830,"84f68d8c":32831,"9199364a":32832,"45eaaec0":32833,"6837a7b7":32834,"3f5761f4":32835,"f12ff30c":32836,"5768a3fc":32837,"8ecea505":32838,"e040a9af":32839,"b3ccfa6d":32840,"9814b5ad":32841,"8260ef52":32842,"591ce05b":32843,"c6951096":32844,"72cd5417":32845,"cc079697":32846,"0f7283f4":32847,"26628dce":32848,"c141d382":32849,"71695a81":32850,"2a31bafc":32851,"2b97c802":32852,"4c12083f":32853,"adb6e6dd":32854,"ce2bba32":32855,"ec83ed60":32856,"d90408e2":32857,"e39e2982":32858,"10ac13e1":32859,"adae9f4e":32860,"535e1db2":32861,"e8961a04":32862,"e7943b22":32863,"ab310422":32864,"f6fa56a2":32865,"ebe104be":32866,"317b06d8":32867,"6b7c5d7d":32868,"4b9c6036":32869,"dbcbc9ef":32870,"740f29de":32871,"5650d7c3":32872,"702c7771":32873,"931958cc":32874,"f26aa789":32875,"c06ffe92":32876,"3ece4406":32877,"71655d0a":32878,"893acf53":32879,"a74612aa":32880,"4ec4f6a8":32881,"bef22dbe":32882,"621dedf6":32883,"0db5f7dc":32884,"0d976be2":32885,"2dad7219":32886,"938c4737":32887,"4fbf11e6":32888,"132afe33":32889,"cfd68df7":32890,"07e81891":32891,"d9462dee":32892,"80da52df":32893,"5c41e45c":32894,"ca1e5879":32895,"00ef8963":32896,"cd7564ea":32897,"7ba59164":32898,"727f7861":32899,"dfe96749":32900,"1175dc06":32901,"23d25cd3":32902,"40b1fce3":32903,"48c96e8f":32904,"5d8acb64":32905,"9098de5c":32906,"ecf614c7":32907,"ad3dd0ef":32908,"1eb0fce6":32909,"538450e0":32910,"f2ed693d":32911,"d298b61c":32912,"e7ab1b56":32913,"a0685b3b":32914,"5eca6034":32915,"3c4bbb30":32916,"a50964fe":32917,"5a252da0":32918,"4016ffba":32919,"f3525fef":32920,"c3ce3d6a":32921,"b5400ad0":32922,"680b9d1b":32923,"d86be150":32924,"ca6d2837":32925,"4d907502":32926,"442960cf":32927,"2bc8ed32":32928,"a0569acf":32929,"92c28aa7":32930,"4ac82ab0":32931,"820cf4e1":32932,"a5921c10":32933,"d0cd2f67":32934,"4bfaa9f1":32935,"e882789f":32936,"4a310f27":32937,"d20b42cc":32938,"75ee43ad":32939,"ad9333ec":32940,"c2a0f789":32941,"f727575c":32942,"89a34ff5":32943,"b3a82180":32944,"652d3499":32945,"ec25b3c5":32946,"0c2fdc13":32947,"ccf6ffd7":32948,"aec330b2":32949,"6cad36ff":32950,"39c9df29":32951,"40172e48":32952,"a025fc7e":32953,"0decf8a9":32954,"4a176042":32955,"4547a92a":32956,"ed89a1a7":32958,"b3b902e5":32959,"4c32f0e1":32960,"5a1b6100":32961,"b1c5554d":32962,"6b11c1c8":32963,"78a5d2e1":32964,"8de9b07d":32965,"96316f72":32966,"b904fe51":32967,"dc377111":32968,"cbd7d802":32969,"9699bc07":32970,"a5c23183":32971,"a561eb76":32972,"e9c99d6e":32973,"92437bbd":32974,"3c1d4fb5":32975,"c22ff98b":32976,"cf9d909f":32977,"bbe65fb3":32978,"15fe0913":32979,"a77d1d77":32980,"f82ea1b8":32981,"0a47c43d":32982,"82373bc4":32983,"f929c6a0":32984,"867fc949":32985,"7200a37f":32986,"3d9be980":32987,"7b039c44":32988,"8b07521d":32989,"9c4a6e1d":32990,"a0764703":32991,"34afdc59":32992,"61deafd9":32993,"1fa457ec":32994,"74294e88":32995,"36116e37":32996,"e84ca707":32997,"e3989c0d":32998,"b83828f8":32999,"e49cec3e":33000,"2d302dda":33001,"8ae306f5":33002,"0b0df95d":33003,"a5131b6a":33004,"e48a09a7":33005,"07a32af9":33006,"b0a3570f":33007,"1117236c":33008,"6fc52d84":33009,"0f8b2c2f":33011,"c4b82f32":33012,"f699d011":33013,"e4b722a0":33014,"ff693971":33015,"d10db79e":33016,"7fd0204e":33017,"d61fa8ea":33018,"fa89fcdc":33019,"93eec3f0":33020,"554708bd":33021,"1cd3ccf2":33022,"0b8bd6f9":33023,"4e5639eb":33024,"ebbcd3df":33025,"16a5a4e5":33026,"fbc69bd5":33027,"d040f316":33028,"2b2ebdd3":33029,"a125f11d":33030,"0f08d578":33031,"7a670319":33032,"5125d0e9":33033,"0b4ccd95":33034,"809b7eaa":33035,"a99a8e5a":33036,"87bec139":33037,"33a37277":33038,"a6e375dc":33039,"44332b19":33040,"5550c756":33041,"1e133f9f":33042,"afe3744a":33043,"a7739434":33044,"d5f7768f":33045,"af8e6905":33046,"47c7a534":33047,"c7741879":33048,"94072ae9":33049,"5d7cdb09":33050,"7f76fd4b":33051,"e71d3056":33052,"74fe70c9":33053,"72abd14f":33054,"871a524a":33055,"296d5f95":33056,"8862c8fb":33057,"cf596ea1":33058,"0a1a538c":33059,"0d63d02a":33060,"a95a8b6f":33061,"723394c2":33062,"e3a672cf":33063,"d14dcc3f":33064,"0214935e":33065,"0d8e1035":33066,"e12675ec":33067,"82b38100":33068,"8bce9aaf":33069,"7b650928":33070,"05c08de5":33071,"567f41c5":33073,"d5fb3dc5":33074,"442876c3":33075,"d2b34534":33076,"0661eadd":33077,"885245bf":33078,"fbee88f3":33079,"6003ed0c":33080,"9c5a91e6":33081,"2edf84f0":33082,"f08b66ea":33083,"5ad57b30":33084,"560d1362":33085,"4db42e52":33086,"68358b9d":33087,"c20db847":33088,"d13e4f00":33089,"c2be5f2a":33090,"fb47de28":33091,"c6d45db8":33092,"13c03cdf":33093,"1e16ef0e":33094,"f8735106":33095,"2bccedd9":33096,"07c2b50c":33097,"78b5cb7d":33098,"a7c2f492":33099,"38cfeb17":33100,"026c1c5f":33101,"b9acd744":33102,"a0fb7d9e":33103,"8f29e17a":33104,"534b3b95":33105,"fa262911":33106,"9ae3aca9":33107,"71eefd16":33108,"fd5e2c60":33109,"71383baf":33110,"66e65cd8":33111,"a8f98a01":33112,"025131a9":33113,"c8c4cf6f":33114,"686b39f4":33115,"5eb438a9":33116,"5c473e85":33117,"7ff67915":33118,"298a8bf5":33119,"8af9e46a":33120,"5e88129e":33121,"bfbe4b9d":33122,"b4678492":33123,"44bb72ec":33124,"361e179a":33125,"ed7b7825":33126,"8ad5c1ff":33127,"2b72198f":33128,"2deb1d00":33129,"d9219fc9":33130,"b5032ac4":33131,"056dab66":33132,"83c4e06c":33133,"552086fb":33134,"e562747e":33135,"39a9f982":33136,"4056cce6":33137,"d633f1ce":33138,"d5edaab7":33139,"a1ae8bc4":33140,"8c297f35":33141,"4aa4a9e5":33142,"d87ea3c6":33143,"0feddf1d":33144,"403252d1":33145,"1b9d6ed9":33146,"4339257e":33147,"49b4324d":33148,"932e5f21":33149,"dda52c23":33150,"76633fbd":33151,"ea37e005":33152,"0830490a":33153,"5a0058b0":33154,"6515b6cf":33155,"ce54ca2c":33156,"b0f6e013":33157,"363a60b1":33158,"715953a2":33159,"5e294777":33160,"79b52fbb":33161,"7d7b8caf":33162,"423f85a6":33163,"f7de24a2":33164,"0e10f8a2":33165,"235916fc":33166,"29557e74":33167,"fab6ca41":33168,"15c3a42b":33169,"6f97422b":33170,"567384b6":33171,"0a97e535":33172,"8cc28a67":33173,"a1299bea":33174,"ae7b7969":33175,"5e79c841":33176,"9afb45d5":33177,"5c5abe46":33178,"4afc6937":33179,"a8c5944d":33180,"9de795bd":33181,"08554a53":33182,"4fd8c934":33183,"4246dd45":33184,"bb6dd58e":33185,"50dddfc6":33186,"8aa572d6":33187,"c61f111a":33188,"65e15db5":33189,"36b1198e":33190,"8f968210":33191,"59d66b8b":33192,"d2a7ac06":33193,"dd63497f":33194,"76bacb0c":33195,"f2ef4cde":33196,"1cb8c894":33197,"1ce8778b":33198,"2628b11e":33199,"5e0c2479":33200,"ca8d138f":33201,"9dd926df":33202,"ce6547d2":33203,"77159cd4":33204,"11787b2e":33205,"3acdf8b3":33206,"a0c67214":33207,"8ba3734d":33208,"ba33efc1":33209,"5a0f4d1b":33210,"47b3879f":33211,"741f4e98":33212,"e6e34f6c":33213,"f6aa54f9":33214,"326251d5":33215,"162fc5aa":33216,"eb8c7e61":33217,"a7fc5ffa":33218,"95f1d3a7":33219,"4fdf6641":33220,"fbc93daa":33221,"f6c48f4a":33222,"cdc534f0":33223,"2db2303c":33224,"271f62c5":33225,"f5423979":33226,"5da31c1b":33227,"6f73850d":33228,"2d922b9b":33229,"11c9a8b3":33230,"ab5354d6":33231,"0f70c1fa":33232,"fe0b7be8":33233,"247c44bc":33234,"41ce5e4e":33235,"0d0029fa":33236,"da7be0f5":33237,"5dd13f45":33238,"7379a37e":33239,"f91bb12b":33240,"f1660808":33241,"fffe1927":33242,"b6c93d78":33243,"5a0cc9a3":33244,"0078d9bb":33245,"e4e7ef1e":33246,"0d3941d9":33247,"58f698d5":33248,"3b6a8c9f":33249,"9d1578bc":33250,"facd1485":33251,"1c2e13fd":33252,"c7ae646b":33253,"8a681294":33254,"6d1488a3":33255,"72e1770f":33256,"c592cd10":33257,"c88fb5b0":33258,"c75115e1":33259,"cac0088f":33260,"286826b5":33261,"28c112be":33262,"fa754719":33263,"bed17e99":33264,"8e14652d":33265,"953739fd":33266,"53419eae":33267,"4f5049ca":33268,"4c203e84":33269,"15a815e7":33270,"00cdb423":33271,"92ab8031":33272,"cff632e0":33273,"bb6e5a29":33274,"051964f5":33275,"3ca8b189":33276,"1fbf000e":33277,"f2566097":33278,"eb8d45f9":33279,"416dd7d7":33280,"0e4f5ae5":33281,"3cb93e18":33282,"a5277134":33283,"dcb3ac4c":33284,"b7b9fa5e":33285,"e34a68de":33286,"fd71d9bd":33287,"6ff99ee5":33288,"20516db5":33289,"e467ac54":33290,"cb54c417":33291,"9b7f7543":33292,"c1dfcdf7":33293,"fedb1e9d":33294,"bd93909d":33295,"75c4df1d":33296,"7127cc43":33297,"e2752a0b":33298,"6c18a99d":33299,"a0d51adf":33300,"46854b4e":33301,"0e308921":33302,"540722d0":33303,"9ed9da20":33304,"113527d3":33305,"a903a867":33306,"17f0415d":33307,"04026984":33308,"8fd3f98b":33309,"4f63eb34":33310,"8a88d293":33311,"0ba214c5":33312,"370569d9":33313,"ecbc52d1":33314,"44378e7f":33315,"b116d288":33316,"44b46d3d":33317,"9c391c3e":33318,"8a654180":33319,"858c9039":33320,"62e35a28":33321,"5ded7400":33322,"497ad0f9":33323,"3a7bc6c6":33324,"4da61be2":33325,"5e6a2f36":33326,"8cdb80fc":33327,"c3773ce7":33328,"a9e72cc4":33329,"9dbbb30b":33330,"edd28286":33331,"189ccc1d":33332,"5b743ffc":33333,"95dd7f8c":33334,"690f51b0":33335,"186ecec5":33336,"cb8db00a":33337,"cd0eee76":33338,"adf81cdb":33339,"fbd750cf":33340,"b61f8c7e":33341,"06fe66a6":33342,"0fcb2da0":33343,"68c27155":33344,"664d3622":33345,"31af8fe5":33346,"563e89bc":33347,"82baa63b":33348,"97f8dbd8":33349,"a58fd5e1":33350,"5fc8fa16":33351,"252ce127":33352,"db5c27ec":33353,"1cd15230":33354,"c90d08f3":33355,"3b28b4a9":33356,"47f69bc0":33357,"d02de440":33358,"d5ea1682":33359,"9afd672d":33360,"5bc6a973":33361,"a9e20219":33362,"425e484a":33363,"e507c758":33364,"6bf8cf33":33365,"f09c9ab1":33366,"5cb7e7a4":33367,"75aa9569":33368,"92b86888":33369,"21a6e60b":33370,"770df9b3":33371,"624a4e5f":33372,"27b9a1be":33373,"fa914bb5":33374,"f5217d41":33375,"60a062e0":33376,"f0e2b166":33377,"deaef3a4":33378,"38b6ee56":33379,"2a4d418b":33380,"5671acfb":33381,"241c168b":33382,"4a6be48a":33383,"92569a74":33384,"01a5c9a1":33385,"b77948bf":33386,"fb92c578":33387,"606cad78":33388,"17672d79":33389,"118168fa":33390,"a7c0c2f8":33391,"81ac5263":33392,"23a13fa2":33393,"dd7fafbe":33394,"688f0615":33395,"53795aca":33396,"23ae8c7d":33397,"d7c6e0f6":33398,"1dec596b":33400,"8015c7aa":33401,"e8897ead":33402,"cbf76196":33403,"291ab679":33404,"024d50df":33405,"06d79ddf":33406,"4eaa94ac":33407,"6c66142e":33408,"edd46d8a":33409,"0db95cc0":33410,"8f8d33d0":33411,"4ea743c4":33412,"e47be755":33413,"abdd630c":33414,"e6309cd7":33415,"48850f1a":33416,"698f7564":33417,"330abdb7":33418,"ce97b4c4":33419,"86ae64aa":33420,"3596017c":33421,"fef45026":33422,"1686618e":33423,"ac79e12e":33424,"bdea608c":33425,"2844fd96":33426,"e4465a50":33427,"9f71c8a0":33428,"395f4ba3":33429,"50f87f81":33430,"995a45a5":33431,"e5c96dac":33432,"e8c717f7":33433,"d5dbcbc1":33434,"54b96efb":33435,"9b94f1d0":33436,"fc18a547":33437,"d40b6a0e":33438,"4b7448d6":33439,"a46976cf":33440,"43f48f00":33441,"922f516b":33442,"1cbe7948":33443,"66a83cc9":33444,"b8f4dacf":33445,"e125fb85":33446,"c00089b5":33447,"3d84c17d":33448,"d4e1750c":33449,"6f831026":33450,"ab07a345":33451,"ac1a2024":33452,"5204f3b1":33453,"ec5753b4":33454,"6f2758e1":33455,"0b145121":33456,"7dda22c4":33457,"c63afa61":33458,"e72a32e9":33460,"3436808e":33461,"4f9e223e":33462,"6fabe783":33463,"7bdbeb4e":33464,"fd4659d2":33465,"00b38717":33466,"0266dccc":33467,"d3daaced":33468,"56c9a97d":33469,"c35207c2":33470,"c278b86a":33471,"1eca17bb":33472,"588463e5":33473,"a3d8569a":33474,"c1dcd004":33475,"35eb733d":33476,"19569c68":33477,"6df09a78":33478,"7b69e98b":33479,"84d9d150":33480,"7ff7de2b":33481,"2b412eaa":33482,"78c8ded0":33483,"8cc137c4":33484,"f0536d28":33485,"9f41e10a":33486,"7d8d52c5":33487,"cf943ab2":33488,"48701d8a":33489,"13d31111":33490,"7b59da81":33491,"1ef54a30":33492,"c80039fa":33493,"6b1be5f7":33494,"3c427ae4":33495,"6158a055":33496,"626a67dd":33497,"bf815eb3":33499,"47a80f05":33500,"3d8ec1b6":33501,"3ad1566c":33502,"afc40f34":33503,"155d2361":33504,"1fc1c4b7":33505,"2495a264":33506,"5f9d4337":33507,"eac2560a":33508,"e1617d42":33509,"9fb154ba":33510,"11a24255":33511,"d8c30c42":33512,"9c1e8acc":33513,"0f58562f":33514,"f2cdab87":33515,"ac393418":33516,"19aeeee0":33517,"42ce4ee0":33518,"b69e78c2":33519,"5c145600":33520,"a503cf99":33521,"541c048e":33522,"87bc96e3":33523,"ec815bf3":33524,"b6425c22":33525,"930fed9e":33526,"ac459704":33527,"a513ad5c":33528,"8e5fa302":33529,"6ed8df32":33530,"97bd7eb7":33531,"5e8248d6":33532,"d49f1ff8":33533,"c7c45b93":33534,"9dabb39e":33535,"63d40b88":33536,"76b1e5cc":33537,"78755f13":33538,"51f7d8e8":33539,"5ea055f3":33540,"0dfdfbe8":33541,"05778b0a":33542,"9b79a10d":33543,"bf8c01a9":33544,"7640a857":33545,"87f02b2f":33547,"dbd3fa59":33548,"129ba21d":33549,"6ec97a37":33550,"bd20446f":33551,"e9bceeed":33552,"ca981afc":33553,"62cbc3ed":33554,"024e8969":33555,"7e075972":33556,"9925d57c":33557,"c50104e3":33558,"bc4578f7":33559,"40cd6d3b":33560,"029051d2":33561,"44a0af71":33562,"9f00895c":33563,"4fa49572":33564,"215d1152":33565,"ac6e00aa":33566,"01910e64":33567,"48d1c451":33568,"2a2cad07":33569,"d2f25d62":33570,"e17c925b":33572,"c20ff3ee":33573,"e135e352":33574,"c436ffb3":33575,"8427b182":33576,"76934aa2":33577,"47d49d3e":33578,"12e1a0ad":33579,"88fc6745":33580,"7f4370eb":33581,"2d4d7459":33582,"d0dbe1c4":33583,"111f41bd":33584,"c41410ae":33585,"2b5226cf":33586,"208b1c8e":33587,"351748a6":33588,"84d8890b":33589,"e4ab43ab":33590,"31e1abda":33591,"bc77eba0":33592,"734d4b41":33593,"545bd84f":33594,"a6ca1bf7":33595,"7bf89e0c":33596,"ed306191":33597,"77961b1c":33598,"be42b35e":33599,"b76bab36":33600,"69d88f59":33601,"8527bb28":33602,"bc82b801":33603,"2b9ce625":33604,"a0350286":33605,"93a2103b":33606,"417ff0ee":33607,"9d5ddec0":33608,"b1b0afa5":33609,"2c4bb9c5":33610,"0267f343":33611,"ede18ba8":33612,"1bb694aa":33613,"71ddbe6c":33614,"ab588c3b":33615,"52a7b797":33616,"95710b1d":33617,"86b3e6a3":33618,"c845efef":33619,"d8ff6555":33620,"119a3596":33621,"d96f17bf":33622,"a53dab02":33623,"13eeb179":33624,"17ec19d1":33625,"44a613e6":33626,"24ab2391":33627,"a7b6b190":33628,"05ba73a9":33629,"8f11365f":33630,"3f54603e":33632,"75b39fba":33633,"336f3cbc":33634,"b03630b3":33635,"ee115942":33636,"09f6904d":33637,"d3c8aeee":33638,"df7c5d01":33639,"fcec5f18":33640,"897f2f45":33641,"1d74c50b":33642,"fd5550a7":33643,"a45b4ee6":33644,"2def808c":33645,"567c0024":33646,"147b41e2":33647,"c3cbf08e":33648,"e43b2e3e":33649,"fb54d3ef":33650,"6e0c5e61":33651,"7b574a28":33652,"a55a62b6":33653,"88f9278d":33654,"3c4b9dec":33655,"5b2928f3":33656,"b5e2e207":33657,"82851fe8":33658,"51b26fb9":33659,"3266bb0d":33660,"7133b748":33661,"94ea1414":33662,"4e9bd60f":33663,"ba0e3a62":33664,"45dc1e59":33665,"4aa8739a":33666,"610528c5":33667,"0d8a1e40":33668,"2f6298d6":33669,"2e4c365c":33670,"dd6571be":33671,"033e063c":33672,"ed66ae4a":33673,"e214d881":33674,"903a6400":33675,"b3161ebb":33676,"6a7d9dff":33677,"4674f0e3":33678,"f4073259":33679,"bd8eccb1":33680,"03a6c036":33681,"b186e659":33682,"fbab56af":33683,"3a0a4a9c":33684,"8e95f90c":33685,"c212fe5c":33686,"a4f5ba0f":33687,"9dbe0893":33688,"a196040d":33689,"5a764ed9":33690,"c43a882c":33691,"6fe84a26":33692,"a0b71d3f":33693,"35d98661":33694,"59e30ad3":33695,"cc81a448":33696,"e2219e99":33697,"d1f41175":33698,"c3ac46ce":33699,"dd674005":33700,"a32a6e4c":33701,"69c3338f":33702,"2f77ea8c":33703,"f5a48ecf":33704,"66200cdb":33705,"009c8eba":33706,"15fa279a":33707,"4045ffee":33708,"962f38ee":33709,"cd7a4862":33710,"d16f597c":33711,"45b6d40e":33712,"e0e194b1":33713,"7c7fdd80":33714,"c6a49c71":33715,"bcb9e6cc":33716,"d828c3c2":33717,"90d98540":33718,"ef97d1aa":33719,"d1f242e9":33720,"e48b88d4":33721,"378c018e":33722,"0fc749fb":33723,"541ec2b1":33724,"15eda128":33725,"536fcbbd":33726,"c79d75e1":33727,"78a4f05a":33728,"fc330645":33729,"d894cbfc":33730,"688d6cdb":33731,"09b1b18c":33732,"2c003bb3":33733,"0299d3d4":33734,"28a4fdaf":33735,"b752a10c":33736,"22815ebd":33737,"0977a730":33738,"7e484a79":33739,"b83807cf":33740,"e3a98714":33741,"2c86d314":33742,"567ef28d":33743,"8fa91eb4":33744,"5d96a1bf":33745,"223e4c7d":33746,"02daf273":33747,"23e74ad3":33748,"cdacd39d":33749,"a1bded70":33750,"8eb62e4e":33751,"94ce237c":33752,"265eab3f":33753,"1d44efd0":33754,"12f5bd6b":33755,"a806a871":33756,"7bd9c48e":33757,"05e9c1c1":33758,"f5473e41":33759,"4074122e":33760,"b752c10f":33761,"b8222626":33762,"347455d9":33763,"2fac94e8":33764,"2cd99a10":33765,"aa93f705":33766,"bb2bdab1":33767,"6ea57e28":33768,"a73784f0":33769,"a46f48be":33770,"ea2876ec":33771,"10f44841":33772,"17ae4a6e":33773,"cc116d00":33774,"24df2b1e":33775,"8754ee47":33776,"afa81bf9":33777,"6265f31f":33778,"2a46f8e3":33779,"8feb8de1":33781,"5ddb3045":33782,"df23524f":33783,"973420d2":33784,"69f57ad4":33785,"b5c6d1d8":33786,"2ba5aca6":33787,"9cb49121":33788,"cdbe696a":33789,"593bef50":33790,"01607946":33791,"fa8e98ae":33792,"7a60f7ff":33793,"996898a8":33794,"f5f5f902":33795,"afb9cc25":33796,"9943a99a":33797,"f763afc8":33798,"e0e4cce3":33799,"2ab6dfa5":33800,"3959ea0e":33801,"a2a1939a":33802,"7d5833f2":33803,"f936879b":33804,"3a480c4b":33805,"87612fef":33806,"2cd3850f":33807,"3f383d52":33808,"f3faed8e":33809,"556033e3":33810,"5f33a1e4":33811,"e10ddc69":33812,"caf18eda":33814,"353d0477":33815,"85175fe7":33816,"1b6d31b5":33817,"8b02229e":33818,"2dfa2b12":33819,"df024f62":33820,"97c00181":33821,"a7a6778f":33822,"cea2ddac":33823,"505fa68d":33824,"046c8153":33825,"f1614c7a":33826,"f44aeab4":33827,"e9dc325f":33828,"49632f9d":33829,"221a2eb3":33830,"dfd751f9":33831,"c83e22b1":33832,"b3eb36bd":33833,"621d47fa":33834,"31e5ed0e":33835,"01305907":33836,"613b8912":33837,"32d0c637":33838,"c64b0ab0":33839,"3b478e3b":33840,"e396a8fb":33841,"d0dc6b38":33842,"bd8128a1":33843,"88626b8b":33844,"95fdbab3":33845,"1b000965":33846,"975add69":33847,"f4bbeec1":33848,"487c9a05":33849,"df8f2839":33850,"ce002c7c":33851,"479fb2d9":33852,"3a53297d":33853,"2e588141":33854,"864cdec9":33855,"34a33030":33856,"fccf4480":33857,"166e406a":33858,"a7952fa4":33859,"cab3bc46":33860,"aa3aa3dd":33861,"d6cd2e51":33862,"9d28f85d":33863,"f37635f3":33864,"27cf9908":33865,"66e2e50d":33866,"d3d989ad":33867,"d832307b":33868,"1e459139":33869,"e286fefe":33870,"416c6d83":33871,"9a339932":33872,"5ae913cc":33873,"5581f7ff":33874,"bdfd7d75":33875,"5b736c15":33876,"f6935998":33877,"00dc667f":33878,"4ad24291":33879,"eb11b512":33880,"428a9ca1":33881,"f8cb9a27":33882,"8b6e17f7":33883,"7e5d3b76":33884,"76d36b82":33885,"31f67ed4":33886,"fffd3128":33887,"e9bb5ad4":33888,"cabf59c7":33889,"80dc1093":33890,"f189d8e4":33891,"956ccc84":33892,"9262a058":33893,"8339466d":33894,"455fb13a":33895,"8b337deb":33896,"e60c9bda":33897,"e78d93e8":33898,"e200a585":33899,"9ffd4ee8":33900,"6eab858d":33901,"0d5456f0":33902,"791af923":33903,"515fbeb1":33904,"66e29aae":33905,"32e67eea":33906,"791638fc":33908,"0b610e74":33909,"d54c8029":33910,"56c50d43":33911,"78fa7c41":33912,"ecad00c9":33913,"ad7a7575":33914,"91232ab7":33915,"d624aec0":33916,"ab1eda9e":33917,"95bb2a65":33918,"8b47829b":33919,"9ee9351f":33920,"f246215a":33921,"216b75ac":33922,"d6bf71b4":33923,"0d346fa4":33924,"b082b17e":33925,"0fc4b7bb":33926,"23415f81":33927,"2c34e451":33928,"eceee445":33929,"3bd2c388":33930,"798e879f":33931,"ec65f5e5":33932,"1e2c9da4":33933,"1ae6c206":33934,"f8268363":33935,"a9a353c8":33936,"dc6d75ce":33937,"86576a89":33938,"c96af024":33939,"6d6a6479":33940,"24c6b484":33941,"b41ad73e":33942,"a5678da9":33943,"2c89b896":33944,"f1c8af4f":33945,"3196956a":33946,"0dab50ed":33947,"a5c01d22":33948,"59014c50":33949,"8650bd8e":33950,"32b0bc82":33951,"c1b52389":33952,"f1b06331":33953,"b08d8c98":33954,"231b036e":33955,"540e2558":33956,"6d03ed53":33957,"dd715806":33958,"02f27cb7":33959,"04d38f27":33960,"47e9b611":33961,"3a736714":33962,"4b347561":33963,"5065f6c4":33964,"623130c9":33965,"48cf114f":33967,"07bac408":33968,"48bf8c5e":33969,"c5ee8ab4":33970,"2e441033":33971,"3563a9ff":33972,"6168b18d":33973,"6bad3297":33974,"0d4d516e":33975,"5de3a83a":33976,"e2d742a3":33977,"fd80ab70":33978,"b49d466b":33979,"d610418e":33980,"0e68d5da":33981,"04c449c0":33983,"3c6e6291":33984,"5ede2818":33986,"0c9a7b45":33987,"809cd2ab":33988,"7d580735":33989,"782a9dea":33990,"d3738eb4":33991,"a8956be7":33992,"025be9fa":33993,"a0fdda61":33994,"5b26082d":33995,"761d714f":33996,"b657e72a":33997,"15f57b66":33998,"90ce6357":33999,"24b47866":34000,"1bd47177":34001,"a3076292":34002,"b6a4594f":34003,"31afeff2":34004,"b015c455":34005,"7c544b9f":34006,"f07283b4":34007,"94c8f09c":34008,"2a64fc5b":34009,"e2bac2e4":34010,"cd2913ce":34011,"d362ecc0":34012,"20fe5a03":34013,"b9346da1":34014,"487f932d":34015,"b93a7a1a":34016,"77353a04":34017,"30dda515":34018,"a0281168":34019,"75115ba7":34020,"bad9e4ce":34021,"1779697b":34022,"e5976eb6":34023,"4649f591":34024,"d153f1ff":34025,"d7f37e42":34026,"0def1f50":34027,"03e2ce53":34028,"3c39b829":34029,"dfe453f8":34030,"d06538b1":34031,"cafe09c4":34032,"d528f20e":34033,"8c6323db":34034,"66ddcd70":34035,"d4c59772":34036,"38ca9a77":34037,"4121b90e":34038,"ed5a01f6":34039,"ce10d7e0":34040,"35bdb164":34041,"4340b2ec":34042,"0e1d28fe":34043,"248d2c7b":34044,"6d8f5885":34045,"4db6aa99":34046,"57c6e3d6":34047,"d2174914":34048,"c4935601":34049,"057e55db":34050,"a62ac8f7":34051,"c3ba3e13":34052,"354a779d":34054,"41dc0f49":34055,"ddab063f":34057,"f6630ac7":34058,"f64de9a1":34059,"2068a09e":34060,"f5e2a151":34061,"95c94b43":34062,"b4ad09ca":34063,"f28a516f":34064,"6dad2d02":34065,"a5d9944c":34066,"4e7d2cb3":34067,"ffaaaedd":34068,"aac59983":34069,"722e7986":34070,"43bf824b":34071,"240ef2dd":34072,"747c92b2":34073,"f6eba880":34074,"a6d1bd32":34075,"8a98f7c3":34077,"9e0cc9c7":34078,"362708dc":34079,"9f003350":34080,"4706333f":34081,"65f451be":34082,"2d418da6":34083,"2d1d1efd":34084,"8f5dd620":34085,"efabf7d9":34086,"02fabc7a":34087,"928fa866":34088,"e73d7871":34089,"889d7f09":34090,"9b6ad867":34091,"c6cbbdc8":34092,"bd340bc3":34093,"d131c5ba":34094,"58b284a9":34095,"2986946a":34096,"ba88b21d":34097,"0d51a387":34098,"6c2cb813":34099,"7892d410":34100,"376170d6":34101,"8db6e018":34102,"bf227e9a":34103,"adf81d22":34104,"4ef01ade":34105,"e59b0406":34106,"45cb4a8d":34107,"8c84fd9b":34108,"0ca6147e":34109,"99fe37e3":34112,"cfa71b3d":34113,"8e381a3d":34114,"e70eb7eb":34115,"ed6b08b0":34116,"4378c94f":34117,"71c2f4db":34118,"eebf627a":34119,"1eb18465":34120,"7bb693fa":34121,"bf5e8ef4":34122,"9195c7b3":34123,"24b3d37a":34124,"7a2c026d":34125,"275e0e55":34126,"8345f5c8":34127,"ba758440":34128,"768459eb":34129,"7018af16":34130,"801dae00":34131,"1a8469f4":34132,"b954dda9":34133,"8e938546":34134,"f145b2e6":34135,"36a13b28":34136,"3842cdcf":34137,"0808afcd":34138,"69f40e08":34139,"a7886f14":34140,"f30944e7":34141,"4bb0c8d9":34142,"c161be4c":34143,"1bb00424":34144,"9c07890a":34145,"9eb3728a":34146,"40eeb18e":34147,"34ccb935":34148,"8787ecd5":34149,"2a63767d":34150,"94fca21d":34151,"227bc5cb":34152,"8641a70f":34153,"25de619f":34154,"313a49f5":34155,"72191b1f":34156,"c608a884":34157,"fc1586f3":34158,"96a40fcd":34159,"a7c0a77e":34160,"b58b4b4e":34162,"3733560e":34163,"750adaed":34164,"9677bcca":34165,"2cc70c7c":34166,"ab7d7c4a":34167,"96fa4292":34168,"563c3d3d":34169,"7ca4ae80":34170,"fb58e968":34171,"2b79d9ff":34172,"10ebe4eb":34173,"4484ecca":34174,"9b5f43fd":34175,"73d555ce":34176,"6da953f7":34177,"4ef89f80":34178,"d022163e":34179,"6d5fb932":34180,"2fef0da3":34181,"b858c338":34182,"c910528d":34183,"220c6765":34184,"9f74ec7d":34185,"11a877ca":34186,"40e0fa33":34187,"c48a29e2":34188,"4e340634":34189,"f108475e":34190,"831daf31":34191,"64c8e5da":34192,"a0819c85":34193,"9b2ef381":34194,"04d62910":34195,"63b16090":34196,"dbf692f2":34197,"ff1f5358":34198,"5920cb69":34199,"eb65968c":34200,"b7e0c178":34201,"4391160d":34202,"3967112c":34203,"8c2210a8":34204,"6d4b2e30":34205,"af08f307":34206,"cdd720c2":34207,"4627b24f":34208,"f3631431":34209,"977c87cc":34210,"53fa6008":34211,"67ef2be8":34212,"ca8daddd":34213,"5bb80767":34214,"e2842e76":34215,"8fc48206":34216,"db12dd6a":34217,"5edecf4b":34218,"a8f9fa72":34219,"5f0133c9":34220,"3bd8a7c2":34221,"db351af5":34222,"131b0f9b":34223,"cae74992":34224,"e843d0e1":34225,"d61e18da":34226,"de10ae7c":34227,"0565703f":34228,"b314d213":34229,"1d2ddc18":34230,"d5f13724":34231,"ed6df6c2":34232,"8cc73f5c":34233,"b0e65c69":34234,"9e4ec2f2":34235,"8b2173cc":34236,"9592f1ea":34237,"fd9f0abe":34238,"204c59c1":34239,"97ea1ef5":34240,"9f3bdbd5":34241,"6f8b71d1":34242,"a31fabaf":34243,"5e7134f1":34244,"11df237e":34245,"087c8aaa":34246,"80f3bbf2":34248,"5a397eaf":34249,"08cf142b":34250,"0fdda7dd":34251,"9d267ba4":34252,"56893a3c":34253,"53cb6982":34254,"d4a3783b":34255,"00678eb5":34256,"fb4da559":34257,"ce74a3c8":34258,"de5ab0d8":34259,"2d3b9f71":34260,"a83a2383":34261,"ecf53eb1":34262,"8725546f":34263,"201bff7b":34264,"62f03185":34265,"12e2d6eb":34266,"bbac08a3":34267,"29d34fce":34268,"ab33667f":34269,"e73c6fbb":34270,"043dcf3f":34271,"3ceb91cc":34272,"eb3d9cd3":34273,"8d374c9a":34274,"0d870751":34275,"407ce3f3":34276,"29f3df11":34277,"3a01b0a0":34278,"e454297a":34279,"fea7b2e7":34280,"5fa8da23":34281,"bc118a70":34282,"170b80bd":34283,"692aff15":34284,"c020d6a9":34285,"ca2149d8":34286,"c46a4658":34287,"90710db6":34288,"d673a686":34289,"03289d14":34290,"e68c7ee2":34291,"924266b2":34292,"20d962cb":34293,"0293f5b0":34294,"2abfed36":34295,"f4e6b23a":34296,"6d3aa1e2":34297,"db1deb72":34298,"6717431a":34299,"c9f59a02":34300,"7cff986c":34301,"a4ac7f2a":34302,"f5cd8a65":34303,"09bc621a":34304,"cb6176bd":34305,"6bebde3f":34306,"7818ef03":34307,"bb7751b1":34308,"251ea3e7":34309,"156272d3":34310,"2ce94d17":34311,"7dea8af4":34312,"75bfcc10":34313,"de82cee4":34314,"be6b7271":34315,"94e40b97":34316,"d007d103":34317,"887231b8":34318,"9e775394":34319,"fae235de":34320,"9aa1daf7":34321,"c59cc64f":34322,"0055d55c":34323,"f7c1765d":34324,"7b18f2ff":34325,"226e0781":34326,"b1e029d5":34327,"21e14fb6":34328,"a6ca78d4":34329,"112b0e50":34330,"fb0cb5a1":34331,"4bdd7634":34332,"17bc080c":34333,"79c051a1":34334,"c9c6ec78":34335,"b3a648b7":34336,"d7d7fe9c":34338,"51ad5faf":34339,"de7a7027":34340,"8344736f":34341,"3700119b":34342,"c08a8164":34343,"1bcaf027":34344,"038ec691":34345,"e1a24b90":34346,"aba4cd13":34347,"56d4d83e":34349,"bcec5cd4":34350,"488f8671":34351,"3a067aa9":34352,"5083de95":34353,"3877e2ee":34354,"2757b044":34355,"b801b60d":34356,"9fcec7e4":34357,"14d6691b":34358,"7aa07721":34359,"ebb24407":34360,"ceac22cf":34361,"b78668e5":34362,"b88ef80e":34363,"c2315e50":34364,"7db4999a":34365,"f149edc9":34366,"4009af0f":34367,"0fa210e4":34368,"a7e3bfa5":34369,"cedaa216":34370,"ceb9eb6a":34371,"000cc4ab":34372,"51b56a2d":34373,"16049e4b":34374,"99827d34":34375,"7ccb1e6c":34376,"8c3e08d9":34377,"ae2f4a9c":34378,"872143c8":34379,"e66b83d7":34380,"236331bd":34381,"c7354869":34382,"841cd132":34383,"e08dfe25":34384,"f4729885":34385,"7d8b0242":34386,"90f26d16":34387,"fd174683":34388,"b3abab39":34389,"87f4dbb3":34390,"94a57583":34391,"38c21655":34392,"44b673ea":34393,"b6a58f9f":34394,"4ca83290":34395,"281b3a44":34396,"5adc447e":34397,"5bef5a16":34398,"7f38a3df":34399,"be770844":34400,"596072fa":34401,"ea2396f9":34402,"0f91dee6":34403,"1999a8d7":34404,"f7c3654b":34405,"c2e83a3d":34406,"c38caf4d":34407,"02114a89":34408,"a8ccdb34":34409,"940c2a28":34410,"028605f5":34411,"b49ad6a2":34412,"d5147e5f":34413,"3ae2a10b":34414,"b01013d3":34415,"b578a098":34416,"763f40a8":34417,"0cf039e1":34418,"32ec6442":34419,"02d0416f":34420,"f0c95218":34421,"621dc886":34422,"eb69570c":34423,"0a6f5f2d":34424,"3d731d1b":34425,"b8eb73a8":34426,"bfc7628e":34427,"dcd91518":34428,"dfe83c22":34429,"11c69fc5":34430,"a63654f9":34431,"7f3eb1a7":34432,"a3bcae4b":34433,"a4d2b99b":34434,"0d0d6c10":34435,"d099dbdd":34436,"15ec25f4":34437,"bd8bda48":34438,"39b19e18":34439,"fc6aebd4":34440,"6a8bb040":34441,"cdf5b312":34442,"3769d6c5":34443,"6800d22b":34444,"c5586995":34445,"389c9589":34446,"ed02b8f0":34447,"b03f1617":34448,"fcb51891":34449,"b5c9e232":34450,"d8fdd28e":34451,"049a65f1":34452,"e6a6f267":34453,"3e85a2bc":34454,"f7cf11f5":34455,"3866e669":34456,"10e08504":34457,"543ac680":34458,"fa4713b7":34459,"44d9e2b5":34460,"56e2a8b7":34461,"d0d6a758":34462,"8146e288":34463,"d05938ca":34464,"bddd3f45":34465,"feb6c567":34466,"718699bd":34467,"1981781c":34468,"361de31d":34469,"7b983dac":34470,"f52151ca":34471,"a33f3f36":34472,"4f67532b":34473,"c418cdc1":34474,"06bbbf6d":34475,"f5812065":34476,"155d9a86":34477,"c9f00a29":34478,"3274c26a":34479,"5449de31":34480,"396e6aa5":34481,"05daec72":34482,"699ec7f4":34483,"132c568b":34484,"df4fc514":34485,"c0501fc5":34486,"19154acf":34487,"2a41b7a4":34488,"f00d50e8":34489,"1c8b3c29":34490,"fe16f1fb":34491,"bf446c3a":34492,"dc10cb33":34493,"c64329af":34494,"7fe542c3":34495,"441a4f79":34496,"8a23dad7":34497,"152ced85":34498,"684453be":34499,"dfd71565":34500,"9e670f51":34501,"96a2b14a":34502,"b77d7a50":34503,"ab7071bf":34504,"30d947db":34505,"1cc9e61b":34506,"b4b0e01f":34507,"2f368650":34508,"f0cccdb6":34509,"00fb993e":34510,"6d40e312":34511,"207bcf25":34512,"1c5d3bfe":34513,"8e68790b":34514,"5df51aeb":34515,"2dd2cb78":34516,"3e9c7a23":34517,"f33f42aa":34518,"6ee10cd7":34519,"d65dc43d":34520,"cf2194cf":34521,"400b0a80":34522,"6b81aaeb":34523,"61f98583":34524,"7c51a8e6":34525,"a065650d":34526,"de4f760e":34527,"94233f31":34528,"4be347a8":34529,"f2358169":34530,"e6aeb100":34531,"8d491e0d":34532,"765e03dd":34533,"aa26358d":34534,"6cfeac62":34536,"ee14e337":34537,"9ca1ee82":34538,"38732f2e":34539,"f6f302b5":34540,"e6dc342b":34541,"86e54369":34542,"6618fb64":34543,"820522b4":34544,"2e45967a":34545,"cd2e1c00":34546,"a90632c2":34547,"082e9a16":34548,"1ea6a148":34549,"049a0987":34550,"3c8e2f83":34551,"23ce089f":34552,"6947a683":34553,"b564bb01":34554,"7739d4c3":34555,"2cbda072":34556,"3a302db2":34557,"58d91ee7":34558,"aeddd3f8":34559,"9828b75a":34560,"c79d7ec3":34561,"c2f98a03":34562,"2f7b7b3a":34563,"e38291f8":34564,"af0133d1":34565,"187a3a62":34566,"05751c4c":34567,"c135b764":34569,"7603e158":34570,"73f2a2aa":34571,"0a5f20d6":34572,"f40d4862":34573,"6056c07d":34574,"c99c0973":34575,"13eb5901":34576,"99fd6501":34577,"2c898b1b":34578,"3d1c0966":34579,"6db50d0f":34580,"9919ee4d":34581,"ebab2856":34582,"25baf12b":34583,"a66e50d0":34584,"b6775023":34585,"7585eebf":34586,"64237df7":34587,"59e89b20":34588,"e8c7299d":34589,"541efc45":34590,"c382c28f":34591,"4ec5d376":34592,"b2eb4e43":34593,"60871afd":34594,"b1a3d456":34595,"9cbedbb2":34596,"04ee9ad5":34597,"a105fdbf":34598,"535509c8":34599,"0516cdfe":34600,"3e46e08b":34601,"25ee3805":34602,"551a2b11":34603,"e3389f57":34604,"607df32e":34605,"0acdbca1":34606,"888857b5":34607,"95e654a8":34608,"0c8bdd29":34609,"f3a47130":34610,"a3d62360":34611,"cbad40f2":34612,"82fc8d39":34613,"d71d0431":34614,"d6794d99":34615,"e2970798":34616,"3f0053d7":34617,"4e47eb32":34618,"3d7a9a10":34619,"e393022f":34620,"cef9d619":34621,"d7a405f0":34622,"ad83d22e":34623,"b4d3954f":34624,"1f09d844":34625,"4f73bcdc":34626,"f2a795c7":34627,"36fc97be":34628,"49a14ff5":34629,"312c0fcf":34630,"3a3e7360":34631,"7ba09780":34632,"865ec423":34633,"510475a6":34634,"8c7b11d1":34635,"33976de6":34636,"549304bb":34637,"22b54e2f":34638,"8cae58cf":34639,"7c320354":34640,"b12bf800":34641,"44fbb4d5":34642,"f5a96658":34643,"0cf35c17":34644,"9c61ea65":34645,"0e2ddec8":34646,"7a03f1ff":34647,"131ee82f":34648,"2bc81ef9":34649,"c01f9e7e":34650,"a6749ba6":34651,"d8f888fb":34652,"9ab916a7":34653,"8b617be8":34654,"e9114955":34655,"26d657d9":34656,"2080e6ed":34657,"d2e70c7a":34658,"e965c118":34659,"1491a0ea":34660,"ac420889":34661,"3fa854ce":34662,"4cef57a6":34663,"6431828d":34664,"ff43277a":34665,"70b5c19a":34666,"574deb76":34667,"3be2c141":34668,"4c217218":34669,"b503534a":34670,"ec45876b":34671,"b8603c16":34672,"aabd7ec5":34673,"de7906fd":34674,"b55b2b3a":34675,"6ec2f7c0":34676,"6dc5b775":34677,"1871734c":34678,"375a0490":34679,"080fc5dc":34680,"e10a0f18":34681,"3210f1cd":34682,"3debabde":34683,"cb4b8ee5":34684,"c5526718":34685,"a956dec1":34686,"869a1351":34687,"51dadf70":34688,"336fe029":34689,"caf1f9cd":34690,"7dd0aa57":34691,"f65b15d1":34692,"1dffdfb4":34693,"e491e09c":34694,"088f650e":34695,"d45937a7":34696,"c05d3e2c":34697,"c173bb2e":34698,"0b1b9d4f":34699,"79d3e36e":34700,"26c7c2cd":34701,"c630742c":34702,"89f1a19a":34703,"e05d010f":34704,"b3f838ba":34705,"dea437bd":34706,"3190ac07":34707,"444fa819":34708,"886b0bb3":34709,"33b77979":34710,"8fabd970":34711,"b7116332":34712,"915feeba":34713,"19903a59":34714,"18e05c99":34715,"be71c41a":34716,"295767bf":34717,"552bf7a3":34718,"ce72cdda":34719,"f51eb25e":34720,"196200b8":34721,"f12f0f07":34723,"dee23eb4":34724,"247ba723":34725,"1af09858":34726,"b98a983d":34727,"5738f952":34728,"1c7aa93e":34729,"5ba88579":34730,"cf5812fe":34731,"b4d704d6":34732,"07bd2905":34733,"a7fe445f":34734,"e4c59bae":34735,"c242b97e":34736,"bedc03fc":34737,"39eb4c16":34738,"4b58a96e":34739,"d45bdf66":34740,"3ad2cbc4":34741,"02c8b3ca":34742,"5b1be2dc":34743,"eeeaff8b":34744,"7955e4a4":34745,"baec3cec":34746,"84d61cdd":34747,"28dee53f":34748,"1263ae45":34749,"546cc1ab":34750,"24ec353e":34751,"a6a5ffef":34752,"bd66a7bb":34753,"e57492ea":34754,"b73ec5c5":34755,"08f90005":34756,"03722b6f":34757,"f6a807f4":34758,"6eae0f99":34759,"04593c6c":34760,"a5688f71":34761,"815941cf":34762,"896854c8":34763,"c7e4ccae":34764,"33bdbad9":34765,"5efa6409":34766,"301a1810":34767,"64b444be":34769,"faf8f13c":34770,"c3274f68":34772,"2db187b9":34773,"d607e41e":34774,"97a53304":34775,"5f0b9c89":34776,"7ed681c8":34777,"97d62b3c":34778,"bf77838f":34779,"c4785882":34780,"31fe9148":34781,"23bc431f":34783,"040b3e4b":34784,"cdf58749":34785,"31fc5781":34786,"ea33a395":34787,"3b1a04f1":34788,"e6b86131":34789,"c385493b":34790,"12cc428b":34791,"90fee5b0":34792,"c7bac4d2":34793,"538c84c4":34794,"402cccc4":34795,"d77f777a":34796,"c783cba0":34797,"c7c3f1e6":34798,"6c9c8dbf":34799,"584813ba":34800,"f7eb89fa":34801,"464c8772":34802,"c4e4b5d0":34803,"56498e02":34804,"266025c2":34805,"ae8e5bab":34806,"30b96366":34807,"4b425cfb":34808,"abd00ee6":34809,"d7959a20":34810,"16e008cc":34811,"b2703df8":34812,"fda8471d":34813,"eaec1e59":34814,"99bc7815":34815,"e0fe0f8e":34816,"35d4e277":34817,"45e4e434":34818,"c0a52aa2":34819,"f690d818":34820,"95d43099":34821,"824dbc9e":34822,"fb7e4e41":34823,"9ff679e2":34824,"f1bfa710":34825,"93b65063":34826,"6182b445":34827,"22c44711":34828,"2a3512c2":34829,"9864cf7a":34830,"7ade555a":34831,"98cde9b1":34832,"4a6e94a9":34833,"070ab629":34834,"32f78c40":34835,"52035a0e":34836,"60867dd7":34837,"cb431b34":34838,"20754d10":34839,"df8c4205":34840,"0115a707":34841,"58aa4eb4":34842,"bf83231a":34843,"b94c7569":34844,"234ceffe":34845,"0c8b8fdd":34846,"c6f48694":34847,"898195cc":34850,"1df02f72":34851,"eedbe491":34852,"863f3219":34853,"dce087d3":34854,"e11b0336":34855,"d2f3f320":34856,"33d4e288":34857,"024c402b":34858,"c2d7b64d":34859,"7df63f05":34860,"59c362e0":34861,"41f73393":34863,"640724b6":34864,"3bb857cf":34865,"16e729f2":34866,"a8af755d":34867,"f5e3d056":34868,"4a68b36c":34869,"3510104e":34870,"f954af0b":34871,"e6d180f8":34872,"6606764a":34873,"274eae57":34874,"5748151d":34875,"cc7580c0":34876,"3a400fd3":34878,"964693b6":34879,"2b613444":34880,"aee2a73a":34881,"e9251463":34882,"93668d90":34883,"615addab":34884,"fa8e2e87":34885,"c65e5cca":34886,"a2788346":34887,"d35b2e95":34888,"be2a44ea":34889,"0f2fb39d":34890,"ac12f9a0":34891,"f325b031":34892,"ddc0edc4":34893,"52bbfc3f":34894,"4f6ffcea":34895,"01c80ce4":34896,"3ad4685b":34897,"4ca4981d":34898,"7e472d66":34899,"34d13ac3":34900,"b1d0cd1a":34901,"e69613b4":34902,"d14660ef":34903,"c49f44b1":34904,"d3b8a45f":34905,"4e9bdad7":34906,"e4080d5a":34907,"039de138":34908,"a6d23e09":34909,"f3db4b2c":34910,"ce215abf":34911,"30a8a243":34912,"fc46e459":34913,"b52b7ee6":34914,"e80e2773":34915,"3512dc0d":34916,"33b04794":34917,"7afd735f":34918,"4ee93239":34919,"941755b8":34920,"c29ccec6":34921,"14703f93":34922,"fa65440b":34923,"ea26a041":34925,"107691c4":34926,"1ed0c0ee":34927,"024820a2":34928,"611f4538":34929,"63c5e286":34930,"0ea08c56":34931,"f1308b1a":34932,"c29f79bd":34933,"1e50348f":34934,"3cf83710":34935,"3191f0ab":34936,"f76141c5":34937,"a4fb07f1":34938,"0c3eccab":34939,"c0b25247":34940,"21f91623":34941,"b8d6b077":34942,"c8a667ef":34943,"0c984bee":34945,"5e14034d":34946,"c199b8ed":34947,"744a4e84":34948,"25f8344f":34949,"c48728c8":34950,"0b5078f7":34951,"cafd8cec":34952,"95ae24c3":34953,"d9e51c0a":34954,"5a9c7196":34955,"b7d5ba58":34956,"6b7c234b":34957,"1f5a07e8":34958,"64d3473b":34959,"eaf7c379":34960,"f7ce17b6":34961,"3142008d":34962,"5a098349":34963,"9f5d9b96":34964,"98b6a50b":34965,"a3f8a5dd":34966,"83d6450f":34967,"19b5f0f7":34968,"42ce81a6":34969,"0ae74d79":34970,"9894daa4":34971,"ea320fea":34972,"d876b157":34973,"b570b920":34974,"99cedcec":34975,"2ed5b03b":34977,"1a311833":34978,"e6d3f7f5":34979,"63653a53":34980,"6a290b4c":34981,"1d3acafe":34982,"4b937c29":34983,"925d4be7":34984,"f5cc43f3":34985,"e828f444":34986,"9a813757":34987,"eb305c2e":34988,"ae0c96fc":34989,"0c4fa955":34990,"077ec9dc":34991,"6c2268af":34992,"8ea5102f":34993,"ac27ea4e":34994,"584b1fc1":34995,"ad803ac3":34996,"565c6e90":34997,"f37244cd":34998,"01c61c66":34999,"3fab4950":35000,"f0eeaa7b":35001,"ec0c824c":35002,"bedcbcd9":35003,"5400af93":35004,"52009eb0":35005,"fc585e4a":35006,"71e97f60":35007,"87dbf478":35008,"d3e361e6":35009,"fc0bc92b":35010,"5b6b85c4":35011,"8dcc48c3":35012,"c5423a26":35013,"91ece767":35014,"d5dc9b25":35015,"58c75ca7":35016,"b3f3abd0":35017,"541db63a":35018,"de3fed0c":35019,"789a7388":35021,"b501eb21":35022,"958fd33d":35023,"4a863e60":35024,"e429bf86":35025,"355f5394":35026,"17d06e53":35027,"cbfbc7d9":35028,"752a5f58":35030,"31f6ed50":35031,"7c4dc6ef":35032,"2a30d883":35033,"eba50190":35034,"34796ab6":35035,"4790bc4d":35036,"5981a991":35037,"ee15faad":35038,"f435d802":35039,"387a5ee2":35040,"0badca46":35041,"b2d78efb":35042,"053f3932":35043,"c4c31c41":35044,"f28329d8":35045,"78f155f4":35046,"f316109a":35047,"5ffa4f5a":35048,"4c49b1a3":35049,"08155821":35050,"e85024fe":35051,"ecabd367":35053,"a9c65150":35054,"45c65640":35055,"22521bb1":35056,"1aa901be":35057,"f132064f":35058,"03bc81bb":35059,"f22742b8":35060,"20f904da":35061,"8cc28677":35062,"6d1196d2":35063,"1014d21c":35064,"00b10ae8":35065,"106f7e40":35066,"4268ab76":35067,"f0f2f7f2":35068,"bfb6cacb":35069,"3fccf98b":35070,"833c25b5":35071,"744dfb7a":35072,"a4abcf72":35073,"fd17f7bb":35076,"9081fb1b":35077,"3c1df403":35078,"b105964e":35079,"94206c2e":35080,"b37eaeff":35081,"c9b73263":35082,"823c8ffe":35083,"d1279004":35084,"841175ee":35085,"4d167a5a":35086,"6ffa594a":35087,"c6f2d9a6":35088,"160c53ff":35089,"7497be58":35090,"0becb3c7":35091,"e330ff11":35093,"f7100f3b":35094,"695aa1c5":35095,"cb450892":35096,"7432e88b":35097,"cb09ffaa":35098,"43ff29f0":35099,"81519d5b":35100,"1697cfa7":35101,"33d0dcdc":35102,"7cfab562":35103,"cdde784a":35104,"49275f19":35105,"01df2c0d":35106,"9f951992":35107,"6b0e70b4":35108,"e463698e":35109,"89a500cb":35110,"07c6106f":35111,"2ccc1429":35112,"c87153ed":35113,"e50256db":35114,"263715e9":35115,"1cc392f2":35116,"e830a5b8":35117,"cbc7f957":35118,"6c58096d":35119,"a447d686":35120,"efc6ec16":35121,"14999e60":35122,"0fb7b9e7":35123,"9b88d4ec":35124,"ba50036a":35125,"e0ebdcf6":35126,"a3f18edb":35127,"ea52100a":35128,"d1e41572":35129,"3d971727":35130,"863f3498":35131,"7f28aaaf":35132,"25ff1dd5":35133,"65a33793":35134,"d431dba0":35135,"9e6dfe46":35136,"5723e7dc":35137,"99278d20":35138,"5b3e80aa":35139,"6fa38132":35140,"12febec4":35141,"3fa9de4b":35142,"c4f6f9e8":35143,"e04c1297":35144,"5a0d519a":35145,"3dc9eb06":35146,"9ec6766f":35147,"a4500fd2":35148,"7a815c5d":35150,"f1789df3":35151,"01f6e1a9":35152,"65ec7f3a":35153,"a4332546":35154,"18bb4dbc":35155,"28db54ef":35156,"a786bf22":35157,"00025235":35158,"6814cc94":35159,"a17313e3":35160,"07b0844f":35161,"21b1bbdc":35162,"f99b2b8b":35163,"7e4f8f11":35164,"5fe21d6e":35165,"dadbcbdc":35166,"b8efea1f":35167,"24b5b260":35168,"1d8be88d":35169,"a9c018c4":35170,"4c069d41":35171,"57e07487":35172,"8bdfe1de":35173,"d811ba0e":35174,"265e9bdc":35175,"72ac3e91":35176,"6677a5b1":35177,"1b7f8784":35178,"990cf1ff":35179,"ca85be7a":35180,"83d08bf5":35181,"7ad9fb55":35182,"43f4167f":35183,"c0729944":35184,"fcfd5610":35185,"580acafb":35186,"c7517e7d":35187,"f855ca42":35188,"c079ed4b":35189,"8c60c841":35190,"78c9c26b":35191,"a7a4e21c":35192,"af9e7a91":35193,"b15138e1":35194,"68c890cd":35195,"3d96006e":35196,"c7715cef":35197,"ab029b66":35198,"fc9486c5":35199,"6d3ecd74":35200,"1b23db8e":35201,"f8f17734":35202,"da8f7569":35203,"dbfed683":35204,"ffd28e84":35205,"7c94fc14":35206,"67e0bca4":35207,"9cd32cfb":35208,"09b4812f":35209,"6335a37d":35210,"ea9f2bb3":35211,"6a78ca65":35212,"44c1b8fd":35213,"8ae3d66e":35214,"f21800a0":35215,"9dd391b3":35216,"699fca28":35217,"a873a246":35219,"04150c10":35220,"eafa10ac":35221,"8184635d":35222,"1842e786":35223,"1f9345ef":35224,"9ee375cc":35225,"ac6614e2":35226,"a5b86866":35227,"4d51db62":35228,"6dcdee4a":35229,"7c7f487d":35230,"e3938271":35231,"4b62f598":35232,"53a56032":35233,"dd94f956":35234,"d36b93de":35235,"c5abecfc":35236,"d3149371":35237,"f1360b71":35238,"1b068ded":35239,"6b2972fb":35240,"3c96712a":35241,"beffbc59":35242,"77acbbe3":35243,"14297c50":35244,"7b0bbc01":35245,"33005d6a":35246,"fdb4c15c":35247,"eb9f19e4":35248,"5459ad1f":35249,"b472adfc":35250,"44a97028":35251,"76e5f8c4":35252,"b1fd7877":35253,"7648d27e":35254,"b12b33c6":35255,"38ba564d":35256,"4087261a":35257,"bb5cbedf":35258,"76b931fb":35259,"cba07f8e":35260,"172a4e2b":35261,"773a31bd":35262,"e05e56f7":35263,"305b7ff0":35264,"096667ad":35265,"bc466f1b":35266,"d842ed4d":35267,"cea3e880":35268,"cd1cd381":35269,"e0cddc1a":35270,"522af443":35271,"c2b80ba7":35272,"a5ba8cd4":35273,"a143933f":35274,"29f266b9":35275,"f652e4e5":35276,"29f4f47b":35277,"ad7742d9":35278,"0948a088":35279,"498a4de2":35280,"f28cdc5c":35281,"cecd2fdf":35282,"465d4694":35283,"a52fbde2":35284,"91d7cb4a":35285,"8963cc1f":35286,"531fd9c9":35287,"7278076e":35288,"3bb86a53":35289,"5380df40":35290,"419d5377":35291,"2dcc15ab":35292,"dbe5f591":35293,"9d747fef":35294,"5ccc1123":35295,"ecac4739":35296,"b556c3ac":35297,"5ededa54":35298,"fbcadd8a":35299,"160c9c53":35300,"a3348aa9":35301,"f0974ed0":35302,"faf5d267":35303,"359ec0ed":35304,"a638bec6":35305,"19801f5c":35306,"be5e7b7e":35307,"1dee6859":35308,"139a5854":35309,"bb6f1b35":35310,"ef9e6a69":35311,"d0ed2dc2":35312,"b73cfb45":35313,"8c6fa7f0":35314,"80b0e62b":35315,"0efd1bbf":35316,"7ead02e7":35317,"5f950ff5":35318,"98861c44":35319,"dbf8ecfe":35320,"f34d3c16":35321,"917097d1":35322,"fab9d04e":35323,"7795f219":35324,"71b43ee2":35325,"a545122d":35326,"9fa53f7b":35327,"6138e118":35328,"3675319b":35329,"2a0a4a14":35330,"00631ba7":35331,"742b9de5":35332,"617625a8":35333,"0d337590":35334,"73bf24b1":35335,"88ea44f4":35336,"6bc426e0":35337,"a7172095":35338,"3315ded1":35339,"fcb0fcd8":35340,"f755727e":35341,"a191b31a":35342,"19a781b0":35343,"f5778c86":35344,"d8501751":35345,"e6e32b92":35346,"41af3441":35348,"41d77819":35349,"1be4db8f":35350,"5cf25899":35352,"657c1dfe":35353,"00839acb":35354,"33fb0ddb":35355,"638810dc":35356,"56a117ab":35357,"621283f0":35358,"7f9c6a30":35359,"4dd1f11b":35360,"6e334f14":35361,"671f94bb":35362,"10023d4b":35363,"7807a983":35364,"f402f757":35365,"098f6f08":35366,"3bf4bc32":35367,"24ac33d5":35368,"4de07172":35369,"6b309769":35370,"02de424b":35371,"6fdc6cbd":35372,"efb6bce0":35373,"2536f529":35374,"7601126e":35375,"43c7cb73":35376,"ccb11959":35377,"960cef8e":35379,"b7f0da42":35380,"c574c522":35381,"25567d9f":35382,"955082b4":35383,"4d6c1054":35384,"8776fd16":35385,"fc27b92a":35386,"416e6c42":35387,"f6b44493":35388,"661c952e":35389,"165c4b8d":35390,"01edaf5d":35391,"ac4764ff":35392,"eefa9123":35393,"09c6c13c":35394,"a7f50782":35395,"9ce69c4d":35396,"f16b34f0":35397,"0db88db9":35398,"644833a3":35399,"cd86b6f2":35400,"c4b6bf79":35401,"3c069a4d":35402,"8eec9d72":35403,"1c3d28cd":35404,"128cd1a6":35405,"8e66fc2e":35406,"c96bcfcc":35407,"2287746a":35408,"6cd9399d":35409,"6446db97":35410,"ecd80f62":35411,"b80385b6":35412,"a281ce3f":35413,"d8566825":35414,"af68ebfa":35415,"5f3a27b9":35416,"ee03c384":35417,"198edb28":35418,"71ae633b":35419,"c73cdf74":35420,"4a6c6dea":35421,"6b6d1d10":35422,"5b2107a3":35423,"4ccc76c5":35424,"79077ef5":35425,"e70c878a":35426,"f69d375a":35427,"dac9ed26":35428,"a8aec88a":35429,"b738c0a7":35430,"e7321479":35431,"8fa8d197":35432,"b6d34ebe":35433,"4510ab8e":35434,"24b2ac51":35435,"920e5309":35436,"35e4249f":35437,"a6868831":35438,"92bb7aae":35439,"45c681c0":35440,"822fbe43":35441,"d185e608":35442,"f41f4e94":35443,"e699c522":35444,"5b11532c":35445,"56b2c51c":35446,"1734e96c":35447,"a39ef1f5":35448,"deb9e244":35449,"5a91cbfc":35450,"228e520f":35451,"523a072d":35452,"1339b0bb":35453,"3b5fd74d":35454,"84bc08f3":35455,"7333dbb6":35456,"e07102d1":35457,"72e2f29a":35458,"fcce6cac":35459,"8263ad08":35460,"75b241e9":35461,"db68377f":35462,"24ae8154":35463,"4c2e0439":35464,"95bc783e":35465,"853605fd":35466,"f65f08c1":35467,"da284cda":35468,"1bc8ac48":35469,"4086574f":35470,"dbd88a02":35471,"1d837aa6":35472,"02243329":35474,"ba5b7cff":35475,"cc6667bb":35476,"35fb4c30":35477,"add22f4e":35478,"88cb3b0d":35479,"1aab0940":35480,"af34acec":35481,"810bb430":35482,"a579880f":35483,"92c87ceb":35484,"ec362451":35485,"f856b7c1":35487,"a20cd8a4":35488,"205fd80d":35489,"3dd65347":35490,"9bfdfb62":35491,"616112a7":35492,"ee4ab74d":35493,"f83a12a1":35494,"0a9ee189":35495,"ffed4bbd":35496,"c748f516":35497,"1c142feb":35498,"4f5b376f":35499,"5feb37b4":35500,"bb7daf07":35501,"f496f531":35502,"8f84567d":35503,"9e282092":35504,"499f9530":35505,"a531638a":35506,"116c9709":35507,"900cedd0":35509,"8f51a5e5":35511,"899dbb73":35512,"81f90bbc":35513,"9161f13c":35514,"d40a3447":35515,"d998d0a4":35516,"3a9404e6":35517,"2825c178":35518,"c67c497b":35519,"8c3393fd":35520,"45a15238":35521,"03aa2aa0":35522,"4e83500f":35523,"09a481a1":35524,"8481492c":35525,"7862a9bd":35526,"8cfe8a02":35527,"8ea98659":35528,"51ceab84":35529,"74750a18":35530,"a82f36fc":35531,"b797f4d2":35532,"687e06d4":35533,"737ee67b":35534,"e80d7c26":35535,"a0069eb6":35536,"a72264e5":35537,"598d1f12":35538,"40a0a1c8":35539,"c3e2c6a5":35540,"b887d487":35541,"9899a1c5":35542,"ef6f4ee9":35543,"adb518ee":35544,"20f1d555":35545,"7dc7adaa":35546,"891f6119":35547,"0debf2a5":35548,"f2020cb4":35549,"31e1dfbc":35551,"ebe1128a":35552,"d454c076":35553,"6fc55da9":35554,"85bab465":35555,"960b0f50":35556,"698267f4":35557,"ee1dade3":35558,"5ecf9ea4":35559,"62672e75":35560,"5c38d612":35561,"7b62a114":35562,"073744f3":35563,"4f59ed93":35564,"2fce426e":35565,"ad545829":35566,"6dda25b4":35567,"6f6248c0":35568,"b3da16b8":35569,"12db7c99":35570,"a5b37cc2":35571,"ab7c18b1":35572,"8e9b1062":35573,"c5245739":35574,"4e84a33b":35575,"357850c9":35576,"6320cf0a":35577,"1444683c":35578,"566b9530":35579,"1277dd6e":35580,"470bd1e6":35581,"19c128e9":35582,"9cde8438":35583,"447982f1":35584,"e45ebb8e":35585,"a017fa42":35586,"b5f5e0b0":35587,"09f775cd":35588,"f391614e":35589,"7ffd9a1a":35590,"e77a7236":35591,"1dd8a0a2":35592,"72834dd7":35593,"611a4f49":35594,"dd445ff3":35595,"291e78ae":35596,"14c1ecf5":35597,"b93d2f05":35598,"e28627a4":35600,"4001fbd9":35601,"5cf22f6b":35602,"b7a331c8":35603,"ee3569ef":35604,"e2cd30a8":35605,"71ebfdf0":35606,"8ae602c3":35607,"2a9aaf8d":35608,"7be010d1":35609,"516ce4a1":35610,"1c6414a4":35611,"66d9b9c6":35612,"7d26d1f2":35613,"ed7a54ee":35614,"15b7253f":35615,"05d1a5b8":35616,"d351f906":35617,"ea860e96":35620,"303c7bab":35621,"f8ea0d5a":35622,"02ac6041":35623,"3d379558":35624,"ba0c6ab3":35625,"c0629a00":35626,"fcaf3cff":35627,"4b02251f":35628,"4d488e3f":35629,"8889023c":35630,"68d9cc7b":35631,"080ee974":35632,"a24f6396":35633,"1ae6c3e9":35634,"a28eba25":35635,"deab1317":35636,"12c87411":35637,"16949e0a":35638,"563405cf":35639,"cfbbb615":35640,"79e8e923":35641,"6d644eae":35642,"f0f2cd96":35643,"7ce58457":35644,"f405d455":35645,"76f2b0b9":35646,"1e7e3b12":35647,"e89f3f51":35648,"373ca9f4":35649,"50b6575c":35650,"ad0d047d":35651,"7bfcbd68":35652,"24c6503b":35653,"490fdd15":35654,"9ed5e4e0":35655,"30935dc0":35656,"9dc6d568":35657,"9484d60d":35658,"eb6f9ef1":35659,"057599e6":35660,"319e817d":35661,"c6bd83e9":35662,"a50e76a2":35663,"5b9cbb79":35664,"13a8d72b":35665,"4021b87f":35666,"ad14b982":35667,"792f8f5d":35668,"14ed6b7f":35669,"ab2af355":35670,"70301fd0":35671,"4f6f41ab":35672,"0e6cd5b6":35673,"32313d52":35674,"34f53992":35675,"09f16bfb":35676,"41d5c9e0":35677,"f90cc163":35678,"1439dc84":35679,"f5abca6d":35680,"3d913d0d":35681,"623cac3a":35682,"4dbf7a53":35683,"5c6bb7a3":35684,"21f241a9":35685,"14c8ac96":35686,"3271b6ec":35687,"5c6563d5":35688,"b8e39b05":35689,"3ac28201":35690,"c9e7f0d6":35691,"ab536179":35692,"d7ad9dd4":35693,"2c84f9bd":35694,"a3364a08":35695,"c54578a0":35696,"019e0c04":35697,"3411d73e":35698,"26c8659d":35699,"d4776348":35700,"cbea27cd":35701,"a483f550":35702,"efa5c4c6":35703,"f0df5291":35704,"3c114119":35705,"3d61c5e0":35706,"9ef7a77d":35707,"f7b15b8e":35708,"9267c82a":35709,"a217cf0a":35710,"3d632fee":35711,"9c8f5080":35712,"fe375d43":35713,"364e03a9":35714,"fd7927e2":35715,"ceb41d4c":35716,"9f18b91b":35717,"5ce14d31":35718,"d33abe0e":35719,"3a4ac670":35720,"08f293b8":35721,"98bf42c9":35722,"609f41c1":35723,"90fef4e8":35724,"1d0d0149":35725,"ef05d737":35726,"ea496165":35727,"28ea0d1b":35729,"6c8278ff":35730,"926b5c17":35731,"71cd5e3f":35732,"f3dde4a9":35734,"6c09b5b6":35735,"e799f2de":35736,"33e03084":35737,"8ee5ba08":35738,"9a503184":35739,"aa67ca34":35740,"0be3d1af":35741,"4cf92ec7":35742,"433ad10f":35743,"7b2ee1c6":35744,"7272814e":35745,"e8de8804":35746,"5e45f479":35748,"2e4312e5":35749,"fcdcf7b1":35750,"5786534c":35751,"3254a5f6":35752,"9bc2ea93":35753,"f80ee5b8":35754,"9515ead3":35755,"84b65d17":35756,"096cdded":35757,"8807f994":35758,"4d472e09":35759,"f3d41aff":35760,"0a2b7321":35761,"c7813cba":35762,"dae34eb4":35763,"3ed88906":35764,"e8233ed0":35765,"2d68c935":35766,"811f4321":35767,"e55efaa1":35768,"0f3f6dcf":35769,"e3203b33":35770,"5e88f6e2":35771,"39f26813":35772,"85d518ea":35773,"1feaa7d2":35774,"4f4834c7":35775,"1fd8d851":35776,"483e9348":35777,"77edbc45":35778,"9743e8d9":35779,"42ffe1f0":35780,"567c82fd":35781,"5130a8f2":35782,"472735b2":35783,"f1adadbb":35784,"7f0ebb84":35785,"6a78bcfc":35786,"23739c03":35787,"2c0e4ed0":35789,"1fb6b14e":35790,"b4c40e84":35791,"a58a0f9a":35792,"b5243b6b":35793,"58f55fbf":35794,"f1fe5101":35795,"a655b1a9":35796,"f6bf8c93":35797,"b39895f1":35798,"32e2f515":35799,"683e2c9c":35800,"3cb9b9b2":35801,"4f548913":35802,"ac0a4c3b":35803,"aacdc211":35804,"05caa56c":35805,"fc4da873":35806,"ab56d393":35807,"eb988938":35808,"9b0a1f56":35809,"6230a094":35810,"aa0e6eb1":35811,"d79dfa84":35812,"40f33c6c":35813,"a6e83549":35814,"50e32344":35815,"b22dbbea":35816,"73d142b6":35817,"4b3837eb":35818,"c22d8b2b":35819,"f17982f2":35820,"31542a70":35821,"6d887655":35822,"c20879c6":35823,"8fa1de97":35824,"e8aed7e9":35825,"21c097ba":35826,"9728485f":35827,"2e1eaff5":35828,"0cfb4f34":35829,"17066f73":35830,"49e7c545":35831,"0f897e9b":35832,"bb7541f6":35833,"a59a7553":35834,"e7e879ec":35835,"59e3b311":35836,"d9509926":35837,"13df5df6":35838,"93d1a262":35839,"97605b14":35840,"d875a4f7":35841,"c6573f7d":35842,"8a3cd157":35843,"3b1d74b2":35844,"a914cb58":35845,"86f36966":35846,"54feaaef":35847,"4ab00e44":35848,"20a66643":35849,"d792832d":35851,"1dcbac8f":35852,"c36889d9":35853,"3a2c3f08":35854,"7b1a1696":35855,"6a044d6a":35856,"dd7393a1":35857,"f1ff3625":35858,"9d6991e9":35859,"ac84c985":35860,"4f07c623":35861,"ef3af64a":35862,"77b8c14c":35863,"4defa12e":35864,"d56c261e":35865,"b6432746":35866,"9bbc52ec":35867,"1aeeafee":35868,"189b8602":35869,"b39ada70":35870,"d46cc2c2":35872,"bef0ead6":35873,"2313de99":35874,"e5a458a2":35875,"0da8e639":35876,"9cd6ac08":35877,"69a3d5fd":35878,"10fac6bf":35879,"58874ef1":35880,"b839a16f":35881,"b0dbb802":35882,"fd3aa025":35884,"413b187f":35885,"52cb405b":35886,"ba338b35":35887,"f21d41e4":35888,"6df06b73":35889,"94c68fd3":35890,"1a912ec0":35891,"2d822ea7":35892,"c7c50d3f":35893,"b386d9f6":35894,"36aa91cf":35895,"08116780":35896,"cb45ba89":35897,"6293ba3c":35898,"a6f00b14":35899,"82437d01":35900,"5866c578":35901,"258344f6":35902,"1c7485c5":35903,"08d73d4f":35904,"fe2cf2da":35905,"da1d9bf4":35906,"c0d34147":35907,"61655c6e":35908,"53f841f4":35909,"38234cba":35910,"53f01c21":35911,"d656a339":35912,"ba02e7a6":35913,"bb48ff04":35914,"cc4a7bc2":35915,"712fb4cc":35916,"eb4ecb46":35917,"59ae41eb":35918,"62d7210c":35919,"c0b26a36":35920,"e8927c7b":35921,"398dca2a":35922,"dbf77b8f":35923,"dfe12f20":35924,"c14ad453":35925,"95d3f4c5":35926,"9a3080ac":35927,"3b36c0a6":35928,"2c444e8c":35929,"27c52748":35930,"a24b533c":35931,"dbb099ca":35932,"fd46f3e7":35933,"877335b0":35934,"75bd9f2b":35935,"0094002d":35936,"e2fa2dce":35937,"0058e3d5":35938,"a1bef7c1":35939,"73441a9d":35940,"900c42cb":35941,"dfc34d87":35942,"9983e411":35943,"dbe49470":35944,"c0ffdd82":35945,"ab36a0fc":35946,"8535d7a3":35947,"e6417df2":35948,"d59ebf29":35949,"f0d52f92":35950,"54ef335d":35951,"3e883858":35952,"911bc677":35953,"0cd5fb7f":35954,"e7da9f41":35955,"d9f7aa58":35956,"62b4d502":35957,"8cad2ada":35958,"34693cca":35959,"dc8c64e9":35960,"e6fe1be7":35962,"2801ebd4":35963,"c608dd72":35964,"451c0a82":35965,"cdf1e7ce":35966,"f171763f":35967,"937547c6":35968,"90f85f1b":35969,"ccd76ea6":35970,"226657ac":35971,"941dfb9d":35972,"7ecd54c0":35973,"94bf44b3":35974,"9c703729":35975,"694cef57":35976,"8022fe8a":35977,"0e2018cf":35978,"f7822307":35979,"0d73daab":35980,"303a64a7":35981,"e9bfae73":35982,"31835a7a":35983,"a5635fb6":35984,"22e82904":35985,"f207bc7e":35986,"7efad78f":35987,"86dac83a":35988,"89cc3353":35989,"cf4769f4":35990,"77b25144":35991,"338b8c1a":35992,"ab2aff38":35993,"f6e420ac":35994,"be759526":35995,"82da12c8":35996,"22f90e52":35997,"86685da1":35998,"30279eaf":35999,"6673389e":36000,"cfde1751":36001,"c07a25c4":36002,"a380b712":36003,"16265a6a":36004,"06992ecd":36005,"d96b6523":36006,"53d68abf":36007,"0724c181":36008,"c3d5e1d2":36009,"b38725f7":36010,"73fa5d54":36011,"d6a940f0":36012,"f88378de":36013,"51a4d495":36014,"c3ccb557":36015,"f4b66107":36016,"4d5288e4":36017,"f4d9d3f4":36018,"01419253":36019,"5b171353":36020,"775419c1":36021,"74c0743b":36023,"9341613a":36024,"ba66397d":36025,"e9f32f41":36026,"ac95dae4":36027,"45b207c5":36028,"6d2abbfb":36029,"1bd12e90":36030,"94fc14c6":36031,"a3aefad5":36032,"75b90997":36033,"8a34310f":36034,"3dff400e":36035,"7f675ded":36036,"316dfa26":36037,"669335f8":36038,"921ac855":36039,"82ef62c3":36040,"8876f2d7":36041,"d57d0fb6":36042,"e9970d61":36043,"b2d408a1":36044,"873d1abe":36045,"1d5f70ca":36046,"81ade03b":36047,"f4a415eb":36048,"7eb51fe4":36049,"d5dcd8aa":36050,"77541bf4":36051,"db81b064":36052,"fe68ce2b":36053,"b8d6788b":36054,"a1e3612e":36055,"c75d47b3":36056,"f8629f93":36057,"18a5204b":36058,"96b53301":36059,"abc3d889":36060,"7f8e16fc":36061,"5e495ec1":36062,"4bd37d21":36063,"51bfadaf":36064,"a7e3b21f":36065,"bf20b377":36066,"66814e59":36067,"b3e7628e":36068,"db825930":36069,"8707267d":36070,"992ff196":36071,"1ba67e9a":36072,"3b985137":36073,"00fb8875":36074,"834e068f":36075,"41eebcba":36076,"53e2eb75":36077,"e1f3424e":36078,"ce9fc9a5":36079,"32925a2a":36080,"aed795a5":36081,"07ca8f12":36082,"8d9d75f7":36083,"380151ad":36084,"270491b1":36085,"3016d0c4":36086,"1ecfca60":36087,"58dae01e":36088,"7620e135":36089,"bb666d23":36090,"1dde5205":36091,"8f43cd28":36092,"09c5e303":36093,"633679eb":36094,"aa283fd2":36095,"474b0b1e":36096,"99a15785":36097,"4bafcda6":36098,"e6f317cf":36099,"972157a3":36100,"2a08a620":36101,"f093f727":36102,"b0245310":36103,"4b5d96a7":36104,"be627ecf":36105,"0b6fd63e":36106,"1864685a":36107,"170ee2bf":36108,"372baaee":36109,"be278247":36110,"a61f7673":36111,"2bca0a42":36113,"56f5a3bf":36114,"3c104a52":36115,"c3ad216d":36116,"4458a020":36117,"4e95dc83":36118,"7f56acf6":36119,"79a90ab4":36120,"a92c4af6":36121,"79deb7f3":36122,"3fc3fd06":36123,"6dabc8c8":36124,"e7ac74af":36125,"e8edaa1c":36126,"9b09e126":36127,"cf33802f":36128,"2be2b557":36129,"8af0b632":36130,"1191f9ea":36132,"f5f9b55f":36133,"9c7a6328":36134,"706e2a1a":36135,"7a07a49f":36136,"6fca7e72":36137,"8d53d956":36138,"5ef2af96":36140,"4d4ceca1":36141,"7ecbdc72":36142,"763b057a":36143,"594ed757":36145,"845097ae":36146,"973bf8d4":36147,"69e75553":36149,"6d5e6fb1":36150,"3bba3e09":36153,"f623ce36":36154,"e88cc490":36155,"3fa3b8a9":36156,"663757a6":36157,"2cef9474":36158,"c2419e69":36159,"05382f4d":36160,"e649672b":36161,"6c18c4e3":36162,"9b0859d3":36163,"60e67303":36164,"ae3d2711":36165,"0c770a7c":36166,"6e13074d":36167,"7814a6ab":36168,"9739d3f3":36169,"7957f78a":36170,"df949ca4":36171,"c6587e9c":36172,"b10994c4":36173,"25f9b50b":36174,"e0849481":36175,"fde1ea45":36176,"881162ea":36177,"3b861ca7":36178,"8c066bc7":36179,"7c4f7315":36180,"b53c4fdb":36181,"4adf448b":36182,"8a39d40a":36183,"1984bcb6":36184,"9faa34d1":36185,"a81454f0":36186,"4fa49e19":36187,"4961fbb2":36188,"cbc705f0":36189,"2e302e8c":36190,"fc2f07bf":36191,"61e49cdf":36192,"c24910ce":36193,"6bb2ccce":36194,"c7122e2a":36195,"9bd81a16":36196,"479b102f":36198,"56b2f1c2":36199,"31f4fc62":36200,"99732a23":36201,"62d3361f":36202,"51122f4d":36203,"dba50116":36204,"977f8e6e":36205,"14604c63":36206,"bdcc200a":36207,"dae5d632":36208,"e8c079c2":36209,"00a9e08d":36210,"8c6dd60e":36211,"46b25fba":36212,"958d5209":36213,"c55e8167":36214,"41c32600":36215,"5c54d292":36216,"f23613ce":36217,"d93fdb26":36218,"496b6611":36219,"647514a6":36220,"a2b49356":36221,"3ef6df60":36222,"2c4e702a":36223,"01af100f":36224,"cfad5c38":36225,"41b7b894":36226,"b98f2acb":36227,"5fcf5546":36228,"a3679d70":36229,"94d41dd9":36230,"436099dd":36231,"62d6dcd7":36232,"f3292a05":36233,"c7f160da":36234,"731dc9d7":36235,"8a93e6cc":36236,"c28b9f3c":36237,"f6287d5e":36238,"c40b5f2e":36239,"3255afa6":36240,"6170411e":36241,"3cbbb5dc":36242,"f82b9374":36243,"c1f15025":36244,"bd83a908":36245,"f0eeaef5":36246,"22bb0eac":36247,"e1fe4e78":36248,"ea34fe1d":36249,"4b10ce84":36250,"3b17d668":36251,"e137388e":36252,"14fe82c3":36253,"219aca06":36254,"9038923d":36255,"97637a90":36256,"3b912136":36257,"b28f0bdf":36258,"58a6a25a":36259,"39d6f42f":36260,"5f3a31a4":36261,"e13e5920":36262,"2ec3bb3a":36263,"07e41c6f":36264,"d4736843":36265,"78a6ceda":36266,"09fb2df0":36267,"00b5ff34":36268,"58517ffc":36269,"f7f01278":36270,"efdecde3":36272,"75c382ba":36273,"1a707daa":36274,"12cabfa3":36275,"26f19b23":36276,"5296b6f8":36277,"10eb7a41":36278,"3254e1c6":36279,"99015fb1":36280,"81e51ec1":36281,"94f5c757":36282,"9790b739":36283,"2f059b4c":36284,"fb1d7dc0":36285,"3d6bd5be":36286,"2a81d460":36287,"d82ab9ae":36288,"baf6a891":36289,"54bd7e2b":36290,"8d35f254":36291,"f2855a4e":36292,"f84567d5":36293,"796a04a2":36294,"2f587a5b":36295,"786807b6":36296,"f9ccea01":36298,"c251c86d":36299,"548a9f4b":36300,"5c730ef6":36301,"6c485685":36302,"61cb5cdb":36303,"75ddb6b6":36304,"d1fdcd86":36305,"c79cc490":36307,"5915af98":36308,"69c4b5d8":36309,"044bdf81":36310,"e8f63941":36311,"a58549ed":36312,"7aaa4d1f":36313,"8be2c28e":36314,"14dfff63":36315,"4d4b4674":36316,"ab22a261":36317,"8bf533ce":36318,"36dd91a2":36319,"91e1199d":36320,"ab3683d3":36321,"b2bb8648":36322,"4484a967":36323,"65d1e487":36324,"e3820c39":36325,"023ff5a4":36326,"66d26f3c":36327,"3b7ddea1":36328,"373f46d5":36329,"0b42cce7":36330,"facd1426":36331,"7d0baff7":36332,"dcd190fd":36333,"b2bcd32a":36334,"dfcc0a6d":36335,"409cbbab":36336,"071ebade":36337,"4c0ba3cd":36338,"f54d03c4":36339,"707de0b9":36340,"e7193e5b":36341,"fd709038":36342,"7714159d":36343,"a18ef403":36344,"789612cb":36345,"3b77ecf6":36346,"5576529a":36347,"0fb215be":36348,"79d4f99c":36349,"7d7c648a":36350,"7e0c5c59":36351,"42d67841":36352,"9b8a3c06":36353,"d42ed31e":36354,"1020a756":36355,"3f40e864":36356,"ddb09a75":36357,"0ea3cfcf":36358,"0fbe258e":36359,"ece8c2da":36360,"c573f89b":36361,"9619f218":36362,"c77ece33":36363,"594390db":36364,"0bbdea53":36365,"5fd0a035":36366,"919a84d4":36367,"4f456e02":36368,"a3599e3c":36369,"097f5ea8":36370,"5835cdb1":36371,"64facd69":36372,"f459a81c":36373,"1ab1eb27":36374,"33c7a8f1":36375,"0acd5bb6":36376,"5e706fa5":36377,"c0043dfb":36378,"ac8d132b":36379,"3c32c0e4":36380,"2d51e6b2":36381,"51ed62b2":36382,"1a589384":36383,"6abfe734":36384,"3d0fcd44":36385,"7db9b883":36386,"cef835fb":36387,"77173c1a":36388,"c02fff77":36389,"bc1b9452":36390,"485b6733":36391,"3f2ec502":36392,"ae57340f":36393,"ae6e42f5":36394,"f7dbca51":36395,"8337026d":36396,"422160b3":36397,"35158b44":36398,"ff646225":36399,"ccbb4c17":36400,"f65ccb56":36401,"8b8425df":36402,"d4340529":36403,"f79d1c04":36404,"437569f4":36405,"e74f764f":36406,"803ee284":36407,"46fad2bd":36408,"a35022d3":36409,"7793991e":36410,"7280dea8":36411,"3fd2227e":36412,"327559f3":36413,"f994279a":36414,"fb387346":36415,"b5c070a2":36416,"27c8749f":36417,"c0cc2c96":36418,"487f4d3f":36419,"a87f66a5":36420,"a6e95edb":36421,"fbc6b74d":36422,"3098fb20":36423,"3c279784":36424,"ce4ca1a1":36425,"41dd9f57":36426,"efad8067":36427,"f95f143c":36428,"253c75b5":36429,"df213205":36430,"f982f6d3":36431,"c825345f":36432,"aeb993d0":36433,"338b34ac":36434,"302459e8":36435,"091585ea":36436,"8fe78806":36437,"f32fc31f":36438,"f5717dfd":36439,"5c7380ef":36440,"5408b224":36441,"72c5fded":36442,"82e4d5a5":36443,"4bb02891":36444,"885d73c3":36445,"bf7a8452":36446,"638e1c06":36447,"1c260731":36448,"fb6cc75c":36449,"f3bdc32e":36450,"57ea4797":36451,"24217ab8":36452,"781743d4":36453,"237f2ece":36454,"314884d8":36455,"98c3cfd4":36456,"6f3d0096":36457,"051c5e26":36458,"d8d5f27d":36459,"29568a92":36460,"86baf1e4":36461,"64015abb":36462,"0d8597e2":36464,"fa429e8c":36465,"b1c77219":36466,"db45da85":36467,"4492ca69":36468,"e7cbc0ad":36469,"f2ed3b27":36470,"c5d39915":36471,"836f73c2":36472,"df934eae":36473,"a583b50b":36474,"81ee6527":36475,"f0293481":36476,"cd52ed9e":36477,"91b203dc":36478,"cdcf53b1":36479,"af96a298":36480,"6745e94f":36481,"752d17b7":36482,"3ad3f59a":36483,"ff013d00":36484,"af95a99a":36485,"21be50b1":36486,"aa358e0c":36487,"37a9e1c5":36488,"5d65213e":36489,"f95b09d9":36490,"a5fd53aa":36491,"a8ee9301":36492,"377cf1f0":36493,"4c449d9d":36494,"f45a2117":36495,"c58941fa":36496,"5cced297":36497,"95a9aafa":36498,"71aa4d50":36499,"5a856985":36500,"8b8f2e46":36501,"0fdbb16d":36502,"5b60f84f":36503,"9d33ff4d":36504,"93c64ab0":36505,"c6eaedcf":36506,"e0571c70":36507,"ed49be94":36508,"ba377991":36509,"a88f0385":36510,"8016cb9f":36511,"8f432979":36512,"edd37168":36513,"7055e43a":36514,"da00cd4d":36515,"d3e1420e":36516,"321b9259":36517,"dbd79bc0":36518,"905f9921":36519,"11f15111":36520,"5034a470":36521,"6c31048f":36522,"20d68b95":36523,"5d577fae":36524,"10df9ab4":36525,"ec646cb1":36526,"ea62f611":36527,"f5da23b8":36528,"e038c89f":36529,"6da19645":36530,"6d3e2c19":36531,"0d9f6987":36532,"84e7beb9":36533,"7b807130":36534,"d04e8972":36535,"cbf3dc3b":36536,"9b157683":36537,"888e9265":36538,"74749ddc":36540,"61a54783":36541,"20138a32":36542,"08e4d45c":36543,"550c103c":36544,"4aa7c247":36545,"c3d0b4cc":36546,"fe857927":36547,"81f52755":36548,"9aa0ee77":36549,"346b74a7":36550,"750fd97e":36551,"c8d38155":36552,"affac33b":36553,"27dc5224":36554,"cef8e967":36555,"f3b241d7":36556,"f4a62ff9":36557,"5eec7fd0":36558,"70586fb1":36559,"42f7d832":36560,"a9bcc80b":36561,"a94249a5":36562,"8ae00938":36563,"fc97f80e":36564,"c1e5ecc2":36565,"80f63c54":36566,"06aad863":36567,"24c24d3e":36568,"c73faa23":36569,"b215b839":36570,"a75ec4bd":36571,"192c2787":36572,"4e412f91":36573,"e382e787":36574,"c4ec7ac5":36575,"4a76b296":36576,"fa3a5d5a":36577,"f8645cd1":36578,"751fcc0c":36579,"e0c141e6":36580,"9614a53d":36581,"6617e1d5":36582,"ba13ee3a":36583,"14eded19":36584,"0b3aacbb":36585,"48176bf6":36586,"4af5614b":36587,"bb9b4927":36588,"d9c3d91c":36589,"f4815cfe":36590,"c84426df":36591,"35e2fd4b":36592,"d8b30c8b":36593,"d881d8e2":36594,"f362d89a":36595,"01704cdb":36596,"bd36bb49":36597,"6db6ef73":36598,"692efc08":36599,"af43256d":36600,"e2d43cb1":36601,"2dad9e2f":36602,"3438b565":36603,"06c2a755":36604,"00a42850":36605,"9e25b3f4":36606,"1d950fcb":36607,"8ff334a6":36608,"400ec913":36609,"6150ffbb":36611,"baab3544":36612,"df244fbb":36613,"6076cf1c":36614,"123bedfa":36615,"32ceca0e":36616,"95d26cb0":36617,"60c0642d":36618,"b964a109":36619,"d522215e":36620,"422cfdb0":36621,"d8be91f7":36622,"867c1438":36623,"f355b382":36624,"2201be13":36625,"f0ebdb8e":36626,"b8b58f96":36627,"3d288e57":36628,"81921a4c":36629,"f430051e":36630,"f6ec40a7":36631,"cf984bd0":36632,"218fc538":36633,"c60951b1":36634,"62c94302":36635,"50c20f01":36636,"4a0a2732":36637,"53d14377":36638,"f18a284f":36639,"83e50973":36640,"3ff58f11":36641,"4bf07f6b":36642,"1e1613cb":36643,"e03686c3":36644,"ef742877":36645,"f0c45b1d":36646,"25ccd299":36647,"2afc381b":36648,"89968e7e":36649,"2251097d":36650,"00ca36d7":36651,"0588a9a1":36652,"f8d88cc4":36653,"76ece8b2":36654,"748d86d0":36655,"c0dbac20":36656,"bc920878":36657,"c4e4bc3e":36658,"7df5e06b":36659,"72360f35":36660,"9e5655ee":36661,"6cecbf14":36662,"b77ba6b8":36663,"229f149b":36664,"022c1c60":36665,"67ea9618":36666,"3ca9d264":36667,"6bdcda02":36668,"cb99cb61":36669,"c2979fee":36670,"12fe4b2c":36671,"b6815252":36672,"e5f0ff10":36673,"b5a719e2":36674,"803df5eb":36675,"cf972ecc":36676,"20f2ef23":36677,"1ea03c04":36678,"a9a2ebea":36679,"badd70c3":36680,"bb366fda":36681,"bd225bed":36682,"56741b94":36683,"47852fa6":36684,"23c2d11c":36685,"f7f0ce3f":36686,"8efab9e3":36687,"a83d20bd":36688,"d04064f8":36689,"dd5e9f2f":36690,"469797ff":36691,"160e3f0a":36692,"b7ab8f99":36693,"891f9ed0":36694,"f4b93899":36695,"5cc3155a":36696,"792b9c05":36697,"d327411e":36698,"207b53c0":36699,"821aa390":36700,"96f3d4af":36701,"cdcf13d8":36702,"99f08ff3":36703,"7d34e11b":36704,"284df79d":36705,"a18b9cd9":36706,"3d8bf73f":36707,"a90afc8a":36708,"0475f7aa":36709,"f2d037a5":36711,"822402a4":36712,"2f99314f":36713,"7bfaf1be":36714,"cea74ba0":36715,"ab6b5a0b":36716,"b5bef8f0":36717,"7a96b311":36718,"cc01da93":36719,"9a6b5673":36720,"a919be9d":36721,"c79a34b1":36723,"be045b9e":36725,"e8da4c73":36726,"117c459a":36727,"f79b978e":36728,"a93a7092":36729,"11b1625f":36730,"4315e1ca":36731,"d9f846d7":36732,"aa3fd794":36733,"302ec8c8":36734,"6de8d5db":36735,"76418f36":36736,"1a41250e":36737,"a659fbb9":36738,"aa6452da":36739,"86bab9a7":36740,"5fad6cda":36741,"f1f3d14e":36742,"577ccd6e":36743,"bd45ad0a":36744,"e4ba139f":36745,"84c86566":36746,"b1bc06ec":36747,"62b3bf47":36748,"7e09d7e7":36749,"eaf16ad2":36750,"666e4bbe":36751,"84039a01":36752,"8b9007f2":36753,"85b136be":36754,"441d369d":36755,"fd22aa85":36756,"82d9bcbb":36757,"ae1915c7":36758,"ebbef489":36759,"8bb3fa68":36760,"770e16b1":36761,"fe235a32":36762,"88768c4f":36763,"4f37d11b":36764,"c21c89d4":36765,"9629ec32":36766,"71e18d5c":36767,"fba65b2e":36768,"6eb1b5aa":36769,"4c8c6cda":36770,"eeb1ad2f":36771,"1b452a6c":36772,"6065b1fa":36773,"74c1d0d6":36775,"cbc74033":36776,"cce52ca9":36777,"8c68e93a":36778,"5e7f21a7":36779,"69348b8f":36780,"348dd522":36781,"7889127c":36782,"d37a21e3":36783,"a68e209f":36784,"83a92a35":36785,"ea42ca1f":36786,"f2851e39":36787,"4c19c28c":36788,"fb2f2510":36789,"cd948697":36790,"01aa502f":36791,"a6226ec0":36793,"8f95e080":36794,"f3eaadce":36795,"6221aebd":36797,"3edd47c8":36798,"789ccbe3":36799,"0252eb92":36800,"11d4bb86":36801,"aa050c44":36802,"2707d592":36803,"3d1a9c32":36804,"12fcaeb2":36805,"2351b038":36806,"2a9de112":36807,"c9b93cd0":36808,"c539a169":36809,"50b735c0":36810,"508313a7":36811,"89fd3bbb":36812,"64112a75":36813,"d926059b":36814,"cbe744a8":36815,"b7b55518":36816,"0adc1937":36817,"53b6342f":36818,"48b80205":36819,"40ca2d9b":36820,"e4615759":36821,"4f42fb72":36822,"db34a696":36823,"dfc4f87a":36824,"67767f20":36825,"7e566fc8":36826,"251b9ab3":36827,"a653567a":36828,"63a489e5":36829,"b729ad49":36830,"b82f4f38":36831,"86a65634":36832,"83cfe9b0":36833,"be78240f":36834,"0a9e2561":36835,"2d4d13af":36836,"ccf21872":36837,"6151213a":36838,"5c67bd28":36839,"d38aa2d2":36840,"69387fcf":36841,"05e9ef22":36844,"2d3a404a":36845,"26510c99":36846,"8c6fab1a":36847,"b3e56a05":36848,"f92108bd":36849,"bd63cf52":36850,"66eaac96":36851,"36b3e037":36852,"da2e18b9":36853,"3a6ca868":36854,"fd05eb34":36855,"5e3b95f2":36856,"04cdd9ac":36857,"056391a1":36858,"2d25a088":36859,"f12cace8":36860,"123e3b40":36861,"a24f6b96":36862,"0ee445f3":36863,"b2abc5a3":36864,"39852d8b":36865,"659e6755":36866,"48b3778e":36867,"baeda9d6":36868,"acabb143":36869,"7ef3ab1f":36870,"e9bbf5f3":36871,"b5d200e7":36872,"0edc96c9":36873,"981a7010":36874,"999f0cd1":36875,"40277e81":36876,"db3cc5c3":36877,"8b8e965d":36878,"620741e0":36879,"413761a5":36880,"eacd5f9c":36881,"782f1e23":36882,"f42d73e3":36883,"307bfe1f":36884,"984513ed":36885,"c3be6179":36886,"709bd2ab":36887,"a6947807":36888,"053b27b7":36889,"c8590370":36890,"794dc894":36891,"d9d52f0a":36892,"a1528700":36893,"13a7dfc2":36894,"e1eef694":36895,"ef256d36":36896,"b4a73159":36897,"23d60ab8":36898,"01e2e829":36899,"0ee65975":36900,"96a23256":36901,"3628d159":36902,"505281bd":36903,"a45faa49":36904,"67c93d40":36905,"3bdad360":36906,"5e98202e":36907,"70bfd088":36908,"a171443b":36909,"c4d45734":36910,"ef9fdff5":36911,"573a4660":36912,"38fff590":36913,"f7500c55":36914,"953acb3c":36915,"42689a36":36916,"c47655db":36917,"f1970b6f":36918,"c34966b7":36919,"4b275420":36920,"03c2f20f":36921,"1b59b296":36922,"f3d4c82a":36923,"8814799c":36924,"abb3dcbb":36925,"8b5fca0e":36926,"fe6f2bbe":36927,"60d082e1":36928,"1d67b7b6":36929,"bf5c874e":36930,"ad381048":36931,"aa4e4cbf":36932,"4727c348":36933,"db6ab1b3":36934,"2eb9b5a6":36935,"ee2ebd7b":36936,"3d84d0bb":36937,"aba3273b":36938,"518174a8":36939,"55aeb3e4":36940,"9e45700c":36941,"a5682408":36942,"a6e63e09":36943,"0c79bb2b":36944,"cd364e77":36945,"4cf767f5":36946,"7690d82d":36947,"4ec56da2":36948,"d9d4cfd8":36949,"039d8fc4":36950,"8a9bf553":36951,"1d7436b9":36952,"3865222b":36953,"2100c85d":36954,"3c3f8632":36955,"93fb010e":36956,"56a977b6":36957,"6f452cae":36958,"9e498468":36959,"3380b085":36960,"669b478c":36961,"e3865546":36962,"14b5c171":36963,"1931c971":36964,"d5fe2c91":36965,"0e9a8b96":36966,"a921775e":36967,"a4d2d964":36968,"92d069c7":36969,"b59f25a2":36970,"28fbfe9d":36971,"c1609635":36972,"b900ab35":36973,"b6795817":36975,"ac9a474c":36976,"292419ff":36977,"cdc88cdf":36978,"11dd279a":36979,"97e027e3":36980,"c378a13d":36981,"dd17c996":36982,"b6af4fc5":36983,"6b8a86f3":36984,"2b46bf4e":36985,"81f9b7c6":36986,"6e3f897e":36987,"42a997be":36988,"f4a15529":36989,"876d25e8":36990,"3c9c06d6":36991,"2c5610d1":36992,"cf69aa0b":36993,"1d4021b8":36994,"9bb550b3":36995,"e74d63db":36996,"56393d45":36997,"f21e9b6b":36998,"4e75e2ac":36999,"2da9f12e":37000,"92f92b5d":37001,"e213b689":37002,"f0b715ab":37003,"1e098f74":37004,"7bbc7c96":37005,"116a2059":37006,"fc145a9f":37007,"25ba98d3":37008,"0dff111c":37009,"3d72fd2a":37010,"e4d9015f":37012,"5c1e41ac":37013,"4ef5f040":37014,"7b04ecb8":37015,"aea53a78":37016,"a2fce5f1":37017,"fb1a8b0c":37018,"8573bc46":37019,"bacf6e84":37020,"f383defa":37021,"635299bc":37022,"ea26a6fb":37023,"4f604620":37024,"2a390fb6":37025,"3dc7a145":37026,"5c3f9e66":37027,"7cb693c8":37028,"65edfe3f":37029,"5ee0f381":37030,"992479b7":37031,"3431cd9e":37032,"93a3b80a":37033,"4dd8b550":37034,"886f6792":37035,"d94540fb":37036,"62b99488":37037,"f0afa919":37038,"2280778e":37039,"f3f909ac":37040,"8511e54c":37041,"eefe0069":37042,"34bb55a3":37043,"3d6ecbd7":37044,"663817e5":37045,"d21e269d":37046,"f4b2bf64":37047,"9774df84":37048,"001e21a8":37049,"10d9e554":37050,"36d552b6":37051,"325a231f":37052,"a252fde1":37053,"f60fb45a":37054,"dc68de0b":37055,"da494e57":37056,"b7123c7f":37057,"5e4a4a3b":37058,"d25a13d7":37059,"da62a869":37060,"bcbf7818":37061,"6d3b5e09":37062,"d5f6eed6":37064,"e0a8c8ec":37065,"cf764c24":37066,"4e4b85d8":37067,"63b83872":37068,"37e4d0bd":37069,"fad0ad9b":37070,"30d10e69":37071,"545848d4":37072,"9e2df25b":37073,"6e53f736":37074,"a6d3569f":37075,"b08a2f65":37076,"1d45548b":37077,"b856e7ce":37078,"f82d519a":37079,"de8bd20f":37080,"23c2bafe":37081,"1fa7eb1d":37082,"0aad4611":37083,"a8f2e3fb":37084,"965ccbf0":37085,"8869ff65":37086,"d16ea1af":37087,"14a6c96a":37088,"5f50e3d3":37089,"1ce86945":37090,"47a1c6eb":37091,"d72e3c73":37092,"c8842107":37093,"164e3a35":37094,"a053733a":37095,"4e1064be":37096,"1509f56f":37097,"2e58cbb7":37098,"a29a0dc8":37099,"7c4e56fd":37100,"c251db0d":37101,"e90431e2":37102,"d24d595e":37103,"3de75254":37104,"4ab1a14b":37105,"0ddea6cb":37106,"1f64cd38":37107,"f542a9c1":37108,"384c9cfb":37109,"f998377f":37110,"177da472":37111,"90cbf830":37112,"5423dcb5":37113,"168a98cc":37114,"97beb86b":37115,"af9ea234":37116,"f42f8cad":37117,"0965ca0d":37118,"5092f7f4":37119,"dae600d6":37120,"f9b284cb":37121,"355f4e5b":37122,"7aa370b0":37123,"ff438e3d":37124,"562c0007":37125,"24c469f2":37126,"85c60ee9":37127,"a3493965":37128,"4bdf6e62":37129,"fc74b2db":37130,"48502d9f":37131,"8a5366de":37132,"ffb151d1":37133,"f2c0956e":37134,"e5b908d0":37135,"9f019e4a":37136,"19ba8bfb":37137,"9f61b599":37138,"6dcc36d8":37139,"11cbb10a":37140,"f24b692d":37141,"a25a0bbb":37142,"01fafaf4":37143,"d5d65b2a":37144,"31fe6784":37145,"9ffb0e5c":37146,"9ed44590":37147,"be9a55d9":37148,"fbbf070b":37149,"bfa91767":37150,"6298688b":37151,"00fe8dc7":37152,"bcbd6cf8":37153,"03619e36":37154,"23f81841":37155,"37bddb71":37156,"d7947750":37157,"2cfbf00a":37158,"6bd4d4ae":37159,"a0e2ee17":37160,"6e1663e5":37161,"1608cc1b":37162,"4bf30093":37163,"9f481de8":37164,"43e33f58":37165,"a9d68fcc":37166,"60f20e35":37167,"7e2a0659":37168,"d4a13220":37169,"f79daae4":37170,"13af3c7f":37171,"a30a5e82":37172,"d53150e9":37173,"fd99f139":37174,"f10704aa":37175,"7d5a8e12":37176,"06cedef0":37177,"1c45abdb":37178,"988471c8":37179,"19d9b782":37180,"6a298fd4":37181,"c59e62ec":37182,"8e6504f2":37183,"e1a37ea1":37184,"b6f4f5f2":37185,"85f27dd4":37186,"b3457150":37187,"e2f4d027":37188,"2d9d8ff0":37189,"d3282663":37190,"3eb5bf1a":37191,"c991ec34":37192,"ea053e9b":37193,"75fbe1a2":37194,"ea29bcff":37195,"0ac42969":37196,"bcb836a4":37197,"18fd0a83":37198,"917a3748":37199,"8290e1a0":37200,"3399ec99":37201,"f805d17c":37202,"04d2558b":37203,"8f5bb9cb":37204,"47a0fa3e":37205,"df32415b":37206,"e6cc50f8":37207,"f4bbfcc2":37208,"27a2f270":37209,"2233e3cb":37210,"c1ccd7f1":37211,"0a25bd17":37212,"1c8755b0":37213,"e027d3b7":37214,"8036db4d":37215,"16525cbe":37216,"4d65c3b2":37217,"9eae1c19":37218,"d89c317d":37219,"c80ac83d":37220,"505a65c9":37221,"f3b765a3":37222,"9d6a20d5":37223,"e3ac9e14":37224,"c1ce724e":37225,"a3e6c8f0":37226,"c28d7c52":37227,"c09ff57d":37228,"a4c02986":37229,"f59e305b":37230,"28b06d25":37231,"be4a4956":37233,"72ee341a":37234,"412ac4c1":37235,"abd8c767":37236,"0c3fa071":37237,"f8cffc33":37238,"8494e2f0":37239,"6fc00072":37240,"66d39f34":37241,"c4b1b149":37242,"3fe8c5dc":37243,"fd9d164f":37244,"d07e65d6":37245,"64ddbea3":37246,"6ab6ea84":37247,"4ed66067":37248,"fbd207a2":37249,"7b4adf93":37250,"e678be8d":37251,"2f77f38c":37252,"b4cd9bca":37253,"dfa16cc9":37254,"bbe26e2a":37255,"01d5ecc6":37256,"fba7ee6d":37257,"22d154e5":37258,"bf303279":37259,"5343956d":37260,"987f0699":37261,"30364b02":37262,"0021f997":37263,"3d32a48f":37264,"0fd0315a":37265,"eba730cf":37266,"73a2d857":37267,"3974b383":37268,"0efbc6cd":37269,"0b2372aa":37270,"b1db909b":37271,"20af4293":37272,"8f1ea5ea":37273,"193e604f":37274,"4c6c8250":37275,"4e8fa05f":37276,"6b5bd150":37277,"2e8d4459":37278,"bf1bf3f9":37279,"9a9232fc":37280,"dc96e7b2":37281,"928cfed2":37282,"3eb31ad3":37283,"18f40e08":37284,"c3be7011":37285,"3fc37cfc":37286,"93a74705":37287,"f0a1883a":37288,"a6f18ecd":37289,"eafbf60d":37290,"40c78c20":37291,"eff262a7":37292,"f30ab3d0":37293,"2e8c5353":37294,"4a203982":37295,"1d5d02fa":37296,"4f926cec":37297,"181c04a5":37298,"8210b767":37299,"4d915193":37300,"4191dbcc":37301,"69b8ff04":37302,"8facb54a":37303,"bdd4c93d":37304,"321f177a":37305,"92609b4b":37306,"ce0442d1":37307,"b741a6bd":37308,"274f2dce":37310,"dbccdf89":37311,"2637fd8f":37312,"3d248808":37313,"4a8f6f16":37314,"5ed7653d":37315,"a28aa730":37316,"3e937311":37317,"2a39145d":37318,"2f14bd1b":37319,"b393c295":37320,"932a6f29":37321,"16b0ff1d":37322,"cd2a7c2b":37324,"49f8c651":37325,"36db46a6":37326,"32e3b60b":37327,"175e3916":37328,"431385bf":37329,"8bee8229":37330,"05fe2f43":37331,"b9c2e305":37332,"0ae76b45":37333,"b7826e49":37334,"2b93aa01":37335,"b1692519":37336,"7dcfb8a7":37337,"a8106a72":37338,"5c0c760c":37339,"82e32c8b":37340,"5feb46ee":37341,"b8483dae":37342,"70cadbe7":37343,"50831cf1":37344,"6ab67db8":37345,"08197cfd":37346,"722d023a":37347,"12535e9f":37348,"2230fefd":37349,"7f68b267":37350,"7a9f6552":37351,"6d2b4eac":37352,"c942d590":37353,"317cdabe":37354,"52eb2ed2":37355,"b212f8a1":37356,"601a1ef5":37357,"97fe9501":37359,"720314cb":37360,"f24ac5a3":37361,"4bd9327d":37362,"b9a6d480":37363,"f8eb74bd":37364,"de709fe2":37365,"0ddf52f7":37366,"300da4c6":37367,"60af43e6":37368,"aee03a18":37369,"49ffc220":37370,"4c9e377c":37371,"997fed40":37372,"f6e5288e":37373,"e75c7474":37374,"e95d40ad":37375,"50990fb1":37376,"e4f14bc6":37377,"8b72b4b8":37378,"666d5315":37379,"7ed4d746":37380,"db33b49e":37381,"0b714ada":37382,"f1a19900":37383,"b25b88ca":37385,"fd99412a":37386,"4dd82695":37387,"24ff723e":37388,"c31720ec":37389,"46f4b139":37390,"df4c23df":37391,"83fb5500":37392,"0b8c6845":37393,"99c9d097":37394,"533b29c7":37395,"c7efec4b":37396,"947d1c4e":37397,"ae622ec7":37398,"1b764ebe":37399,"f5e5cbba":37400,"ebf5a37d":37401,"3d1e2073":37402,"00859965":37403,"c3d04a6f":37404,"1780b0b0":37405,"8a8ea0a8":37406,"b7529cdd":37407,"5ec64203":37408,"87321f44":37409,"91ad759f":37410,"d6938752":37411,"4edac846":37412,"3929339f":37413,"5908413a":37414,"8517f3c6":37415,"d7815c93":37416,"cec9341d":37417,"51be37df":37418,"2183e979":37419,"b75461f1":37420,"3083da26":37421,"094c6820":37422,"3a697572":37423,"98253d99":37424,"6498573f":37425,"72c0ca7e":37426,"59b8d8f0":37427,"7860d128":37428,"ed838bc3":37429,"35f2e6d9":37430,"7fd2ddb8":37432,"2711f60f":37433,"44e46d8b":37434,"356a32e5":37435,"0908ffd4":37436,"216d1757":37437,"a1d3d33d":37438,"c3ef2d35":37439,"9102110d":37440,"ce195994":37441,"1c36317f":37442,"5a764617":37443,"e33d4699":37444,"9e8685f5":37445,"76e75719":37446,"67a6c6a3":37447,"05c5264b":37448,"8138a713":37449,"a622e591":37450,"eeb83480":37451,"927add82":37452,"1af1f344":37453,"03be438b":37454,"2f4dc84e":37455,"79eabbbe":37456,"405034f4":37457,"36283f02":37458,"060cf6fe":37459,"1e5c9d56":37460,"ffbe5a6f":37461,"0e94118a":37462,"f496797b":37463,"1adaca82":37464,"24ebedff":37465,"d560a930":37466,"66cf8835":37467,"b0b0a40b":37468,"1c0e2dd7":37469,"36637cdf":37470,"4d11e92e":37471,"5067cb3a":37472,"4f78a399":37473,"78a8ebd5":37474,"967de1fa":37475,"1735c89e":37476,"459dd49c":37477,"f51ae573":37478,"e234c89c":37479,"fdb12dfb":37480,"be01f7a6":37481,"3795e5ff":37482,"e57cbfcb":37483,"df53efbb":37484,"138741d2":37485,"cd00202f":37486,"0ed83c8d":37487,"db4e40ad":37488,"920aac50":37489,"f7712d73":37490,"5d0d1a0d":37491,"cb2f5a54":37492,"86538f0c":37493,"e1168c52":37494,"b0204d8c":37495,"ce27e392":37496,"a651ee6a":37497,"f204865c":37498,"2e83df26":37499,"384e516c":37500,"bbb04701":37501,"5ac759dc":37502,"bec2ec6c":37503,"26a77461":37504,"687810da":37505,"4bf71ef9":37506,"72c48f18":37507,"bbcddbfc":37508,"b316b45b":37509,"93b930fe":37510,"8e9fefff":37511,"32e66cfe":37512,"eac8de36":37513,"fd1cd9cc":37514,"69cdc08a":37515,"e0a1281e":37516,"ce39efdd":37517,"953b7d68":37518,"b69470f2":37519,"c69b55d2":37520,"8d6e45e0":37521,"c79ec383":37522,"bc4b0d4d":37523,"3560b63c":37524,"c32a670f":37525,"ac8ac207":37526,"347a5b5c":37527,"112769cc":37528,"fa512884":37529,"2b42059b":37530,"361c2b3b":37531,"af4dd776":37532,"7066d84d":37533,"9df27c34":37534,"5be8e6d7":37535,"1fd484a1":37536,"86d6819a":37537,"2b45c70d":37538,"fb9486d1":37539,"f2c9aac4":37540,"8c36fa9d":37541,"b36b1f1f":37542,"0d114f75":37543,"64c70d03":37544,"ed65e03f":37545,"05d7c9d8":37546,"4f7bb010":37547,"51cc0657":37548,"627f65b8":37549,"d33b5ec7":37550,"3a12c957":37551,"6aac195e":37552,"e0b46b1c":37553,"fb4f6910":37554,"fd913a37":37555,"ffb92992":37556,"abd5b269":37557,"d1f43205":37558,"1553bfb4":37559,"360a9ea5":37560,"a0fe3dd8":37561,"f2f8df4e":37562,"d1f520dd":37563,"c6c762e7":37564,"24943c33":37565,"6a3cf5dc":37566,"315bf7f1":37567,"080d6697":37568,"e8b57591":37569,"c0118658":37570,"a6cb7e5c":37571,"8d54a35a":37572,"8c7ab9fa":37573,"d079bfde":37574,"bd93dad1":37575,"7920fbb2":37576,"5e0d3227":37577,"05b2c964":37578,"b9db52b4":37579,"11294b5b":37580,"56b112d9":37581,"6a178caf":37582,"359a0bd5":37583,"12e92f09":37584,"4777f319":37585,"3b8247a0":37586,"049a2e77":37587,"e02abaa5":37588,"b92c44ce":37589,"ebaf34e5":37590,"08b4b1bb":37591,"0d8ae6be":37592,"227ab85e":37593,"7c91069e":37594,"79abe0d6":37595,"4b12f3c2":37596,"5bb51b6e":37597,"933433ca":37598,"7818aba3":37599,"d4b1c86a":37600,"bf836ced":37601,"831a67f4":37602,"1f2c3b1c":37603,"de00a1a2":37604,"ca9e0c2f":37605,"d11c1335":37606,"393e87bb":37607,"1b27eeec":37608,"e3c732f6":37609,"8394a018":37610,"69aec0c2":37611,"b963417a":37612,"3165d4ad":37613,"9d0851a9":37614,"081a43e3":37615,"8fadf619":37616,"d7cf9853":37617,"75d1cf7c":37618,"2fa00bb2":37619,"e8e0a2b0":37620,"dd952747":37621,"48ecec72":37622,"0cd03956":37623,"74b7200b":37624,"575c6a68":37625,"0eba8f49":37626,"740e9006":37627,"54be88fd":37628,"1434a753":37629,"e3dd1d3b":37630,"d9d5344a":37631,"9f4d6ba1":37632,"6423cff7":37633,"be2d89a5":37634,"245630af":37635,"2fad0ae5":37636,"43f10c47":37637,"9921a8a9":37638,"9a140e8d":37639,"bdde1674":37640,"d9b25bfe":37641,"fe2de475":37642,"169a48b8":37643,"4e0bf0d7":37644,"27f71f27":37645,"798d300c":37646,"26283f0e":37647,"ba934afa":37648,"5ef05d9f":37649,"012d01c2":37650,"05e977cd":37651,"8a88d224":37652,"f2c3035f":37653,"ddac22c9":37654,"0d364d5b":37655,"9e6d1986":37656,"c90f6835":37657,"9a131d90":37658,"535c30c4":37659,"ef042ba2":37660,"a3f03035":37661,"915760b9":37662,"3c4f76db":37663,"9f162456":37664,"747dc7c9":37665,"e065f01c":37666,"625bc0ac":37667,"d08024c5":37668,"8488193b":37669,"ea0409ca":37671,"8708dcc1":37672,"77aa586c":37673,"b4eab800":37674,"395ef8b9":37675,"3c5c46e8":37676,"ad163a75":37677,"a0b7cb84":37678,"fca29efa":37679,"ef302746":37680,"a1926cca":37681,"1bbb39c3":37682,"34d7d54b":37683,"ee9bd71e":37684,"84a888a3":37685,"66a54fa3":37686,"81c2a940":37687,"a3d92be5":37688,"fcec4425":37690,"f89d3746":37691,"299b743e":37692,"975b7e1a":37693,"70df655d":37694,"31d9c70e":37695,"b70f1ac1":37696,"44bcb8ee":37697,"bb4743a3":37698,"ceb78f2b":37699,"717bdc04":37700,"bc226ce7":37701,"bd6cc7fb":37702,"8d29831e":37703,"a88ab5ee":37704,"0e6fffb9":37705,"db8c3533":37706,"97b5f9af":37707,"cba9d2c5":37708,"e9069f66":37710,"6fd18e0a":37711,"e1dbb66a":37712,"541f637b":37713,"4739509b":37714,"46ead759":37715,"b048cac1":37716,"fca9c41f":37717,"204120da":37718,"31014ed8":37719,"35621edb":37720,"3c21df11":37721,"260659cf":37723,"ad668c53":37724,"454ab75b":37725,"1033047a":37726,"b7fec163":37727,"b9288c66":37728,"f54a9eb0":37729,"467ac289":37730,"7eb6a392":37731,"feb40075":37732,"a09e9ed6":37733,"55e87d35":37734,"df46519e":37735,"5875de65":37736,"9b3788bf":37737,"d3db3ce6":37738,"6ccc9b97":37739,"778d5a06":37740,"7596981c":37741,"3fe96ecd":37742,"5011be80":37743,"d6646026":37744,"5e7b0337":37745,"e66afc7d":37746,"3eae32e0":37747,"da49adbc":37748,"0ebd369b":37749,"7597b4c2":37750,"cbfa2081":37751,"8ebd0d5b":37752,"029cd375":37753,"d21c6a7d":37754,"72025ad3":37755,"4a51fba0":37756,"4a4c3aae":37757,"886f63d1":37758,"57d0a26f":37759,"9cb23958":37760,"9046ee88":37761,"21d2b798":37762,"95a905ac":37763,"6b64697b":37764,"3abf0da1":37765,"196096e4":37766,"e0de39c0":37767,"c795e8f9":37768,"f45ce8d2":37769,"d1c8e97a":37770,"81ffd97e":37771,"a2d14380":37772,"5e106e48":37773,"212dacd1":37774,"dafeb8e3":37775,"a4786d2b":37776,"28dab534":37777,"998716b8":37778,"196f28d6":37779,"d2579ba4":37780,"d46ce503":37781,"bedcac20":37782,"485d9f7c":37783,"6f011301":37784,"8b46f5b4":37785,"cffd5cd0":37786,"7f2cd77b":37787,"c52e5a3c":37788,"a1ef7f08":37789,"9956baa6":37790,"751d1641":37791,"b33fd6e8":37792,"48b9cd8d":37793,"245de6ab":37794,"4cb1ec09":37795,"9cc1ccd4":37797,"39925bed":37798,"a9d838ef":37799,"a737dbbd":37800,"aa75411d":37801,"1393a863":37802,"453a16ba":37803,"fd03f6fb":37804,"88b237e4":37805,"0d040373":37806,"4127be13":37807,"a201c84a":37808,"d768c656":37809,"345e74f4":37810,"6e1c3988":37811,"4c46cade":37812,"a6031e7e":37813,"0d047bf3":37814,"fa45257c":37815,"72fdb94a":37816,"868523cf":37817,"83c4aacd":37818,"7250d783":37819,"d645cd26":37820,"976c7d2c":37821,"16382d6d":37822,"c765bb7d":37824,"069ea656":37825,"a6be4250":37826,"d64ee57e":37827,"bf0b32b6":37828,"aa1bb843":37829,"d8da9ef6":37830,"616336fd":37831,"baf10aea":37832,"150e006e":37833,"30b0ced3":37834,"95cee296":37835,"19aa5e93":37836,"7a38f266":37837,"09969cdf":37838,"be9797ab":37839,"176b8089":37840,"7315c7cc":37841,"ccc88d8c":37842,"3eafd35b":37843,"d90762ea":37845,"c799e66e":37846,"9e3a3fad":37847,"c27a7dbf":37848,"6cec718f":37849,"c27f5ecf":37850,"c840a894":37851,"98be1cf2":37852,"0212e771":37853,"79e9234c":37854,"4727ede5":37855,"3997555c":37856,"fee769a5":37857,"896474d5":37858,"62540c1a":37859,"2185fafb":37860,"8575e12f":37861,"bb0ae904":37862,"0bed72a8":37863,"585293f1":37864,"bc68e972":37865,"59a70a45":37866,"f16467ef":37867,"19473e3a":37868,"8664d08f":37869,"85ed19d3":37870,"6f2a5ae8":37871,"81cf32af":37872,"682e1640":37873,"fdc58383":37874,"548de88e":37875,"c0dd9dec":37876,"55875e1a":37877,"7f639866":37878,"dc650612":37879,"d85696fd":37880,"4fa6af7b":37881,"59953af3":37882,"f69efc77":37883,"1358057a":37884,"d633a8a7":37885,"c00b9938":37886,"47fc58bc":37887,"b5401820":37888,"9465fce7":37889,"33a04baf":37890,"afed1058":37891,"a7457fd3":37892,"b2133217":37893,"656b20a0":37894,"3d57b48d":37895,"9f75567e":37896,"22b74440":37897,"4e4417dd":37898,"b86b13de":37899,"aeb5816f":37900,"826623b3":37901,"ae04c4b0":37902,"366f55c6":37903,"2f5dd0f5":37904,"14a731f4":37905,"40471ef3":37906,"786350c5":37907,"0f8538e5":37908,"7d030364":37909,"864ed244":37910,"986a2c78":37911,"15e3e28d":37912,"054784a1":37913,"3535b13c":37914,"7b1acf0c":37915,"40de9833":37916,"2a9ec4a8":37917,"43b02f0a":37918,"7bb12952":37919,"94f12401":37920,"30eca96c":37921,"149c018e":37922,"f5d08330":37923,"4d69debe":37924,"d72acf2d":37925,"28f4bfa1":37926,"7b43ea7d":37927,"b960e6eb":37928,"3674ac33":37930,"8072c1bb":37931,"91452b8b":37932,"74a7bd65":37933,"b6af94ed":37934,"5a9b574b":37935,"5de907db":37936,"cb3aab87":37937,"b37a909e":37938,"e1c07220":37939,"e4970968":37940,"afc2dcf7":37941,"11e9f635":37942,"ecab6efe":37943,"1aa4484d":37944,"c8a7be91":37945,"5f1aa2a2":37946,"c278373a":37947,"bd98a11b":37948,"e0158d36":37949,"862e3604":37950,"7f902fa4":37951,"81cc6cd8":37952,"a3c5e36f":37953,"5f23e646":37954,"4bf59ae9":37955,"03c0a8f2":37956,"7991d819":37957,"7dd1b9f6":37958,"40cf1128":37959,"ecb07872":37960,"06eb2183":37961,"e3102b0e":37962,"27fe5684":37963,"c6c727b6":37964,"2fdf4f2b":37965,"1791e9ce":37966,"ad69cd31":37967,"76f3f1c4":37968,"a04fb9cf":37969,"30e8f4ab":37970,"fdf4cd2f":37971,"42794fec":37972,"57c682ca":37973,"1ce2be21":37974,"8eabc516":37975,"bf99f3e0":37976,"788df875":37977,"db36226e":37978,"c36da9c9":37979,"a5c8b411":37980,"87e3d8ce":37981,"85f5111e":37982,"edf6cb34":37983,"abd1a0bb":37984,"67a73c0d":37985,"60b1b93f":37986,"c4e439fe":37987,"290557fd":37988,"6faff9cb":37989,"b0c60cac":37990,"4333598d":37991,"94c23785":37992,"171c0efc":37993,"d1382217":37994,"d6b70c68":37995,"9fb1fc5b":37996,"65c0ea56":37997,"1439b1ae":37998,"391ea133":37999,"ed307d41":38000,"60da52eb":38001,"04cf112a":38002,"41d287a6":38003,"800bf93c":38004,"69b0c1eb":38005,"83c75719":38006,"843df3d4":38007,"1eb0a90a":38008,"d470fd7a":38009,"cab13841":38010,"bbbfa8d3":38011,"7867efdf":38012,"6fbafc82":38013,"a7499722":38014,"44eae475":38015,"1322fc7f":38016,"59f1b69b":38017,"7aa9fc62":38018,"3e33ea78":38019,"6dee8149":38020,"e5b21c4d":38021,"e7d05c7c":38022,"aa43bca1":38023,"2c830925":38024,"5b40549a":38025,"7accad1f":38026,"4fa8d5b4":38027,"20fdbb2d":38028,"1092cbd3":38029,"6d6baded":38030,"657a3d46":38031,"10e5d326":38032,"b521823a":38033,"ff0504e0":38034,"482ba9f7":38035,"94adf52b":38036,"9753da7a":38037,"fb7fea24":38038,"f24c21c1":38039,"402b3aad":38040,"fe5af0c8":38041,"db4b9b76":38043,"89a38368":38044,"c66b800c":38045,"6a7c01bf":38046,"e292d70d":38047,"d002f805":38048,"17ed7b00":38049,"1003a47d":38050,"2d7a340b":38051,"df84c8ab":38052,"481eed46":38053,"78b2499a":38054,"8b674e80":38055,"ef42688c":38056,"9f472759":38057,"42aa1daf":38058,"0090c5a9":38059,"52f17261":38060,"083236ce":38061,"2fdc7f9b":38062,"1cd80915":38063,"689b3a7d":38064,"2a4df7c8":38065,"780e2322":38066,"9657e59a":38067,"c22697d8":38068,"a5907fa6":38069,"8aaaf2ed":38070,"f42a1226":38071,"03a3be8d":38072,"031a39b6":38073,"04251a61":38074,"6dea2e6c":38075,"8f012811":38076,"9ca4d4b6":38077,"d39b64f5":38078,"87465bbb":38079,"951ce14f":38080,"2cf6c45d":38081,"207b2f4a":38082,"0c1468c5":38083,"a4994442":38084,"cd11fdaf":38085,"4bddaf0e":38086,"107ccf7e":38087,"32f3ea95":38088,"d28b2628":38089,"44ae902e":38090,"fa346676":38091,"05689880":38092,"5929de6f":38094,"b7d5e13c":38095,"3e47facf":38096,"3cae8232":38097,"bb210fe0":38098,"fd225100":38099,"300eec75":38100,"a385f3ea":38101,"cc49b780":38102,"c3953a47":38103,"d820f688":38104,"38874f49":38105,"de195961":38106,"3fc6f405":38107,"72aece3d":38109,"acfe0c1d":38110,"7a1472f0":38111,"0b200638":38112,"7a09a0d8":38113,"8460cb5b":38114,"9c5506c4":38115,"9b040d1f":38117,"8b739093":38118,"5bed4e8a":38119,"aa3e29d1":38120,"5b81c99e":38121,"fa1689e3":38122,"8dbe988a":38123,"90705e02":38124,"e3bdca6e":38125,"3bf86954":38126,"6a8d7261":38127,"c55bc584":38128,"2ad3978f":38129,"435f564b":38130,"76ca7826":38131,"e4fd9a98":38132,"8c2e0927":38133,"3a823ecb":38134,"c46317ef":38135,"01e15afd":38136,"a7b016f3":38137,"fa2e3ae3":38138,"c63d64a4":38139,"0b45c35a":38140,"60bdeb89":38141,"38d346ea":38142,"b56eb05d":38143,"4fdeef4a":38144,"fe07cb22":38145,"6fac002a":38146,"3871c3fd":38147,"3077f204":38148,"16c8c41d":38149,"d103f925":38150,"7b2d42ac":38151,"1b3f2d49":38152,"6236a101":38153,"ce5a9738":38154,"df80cf0b":38155,"1b05fcbd":38156,"eaa22d4a":38157,"6ededa08":38158,"5e31cbb3":38159,"5b3127f0":38160,"993e4e38":38161,"7a0edb2f":38162,"b3d05ccc":38163,"bf553bc0":38164,"5e57377f":38165,"d9a6f53b":38166,"8a8a0dfa":38167,"1a4cfa7d":38168,"ff4feaa2":38169,"7a7d8e4b":38170,"33d6475b":38171,"f3784cf5":38172,"fe54fbdc":38173,"017248ad":38174,"15e4f276":38175,"aecb547b":38176,"ac54a86e":38177,"f96cd864":38178,"432d9313":38179,"afd4b8b8":38180,"1a22e963":38181,"c77e25ac":38182,"46a6c9c0":38183,"18fc71ec":38184,"c422b4d6":38185,"ffe3bc46":38186,"3521867d":38187,"15c02c6a":38188,"c9b59b29":38189,"6a835ffc":38190,"fa7234d9":38191,"c5789858":38192,"68a142fe":38193,"2885432c":38194,"12c5654f":38195,"ecc0a1cd":38196,"3235da37":38197,"d56d3b2e":38198,"99944b31":38199,"d0e2653f":38200,"30f0c724":38201,"191d108c":38202,"d209892e":38203,"8ff0951f":38204,"c4c4f941":38205,"e729e1ad":38206,"e5129ca8":38207,"0d9485f4":38208,"2e235334":38209,"fe304863":38210,"f3e4e0b5":38211,"eb800cd7":38212,"fe730342":38213,"d2b47a89":38214,"97ef5383":38215,"f297de17":38216,"2e844d45":38217,"0a162c2a":38218,"07e21925":38219,"f792f6a3":38220,"b8f2dd98":38221,"23912bb1":38222,"2897e75d":38223,"974c4bf1":38224,"b6fc7a79":38225,"3b497e9b":38226,"d44f87e5":38227,"bb07a2c3":38228,"e3717638":38229,"e975f92a":38230,"5a7024b1":38231,"2bbbd581":38232,"656dbd6c":38233,"318e0bdb":38234,"2d388dbc":38235,"5df09af0":38236,"36cedf4b":38237,"0e0fd382":38238,"461782f2":38239,"7b160a51":38240,"a52fa77e":38241,"48cc52fb":38242,"0a834218":38243,"2a53ee30":38244,"8bad85db":38245,"05075933":38246,"782d7f94":38247,"1e6435f5":38248,"fc3b2569":38249,"b66f6844":38250,"cdf0ada9":38251,"ae7667ef":38252,"f223caaf":38253,"a79a40de":38254,"b579a4b1":38255,"3c911810":38256,"ffdb9264":38257,"41823f3e":38258,"ec60ffe2":38259,"39bf6f31":38260,"07f52dba":38261,"e9ceed9f":38262,"05b5d41c":38263,"121d3a77":38264,"5a21f50b":38265,"bd523f9b":38267,"a476198a":38268,"6b18c096":38269,"13694ba4":38270,"334a85dd":38271,"cd50d877":38272,"8b52b732":38273,"bf05f612":38274,"d8abce37":38275,"d0cf33cf":38276,"56b15ada":38277,"953a3d4a":38278,"68b51ec5":38279,"0c7ce576":38280,"6985bc0e":38281,"544eef70":38282,"d19eaacc":38283,"46740dd7":38284,"b9517955":38285,"9783433c":38286,"9a87afb9":38287,"4506b41d":38288,"7b5f8b7d":38289,"4c1eb48e":38290,"0f095e7f":38291,"9e4749d6":38292,"3021eeff":38293,"4b4f641b":38294,"a8194c68":38295,"7e964750":38296,"b91441d2":38297,"becfc09d":38298,"69c9f1d3":38299,"f0fcfc1b":38300,"67be458d":38301,"c5ba548d":38302,"7f41aeaf":38303,"6c9a8f97":38304,"31a466ac":38305,"c7bee1ab":38306,"18d527eb":38307,"02b9475a":38308,"4e03b9a5":38309,"a52d85ad":38310,"c3b92e54":38311,"d3271f46":38313,"48e96184":38314,"2a52c9dc":38315,"baa0a09d":38316,"948d5980":38317,"323bcc06":38318,"49618e89":38319,"cff25fb7":38320,"e88c399a":38321,"d29a4dc2":38322,"4fef6c84":38323,"c9798f87":38324,"720a6927":38325,"b8ee900a":38326,"2a7238a5":38328,"56a222d3":38329,"a9bb82cf":38330,"a7c094c6":38331,"3a6c3e35":38332,"2086a4c7":38333,"6ebbe37c":38334,"b930ad49":38335,"249f7b84":38336,"c08e54fe":38337,"57c4961b":38338,"0188f630":38339,"c0be8632":38340,"358346d5":38341,"4241399c":38342,"889ab689":38343,"fbe37e85":38344,"fa029aff":38345,"123b3771":38346,"d1cb6918":38347,"d8e14967":38348,"177b682e":38349,"29e9078e":38350,"89da3e13":38351,"2a1d02b6":38352,"c83f5088":38353,"203c8e02":38354,"6ac3b8ac":38355,"8a6acc96":38356,"9c4453bc":38357,"5bb0a270":38358,"34b3e8a9":38359,"c33f6dda":38360,"aa5ca95f":38361,"69efe80a":38362,"cc2613d3":38363,"fd75f0da":38364,"77299b29":38365,"db737db1":38366,"6b1548da":38367,"0db046be":38368,"97e408bd":38369,"98c2f360":38370,"1c474bf4":38371,"0255b733":38372,"5d740a24":38373,"10f15b11":38374,"45a3919d":38375,"9b0b2f80":38376,"68b8eb9c":38377,"aff26501":38378,"1c7e3160":38379,"695d5b83":38380,"621c798d":38382,"1e605910":38383,"2a58c0a5":38384,"318e8993":38386,"08cbb3f5":38387,"4a94b3d9":38388,"b857cd0d":38389,"e8a40195":38390,"b1ca6549":38391,"6979c058":38392,"3d6c8d3d":38393,"1fa68e8a":38394,"7ba0e882":38395,"728423ce":38396,"fab73a9b":38397,"be0366cb":38398,"6fda82f3":38399,"d8274837":38400,"75f95205":38401,"ee2fb123":38402,"ac82d4e5":38403,"e73ebf7d":38404,"67a816a5":38405,"d18200b6":38406,"52d74bfd":38407,"93b69fdb":38408,"2f836c1d":38409,"58f00476":38410,"bd4256f7":38411,"c758f7e2":38412,"1202cb33":38413,"1ebb9869":38414,"88d78657":38415,"b0f9c685":38416,"b2f773aa":38417,"34ffbf18":38418,"7a47eeed":38419,"eccbffd2":38420,"47015a4b":38421,"02c86a6c":38422,"e08c8d9c":38423,"39e257ee":38424,"1394ffe6":38425,"69e4ad42":38426,"98e309cc":38427,"bc3bd88e":38428,"2519a7ff":38429,"50489a9d":38430,"5e643361":38431,"15e74019":38432,"6c052a43":38433,"e29a9e15":38434,"51e345c4":38435,"0b6d1b2a":38436,"79c6d771":38437,"0b7eca0c":38438,"3e3fed13":38439,"0fdd0d00":38440,"3d21722f":38441,"1f148778":38442,"9481da1a":38443,"e7153bb7":38444,"2c5c42a6":38445,"f094ea64":38447,"b4ae4046":38448,"86fe9207":38449,"dd706a6d":38450,"a1a15542":38451,"93a3728c":38452,"9a3d6f27":38453,"d52c701a":38454,"2c2640e2":38455,"6924a8b4":38456,"8c03429f":38457,"c2f48efc":38458,"ce8ca82b":38459,"c4c3cb3b":38460,"5c9e60e7":38461,"10230efb":38462,"831fc8f7":38463,"44c32f71":38464,"f7f64994":38465,"161b6557":38466,"0a782913":38467,"763df492":38468,"4c60a124":38469,"74b5bdb3":38470,"397fbc06":38471,"1306db94":38472,"3ef48afb":38473,"1b13bf1c":38474,"4054e97a":38475,"8d2a0a46":38476,"8d5480a6":38477,"36ccd658":38478,"e7f73ced":38479,"cc7112e5":38480,"9035aade":38481,"0de426ed":38482,"9e18fd7e":38483,"0739d68e":38484,"88b3927e":38485,"0f229683":38486,"79c826f5":38487,"db405fb3":38488,"03110f93":38489,"4fdee7fd":38490,"dade1a96":38491,"c955824d":38492,"05e5ba89":38493,"7acfcf37":38494,"7fd3201a":38495,"6f064484":38496,"a03189eb":38497,"e48879fe":38498,"049f03af":38499,"af58fbb0":38500,"b7ed4d42":38501,"64fbf986":38502,"df0e5a8f":38503,"87d6bc01":38504,"9d04f816":38505,"326e41be":38506,"f7ab0471":38507,"434a6408":38508,"96f8b7f5":38509,"f342338e":38510,"bf732382":38511,"b82063f4":38512,"0aa6708f":38513,"bd78b78c":38514,"6133f74b":38515,"8ea14aa4":38516,"ff2e72b0":38517,"1b48effc":38518,"5f2bb962":38519,"583bccfb":38520,"0438b198":38521,"fa1f2b3d":38522,"98bbfafe":38523,"1dc9f49c":38524,"c1588b53":38525,"ab5bd819":38526,"59e517a8":38527,"f62d31ca":38528,"bba0704c":38529,"ae6fe3a9":38530,"321dc31c":38531,"c7275e73":38532,"4eadf8b3":38533,"7158a336":38534,"febc860d":38535,"3bec51bc":38536,"1c6b16f6":38537,"a484ea94":38538,"1c2af4c7":38539,"e2584ad3":38540,"fc4afe51":38541,"a907d3b4":38542,"7184e0de":38543,"3b6258b8":38544,"a7b0ea0e":38545,"8720ffa5":38546,"2ffd78a4":38547,"197b49cc":38548,"410cb9c7":38549,"8ec69c7d":38550,"6c94a754":38551,"6bc2e0bd":38552,"7d20b2f5":38553,"11b70fc3":38554,"f38396ba":38555,"890b6abc":38556,"d964b441":38557,"a3b21502":38558,"98c31e80":38559,"e6361a0e":38560,"c31ef159":38561,"76e80844":38562,"a38d806f":38563,"c49785ba":38564,"1f33239e":38565,"ec5e7815":38566,"f8d1a3b9":38567,"1d075dd0":38568,"5c0f6ea5":38569,"cf271d39":38571,"bb73fa13":38572,"1323e230":38573,"546ebd29":38574,"834ab909":38575,"f8d73c41":38576,"f4fba2e3":38577,"a0a40ff6":38578,"1c60762a":38579,"e91b668f":38580,"2f60b80d":38581,"8439c595":38582,"40a2f426":38583,"12064d0a":38584,"2cfcb0ce":38585,"60103cd6":38586,"8a4bceaf":38587,"7eee7eb1":38588,"66e590cc":38589,"3de7c8c8":38590,"55cc63e3":38592,"00cc08d4":38593,"c73ebea6":38594,"44d5e0e8":38595,"c9b4dd00":38596,"4693681c":38597,"a366a7af":38598,"d29d76f4":38599,"c84efe0b":38600,"c925cb13":38601,"e1be9701":38602,"c84eca5a":38603,"fcd84d84":38604,"dbe9a293":38605,"643fc7ae":38606,"83eb88b8":38607,"ab9a6a6f":38608,"3c2f4a03":38609,"56f960af":38610,"a7661411":38611,"6c227ab8":38612,"fd2ff2ea":38613,"de267bb7":38614,"f16fc3bd":38615,"33c0ce27":38616,"3e0061ad":38617,"cc4382f0":38618,"66de53a7":38619,"fc572854":38620,"eb3d25b2":38621,"2eab1263":38622,"54f5763f":38623,"401578d1":38624,"72987fe5":38625,"f4003487":38626,"153c61b9":38627,"346fb3b2":38628,"ecaa3653":38629,"b7540add":38630,"0e6ce3bd":38631,"f804c532":38632,"ec467cd7":38633,"553ddbd7":38634,"7faefe9a":38635,"aa09cee0":38636,"6a0f529b":38637,"825467cf":38638,"28a2be0e":38639,"ab5e6a83":38640,"35655cec":38641,"55d7ae9f":38642,"6b5a1d8d":38643,"0a1af99d":38644,"0901a808":38645,"365dd7ce":38646,"96ab1f4d":38647,"8ad0ee52":38648,"b095afd2":38649,"f227ab69":38650,"a90f98ab":38651,"a6fa5822":38652,"3a86b418":38653,"7f2264c9":38654,"6e7c178d":38655,"eab778d1":38656,"efd7da28":38657,"4af5f937":38658,"9283477b":38659,"9be7a3c6":38661,"77635e0a":38662,"dfe4bda0":38663,"018ab40c":38664,"c1a87369":38665,"d60ae6dd":38666,"a36f4ba9":38667,"a73c3c47":38668,"5c2a37ef":38669,"0ff06c0f":38670,"410522a6":38671,"19c53771":38672,"285a9aa8":38673,"2e2d532f":38674,"1a807a40":38675,"cd5fb21f":38676,"11e94bae":38677,"9d3cfe1a":38678,"92bb4432":38679,"b6c27b0b":38680,"eb963875":38681,"ed49de7a":38682,"1c3f5115":38683,"215f6d62":38684,"d26bea52":38685,"13eb6716":38686,"beed6269":38687,"673d5377":38688,"bb6e7c6b":38689,"055a3d46":38690,"da971046":38691,"2759b47e":38692,"50a8c346":38693,"244033ab":38694,"7f6a18a7":38695,"68b7faf0":38696,"196f7eee":38697,"378b4304":38698,"f3a96c2e":38699,"a6b2a000":38700,"1f6fa58d":38701,"dafce208":38702,"2c67521e":38703,"a9d23e05":38704,"873d54b7":38705,"1422f530":38706,"f876b230":38707,"77149b9e":38708,"dcea8240":38709,"6ce76b08":38710,"1e9ced40":38711,"3a1a962c":38712,"d8d7940f":38713,"3f2ed845":38714,"13f42d2e":38715,"7d450a18":38716,"7a7ebf21":38717,"1439949b":38718,"5bd1061a":38719,"aa233ec9":38720,"f0ba3d54":38721,"0498ceb5":38722,"4c872daa":38723,"853a9f52":38724,"657281a7":38725,"f9cf00b1":38726,"f294a3f0":38727,"8503827c":38728,"471145cd":38729,"66c337bb":38730,"9aa419e0":38731,"a9c06085":38732,"b4fb0af3":38733,"625cf0a3":38734,"8b9f867b":38735,"60ce439b":38736,"5b329c13":38737,"9e15daf7":38739,"53b8da4c":38740,"8b3fe107":38741,"317c549a":38742,"3d9b60db":38744,"23b854ce":38745,"de40ecd6":38746,"485986a9":38747,"3106069e":38748,"6724d80b":38749,"864b04ea":38750,"edb127c7":38751,"351f55e8":38752,"4331140f":38753,"7b688f1c":38754,"5d12d6c9":38755,"3f10de5f":38756,"4aee959e":38757,"27df1fde":38758,"c3462ab3":38759,"5eb113c9":38760,"f1e7960f":38761,"809c8433":38762,"475c4f20":38763,"d7d3138d":38764,"09a925f3":38765,"e0ecb732":38766,"1a3a5ca2":38767,"2e0696d3":38768,"06169c7d":38769,"bacbf392":38770,"2ea190da":38771,"bf783a78":38772,"21478acc":38773,"ae6b0ac2":38774,"e070032f":38775,"28e1aefa":38776,"f703b2ee":38777,"bebfabeb":38778,"dc9e272c":38779,"f426d7c9":38780,"b7440fa6":38781,"e1796865":38782,"a1b0f633":38783,"63567ede":38784,"ca2b337d":38785,"035d1290":38786,"ebcda2ee":38787,"14328e47":38788,"c8e73612":38789,"7d56f753":38790,"ad2d74d7":38791,"a4c5e7d8":38792,"002baa31":38793,"6814ce5b":38794,"b1778774":38795,"edcbebc4":38797,"faa74e20":38798,"8bb2607d":38799,"6593d8a3":38800,"633c5fd5":38801,"cc724764":38802,"8c821c68":38803,"bed384dc":38804,"b2e36bfd":38805,"00f311b7":38806,"749fd68c":38807,"69337e05":38808,"f6714d5a":38809,"402e718a":38810,"de35a545":38811,"b5ea8ca3":38812,"aad2c1fe":38813,"b863f2a1":38814,"08cca913":38815,"5550b1fd":38816,"2048b159":38817,"c1800e38":38818,"4c3b568d":38819,"7860b3ef":38820,"9b5ca7c0":38821,"f155b243":38822,"c3a94b79":38823,"a215d5e9":38824,"96ceaeb1":38825,"0ee5db89":38826,"c139ef96":38827,"faf57de4":38828,"eefefb8a":38829,"c4b4802e":38830,"9130f8da":38831,"bb3fa28a":38832,"fe6c60b6":38833,"38807f96":38834,"754f5bec":38835,"49c78508":38836,"3da5a9c3":38837,"9b39dcb9":38838,"4c399de2":38839,"8a7ad5f0":38840,"57e9fde4":38841,"550f5f81":38842,"3a9a47a9":38843,"f2a1ae91":38844,"45e18df6":38845,"98130b38":38846,"25bba2e0":38847,"ddd2e924":38848,"a1501cf4":38849,"3a9b1d1d":38850,"89be33ac":38851,"f99bb363":38852,"37646d7c":38853,"b757baf2":38854,"63d880a3":38855,"73a9ec8c":38856,"ff60d941":38857,"289a29a0":38858,"53222b53":38859,"8ee34db0":38860,"60223c2c":38861,"32a6fefc":38862,"be7e7a0d":38863,"520dae9b":38864,"a4e2ce1d":38865,"de3e264d":38866,"e13a9cf9":38867,"45bebb8b":38868,"42b4ad05":38869,"3fe5ba0d":38870,"7b492166":38871,"9543f401":38872,"bbd0ad56":38873,"7f4ed6dd":38874,"fbda7de6":38875,"e412676f":38876,"58426d31":38877,"c1ced1fb":38878,"11d95f13":38879,"3503bc38":38880,"9b75cbf4":38881,"5fc13f10":38882,"bb957b98":38883,"f5ff001a":38884,"88ee6cce":38885,"06461017":38886,"fe8b99b4":38887,"5c981f81":38888,"d56a7464":38889,"ad84bf9e":38890,"8da56748":38891,"401054de":38892,"334c6bce":38893,"d983859e":38894,"7a9758d4":38895,"36f62df8":38896,"ea3e57b1":38897,"c4dd971e":38898,"fc8e37d9":38899,"b9130baa":38900,"2c0b34c1":38901,"4083199f":38902,"306f3da8":38903,"b13838c5":38904,"c52f4006":38905,"bd90e9e5":38906,"8977916a":38907,"580c6c7c":38908,"f883b876":38909,"806aad05":38910,"3c0c54bb":38911,"ff0548de":38912,"047afa76":38913,"ee1eb7be":38914,"f346feab":38915,"ec9fc688":38916,"2a79b4ba":38917,"939cc8fc":38918,"5e0592a6":38919,"1c3e2ee3":38920,"53a904eb":38921,"c80e3f40":38922,"588eb7ef":38923,"218d6bee":38924,"4e4fc465":38925,"4116b896":38926,"6293b3d7":38927,"156ae74f":38928,"19da2755":38929,"fe556a8d":38930,"a10bf70e":38931,"23bb7e95":38932,"18e767ce":38933,"2f1dc47c":38934,"5c1ec46e":38935,"9785646b":38936,"dea32132":38937,"03285808":38938,"f997a559":38939,"ad2ca533":38940,"1d22247f":38941,"484d9f17":38942,"99e46891":38943,"f626f5a9":38944,"f445b9c3":38945,"c5946bcf":38946,"788c8683":38947,"a7a48c64":38948,"8a8bb59a":38949,"644f1a1e":38950,"62ac7427":38951,"48ae5ee7":38952,"550dc185":38953,"98f0d0d8":38954,"be69fb0b":38955,"449687c0":38956,"bfc90c36":38957,"9260965f":38958,"ddb56bf0":38959,"bd02a889":38960,"5b5f32f6":38961,"4d1cc864":38962,"50da8c9a":38963,"f1656dce":38964,"1025eca0":38965,"d5e62511":38966,"7f992a23":38967,"b9f9d64a":38968,"c993840c":38969,"f7d4a666":38970,"fab3c57b":38971,"cc8109ff":38972,"2c0b93b2":38973,"df9454eb":38974,"08bffbc1":38975,"877f7481":38976,"0273308d":38977,"26f9ad1d":38978,"0b7a33c3":38979,"12bd5d09":38980,"c2940da3":38981,"0d57ee7c":38982,"df8cdbf2":38983,"a0a17a66":38984,"a4c5f933":38985,"3e5d6fdc":38986,"1c67292c":38987,"1d558aa5":38988,"3b2b07fc":38989,"024364b4":38990,"801c5186":38991,"362dbb5d":38992,"5a2bb3da":38993,"e71cfcd5":38994,"57873bf1":38995,"5c04e529":38996,"159ffe60":38997,"2080a738":38998,"2cc09be7":38999,"f12d4461":39000,"6b87b4c5":39001,"2da46012":39002,"5bade13e":39003,"9d69e9ce":39004,"665e7f04":39005,"09a5d7af":39006,"15b5711a":39008,"f270e2c8":39009,"e7f933e4":39010,"282e5456":39011,"05599f2b":39012,"63e21652":39013,"88ac8e70":39014,"0620cd0c":39015,"b2c89a56":39016,"81027a4e":39017,"19e8ac92":39018,"6396b738":39019,"101b6945":39020,"da74370c":39021,"915ea5f2":39022,"80652e35":39023,"be457627":39024,"6a4f66ed":39025,"d626f06a":39026,"e6d0b226":39027,"e0e295fc":39028,"78b292e8":39029,"78bd52ea":39030,"a3c343d5":39031,"093a2fe4":39032,"dd9c2398":39033,"157fb30a":39034,"35b7c9d1":39035,"e3744c6f":39036,"abedbaa7":39037,"7f7e4cfe":39038,"380a71da":39039,"12f71be5":39040,"94daa2cd":39041,"75df4364":39042,"4f016a00":39043,"127d46b3":39044,"196253b9":39045,"a931660d":39046,"afdc3b51":39047,"40a079cd":39048,"02b28a13":39049,"885509cf":39050,"cdfde526":39051,"9593ab65":39052,"6b58b09c":39053,"83b983e2":39054,"85579e0a":39055,"e02bdd3e":39056,"338cb092":39057,"41e4f4fe":39058,"0d6e71a5":39059,"9a2d8be0":39060,"cb154818":39061,"8336970f":39062,"d467371c":39063,"6169c87b":39064,"d89d8201":39065,"629d4192":39066,"651650e9":39067,"66ab7ec6":39068,"163a1119":39069,"ba542e65":39070,"36909e0e":39071,"024c9282":39072,"73fa1dd5":39073,"9f1842da":39074,"8b6ddecc":39075,"405e1325":39076,"ccab2a1b":39077,"3b6be8db":39078,"123e51f7":39079,"4940f249":39080,"493a48d4":39081,"00b06488":39082,"ecf1cb7d":39083,"1b44452f":39084,"6f036733":39085,"9fac18df":39086,"b34210ec":39087,"176c5cbd":39088,"8a8d3bcb":39089,"2c5d6a67":39090,"711addd0":39091,"d56cb1a7":39092,"ec61d0d7":39093,"9e7ebfe1":39094,"2af76e13":39095,"ad02c71f":39096,"223a4b4b":39097,"56eee1e8":39098,"70d4526e":39099,"ff2d39be":39100,"a255a672":39102,"dbb06047":39103,"bb447b72":39104,"79ff0613":39105,"28e82a03":39106,"5251d0c1":39107,"9ce63a9f":39108,"09283823":39109,"16b43e81":39110,"bb055d5c":39111,"20b3efa4":39112,"6d52aacc":39113,"b260832b":39114,"38bf499c":39115,"bf8aa411":39116,"a9c06997":39117,"b9d71b26":39118,"e51ec4a3":39119,"1d76eb52":39120,"b736df2b":39122,"af7469eb":39123,"cacc9e1d":39124,"47f6d2ac":39125,"907aafb6":39126,"fba55b37":39127,"4ffd542f":39128,"b011d601":39129,"d297a502":39130,"37d151f6":39131,"5571d9bc":39132,"481fff01":39133,"3a91b609":39134,"38e74cf6":39135,"010f162c":39136,"e5d9bf89":39137,"ef1db9d1":39138,"80adaea2":39139,"a7261f73":39140,"b718d520":39141,"7ab2fe64":39142,"6624aa03":39143,"ab24547c":39144,"ce8dfd8c":39145,"472f6b7d":39146,"128d26b1":39147,"34906d8d":39148,"59df6685":39149,"13d0c646":39150,"bdb97a15":39151,"a2d0b312":39152,"de2697c9":39153,"ca4be080":39154,"61eb6e0c":39155,"e2f64322":39156,"19f76aef":39157,"e69df200":39158,"c4eeb1fc":39159,"413f693f":39160,"6405c274":39161,"0f4159f8":39162,"9844a7bc":39163,"1713e207":39164,"9097be8d":39165,"78a2a432":39166,"cba6ff72":39168,"92ea5377":39169,"1de483f0":39170,"bff55caf":39171,"5ffeedba":39172,"96663baf":39173,"38497a47":39174,"d36320e0":39175,"59fcfac3":39176,"8bd91739":39177,"6ff4deca":39178,"bf6eae9f":39180,"e1670673":39181,"c48f1944":39182,"1032f2a5":39183,"19774e6f":39184,"dbdec9cc":39185,"2d43f7fc":39186,"a4494e2c":39187,"f87d3af1":39188,"eb2619a1":39189,"7c597709":39190,"799370d7":39191,"f63d4f61":39192,"ef169387":39193,"d934db0f":39194,"e288dcfe":39195,"059580ba":39196,"decd8815":39197,"9244aa67":39198,"0abc2f2c":39199,"4d128892":39200,"ad36c823":39201,"adec425c":39202,"8e0f557e":39203,"ab18b332":39204,"88564fb0":39205,"707e274c":39206,"d8a53040":39207,"4cb20317":39208,"c3dcc8d9":39209,"a764cdec":39210,"90238f28":39211,"a54c0156":39212,"caa300e2":39213,"63b281ce":39214,"2190af0a":39215,"c40bad72":39216,"ff977f69":39217,"9045f6fc":39218,"3305eee4":39219,"ebad9ea1":39220,"d8f78541":39221,"55212fcf":39222,"e365887d":39223,"03597323":39224,"f5868e4b":39225,"d331a8d9":39226,"a426b7bc":39227,"1edc9463":39228,"41c24be3":39229,"5dc3dfba":39230,"4f510a6a":39231,"6c07d47e":39232,"c1632118":39233,"45b28b9c":39234,"eae1199c":39235,"b690d201":39236,"d5de3bef":39237,"36079b0a":39238,"fb8de00d":39239,"ea56ea39":39240,"6b525797":39241,"e69c48f8":39242,"2f9cd596":39243,"4cae531d":39244,"0a012267":39245,"5a695fe2":39246,"3659072f":39247,"d6209db2":39248,"66b0703a":39249,"ec10a643":39250,"83aa413e":39251,"d2e31132":39252,"5186187e":39253,"b1c8699d":39255,"dde6ba49":39256,"cc3c2957":39257,"8d61b3e6":39258,"a435b5a9":39259,"f1c3e2a0":39260,"9b88704a":39261,"945a0bcb":39262,"67b61ef4":39263,"972478d3":39264,"144922f1":39265,"4562a4d7":39266,"404e6003":39267,"2b601660":39268,"c98afee9":39269,"aa2525b4":39270,"3687104f":39271,"893628b0":39272,"0795fbc6":39273,"f58d6baf":39274,"29a6c579":39275,"dffa5b64":39276,"484f3d89":39277,"bedbd947":39278,"b850ef28":39279,"ab397a34":39280,"dab617f0":39281,"05a9da91":39282,"1a3d775c":39283,"13228d3a":39284,"0784b2e9":39285,"02cdbaa1":39286,"27be2f48":39287,"e7937e14":39288,"028e55f7":39289,"d4c0e71a":39290,"cd985985":39291,"b5e3241b":39292,"da6b4af5":39293,"23da5e57":39294,"30d30cfb":39295,"1e9a2ae6":39296,"426e5e3c":39297,"b90df055":39298,"7a3aec4c":39299,"03ac3d83":39300,"6c3d9edc":39301,"32e108a6":39302,"de88ab3c":39303,"812ce131":39304,"fb3fb2ad":39305,"f8291a90":39306,"7d108dd0":39307,"3bab1229":39308,"9ce04f43":39309,"83da6de6":39310,"452c031b":39311,"c72c9a30":39312,"e1a3d8be":39313,"7034e949":39314,"9a8133db":39315,"f7e07016":39316,"1e5e3a7a":39317,"4cd77191":39318,"b25a9886":39319,"5833b34c":39320,"011494b2":39321,"730b3173":39322,"5eff172c":39323,"7e7feaa4":39324,"a528e208":39325,"ca6ecaef":39326,"92b50d22":39327,"71506f3e":39328,"4da850b0":39329,"b5adf4e5":39330,"f6cf7f7b":39331,"b5b40af5":39332,"ef6b2eef":39333,"d77fbbde":39334,"ddf5da59":39335,"d421e5e2":39336,"82885eae":39337,"a521fe65":39338,"8bc1188b":39339,"f6d1c366":39340,"6f1f8551":39341,"245261e9":39342,"6f287fed":39343,"bb5f4ba2":39344,"f8dd768d":39345,"837c67db":39346,"b3b52c42":39347,"097af0d1":39348,"ce4bb215":39349,"69d88305":39350,"9e048e9e":39351,"9c83f70f":39352,"6083d4ba":39353,"e634b772":39354,"443f7650":39355,"606458dd":39356,"97c4590c":39357,"1de7d197":39358,"bf12827e":39359,"b63169ed":39360,"1bafce2a":39361,"eb5380c0":39362,"8faf60b4":39363,"ce230126":39364,"648754bd":39365,"fdc2be94":39366,"427ec743":39367,"c8d22b92":39368,"ea33bdf7":39369,"327ac780":39370,"a147907f":39371,"818ad1eb":39372,"369a42d7":39373,"7002739b":39374,"53a3780e":39375,"e6ad2c98":39376,"f42ce625":39377,"9613b308":39378,"75965b5f":39379,"f5ec0193":39380,"ce4e643b":39381,"495add0c":39382,"ddef2265":39383,"ddd42344":39384,"d2f81154":39385,"b7a13651":39386,"5309f17a":39387,"8918d62c":39388,"17c3626b":39389,"297d646c":39390,"d9b50ebd":39391,"d15aac15":39392,"acc66d90":39393,"1ba79f1e":39394,"e438609f":39395,"cdf5b8c3":39396,"978a674a":39397,"fa65a8de":39398,"312d39ae":39399,"bf99baac":39400,"cdf43e3c":39401,"51ab1536":39402,"9dcd464c":39403,"31bdfedc":39404,"dcc21985":39405,"8b624f8c":39406,"03bc0fd8":39407,"0fefc2e0":39408,"e987f26d":39409,"914574ce":39410,"7186c518":39411,"7ef06025":39412,"afd7e198":39413,"4e005e74":39414,"27c21769":39415,"5fa683fc":39416,"8367dcb2":39417,"662c24aa":39418,"aed3b035":39419,"84af6a3b":39420,"6e3c70d4":39421,"c15b987e":39422,"c5977e6c":39423,"7d17987f":39424,"e8fdb506":39425,"c2b9cb4b":39427,"bffd8b5f":39428,"334a1270":39429,"d8b1b16a":39430,"7df8c88c":39431,"f5fb75f2":39432,"bb5b5aca":39433,"e4d4df41":39434,"686ee7a6":39435,"8d612d48":39436,"a714202f":39437,"a1dc6c28":39438,"553fdadd":39439,"9d16c956":39440,"8e297d42":39441,"f78cce54":39442,"f493cc18":39443,"e4f01476":39444,"ff1dfa5d":39445,"a338f210":39446,"b233c306":39447,"4b9416ab":39448,"f2410d76":39449,"1ae5779b":39450,"df280cf6":39451,"b96fa62f":39452,"94e044ae":39453,"1f727fdf":39454,"50bc200f":39455,"937f5eea":39456,"8fc11185":39457,"a7447d54":39458,"7aa5c5e6":39459,"95d7691d":39460,"fc952d74":39461,"03756eca":39462,"0622dcfd":39463,"b1fc2685":39464,"799de247":39465,"f94ec09a":39466,"08855858":39467,"e262f9bf":39468,"563c77bb":39469,"b57b4136":39470,"84b380a7":39471,"b0232941":39472,"41321ff8":39473,"6c5a7866":39474,"6dccd0be":39475,"dd0e80ce":39476,"1b4b9141":39477,"e9d5eaa6":39478,"6136c046":39479,"f91b6903":39480,"e9f4d4fc":39481,"4b257f75":39482,"afb4e8e9":39483,"c454ba20":39484,"51e99e6a":39485,"5e03d520":39486,"fb81cdd8":39487,"a7a9cc10":39488,"1030421d":39489,"5f1a7a16":39490,"c89922f5":39491,"579b1aa1":39492,"ecfe8b17":39493,"f0224539":39494,"60f84557":39495,"bbe31dbd":39496,"c1202d64":39498,"152851d2":39499,"7e07631a":39500,"1aff847f":39502,"ee401c00":39503,"ef08f6fd":39504,"b1bd1d39":39505,"cd497959":39506,"a1acbd36":39507,"e8ddc135":39508,"26d88b15":39509,"b8c96ac0":39510,"560579c1":39511,"6482ca94":39512,"5c64eaec":39513,"7a0a7eee":39514,"7827473f":39515,"1821780a":39516,"c9d5dfd4":39517,"63f5b698":39518,"ea5bd970":39519,"39990e56":39520,"7bc6e21f":39521,"b42e478d":39522,"e9a77481":39523,"d9ae2fe4":39524,"f6d234be":39525,"8bd50c97":39526,"58c2b370":39527,"18b12365":39528,"987cb70e":39529,"bd01cc40":39530,"1a4064eb":39532,"6d2ca78b":39533,"2ae614c5":39534,"dd01ab63":39535,"242412f8":39536,"ed8f5264":39537,"71e2892f":39538,"39d97096":39539,"4b992af2":39540,"cb8cf668":39541,"3ff55230":39542,"eb06e71c":39543,"6411ae47":39544,"b6de92ee":39545,"000c81af":39546,"187a41b2":39547,"4e3bab28":39548,"332b329f":39549,"9b9a0be0":39550,"6109acb3":39551,"a3c2ed4b":39552,"ef3a3579":39553,"1471498f":39554,"a8307889":39555,"4d677213":39556,"ca323621":39557,"de718e82":39558,"06c0e466":39559,"0af26785":39560,"0ecac9c1":39561,"27d3ab5b":39562,"9bde76da":39563,"753bcb7f":39564,"30c82ac3":39565,"45cba8a1":39566,"e11790e5":39567,"bc8c6f1d":39568,"6b8adbe5":39569,"27a6f517":39570,"a53581d7":39571,"6015b89c":39572,"2f6c23f9":39573,"1ea5e7a9":39574,"7752852d":39575,"b5150295":39576,"1dfb783b":39577,"31ef3239":39578,"2c62b22d":39579,"605addd5":39580,"1f02623f":39581,"be2d9d50":39582,"177bbce1":39583,"32403d86":39584,"3576efc3":39585,"3a7d54ef":39586,"cd269360":39587,"6eabd310":39588,"9e75dd85":39589,"41c4b651":39590,"e7528057":39591,"2b4f0da3":39592,"3c2ba361":39593,"584230be":39596,"8ed73648":39597,"7fc7a40d":39598,"04eb07ad":39599,"d95e94f3":39600,"238dbf78":39601,"3fd35617":39602,"ddaf2b89":39603,"ddd034b8":39604,"0fd48d94":39605,"de992c4e":39606,"41f92aa0":39607,"3f2c88a8":39608,"521f6272":39609,"7852184b":39610,"1a80fd61":39611,"628ec9ee":39612,"5e507eca":39613,"70ebad03":39614,"1eebc99b":39615,"63d0bfb2":39616,"5edf2d45":39617,"fa04b9e8":39618,"6b30662d":39619,"3890d2a1":39620,"b4e871d4":39621,"d82a1ca2":39622,"099488fc":39623,"e66c5103":39624,"6d3e0049":39625,"5fb83d28":39626,"dccd385c":39627,"f83c3faf":39628,"a428db1a":39629,"b42c14b5":39630,"6fb66603":39631,"3a228dda":39632,"07c9cdca":39633,"52a30c5b":39634,"363b1dd5":39635,"9a3294e7":39636,"343ce3b5":39637,"c12f776d":39638,"6e44e6ad":39639,"371311ab":39640,"9ddb49b5":39641,"3bcfe959":39642,"309ac97f":39643,"826b56c6":39644,"76f52b78":39645,"fd7578cf":39646,"aefc078a":39647,"e3f1a8cc":39648,"550a3275":39649,"72fde5ad":39650,"370164c5":39651,"a1d5a6d5":39652,"95d29802":39653,"caa699ec":39654,"fa0624d3":39655,"ca1dd9f7":39656,"91a3d16a":39657,"1e1a4fc3":39658,"bbb2df78":39659,"bfe27edd":39660,"c97fb793":39661,"6d7ecb35":39662,"59bdb28e":39663,"391e8b93":39664,"d4236976":39665,"a09d936e":39666,"82c846ad":39667,"a6f995d4":39668,"ec120657":39669,"dc6fd301":39670,"d093150e":39671,"0c259a4e":39672,"8865d0fd":39673,"73b3a5eb":39675,"66ce771d":39676,"c8594e99":39677,"e8373d83":39678,"1e8db6ac":39679,"d27fbf9a":39680,"40a03e85":39681,"a1f194b2":39682,"fddef701":39683,"1eb25c4c":39684,"d3b6591e":39685,"9dc6560a":39686,"05ffc9c8":39687,"5b000ec1":39688,"794eef10":39689,"3c698852":39690,"b6633071":39691,"2127c5a1":39692,"330b2f02":39693,"2d7ae684":39694,"8e091c2e":39695,"133b36ed":39697,"c16202ec":39698,"1bce0bd5":39699,"e4e83898":39700,"e1edfca6":39701,"01c6f657":39702,"69bdd096":39703,"7b647704":39704,"ef27f9ae":39705,"c41528b5":39706,"cee7751f":39707,"5f04d923":39708,"07452a94":39709,"417110b4":39710,"abf31f31":39711,"8cbf2022":39712,"b2efafeb":39713,"985534f3":39714,"4bd44b4e":39715,"808584be":39716,"e555e148":39717,"1466c79b":39718,"ed869362":39719,"acf39280":39721,"196f81b1":39722,"62a4bc69":39723,"31a09fff":39724,"81ee9c68":39725,"c9c31864":39726,"477ba994":39727,"420f234d":39728,"34bc87c8":39729,"8ecc5539":39730,"f127ec41":39731,"9390ef37":39732,"282456e2":39733,"b04db4a2":39734,"1066e175":39735,"deb755bd":39736,"e378f74e":39737,"7c2846a3":39738,"501105e6":39739,"cd2ae1ab":39740,"d8cc21da":39741,"c564d9ce":39742,"655bcdd6":39743,"16f8b704":39744,"e9642dad":39745,"f8045b6b":39746,"569a628b":39747,"d24f3182":39748,"3fb88f8f":39749,"b3bc4354":39750,"c0b031fc":39751,"5b2ade9d":39752,"88deb98f":39753,"74f2bf20":39754,"841a968c":39755,"b4e60207":39756,"25d87925":39757,"c6c3b199":39758,"1ea41aae":39759,"82c687db":39760,"9874b8d6":39761,"748bb29e":39762,"7006def6":39763,"4ef9a2e7":39764,"994a6f83":39765,"0ba001bf":39766,"bff6f0bc":39767,"3fc6a051":39768,"d33ecd90":39769,"bb166379":39770,"349fbba8":39771,"2e299d42":39772,"aed2dd56":39773,"4372b178":39774,"7f4958db":39775,"a68a2bdd":39776,"f2617a36":39777,"9f85e746":39778,"eae505f0":39779,"8b687461":39780,"2d5a5b5f":39781,"1b4b6403":39782,"dfd8b6ac":39783,"d15bd503":39784,"13e5f99a":39785,"42b20ae5":39786,"cc96e70e":39787,"4344b935":39788,"a1006257":39789,"75d63c1c":39790,"d6aa0f3e":39791,"6c5b09d8":39792,"faae461a":39793,"56204c9f":39794,"3034233a":39795,"c225e235":39796,"f615f91c":39797,"23c393a4":39798,"9c1b21fa":39799,"eafce12c":39800,"85feb395":39801,"81844c28":39802,"241852ed":39803,"7d448f4f":39804,"1711fa2e":39805,"a9168a06":39806,"f41e48e5":39807,"92fc96c2":39808,"6dd43a1d":39809,"d62f442f":39810,"3a1e8a63":39811,"751690d2":39812,"ed698e1e":39813,"02f670f6":39814,"cc224d37":39815,"0d099d6d":39816,"705ea0f3":39817,"27ebfdd6":39818,"34dfffb9":39819,"8413e67a":39820,"bef88f15":39821,"a90fdfbd":39822,"9458bf3c":39823,"9858162e":39824,"c6ad6bdb":39825,"c4af04de":39826,"6e5e9455":39827,"dffb1923":39828,"8b8fdd10":39829,"361fe6c3":39830,"b732c982":39831,"c1ed80d6":39832,"2e7b6229":39833,"29167da3":39834,"b2d9bc5e":39835,"88f7ffaf":39836,"33522c11":39837,"bf37cb66":39838,"d1dcb576":39839,"926a0326":39840,"46107e46":39841,"1001acff":39842,"b865145b":39843,"05cef396":39844,"c81874e3":39845,"f8f1433f":39846,"3b29a8c0":39847,"91aaa666":39848,"ecd98fef":39849,"363401c8":39850,"306a8430":39851,"a29f96d9":39852,"b49843a8":39853,"2ef9bb1b":39854,"29e64541":39855,"b4738a1a":39856,"3affc5b0":39857,"3e04e3de":39858,"a2aacad8":39859,"20fad42f":39860,"d5543d2d":39861,"4974f5ad":39862,"ba8efafa":39863,"6c33c47c":39864,"48d8a1a9":39865,"5d635dae":39866,"34d3684d":39867,"ea1f470b":39868,"48b4ea17":39869,"1e97460b":39870,"308fac48":39871,"b5190f9f":39872,"c7741c06":39873,"0c61fdb9":39874,"6a5bb125":39875,"e492afde":39876,"0ae17ab7":39877,"4521daea":39878,"8c03e2fa":39879,"4596dde5":39880,"f37d3437":39881,"a0b8104e":39882,"dbfb16ef":39883,"eedc4078":39884,"62dcc809":39885,"0634e406":39886,"6324a515":39887,"a3e7aacc":39888,"9b0a6ace":39889,"c87e7add":39890,"b25f0549":39891,"71ee93d5":39892,"fe37cfca":39893,"5fd4e56b":39894,"c252c8be":39895,"0b954864":39896,"1b76d34e":39897,"0224f5f1":39898,"3d1bd413":39899,"b14353f3":39900,"8e8bcbab":39901,"cd63ec47":39902,"71dbb881":39903,"be4fc05f":39904,"3c35f1a4":39905,"0fc8a88e":39906,"4ecc2934":39907,"f6312e90":39908,"ee47ef54":39909,"6fc74311":39910,"16fe4012":39911,"7ff04b8e":39912,"3fc05585":39913,"188e2875":39914,"db6ccfab":39915,"76e13333":39916,"91675b9e":39917,"1d3d8fe9":39918,"8042ffee":39919,"865d215a":39920,"a1b81314":39921,"a6cd3fde":39922,"b0e4de25":39923,"76b6d374":39924,"c6be6938":39925,"17d45246":39926,"214aa2c2":39927,"ac19ae17":39928,"46ecfe5b":39929,"4722215e":39930,"0622e99d":39931,"7de67e3d":39932,"751da08f":39933,"f37c6d8f":39935,"7124d0f5":39936,"520b2d20":39937,"010ad11a":39938,"85f92cac":39939,"7457cf20":39940,"6e948356":39941,"5ab16ffa":39942,"2874d7ce":39943,"a542db54":39944,"0a9b69b3":39946,"a2d0e0a1":39947,"6fbfed17":39948,"49a52abd":39949,"ba58347c":39950,"86d81c27":39951,"a1ea7d09":39952,"bd49fd5a":39953,"8b796ba8":39954,"2e19ed42":39955,"f7b9b60a":39956,"a5595bfc":39957,"6626528a":39958,"f3cc6ec3":39959,"dbd86d16":39960,"18babe9a":39961,"80ef24f4":39962,"c153d9a1":39963,"dd832b53":39964,"b75c55da":39965,"046f314d":39967,"1871ac74":39968,"36b9e126":39969,"1fb62457":39970,"777463eb":39971,"afeb8a0a":39972,"3d7f574c":39973,"f3050b62":39974,"071b21d7":39976,"58974bdb":39977,"a25fb12c":39978,"eade44a3":39979,"6ac67300":39980,"aa25eddc":39981,"bd1bc98b":39982,"58556a44":39983,"ff563603":39984,"fbcbca74":39985,"a877f733":39986,"4d2a07ab":39987,"b1d74140":39988,"8852dc47":39989,"8df3d05d":39990,"a004a588":39991,"a5351c7b":39992,"ca159c13":39993,"e0384f9d":39994,"df636eee":39995,"2df335b5":39996,"81b75bd7":39997,"d7314c12":39998,"c1c3ddd7":39999,"1ff463bb":40000,"7c3a7a96":40002,"9bbd4f52":40003,"fc24c257":40004,"a2187d79":40005,"02d3d1bd":40006,"b96b5ff1":40007,"8ed5bf02":40008,"ea2344ae":40009,"43643cab":40010,"3364fdfc":40011,"68a31f52":40012,"dfd33e71":40013,"e748ac37":40014,"7ccd1478":40015,"fa61f0fb":40016,"2f70a556":40017,"14fd5ae1":40020,"499e70ad":40021,"ecc20769":40022,"16594d8b":40023,"301bac01":40024,"f1716420":40025,"f15025a2":40026,"06a3b5f5":40027,"1d9a76ef":40028,"d2799361":40029,"d8bc41ba":40030,"d911ac79":40031,"c56ac9f6":40032,"614391bd":40033,"fc337c1c":40034,"cc8ba624":40035,"26041c45":40036,"864b0354":40037,"8732b650":40038,"888bbe5d":40039,"94ee4972":40040,"cb86d26a":40041,"9c027373":40042,"fef6f2c2":40043,"f4caaeaa":40044,"9a5df465":40045,"6f37cbfa":40046,"c4236707":40047,"a48ee121":40048,"6a12969b":40049,"3a8d6039":40050,"05992523":40051,"363d845d":40052,"efa729e9":40053,"e874ba3a":40054,"d6f6a2d4":40055,"4de57347":40056,"3284d6c5":40057,"ed2d64fd":40058,"f17c05ed":40059,"a9e9e52e":40060,"5c73e372":40061,"0ddd1e46":40062,"a8b2f4f2":40063,"f01042eb":40064,"fc9a966a":40065,"6b6fbe63":40066,"1e0db6c1":40067,"ff9cc345":40068,"ba476f9d":40069,"f74cee80":40070,"cb5da09e":40071,"cd38f703":40072,"3fdf37ee":40073,"bd7f86c3":40074,"53515b55":40075,"c6b4e1b1":40076,"7afd7381":40077,"6b2a7db2":40078,"2d704f07":40079,"d1c7fb73":40080,"df72f7f2":40081,"56b6df25":40082,"d24ae19d":40083,"9c9fedd3":40084,"0b30cc6f":40085,"cd2c9e16":40086,"badfb19e":40087,"c5ce2fa9":40088,"503d571c":40089,"1502c239":40090,"37f79e72":40091,"f533fd36":40092,"203034cb":40093,"a5179aa9":40094,"8ff605e7":40095,"c90ee2dc":40096,"72328c06":40097,"e884f0f5":40098,"a6c6e0eb":40099,"8f4e0cbf":40100,"7112f77e":40101,"87aa0d5e":40102,"f7a026fe":40103,"505ebe55":40104,"be57401b":40105,"95b14fa8":40106,"c91f5a28":40108,"c891d632":40109,"f03e8c5d":40110,"a5c3b3c4":40111,"5eabe9cb":40112,"11e7b0e4":40113,"7c4bbdd1":40114,"7463f1f9":40115,"525dd0f6":40116,"9b784013":40117,"73b4029c":40118,"99516b21":40119,"d3a031cb":40120,"9775afd3":40121,"5b1c198e":40122,"0caae998":40123,"065bd9dd":40124,"512838a8":40125,"541230d3":40126,"415967a7":40127,"326ccc33":40128,"cd3e9a92":40129,"a5b18316":40130,"02a0ec8a":40131,"b9b053d8":40132,"41e48148":40133,"7eba50d1":40134,"9ccba753":40135,"5853dd90":40136,"667ca502":40137,"8db612bc":40138,"b6991631":40139,"588c0df1":40140,"8dc9f806":40141,"021f4401":40142,"8b4038ab":40143,"8cc3219c":40144,"e0eaf0f3":40145,"cba69615":40146,"f8e55412":40147,"4553c2b4":40148,"ea15e7ee":40149,"7cddb494":40150,"ad12b86c":40151,"82b9880f":40152,"b95a8718":40153,"c458a88c":40154,"054578f9":40155,"d5022ba5":40156,"ae5cb271":40157,"25a95f29":40158,"07723060":40159,"ec5e3e95":40160,"4f2fe0dd":40161,"b281a9f9":40162,"c11d5108":40163,"e5253171":40165,"aa33a2f3":40167,"76919bc3":40168,"3b472015":40169,"11a31d70":40170,"8eace2e9":40171,"3347137a":40172,"30c4cf13":40173,"620aa9e5":40174,"b0493195":40175,"e387d97a":40176,"7a3529f3":40177,"1ca2ff25":40178,"fe85a9cf":40179,"511c19b2":40180,"55a451c8":40181,"4e63a734":40182,"7ab89a2f":40183,"1dccca3e":40184,"699eb84a":40185,"834c8972":40186,"867a7b62":40187,"841b56d1":40188,"d0e1fade":40189,"7c5c2cd2":40190,"62694f2f":40191,"7b06424e":40192,"adc40c8d":40193,"91a1097f":40194,"8e74199e":40195,"4bc7e053":40196,"469ef8be":40197,"f32950f8":40198,"e00cf80c":40199,"f96bd18a":40200,"425e8f84":40202,"2686894b":40203,"477bf2b0":40204,"1d01d208":40205,"8a8313ee":40206,"04ef2ad6":40207,"6d1dd2b7":40208,"6d9c4669":40209,"ae605860":40210,"ee52d62a":40211,"48f2a2bb":40212,"5dda9898":40213,"9c948fb1":40214,"ab432805":40215,"df5de19d":40216,"90f0fb3c":40217,"8c00ac50":40218,"8f2c0c86":40219,"743ebd9d":40220,"10251c1b":40221,"9a1208ba":40222,"607f0cfb":40223,"62ed2722":40224,"01f3539f":40225,"8aa149d7":40226,"8a8cdacc":40227,"5012cb31":40228,"16e4bcb2":40229,"17c9d951":40230,"6b23bc44":40231,"510f6602":40232,"6e317df6":40233,"4280a9ed":40234,"f84ecdf0":40235,"f360ffee":40236,"c97740d4":40237,"6ad2c418":40238,"2afb7a94":40239,"77318d1b":40240,"caa4994f":40241,"fa1173e2":40242,"52524f99":40243,"7c047a3f":40244,"50824f95":40245,"65d073e9":40246,"6e8c3db8":40247,"240cbc86":40248,"6bda81e5":40250,"095c7d19":40252,"cb4cdbfe":40253,"82890b0b":40254,"33f38879":40255,"1c9c5e4e":40256,"c9e4ccec":40257,"64f6f4d4":40258,"b3cdb765":40259,"a562259e":40261,"997034c4":40262,"35773c95":40263,"de5da5e0":40264,"a514c469":40265,"344f03de":40267,"affce27f":40268,"0e904bb2":40269,"b8769e85":40270,"573ae86a":40271,"a71caee9":40272,"4fb26da8":40273,"919d77c8":40274,"cca6c09b":40275,"6bcab6a5":40276,"aef11bd5":40277,"7c059468":40278,"b6e32de0":40279,"53bcd899":40280,"b39d504f":40281,"ed20ff8f":40282,"66a97a06":40283,"662b9b75":40284,"3bdef77f":40285,"ec664e75":40286,"04e6729c":40287,"9c91187f":40288,"57ce55bf":40289,"102dc148":40290,"ef352508":40291,"4f76236b":40292,"1fbb8caa":40294,"c5a3370b":40295,"9bce3553":40296,"f6a3cf7c":40297,"629632fd":40298,"e953d343":40299,"3949ec67":40300,"ba2d1bd8":40301,"3500ebc5":40302,"1c9424d1":40303,"1d5d85a0":40304,"ca8d8634":40305,"8eaf8826":40306,"8ab7c9cf":40307,"0bb83157":40308,"40916dbd":40309,"0aa88a9a":40310,"a227c765":40311,"fe2796c3":40312,"83b020bc":40313,"019cff63":40314,"a9df0074":40315,"5a0b532c":40316,"ec2141db":40317,"e44371de":40318,"2de08f4b":40319,"e5f71635":40320,"d177fd66":40321,"98d29fc8":40322,"aefa4830":40323,"bce4a23f":40325,"7305d02f":40326,"c97d2643":40327,"a1346c43":40328,"07242ded":40329,"f64b8e6c":40330,"3c65cf63":40331,"f46753e0":40332,"0f193bcd":40333,"2902ab15":40334,"5849ab43":40335,"b5e41c97":40336,"220ba578":40337,"6f858edd":40338,"380d8761":40339,"f117c0d8":40340,"916cdf9e":40341,"6ebc1fad":40342,"03234bdb":40343,"a0f0f2ba":40344,"f64f5f47":40345,"e231c643":40346,"009f66bc":40347,"0bf7ab2d":40348,"96bf4f28":40349,"5640fbbd":40350,"771717c3":40351,"f217146f":40352,"81378c28":40353,"f4965852":40354,"c7ee85d4":40355,"64ff3401":40356,"b9bfed91":40357,"8c1c8a9b":40358,"40062bdc":40359,"378ef87b":40360,"532d15ed":40361,"4a69ab78":40362,"7611553c":40363,"182c2f3e":40364,"fe27aa3a":40365,"6b5ccad5":40366,"235597b4":40367,"e7657b87":40368,"1e133843":40369,"d130503d":40370,"9a4448fa":40371,"ec3a7385":40372,"121da1d8":40373,"351f306b":40374,"523667a6":40376,"f27662b0":40377,"64173d49":40378,"3f6878c0":40379,"00060092":40380,"74ea7b85":40381,"f1df540e":40382,"4799c375":40383,"bf418d06":40384,"f6dc13f7":40385,"d30658ac":40386,"c2a0b75a":40387,"9c25c126":40388,"ace030d5":40389,"e9d9a903":40390,"5f2be95a":40391,"a858a718":40392,"cc88338b":40393,"d09c98d7":40394,"b1f9fdb8":40395,"270b2bf7":40396,"ec970595":40397,"e79daf4a":40398,"5f2024e7":40399,"46a443cf":40400,"3c2e8202":40401,"7e24931e":40402,"d51f150b":40403,"99e07190":40404,"b2ccc2df":40405,"6a285db0":40406,"846a6985":40407,"16ddaf85":40408,"10ddfa4b":40409,"c96d68fd":40410,"b50616b0":40411,"1b5402b2":40412,"e3e0971c":40413,"42d40283":40414,"ff1bc7c0":40415,"1364fdcf":40416,"dda99052":40417,"fac0981b":40418,"5bda9be0":40419,"c57d0f3c":40420,"f856cc20":40421,"e78f4bd8":40422,"2d741a16":40423,"93109a46":40424,"75016dc5":40425,"4222da03":40426,"b7ab2089":40427,"6d9aaa2d":40428,"f0bd4318":40429,"f613bfea":40430,"4d95c4c9":40431,"a0fd6322":40432,"5eb5196f":40433,"4b62d4e6":40434,"fa624097":40435,"8471cc7e":40436,"d466e5b6":40437,"381adb9b":40438,"57ae5195":40439,"8ccfc392":40440,"ec1dd38b":40441,"b84e5216":40442,"faceafb0":40443,"6d10fbee":40444,"838673fa":40445,"94d842e7":40446,"233c6638":40447,"3975da3a":40448,"f3341722":40449,"6c083181":40450,"30dc3f58":40451,"b61aef31":40452,"16cf56a1":40453,"95b5118c":40454,"e2c68e38":40455,"12c9e877":40456,"f965e23b":40457,"7884d822":40458,"933cf20f":40459,"a543fe94":40460,"e0610a7e":40461,"89b1e252":40462,"5fb7188a":40463,"de1ff8d5":40464,"f9f936f8":40465,"326da115":40466,"35a5b6ae":40467,"75b79455":40468,"1e3df7d3":40469,"40eeb777":40470,"47f8d418":40471,"bfa50667":40472,"0b84097b":40473,"ccd9e21d":40474,"cde6b89e":40475,"007173e8":40476,"7fcb0af1":40477,"2823dbca":40478,"78b217d1":40479,"513f03b8":40480,"e33624ae":40481,"86ed74af":40482,"b8268f04":40483,"39905b4f":40484,"b1a00dab":40485,"d5edbce9":40486,"88a4806f":40487,"5f749c3c":40488,"cc538c62":40489,"986b3264":40490,"c65a8935":40491,"efd77ec7":40492,"ec7e68d3":40493,"0671860f":40494,"dd907621":40495,"45cb7950":40496,"7cb7e080":40497,"188f5c84":40498,"050cd2d4":40499,"3bc2f390":40500,"8f659020":40501,"bf35fa13":40502,"c8691492":40503,"f5bcdf27":40504,"bb521c5a":40505,"50f275a9":40506,"a47f19f8":40507,"8b707052":40508,"8b1cfc27":40509,"fb26c812":40510,"dd6926c5":40511,"b0f72ba4":40512,"cf9fce01":40513,"70458dae":40514,"31ee47b4":40515,"e7f80e9a":40516,"922016b3":40517,"a5e8a9b6":40518,"ad8a2dca":40519,"922ecee7":40520,"7cec5194":40521,"664fd7c3":40522,"5a09d56f":40523,"1f7fc74c":40524,"e2c1f7c7":40525,"f3c9ef59":40526,"a4f17306":40527,"bec9f8fe":40528,"cf6704e3":40529,"eab5c492":40530,"1fdbc408":40531,"8bd1c457":40532,"c2c5ec5c":40533,"87b0d843":40534,"82413ad3":40535,"30ebbc15":40536,"0556a6de":40537,"a7be3762":40538,"c995f237":40539,"79dde119":40540,"200a25c3":40541,"37efe8bd":40542,"fa3fcbbb":40543,"f81dd325":40544,"74ba17d1":40545,"e67b7c26":40546,"16c6d245":40547,"3e327e55":40548,"45724b51":40549,"ffdfdf0b":40550,"3c727cd3":40551,"ec3db829":40552,"4db02b59":40553,"63f25275":40554,"1fc11c7a":40555,"e50b6029":40556,"f502b5b5":40557,"5d62e383":40558,"641bd3ab":40559,"5a4bc41a":40560,"58737a4a":40561,"b4d03af3":40562,"e944e003":40563,"75e2b24e":40564,"c3d99c0a":40565,"5e2edb64":40566,"8d00e5d7":40567,"29966ceb":40568,"069a96a0":40569,"e001f272":40570,"7c8db68c":40571,"8177677f":40572,"f70c7c72":40573,"c93fec66":40574,"17d3b9cf":40575,"300e231c":40576,"e046fb5a":40577,"bc690e28":40578,"b2c7c938":40579,"35edfaee":40580,"9d591ef8":40581,"cbab0ff9":40582,"f95610c9":40583,"be7a14a5":40584,"0f49ba7c":40585,"a7759e51":40586,"a4f19238":40587,"a95bb2d9":40588,"97e3b349":40589,"92404b56":40590,"dfa9eae5":40591,"20b7f74b":40592,"d9d816e5":40593,"8d723b47":40594,"9159f9c2":40595,"1ddaffce":40596,"97b3cc17":40597,"250e8bde":40598,"44d75835":40599,"6aa95f0a":40600,"09777edc":40601,"7c1c1fca":40602,"96acb110":40603,"496d41e4":40604,"261f86ac":40605,"162f87e7":40606,"c157fbd8":40607,"241fa8db":40608,"ab432291":40609,"eed250f2":40610,"4781e505":40611,"056226ae":40612,"f4a2a448":40613,"8994863b":40614,"abe9017c":40615,"a7ab3c86":40616,"e4e98883":40617,"5ee18423":40618,"cf996b8c":40619,"14415a01":40620,"c0989157":40621,"fb752e99":40622,"d0ea7d70":40623,"5caacafb":40624,"c110b5a6":40625,"b22dca8d":40626,"ea7f8abf":40628,"d76699ba":40629,"67559fef":40630,"cc4e9646":40631,"2314e0eb":40632,"e0bd1a97":40633,"894cb4a5":40634,"e11a628a":40635,"7d78c886":40636,"52bb08f4":40637,"a1d7f36c":40638,"043b8abf":40639,"b1e9290c":40640,"7b80bf09":40641,"8747cb69":40642,"497b474d":40643,"eb47ec80":40644,"a0dce75d":40645,"4cc07f3a":40646,"1169c3b7":40648,"c3ec8a03":40649,"c58f662c":40650,"c873e4d8":40651,"eab3dea7":40652,"8fb27e10":40653,"189348d2":40654,"7ccd7243":40655,"9762a0b1":40656,"294119a3":40657,"11297c46":40658,"593e501c":40659,"816fe0a9":40660,"a0aeeccf":40661,"4cd94d01":40662,"afe89815":40663,"ddca8d80":40664,"c14a270b":40665,"ec14a0fa":40667,"1007bf2f":40668,"7a7193b3":40669,"57c251ed":40670,"c18f5d8e":40671,"33624f37":40672,"c7af2af6":40673,"9eb4b9a4":40674,"f9aa402f":40675,"1b46cf10":40676,"ec9a7ff3":40677,"7d589624":40678,"bd4a161e":40679,"9cb7b423":40680,"22049bee":40681,"0f04abdb":40682,"bfd497b4":40683,"a34f14cf":40684,"b3db05c9":40685,"db9408aa":40686,"e8b34577":40687,"ff157478":40688,"1b1879d2":40689,"37f744b1":40691,"01022307":40692,"06aeba08":40693,"3513103d":40694,"08783d86":40695,"61a34e34":40697,"7d856862":40698,"abfb562e":40699,"b3f82ad1":40700,"42a97f8d":40701,"2cace546":40702,"740ecda8":40703,"4b1ad359":40704,"df0b3bea":40705,"8b6b789e":40706,"696c66bf":40707,"854ff7db":40708,"ce27dd66":40709,"f02c35df":40710,"11e33013":40711,"448db1b8":40714,"fc6a6490":40715,"57bacd20":40716,"5595b760":40717,"4b9a19bd":40718,"c319df3d":40719,"58b01160":40720,"7c1d51ed":40721,"03575773":40722,"8e107e83":40723,"60348e54":40724,"a3e62bc2":40725,"3c72304f":40726,"3b7f9831":40727,"c70db812":40728,"a20832c8":40729,"4b6fd43f":40730,"a14cc578":40731,"a9781747":40732,"5c1de6bd":40733,"bb506c92":40734,"2e2c7a69":40735,"d5a86108":40736,"876c1fd2":40737,"fd202664":40738,"3199185b":40739,"c752415a":40740,"8a350464":40741,"97ed219d":40742,"6f6faf31":40743,"8f7d19de":40744,"75c5d3b1":40745,"a0919f3b":40746,"4f268b91":40747,"1e274b69":40748,"1164a8be":40749,"0e4e5447":40750,"a780739c":40751,"07a0c7b9":40752,"24f47daf":40753,"fab29f44":40754,"b5b4782d":40755,"e367b2fb":40756,"5b93b4a9":40757,"04d1ec4d":40758,"794bf3d7":40759,"b89aeeba":40760,"fbb72503":40761,"c1212473":40762,"0ad9585f":40763,"e2fbe78b":40764,"e03e8b7b":40765,"06a31bda":40766,"f8bb2031":40767,"e49377fd":40768,"ecfbc909":40769,"524dba2b":40770,"6153f9c7":40771,"721af0a2":40772,"1a9125ea":40773,"ac26c784":40774,"550d3c45":40775,"a6164a29":40776,"c1f30a5e":40777,"39cca32c":40778,"5d7d7af1":40779,"4ebc1b2c":40780,"41b8fbd3":40781,"45c7a24a":40782,"45fbf62f":40783,"b512ed23":40784,"a3fd968d":40785,"a92e8ea8":40786,"aafea2b1":40787,"4e8369d8":40788,"4670d7e6":40789,"35cf5404":40790,"f49d6a9b":40791,"5c4c4338":40792,"f56bb21d":40793,"59994d8f":40795,"1f251786":40796,"42fce8db":40797,"0a30f631":40798,"007c5f6a":40799,"656b596d":40800,"16e89e42":40801,"2cea868d":40802,"20678dad":40803,"03573471":40804,"87eefb85":40805,"1c665413":40806,"6ecf7ba3":40807,"934d2fa1":40808,"874f1544":40809,"7b8bd1d1":40810,"c34a01e5":40811,"57a769f1":40812,"3354fcad":40813,"fc9c0b3e":40814,"017fb3c3":40815,"2d75e991":40816,"74e3e356":40817,"47b3fe08":40818,"64fe7fe0":40819,"eb26c881":40820,"1ac2689c":40821,"309bdad0":40822,"0c111fdf":40823,"69611d51":40824,"cc5deb0f":40825,"bad451de":40826,"1ff513e6":40827,"392eb75e":40828,"f32addf5":40829,"2c45e72f":40830,"7213ee58":40831,"89489f8e":40832,"e36337c1":40833,"27cade93":40834,"1ada2fb1":40835,"335edd06":40836,"2f1cce2a":40837,"5c9f3410":40838,"dbd8c78e":40839,"1706315f":40840,"f07970b0":40841,"8958d4e9":40842,"6a9da743":40843,"4edb24fa":40844,"1176fb90":40845,"4be7776f":40846,"43e9a850":40847,"d16deeeb":40848,"ca2d948e":40849,"7e5bd1ea":40850,"e3cdb8c3":40851,"364c70f3":40852,"dc647aec":40853,"ff18e177":40854,"c1d2ae2e":40855,"64a169ac":40856,"293b32c1":40857,"3967cb1b":40858,"862ae794":40859,"3dab357a":40860,"f5cb4551":40861,"f659e959":40862,"9881530a":40863,"e96f7f73":40864,"7821addf":40865,"e3fd9389":40866,"902a0918":40867,"ffd5d5d6":40868,"90dcc075":40869};
  function decrypt(iframeDocument) {
    var _a, _b, _c;
    const styles = iframeDocument.querySelectorAll("style");
    let tip;
    for (let i = 0; i < styles.length; i++) {
      if ((_a = styles[i].textContent) == null ? void 0 : _a.includes("font-cxsecret")) {
        tip = styles[i];
        break;
      }
    }
    if (!tip)
      return;
    const fontData = (_c = (_b = tip.textContent) == null ? void 0 : _b.match(/base64,([\w\W]+?)'/)) == null ? void 0 : _c[1];
    if (!fontData)
      return;
    const fontBuffer = base64ToArrayBuffer(fontData);
    const font = new Font_1(fontBuffer);
    let table = null;
    try { if (typeof YS_TTF_TABLE_INLINE !== "undefined" && YS_TTF_TABLE_INLINE) table = YS_TTF_TABLE_INLINE; } catch (e) {}
    if (!table) { try { table = JSON.parse(_GM_getResourceText("ttf")); } catch (e) { table = null; } }
    if (!table) return;
    // ①按字体缓存 match 表：同一加密字体只构建一次（原逻辑每次 2 万次 md5，极慢）
    if (typeof decrypt.__matchCache === "undefined") decrypt.__matchCache = {};
    let match = decrypt.__matchCache[fontData];
    if (!match) {
      match = {};
      for (let i = 19968; i < 40870; i++) {
        const glyph = font.codeToGlyph(i);
        if (!glyph) continue;
        const path = font.glyphToPath(glyph);
        const hash = md5(JSON.stringify(path)).slice(24);
        if (table[hash] != null) match[i] = table[hash];   // 只保留命中的，缩小后续遍历规模
      }
      decrypt.__matchCache[fontData] = match;
      try { console.log("[字体解密] 构建映射表，命中 " + Object.keys(match).length + " 字"); } catch (e) {}
    }
    // ②按需替换：先从文本里找出实际出现的加密码点（通常几个到几十个），
    //    再只在 innerHTML 上替换这些字符（保留 <span> 等 HTML 结构，避免每元素 for-in 2 万次）。
    const elements = iframeDocument.querySelectorAll(".font-cxsecret");
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      const raw = el.textContent || "";
      if (!raw) { el.classList.remove("font-cxsecret"); continue; }
      const present = new Set();
      for (let ci = 0; ci < raw.length; ci++) {
        const code = raw.charCodeAt(ci);
        if (match[code] != null) present.add(code);
      }
      if (present.size) {
        let html = el.innerHTML;
        present.forEach((code) => {
          try { html = html.replace(new RegExp(String.fromCharCode(code), "g"), String.fromCharCode(match[code])); } catch (e) {}
        });
        el.innerHTML = html;
      }
      el.classList.remove("font-cxsecret");
    }
    function base64ToArrayBuffer(base64) {
      const data = window.atob(base64);
      const buffer = new ArrayBuffer(data.length);
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < data.length; ++i) {
        bytes[i] = data.charCodeAt(i);
      }
      return buffer;
    }
  }
  class QuizPageBase {
    constructor() {
      __publicField(this, "_document", document);
      __publicField(this, "_window", _unsafeWindow);
      __publicField(this, "addLog");
      __publicField(this, "addQuestion");
      __publicField(this, "questions", []);
      __publicField(this, "correctNum", 0);
      __publicField(this, "parseHtml", () => {
        throw new Error("请使用继承类的重写方法");
      });
      __publicField(this, "fillQuestion", (question) => {
        throw new Error("请使用继承类的重写方法");
      });
      __publicField(this, "removeHtml", (html) => {
        if (html == null) {
          return "";
        }
        return html.replace(/<((?!img|sub|sup|br)[^>]+)>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").replace(/<br\s*\/?>/g, "\n").replace(/<img.*?src="(.*?)".*?>/g, '<img src="$1"/>').trim();
      });
      __publicField(this, "clean", (str) => {
        return str.replace(/^【*?】\s*/, "").replace(/\s*（\d+\.\d+分）$/, "");
      });
      __publicField(this, "findMatchedOption", (options, answer) => {
        const normalizedAnswer = this.normalizeOptionMatchText(String(answer));
        if (!normalizedAnswer)
          return null;
        let bestElement = null;
        let bestScore = -1;
        for (const [optionText, optionElement] of Object.entries(options)) {
          const score = this.calculateTextSimilarity(
            this.normalizeOptionMatchText(optionText),
            normalizedAnswer
          );
          if (score > bestScore) {
            bestElement = optionElement;
            bestScore = score;
          }
        }
        if (!bestElement)
          return null;
        return bestScore >= this.getAnswerSimilarityThreshold() ? bestElement : null;
      });
      __publicField(this, "inferQuestionTypeByStructure", (questionElement, optionElements, optionTexts) => {
        if (this.hasCheckboxControl(questionElement, optionElements))
          return "1";
        if (this.isJudgementQuestion(questionElement, optionElements, optionTexts))
          return "3";
        if (this.hasRadioControl(questionElement, optionElements))
          return "0";
        if (optionElements.length > 0)
          return "0";
        if (this.hasFillBlankControl(questionElement))
          return "2";
        if (this.hasLongTextControl(questionElement))
          return "4";
        return "8";
      });
      __publicField(this, "hasFillBlankControl", (questionElement) => {
        const textInputs = Array.from(questionElement.querySelectorAll("input")).filter((input) => {
          const type = (input.getAttribute("type") || "text").toLowerCase();
          return ["", "text", "search", "number", "tel", "url", "email"].includes(type) && !input.disabled && !input.hidden;
        });
        const textareas = questionElement.querySelectorAll("textarea");
        const editableElements = questionElement.querySelectorAll('[contenteditable="true"]');
        const inputLikeElements = questionElement.querySelectorAll('input, textarea, [contenteditable="true"]');
        const hasBlankCue = Array.from(inputLikeElements).some((element) => {
          const attrs = [
            element.getAttribute("class") || "",
            element.getAttribute("name") || "",
            element.getAttribute("placeholder") || ""
          ].join(" ").toLowerCase();
          return attrs.includes("blank") || attrs.includes("填空");
        });
        const hasTextCue = /(?:___+|[{（\\[][^）}\\]]*[）}\\]])/.test(questionElement.textContent || "") && /填|空|blank/i.test(questionElement.textContent || "");
        return textInputs.length > 0 || editableElements.length > 0 || textareas.length > 1 || hasBlankCue || textareas.length === 1 && hasTextCue;
      });
      __publicField(this, "hasLongTextControl", (questionElement) => {
        return questionElement.querySelectorAll("textarea").length > 0;
      });
      __publicField(this, "hasCheckboxControl", (questionElement, optionElements) => {
        if (questionElement.querySelector('input[type="checkbox"]'))
          return true;
        return optionElements.some((optionElement) => this.hasControlCue(optionElement, ["checkbox", "multi", "multiple"]));
      });
      __publicField(this, "isJudgementQuestion", (questionElement, optionElements, optionTexts) => {
        if (optionTexts.length !== 2)
          return false;
        const judgementValues = optionTexts.map((optionText) => this.normalizeJudgementText(optionText));
        return judgementValues.includes("true") && judgementValues.includes("false") && this.hasJudgementStructureCue(questionElement, optionElements);
      });
      __publicField(this, "hasJudgementStructureCue", (questionElement, optionElements) => {
        const cueText = [
          this.collectElementCueText(questionElement),
          ...optionElements.map((optionElement) => this.collectElementCueText(optionElement))
        ].join(" ").toLowerCase();
        const judgementCues = [
          "judge",
          "judgement",
          "judgment",
          "truefalse",
          "true-false",
          "true_false",
          "判断",
          "对错"
        ];
        if (judgementCues.some((cue) => cueText.includes(cue)))
          return true;
        const optionAriaLabels = optionElements.map((optionElement) => {
          var _a;
          return [
            optionElement.getAttribute("aria-label"),
            (_a = optionElement.querySelector("[aria-label]")) == null ? void 0 : _a.getAttribute("aria-label")
          ].filter(Boolean).join(" ");
        }).join(" ");
        return optionAriaLabels.includes("对选择") && optionAriaLabels.includes("错选择");
      });
      __publicField(this, "hasRadioControl", (questionElement, optionElements) => {
        if (questionElement.querySelector('input[type="radio"]'))
          return true;
        return optionElements.some((optionElement) => this.hasControlCue(optionElement, ["radio"]));
      });
      __publicField(this, "hasControlCue", (optionElement, cues) => {
        const cueText = this.collectElementCueText(optionElement).toLowerCase();
        return cues.some((cue) => cueText.includes(cue));
      });
      __publicField(this, "collectElementCueText", (element) => {
        const cueAttributes = [
          "aria-label",
          "class",
          "data",
          "data-qtype",
          "data-question-type",
          "data-type",
          "name",
          "role",
          "type",
          "value"
        ];
        const cueElements = [
          element,
          ...Array.from(element.querySelectorAll(
            cueAttributes.map((attribute) => `[${attribute}]`).join(",")
          ))
        ];
        return cueElements.flatMap((cueElement) => cueAttributes.map((attribute) => cueElement.getAttribute(attribute) || "")).filter(Boolean).join(" ");
      });
      __publicField(this, "getAnswerSimilarityThreshold", () => {
        const configStore = useConfigStore();
        const thresholdParam = configStore.otherParams.params.find((param) => param.name.includes("相似"));
        const threshold = Number((thresholdParam == null ? void 0 : thresholdParam.value) ?? 85);
        if (!Number.isFinite(threshold))
          return 85;
        return Math.min(100, Math.max(0, threshold));
      });
      __publicField(this, "normalizeOptionMatchText", (text) => {
        return this.clean(this.removeHtml(text)).replace(/<img\s+src=["']?([^"'>\s]+).*?>/gi, "$1").replace(/&[a-z]+;/gi, "").replace(/^[a-z]\s*[.．、：\]]\s*/i, "").replace(/[\s\u00a0]+/g, "").replace(/[,.，。、：；？！'""''「」【】《》（）()\[\]{}【】<>]/g, "").toLowerCase();
      });
      __publicField(this, "calculateTextSimilarity", (left, right) => {
        if (!left || !right)
          return 0;
        if (left === right)
          return 100;
        const leftChars = Array.from(left);
        const rightChars = Array.from(right);
        const distance = this.getLevenshteinDistance(leftChars, rightChars);
        const maxLength = Math.max(leftChars.length, rightChars.length);
        return Math.round((1 - distance / maxLength) * 100);
      });
      __publicField(this, "getLevenshteinDistance", (left, right) => {
        const distances = Array.from({ length: left.length + 1 }, (_, index) => index);
        right.forEach((rightChar, rightIndex) => {
          let previous = distances[0];
          distances[0] = rightIndex + 1;
          left.forEach((leftChar, leftIndex) => {
            const current = distances[leftIndex + 1];
            distances[leftIndex + 1] = leftChar === rightChar ? previous : Math.min(previous, distances[leftIndex], current) + 1;
            previous = current;
          });
        });
        return distances[left.length];
      });
      __publicField(this, "normalizeJudgementText", (optionText) => {
        const text = this.clean(optionText).replace(/[.．、：\s]/g, "").toLowerCase();
        if (/^(a)?(正确|是|对|√|t|true|right)$/.test(text))
          return "true";
        if (/^(b)?(错误|否|错|×|x|f|false|wrong)$/.test(text))
          return "false";
        return "";
      });
      const logStore = useLogStore();
      const questionStore = useQuestionStore();
      this.addLog = logStore.addLog;
      this.addQuestion = questionStore.addQuestion;
    }
  }
  class ChaoxingQuizPage extends QuizPageBase {
    constructor(type, iframe) {
      super();
      __publicField(this, "type");
      __publicField(this, "init", async (isCurrent = () => true) => {
        var _a, _b;
        if (!isCurrent())
          return 0;
        this.questions = [];
        this.correctNum = 0;
        // === 字体加密还原：必须在解析前执行，否则题干是异形字 ===
        try { if (typeof decrypt === "function" && this._document) decrypt(this._document); } catch (e) {}
        this.parseHtml();
        // 若仍有残留加密元素（异步渲染导致首解不完整），短暂等待后二次解密并重新解析
        try {
          if (this._document && this._document.querySelector && this._document.querySelector(".font-cxsecret")) {
            await new Promise((r) => setTimeout(r, 350));
            if (typeof decrypt === "function") decrypt(this._document);
            this.questions = [];
            this.parseHtml();
          }
        } catch (e) {}
        try { ysScanCollect(this.questions, { chapter: ysScanCurrentChapterName() }); } catch (e) {}
        if (this.questions.length) {
          const configStore = useConfigStore();
          this.addLog(`成功解析到${this.questions.length}个题目`, "primary");
          const concurrent = true;
          const rows = this.questions.map((parsedQuestion) => {
            const question = vue.reactive({ ...parsedQuestion, answerStatus: "searching" });
            this.addQuestion(question);
            return question;
          });
          let answerDataList;
          if (concurrent) {
            this.addLog(ysBankEnabled(configStore) ? `开始并发匹配全部 ${rows.length} 道题（读取本地思考结果库，不联网）` : `开始并发处理全部 ${rows.length} 道题`, "primary");
            answerDataList = await Promise.all(rows.map((question) => getAnswer(question, { skipDelay: true, isCurrent })));
          } else {
            answerDataList = [];
            for (const question of rows) {
              if (!isCurrent())
                return 0;
              answerDataList.push(await getAnswer(question));
            }
          }
          const interval = Number(configStore.otherParams.params[0].value) || 0;
          const bankMode = ysBankEnabled(configStore);
          const thinkBase = bankMode ? ysCooldownSeconds(configStore, 3) : 0;
          const thinkJitter = false;
          for (const [index, question] of rows.entries()) {
            if (!isCurrent())
              return 0;
            // 文稿模式：每题（含第一题）先「思考一会儿」再答，带随机浮动，不一次性答完
            let waitSeconds = 0;
            if (bankMode) {
              waitSeconds = ysThinkSeconds(thinkBase, thinkJitter);
              if (waitSeconds > 0)
                this.addLog(`第${index + 1}题：思考 ${waitSeconds} 秒后作答`, "primary");
            } else if (index > 0 && interval > 0) {
              waitSeconds = interval;
            }
            if (waitSeconds > 0)
              await sleep(waitSeconds);
            if (!isCurrent())
              return 0;
            const answerData = answerDataList[index];
            const values = getAnswerValues(answerData, question);
            if (values == null ? void 0 : values.length) {
              question.answer = values;
              question.answerStatus = "success";
              this.fillQuestion(question);
              this.addLog(`第${index + 1}道题搜索成功`, "success");
              this.addLog(`剩余次数:${String(((_a = answerData.meta) == null ? void 0 : _a.credit_remaining) ?? "未知")}`, "primary");
              this.correctNum += 1;
            } else {
              this.addLog(`第${index + 1}道题搜索失败，<a class="log-action-link" href="#" data-log-action="show-answer-tab">点击查看原因</a>`, "danger");
              question.answerStatus = "error";
              question.answer = [((_b = answerData.error) == null ? void 0 : _b.message) || "未查询到答案"];
            }
          }
        } else
          this.addLog("未解析到题目，请进入正确页面", "danger");
        return this.questions.length ? this.correctNum / this.questions.length * 100 : 0;
      });
      __publicField(this, "parseHtml", () => {
        if (!this._document)
          return [];
        if (["zj"].includes(this.type)) {
          const questionElements = this._document.querySelectorAll(".TiMu");
          this.addQuestions(questionElements);
        } else if (["zy", "ks"].includes(this.type)) {
          const questionElements = this._document.querySelectorAll(".questionLi");
          this.addQuestions(questionElements);
        }
      });
      __publicField(this, "fillQuestion", (question) => {
        var _a, _b;
        if (!this._window)
          return;
        if (question.type === "0" || question.type === "1") {
          question.answer.forEach((answer) => {
            const optionElement = this.findMatchedOption(question.options, String(answer));
            if (!optionElement)
              return;
            if (["zj", "zy"].includes(this.type)) {
              if (optionElement.getAttribute("aria-checked") === "true")
                return;
              optionElement == null ? void 0 : optionElement.click();
            } else if (["ks"].includes(this.type)) {
              if (optionElement.querySelector(".check_answer"))
                return;
              if (optionElement.querySelector(".check_answer_dx"))
                return;
              optionElement == null ? void 0 : optionElement.click();
            }
          });
        } else if (question.type === "2") {
          const textareaElements = question.element.querySelectorAll("textarea");
          if (textareaElements.length === 0)
            return;
          textareaElements.forEach((textareaElement, index) => {
            try {
              const ueditor = this._window.UE.getEditor(textareaElement.name);
              ueditor.setContent(String(question.answer[index] ?? ""));
            } catch (e) {
              textareaElement.value = String(question.answer[index] ?? "");
            }
          });
        } else if (question.type === "3") {
          let answer = "true";
          if (String(question.answer[0]).match(/(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/)) {
            answer = "true";
          } else if (String(question.answer[0]).match(/(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/)) {
            answer = "false";
          }
          const trueOrFalse = {
            "true": "对",
            "false": "错"
          };
          for (const key in question.options) {
            if (["zj", "zy"].includes(this.type)) {
              if ((_a = question.options[key].getAttribute("aria-label")) == null ? void 0 : _a.includes(`${trueOrFalse[answer]}选择`)) {
                if (question.options[key].getAttribute("aria-checked") === "true")
                  return;
                (_b = question.options[key]) == null ? void 0 : _b.click();
              }
            } else if (["ks"].includes(this.type)) {
              const optionElement = question.options[key].querySelector(`span[data='${answer}']`);
              if (optionElement == null ? void 0 : optionElement.querySelector(".check_answer"))
                return;
              optionElement == null ? void 0 : optionElement.click();
            }
          }
        } else if (question.type === "4" || question.type === "6") {
          const textareaElement = question.element.querySelector("textarea");
          if (!textareaElement)
            return;
          const ueditor = this._window.UE.getEditor(textareaElement.name);
          ueditor.setContent(String(question.answer[0] ?? ""));
        } else
          ;
      });
      this.type = type;
      if (iframe) {
        this._document = iframe.contentDocument;
        this._window = iframe.contentWindow;
      }
    }
    extractOptions(optionElements, optionSelector) {
      const optionsObject = {};
      const optionTexts = [];
      optionElements.forEach((optionElement) => {
        var _a;
        const optionTextContent = this.removeHtml(((_a = optionElement.querySelector(optionSelector)) == null ? void 0 : _a.innerHTML) || "");
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
    addQuestions(questionElements) {
      questionElements.forEach((questionElement) => {
        var _a, _b, _c;
        let questionTitle = "";
        let optionElements = [];
        let optionsObject = {};
        let optionTexts = [];
        let searchStem = "";
        let searchOptions = [];
        let questionKind;
        if (["zy", "ks"].includes(this.type)) {
          const h3El = questionElement == null ? void 0 : questionElement.querySelector("h3");
          const titleElement = (h3El == null ? void 0 : h3El.innerHTML) || "";
          const colorShallowElement = ((_b = questionElement.querySelector(".colorShallow")) == null ? void 0 : _b.outerHTML) || "";
          const titleSource = titleElement.split(colorShallowElement || "")[1] || "";
          // 整卷预览等页面：按 colorShallow 拆出来是"标记"按钮，题干在去掉 .qnoRow 后。
          try {
            if (h3El) {
              const clone = h3El.cloneNode(true);
              const qno = clone.querySelector(".qnoRow");
              if (qno) qno.remove();
              searchStem = extractRawTextFromHtml(clone.innerHTML, this._document).replace(/^\s*标记\s*/, "").trim();
            }
          } catch (e) {}
          questionTitle = this.removeHtml(titleSource);
          if (!searchStem) {
            const searchTitleSource = colorShallowElement ? titleSource : titleElement;
            searchStem = stripQuestionTypeLabel(extractRawTextFromHtml(searchTitleSource, this._document));
          }
          if (searchStem) questionTitle = searchStem;  // 显示与搜索统一用修好的题干
          const matchedOptionElements = questionElement.querySelectorAll(".answerBg");
          optionElements = Array.from(matchedOptionElements);
          [optionsObject, optionTexts] = this.extractOptions(matchedOptionElements, ".answer_p");
          searchOptions = Array.from(matchedOptionElements).map((optionElement) => stripOptionLabel(extractRawTextFromElement(optionElement.querySelector(".answer_p"))));
        } else if (["zj"].includes(this.type)) {
          const titleSource = ((_c = questionElement.querySelector(".fontLabel")) == null ? void 0 : _c.innerHTML) || "";
          questionTitle = this.removeHtml(titleSource);
          searchStem = stripQuestionTypeLabel(
            extractRawTextFromHtml(titleSource, this._document)
          );
          const matchedOptionElements = questionElement.querySelectorAll('[class*="before-after"]');
          optionElements = Array.from(matchedOptionElements);
          [optionsObject, optionTexts] = this.extractOptions(matchedOptionElements, ".fl.after");
          searchOptions = Array.from(matchedOptionElements).map((optionElement) => stripOptionLabel(extractRawTextFromElement(optionElement.querySelector(".fl.after"))));
        }
        questionKind = this.inferQuestionTypeByStructure(questionElement, optionElements, optionTexts);
        if (questionKind === "3") {
          searchOptions = optionElements.map((optionElement, index) => extractJudgementToken(optionElement, searchOptions[index] || optionTexts[index]) || searchOptions[index]);
        }
        this.questions.push({
          element: questionElement,
          type: questionKind,
          title: this.clean(questionTitle),
          optionsText: optionTexts,
          options: optionsObject,
          searchText: { stem: searchStem, options: searchOptions },
          answer: [],
          workType: this.type,
          refer: this._window.location.href
        });
      });
    }
  }
  const useChaoxingChapter = () => {
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    const init = () => {
      const currentUrl = window.location.href;
      if (!currentUrl.includes("&mooc2=1")) {
        window.location.href = currentUrl + "&mooc2=1";
      }
      questionStore.clearQuestion();
      logStore.addLog(`检测到用户进入到章节学习页面`, "primary");
      logStore.addLog(`正在解析任务点，请稍等5-10秒（如果长时间没有反应，请刷新页面）`, "warning");
    };
    const configStore = useConfigStore();
    const HOME_TAB_NAME = "0";
    const ANSWER_TAB_NAME2 = "1";
    const PDF_COMPLETION_WAIT_SECONDS = 5;
    let runningIframeDocumentTasks = /* @__PURE__ */ new WeakMap();
    let processedIframeDocuments = /* @__PURE__ */ new WeakSet();
    let currentPage;
    let chapterController = new AbortController();
    let currentWatchIframeTaskId = 0;
    let disposed = false;
    const isFinishedTask = (iframe) => {
      var _a;
      let element = iframe;
      while (element) {
        const className = typeof element.className === "string" ? element.className : "";
        if (className.split(/\s+/).includes("ans-job-finished") || ((_a = element.classList) == null ? void 0 : _a.contains("ans-job-finished")))
          return true;
        element = element.parentElement;
      }
      return false;
    };
    const getChapterPage = () => {
      const iframe = document.documentElement.querySelector("iframe");
      return {
        url: window.location.href,
        iframe,
        src: (iframe == null ? void 0 : iframe.src) || "",
        document: (iframe == null ? void 0 : iframe.contentDocument) || null
      };
    };
    const isSamePage = (left, right) => left.url === right.url && left.iframe === right.iframe && left.src === right.src && left.document === right.document;
    const onRootIframeLoad = () => processIframeTask(true);
    const processIframeTask = (force = false) => {
      var _a, _b;
      if (disposed)
        return;
      const page = getChapterPage();
      const changed = !currentPage || !isSamePage(currentPage, page);
      if (!changed && !force)
        return;
      if (changed) {
        (_a = currentPage == null ? void 0 : currentPage.iframe) == null ? void 0 : _a.removeEventListener("load", onRootIframeLoad);
        chapterController.abort();
        chapterController = new AbortController();
        ++currentWatchIframeTaskId;
        runningIframeDocumentTasks = /* @__PURE__ */ new WeakMap();
        processedIframeDocuments = /* @__PURE__ */ new WeakSet();
        questionStore.clearQuestion();
        configStore.menuIndex = HOME_TAB_NAME;
        currentPage = page;
        (_b = page.iframe) == null ? void 0 : _b.addEventListener("load", onRootIframeLoad);
      }
      if (!page.iframe || !page.document || page.document.readyState !== "complete" || page.document.URL === "about:blank")
        return;
      const signal = chapterController.signal;
      watchIframe(document.documentElement, {
        signal,
        // 直接检查页面，避免在轮询发现切换之前，旧请求已返回。
        isCurrent: () => !signal.aborted && isSamePage(page, getChapterPage())
      });
    };
    const watchIframe = (documentElement, context) => {
      const thisTaskId = ++currentWatchIframeTaskId;
      FrameTree.getAllNestedIframes(documentElement).subscribe((allIframes) => {
        rxjs.from(allIframes).pipe(concatMap((iframe) => {
          if (thisTaskId !== currentWatchIframeTaskId || !context.isCurrent())
            return Promise.resolve();
          return processIframe(iframe, context);
        })).subscribe({
          complete: async () => {
            var _a;
            if (thisTaskId === currentWatchIframeTaskId && context.isCurrent()) {
              logStore.addLog(`本页任务点已全部完成，正前往下一章节`, "success");
              if (configStore.platformParams.cx.parts[0].params[1].value) {
                const nextBtn = documentElement.querySelector("#prevNextFocusNext");
                if (!nextBtn || nextBtn.style.display === "none") {
                  logStore.addLog(`已经到达最后一章节，无法跳转`, "danger");
                  if (typeof ysWrongRunMarkFinished === "function") ysWrongRunMarkFinished();
                } else {
                  await sleep(configStore.otherParams.params[0].value);
                  if (thisTaskId !== currentWatchIframeTaskId || !context.isCurrent())
                    return;
                  // 扫题模式：逐个点击目录小节推进（每步随机 1-2 秒），一次只进一节，不会跳过测试。
                  // 全是页面内 DOM 点击，不发网络请求，不会触发风控。
                  if (typeof ysSettingValue === "function" && ysSettingValue(configStore, "扫题模式") === true) {
                    if (typeof ysScanStepNextSection === "function") ysScanStepNextSection((m, t) => { try { logStore.addLog(m, t); } catch (e) {} });
                    return;
                  }
                  // 其它模式：正常翻页，绕过 checkJob/checkUnsave 拦截
                  try { if (typeof ysForceNextChapter === "function" && ysForceNextChapter()) {} else { nextBtn.click(); } } catch (e) { try { nextBtn.click(); } catch (e2) {} }
                }
              } else {
                logStore.addLog(`已经关闭自动下一章节，在设置里可更改`, "danger");
              }
            }
          },
          error: (error) => {
            if (context.isCurrent()) {
              logStore.addLog(`任务处理失败：${String(error)}`, "danger");
            }
          }
        });
      });
    };
    // ===== 视频自动 2 倍速 =====
    // 优先「在播放器里点选」2 倍速（超星自研播放器 / 阿里云 Aliplayer 都有自己的倍速菜单），
    // 只有在播放器 UI 里找不到倍速菜单时，才退回直接设置 video.playbackRate，
    // 并挂 ratechange / play 守护，防止播放器把它改回 1 倍。
    const isTwoSpeedText = (el) => {
      if (!el) return false;
      const t = (el.textContent || "").replace(/\s+/g, "").toLowerCase();
      if (!t) return false;
      return /^2(\.0)?\s*(x|×|倍速?|倍)?$/.test(t) || t === "2倍速" || t === "2.0倍速";
    };
    const selectSpeedInPlayer = (doc, mediaEl, rate) => {
      if (!doc) return "";
      const click = (el) => {
        try { el == null ? void 0 : el.click(); } catch (e) {}
      };
      const pick = (items) => items.find((o) => isTwoSpeedText(o)) || items.find((o) => {
        const v = o.getAttribute && o.getAttribute("data-value");
        return v !== null && v !== void 0 && Number(v) === rate;
      });
      // 1) 阿里云播放器 Aliplayer（超星部分课程在用）
      const ali = doc.querySelector(".prism-speed-selector");
      if (ali) {
        click(ali);
        const opt = pick(Array.from(doc.querySelectorAll(".prism-speed-option")));
        if (opt) {
          click(opt);
          return "Aliplayer 倍速菜单";
        }
      }
      // 2) 通用：class / 文案长得像倍速控件的按钮，点开后在弹出项里找 2 倍
      const looksLikeSpeedToggle = (el) => {
        if (!el || el === mediaEl) return false;
        if (mediaEl && el.contains && el.contains(mediaEl)) return false;
        const cls = (el.className || "").toString().toLowerCase();
        if (/speed|rate/.test(cls)) return true;
        const txt = (el.textContent || "").trim();
        if (txt && txt.length < 12 && /倍速|速度|播放速度/.test(txt)) return true;
        if (/^[0-9](\.[0-9])?\s*[xX×倍]?$/.test(txt)) return true;
        return false;
      };
      const toggles = Array.from(doc.querySelectorAll(
        '[class*="speed"],[class*="Speed"],[class*="rate"],[class*="Rate"]'
      )).filter(looksLikeSpeedToggle);
      for (const toggle of toggles) {
        click(toggle);
        const items = Array.from(doc.querySelectorAll(
          'li[class*="speed"],li[class*="Speed"],[class*="speed"] li,[class*="Speed"] li,' +
          'div[class*="speed"] > div,div[class*="Speed"] > div,.prism-speed-option,[role="option"]'
        ));
        const opt = pick(items);
        if (opt) {
          click(opt);
          return "播放器倍速菜单";
        }
      }
      return "";
    };
    const ensurePlaybackRate = (mediaEl, rate) => {
      if (!mediaEl) return;
      try { mediaEl.playbackRate = rate; } catch (e) {}
      if (mediaEl.__autoSpeedGuard) return;
      mediaEl.__autoSpeedGuard = true;
      const reassert = () => {
        if (Math.abs((mediaEl.playbackRate || 1) - rate) > 0.01) {
          try { mediaEl.playbackRate = rate; } catch (e) {}
        }
      };
      mediaEl.addEventListener("ratechange", reassert);
      mediaEl.addEventListener("play", reassert);
    };
    const ensureVideoSpeed = (mediaEl, doc, mediaType) => {
      if (mediaType !== "video" || !mediaEl) return;
      const setting = configStore.otherParams.params.find((param) => param.name === "视频自动二倍速");
      if (setting && setting.value === false) return;
      const rate = 2;
      const doc2 = doc || mediaEl.ownerDocument;
      let via = "";
      try { via = selectSpeedInPlayer(doc2, mediaEl, rate); } catch (e) {}
      if (via) {
        if (!mediaEl.__speedSet) {
          mediaEl.__speedSet = true;
          logStore.addLog("已在播放器内选择 2 倍速（" + via + "）", "success");
        }
        // 确认播放器真的把底层 video 调到 2 倍；没生效再补一次直接设置
        setTimeout(() => {
          if (mediaEl && Math.abs((mediaEl.playbackRate || 1) - rate) > 0.01)
            ensurePlaybackRate(mediaEl, rate);
        }, 1200);
      } else {
        ensurePlaybackRate(mediaEl, rate);
        if (!mediaEl.__speedSet) {
          mediaEl.__speedSet = true;
          logStore.addLog("播放器内未找到倍速菜单，已直接设置为 2 倍速并持续守护", "warning");
        }
      }
    };
    const processMedia = async (mediaType, iframe, iframeDocument, context) => {
      return new Promise((resolve, reject) => {
        logStore.addLog(`发现一个${mediaType}，正在解析`, "warning");
        logStore.addLog(`正在尝试播放${mediaType}，请稍等5s`, "primary");
        let isExecuted = false;
        let settled = false;
        let mediaElement = null;
        let quiz;
        let resuming = false;
        const cleanup = () => {
          clearInterval(intervalId2);
          quiz == null ? void 0 : quiz.dispose();
          mediaElement == null ? void 0 : mediaElement.removeEventListener("pause", resume);
          mediaElement == null ? void 0 : mediaElement.removeEventListener("ended", ended);
          context.signal.removeEventListener("abort", finish);
        };
        const finish = () => {
          if (settled)
            return;
          settled = true;
          cleanup();
          mediaElement == null ? void 0 : mediaElement.pause();
          resolve();
        };
        const fail = (error) => {
          if (settled)
            return;
          settled = true;
          cleanup();
          reject(error);
        };
        const resume = async () => {
          if (settled || resuming || (quiz == null ? void 0 : quiz.hasActiveQuiz()))
            return;
          resuming = true;
          try {
            await sleep(configStore.otherParams.params[0].value);
            if (settled)
              return;
            if (!context.isCurrent())
              return finish();
            if (isFinishedTask(iframe))
              return finish();
            if ((quiz == null ? void 0 : quiz.hasActiveQuiz()) || (mediaElement == null ? void 0 : mediaElement.ended))
              return;
            await (mediaElement == null ? void 0 : mediaElement.play());
            ensureVideoSpeed(mediaElement, iframeDocument, mediaType);
          } catch (error) {
            fail(error);
          } finally {
            resuming = false;
          }
        };
        // 同一 iframe 内连播/切源时，找下一个视频继续自动播放
        const pickNextVideo = () => {
          if (!mediaElement)
            return null;
          const cur = mediaElement.__initialSrc || mediaElement.currentSrc || mediaElement.src || "";
          const vids = Array.from(iframeDocument.documentElement.querySelectorAll("video"));
          for (const v of vids) {
            const s = v.currentSrc || v.src || "";
            if (!s || v.ended)
              continue;
            if (v !== mediaElement)
              return v;
            if (s !== cur)
              return v;
          }
          return null;
        };
        const continueWithNextVideo = (next) => {
          try {
            mediaElement.removeEventListener("pause", resume);
            mediaElement.removeEventListener("ended", ended);
            mediaElement = next;
            mediaElement.muted = true;
            mediaElement.addEventListener("pause", resume);
            mediaElement.addEventListener("ended", ended);
            ensureVideoSpeed(mediaElement, iframeDocument, mediaType);
            void mediaElement.play();
            if (context.isCurrent())
              logStore.addLog("检测到下一个视频，已自动继续播放", "primary");
          } catch (error) {
            fail(error);
          }
        };
        const ended = () => {
          if (quiz == null ? void 0 : quiz.hasActiveQuiz())
            return;
          if (!isFinishedTask(iframe) && mediaElement && !mediaElement.__waitingNextVideo) {
            mediaElement.__waitingNextVideo = true;
            const next = pickNextVideo();
            if (next) {
              continueWithNextVideo(next);
              return;
            }
            let tries = 0;
            const nextTimer = setInterval(() => {
              if (settled) {
                clearInterval(nextTimer);
                return;
              }
              if (!context.isCurrent() || isFinishedTask(iframe)) {
                clearInterval(nextTimer);
                finish();
                return;
              }
              const n = pickNextVideo();
              if (n) {
                clearInterval(nextTimer);
                continueWithNextVideo(n);
                return;
              }
              if (++tries >= 3) {
                clearInterval(nextTimer);
                logStore.addLog(`${mediaType}已播放完成`, "success");
                finish();
              }
            }, 1e3);
            return;
          }
          if (context.isCurrent())
            logStore.addLog(`${mediaType}已播放完成`, "success");
          finish();
        };
        const intervalId2 = setInterval(async () => {
          if (settled)
            return;
          if (!context.isCurrent())
            return finish();
          if (!isExecuted)
            mediaElement = iframeDocument.documentElement.querySelector(mediaType);
          if (isFinishedTask(iframe)) {
            logStore.addLog(`${mediaType}任务点已完成，跳过`, "success");
            return finish();
          }
          if (mediaElement && !isExecuted) {
            isExecuted = true;
            try {
              mediaElement.pause();
              mediaElement.muted = true;
              mediaElement.__initialSrc = mediaElement.currentSrc || mediaElement.src || "";
              if (mediaType === "video") {
                quiz = watchVideoQuiz({
                  document: iframeDocument,
                  signal: context.signal,
                  isCurrent: () => !settled && context.isCurrent() && !isFinishedTask(iframe),
                  isEnabled: () => {
                    var _a;
                    return ((_a = configStore.platformParams.cx.parts[0].params.find((param) => param.name === VIDEO_QUIZ_SETTING)) == null ? void 0 : _a.value) !== false;
                  },
                  delayMs: () => Number(configStore.otherParams.params[0].value) * 1e3,
                  search: (question, searchContext) => getAnswer(question, { ...searchContext, skipDelay: true }),
                  similarityThreshold: () => {
                    var _a;
                    return Number(((_a = configStore.otherParams.params.find((param) => param.name.includes("相似"))) == null ? void 0 : _a.value) ?? 85);
                  },
                  publishQuestion: (question) => {
                    configStore.menuIndex = ANSWER_TAB_NAME2;
                    const row = vue.reactive(question);
                    questionStore.addQuestion(row);
                    return row;
                  },
                  onRelease: () => {
                    if (mediaElement == null ? void 0 : mediaElement.ended)
                      ended();
                    else if (mediaElement == null ? void 0 : mediaElement.paused)
                      void resume();
                  },
                  log: (message, type) => logStore.addLog(message, type)
                });
              }
              if (!(quiz == null ? void 0 : quiz.hasActiveQuiz()))
                await mediaElement.play();
              ensureVideoSpeed(mediaElement, iframeDocument, mediaType);
              if (settled)
                return;
              if (!context.isCurrent())
                return finish();
              if (isFinishedTask(iframe))
                return finish();
              if (!(quiz == null ? void 0 : quiz.hasActiveQuiz()))
                logStore.addLog("播放成功", "success");
              mediaElement.addEventListener("pause", resume);
              mediaElement.addEventListener("ended", ended);
              if (mediaElement.ended)
                ended();
            } catch (error) {
              fail(error);
            }
          }
        }, 2500);
        context.signal.addEventListener("abort", finish, { once: true });
        if (!context.isCurrent())
          finish();
      });
    };
    const processWork = async (iframe, iframeDocument, iframeWindow, context) => {
      if (!context.isCurrent())
        return;
      configStore.menuIndex = ANSWER_TAB_NAME2;
      logStore.addLog("发现一个作业，正在解析", "warning");
      if (iframeDocument.documentElement.innerText.includes("已完成") || iframeDocument.documentElement.innerText.includes("待批阅")) {
        logStore.addLog("作业已经完成，跳过", "success");
        return;
      }
      decrypt(iframeDocument);
      logStore.addLog(`题目列表获取成功`, "primary");
      const correctRate = await new ChaoxingQuizPage("zj", iframe).init(context.isCurrent);
      if (!context.isCurrent())
        return;
      iframeWindow.alert = () => {
      };
      if (configStore.platformParams.cx.parts[0].params[0].value) {
        logStore.addLog("自动提交已开启，尝试提交", "primary");
        if (correctRate < Number(configStore.otherParams.params[1].value)) {
          logStore.addLog(`正确率小于${configStore.otherParams.params[1].value}%，暂存`, "danger");
          await iframeWindow.noSubmit();
        } else {
          logStore.addLog(`正确率大于${configStore.otherParams.params[1].value}%，提交`, "success");
          await iframeWindow.btnBlueSubmit();
          if (!context.isCurrent())
            return;
          await sleep(configStore.otherParams.params[0].value / 2);
          if (!context.isCurrent())
            return;
          await iframeWindow.submitCheckTimes();
          if (!context.isCurrent())
            return;
          logStore.addLog("提交成功", "success");
        }
      } else {
        logStore.addLog("未开启自动提交，暂存", "primary");
        await iframeWindow.noSubmit();
      }
      if (context.isCurrent())
        logStore.addLog("作业已完成", "success");
    };
    const processPpt = async (iframeWindow, context) => {
      logStore.addLog("发现一个文档，正在解析", "warning");
      const document2 = iframeWindow.document;
      const viewerFrame = document2.querySelector("#panView");
      const scrollViewer = () => {
        var _a, _b, _c;
        const viewerDocument = (viewerFrame == null ? void 0 : viewerFrame.contentDocument) || document2;
        const viewerWindow = (viewerFrame == null ? void 0 : viewerFrame.contentDocument) ? viewerFrame.contentWindow : iframeWindow;
        const top = Math.max(
          ((_a = viewerDocument.body) == null ? void 0 : _a.scrollHeight) || 0,
          ((_b = viewerDocument.documentElement) == null ? void 0 : _b.scrollHeight) || 0,
          ((_c = viewerDocument.scrollingElement) == null ? void 0 : _c.scrollHeight) || 0
        );
        viewerWindow == null ? void 0 : viewerWindow.scrollTo({ top, behavior: "smooth" });
      };
      scrollViewer();
      const configuredInterval = Number(configStore.otherParams.params[0].value);
      await sleep(Math.max(
        PDF_COMPLETION_WAIT_SECONDS,
        Number.isFinite(configuredInterval) ? configuredInterval : 0
      ));
      if (!context.isCurrent())
        return;
      scrollViewer();
      logStore.addLog("阅读完成", "success");
    };
    const processBook = async (iframeWindow) => {
      logStore.addLog("发现一个电子书，正在解析", "warning");
      _unsafeWindow.top.onchangepage(iframeWindow.getFrameAttr("end"));
      logStore.addLog("阅读完成", "success");
      return Promise.resolve();
    };
    const runIframeDocumentTask = (iframeDocument, task) => {
      const processed = processedIframeDocuments;
      const running = runningIframeDocumentTasks;
      if (processed.has(iframeDocument))
        return Promise.resolve();
      const runningTask = running.get(iframeDocument);
      if (runningTask)
        return runningTask;
      const taskPromise = Promise.resolve().then(task).then(() => {
        processed.add(iframeDocument);
      }).finally(() => {
        running.delete(iframeDocument);
      });
      running.set(iframeDocument, taskPromise);
      return taskPromise;
    };
    const waitIframeLoad = async (iframe, context) => {
      return new Promise((resolve) => {
        const finish = () => {
          clearInterval(intervalId2);
          context.signal.removeEventListener("abort", finish);
          resolve();
        };
        const check = () => {
          var _a;
          if (!context.isCurrent() || !iframe.isConnected || ((_a = iframe.contentDocument) == null ? void 0 : _a.readyState) === "complete")
            finish();
        };
        const intervalId2 = setInterval(check, 500);
        context.signal.addEventListener("abort", finish, { once: true });
        check();
      });
    };
    const processIframeBody = async (iframe, iframeSrc, iframeDocument, iframeWindow, context) => {
      var _a, _b;
      if (!context.isCurrent())
        return;
      if (iframeSrc.includes("javascript:"))
        return Promise.resolve();
      if (isFinishedTask(iframe)) {
        configStore.menuIndex = (typeof ysIsWorkFrameUrl === "function" ? ysIsWorkFrameUrl(iframeSrc) : iframeSrc.includes("api/work")) ? ANSWER_TAB_NAME2 : HOME_TAB_NAME;
        if (iframeSrc.includes("video") || iframeSrc.includes("audio")) {
          (_a = iframeDocument.documentElement.querySelector("video, audio")) == null ? void 0 : _a.pause();
        }
        try {
          if (typeof ysScanEnabled === "function" && ysScanEnabled() && typeof ysScanParseDoc === "function" && iframeDocument && iframeDocument.querySelector && iframeDocument.querySelector(".questionLi, .TiMu")) {
            if (typeof decrypt === "function") decrypt(iframeDocument);
            const __doneFound = ysScanParseDoc(iframeDocument, { chapter: ysScanCurrentChapterName(), source: iframeSrc });
            if (__doneFound.length) {
              const __doneRes = ysScanCollect(__doneFound, { chapter: ysScanCurrentChapterName(), source: iframeSrc });
              if (__doneRes && (__doneRes.added || __doneRes.updated)) logStore.addLog("已做过的题目收集 " + (__doneRes.added + __doneRes.updated) + " 题（含正确答案）", "success");
            }
          }
        } catch (e) {}
        logStore.addLog("发现一个已完成任务点", "success");
      } else {
        if (typeof ysIsWorkFrameUrl === "function" ? ysIsWorkFrameUrl(iframeSrc) : iframeSrc.includes("api/work")) {
          if (ysScanOnly(configStore)) {
            // 题目可能异步渲染：立即解析一次，延迟 1.2s 再补一次（isCurrent 保护，切章后不误收）
            const __scanChapter = ysScanCurrentChapterName();
            const __doCollect = () => {
              try {
                // 关键：学习通字体加密（font-cxsecret）会把题干渲染成异形字，
                // 必须先解密 DOM 再读取，否则导出题库全是乱码。decrypt 幂等（解密后移除 class）。
                if (typeof decrypt === "function") decrypt(iframeDocument);
                const found = ysScanParseDoc(iframeDocument, { chapter: __scanChapter, source: iframeSrc });
                const r = ysScanCollect(found, { chapter: __scanChapter, source: iframeSrc });
                if (r && r.added) logStore.addLog("扫题模式：本作业收集 " + r.added + " 题", "success");
              } catch (e) {}
            };
            __doCollect();
            setTimeout(() => { try { if (context.isCurrent()) __doCollect(); } catch (e) {} }, 1200);
            return Promise.resolve();
          }
          if (ysShouldSkipAnswer(configStore))
            return Promise.resolve();
          return processWork(iframe, iframeDocument, iframeWindow, context);
        }
        if (ysShouldSkipAnswer(configStore)) {
          // 必须按 URL 判断，绝不能因为「页面里还没有 video 元素」就跳过：
          // 视频 iframe 刚进来时 <video> 尚未渲染，跳过会被当成任务点已完成，导致一直跳下一章节。
          if (!(iframeSrc.includes("video") || iframeSrc.includes("audio")))
            return Promise.resolve();
        }
        if (ysAnswerOnly(configStore)) {
          logStore.addLog("仅答题模式：跳过视频任务点，直达题目", "primary");
          // 视频/音频任务点：跳过并切到本节下一任务点（测试），带 1-2 秒延迟
          if ((iframeSrc.includes("video") || iframeSrc.includes("audio")) && typeof ysSkipVideoTask === "function") {
            ysSkipVideoTask((m, t) => logStore.addLog(m, t));
            return Promise.resolve();
          }
        } else {
          const ansJobIcon = (_b = iframe.parentElement) == null ? void 0 : _b.querySelector(".ans-job-icon");
          if (ansJobIcon) {
            configStore.menuIndex = HOME_TAB_NAME;
            // 扫题模式跳过视频（不浪费时间播完）——推进靠 ysScanStepNextSection 点目录小节，
            // 每步有 1-2 秒随机延迟，不会过快也不是靠视频驱动，测试小节不会被漏。
            if (ysScanOnly(configStore)) {
              logStore.addLog("扫题模式：跳过视频，准备进入下一节收集", "primary");
              return Promise.resolve();
            }
            if (iframeSrc.includes("video")) {
              return processMedia("video", iframe, iframeDocument, context);
            } else if (iframeSrc.includes("audio")) {
              return processMedia("audio", iframe, iframeDocument, context);
            } else if (["ppt", "doc", "pptx", "docx", "pdf"].some((type) => iframeSrc.includes("modules/" + type))) {
              return processPpt(iframeWindow, context);
            } else if (["innerbook"].some((type) => iframeSrc.includes("modules/" + type))) {
              return processBook(iframeWindow);
            }
          }
        }
      }
      return Promise.resolve();
    };
    const processIframe = async (iframe, context) => {
      if (iframe.src.includes("javascript:"))
        return Promise.resolve();
      if (!iframe.contentDocument || !iframe.contentWindow)
        return Promise.resolve();
      await waitIframeLoad(iframe, context);
      if (!context.isCurrent() || !iframe.isConnected)
        return;
      const iframeSrc = iframe.src;
      const iframeDocument = iframe.contentDocument;
      const iframeWindow = iframe.contentWindow;
      if (!iframeDocument || !iframeWindow)
        return Promise.resolve();
      const iframeContext = {
        signal: context.signal,
        isCurrent: () => context.isCurrent() && iframe.isConnected && iframe.contentDocument === iframeDocument && iframe.src === iframeSrc
      };
      return runIframeDocumentTask(iframeDocument, () => processIframeBody(
        iframe,
        iframeSrc,
        iframeDocument,
        iframeWindow,
        iframeContext
      ));
    };
    init();
    processIframeTask();
    const intervalId = setInterval(() => { try { ysDismissChapterDialogs(); } catch (e) {} processIframeTask(); }, 500);
    const observer = new MutationObserver(() => processIframeTask());
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    vue.onBeforeUnmount(() => {
      var _a;
      disposed = true;
      clearInterval(intervalId);
      observer.disconnect();
      (_a = currentPage == null ? void 0 : currentPage.iframe) == null ? void 0 : _a.removeEventListener("load", onRootIframeLoad);
      chapterController.abort();
    });
  };
  const useChaoxingWork = async () => {
    const logStore = useLogStore();
    const configStore = useConfigStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    if (typeof ysWorkPageLooksLikeResult === "function" && ysWorkPageLooksLikeResult(document)) {
      if (typeof useWorkResultLogic === "function") useWorkResultLogic();
      return;
    }
    if (ysScanOnly(configStore)) {
      logStore.addLog("扫题模式：正在收集本页作业题目（不填答、不提交）", "primary");
      try { ysScanCurrentPage().then((n) => logStore.addLog("扫题模式：本页收集 " + n + " 题", "success")); } catch (e) {}
      return;
    }
    if (ysShouldSkipAnswer(configStore)) {
      logStore.addLog("当前为非答题模式，跳过作业答题", "primary");
      return;
    }
    logStore.addLog(`进入新版作业页面，开始准备答题`, "primary");
    logStore.addLog(`正在解析题目, 请等待5s`, "warning");
    const workCorrectRate = await new ChaoxingQuizPage("zy").init();
    // 单作业页重做流程：已处于自动重做中（attempts > 0）时，填完自动提交回到结果页
    try {
      const __workKey = "work_" + ((String(location.href).match(/[?&](?:workId|jobid)=(\d+)/) || [])[1] || "");
      if (typeof ysWrongShouldAutoSubmitWork === "function" && ysWrongShouldAutoSubmitWork(__workKey)) {
        const __rate = Number(workCorrectRate) || 0;
        const __need = Number(configStore.otherParams.params[1].value) || 85;
        if (__rate >= __need) {
          logStore.addLog("单作业页重做：填答完成，正在自动提交", "primary");
          try { if (typeof _unsafeWindow.btnBlueSubmit === "function") _unsafeWindow.btnBlueSubmit(); } catch (e) {}
          await sleep((Number(configStore.otherParams.params[0].value) || 1) / 2);
          try { if (typeof _unsafeWindow.submitCheckTimes === "function") _unsafeWindow.submitCheckTimes(); } catch (e) {}
          logStore.addLog("单作业页重做：已提交，等待结果页", "success");
        } else {
          logStore.addLog("单作业页重做：仅作答 " + __rate.toFixed(0) + "%（低于 " + __need + "%），未自动提交", "warning");
        }
      }
    } catch (e) {}
  };
  const NEXT_STEP_TEXT = "下一步";
  const isVisibleElement = (element) => {
    const style2 = window.getComputedStyle(element);
    return style2.display !== "none" && style2.visibility !== "hidden" && style2.opacity !== "0" && element.getClientRects().length > 0;
  };
  const clickNextStepButton = () => {
    const examDocument = _unsafeWindow.document || document;
    const buttons = Array.from(examDocument.querySelectorAll(".nextDiv a"));
    const nextStepButton = buttons.find((button) => {
      var _a, _b;
      return isVisibleElement(button) && (((_a = button.getAttribute("onclick")) == null ? void 0 : _a.includes("topreview")) || ((_b = button.textContent) == null ? void 0 : _b.trim()) === NEXT_STEP_TEXT);
    });
    if (!nextStepButton)
      return false;
    nextStepButton.click();
    return true;
  };
  const useChaoxingExam = async () => {
  if (/\/exam-ans\/|\/stuExamWeb\.html|\/exam\/|mooc2\/exam/.test(String(location.href || ""))) { try { useLogStore().addLog("考试栏目禁止自动作答，题库与思考结果功能不受限制", "warning"); } catch (e) {} return; }
    const logStore = useLogStore();
    const configStore = useConfigStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    if (ysScanOnly(configStore)) {
      logStore.addLog("扫题模式：正在收集本页考试题目（不填答、不提交）", "primary");
      try { ysScanCurrentPage().then((n) => logStore.addLog("扫题模式：本页收集 " + n + " 题", "success")); } catch (e) {}
      // 扫题模式 + 开启自动切换：收集完当前题后切到下一题，继续扫完整场考试
      if (true) {
        try {
          await sleep(Number(configStore.otherParams.params[0].value) || 1);
          if (typeof clickNextStepButton === "function" && clickNextStepButton()) {
            logStore.addLog("扫题模式：已到最后一题，正在交卷预览", "success");
            return;
          }
          if (typeof _unsafeWindow !== "undefined" && typeof _unsafeWindow.getTheNextQuestion === "function") {
            logStore.addLog("扫题模式：自动切换到下一题继续扫描", "success");
            _unsafeWindow.getTheNextQuestion(1);
          }
        } catch (e) {}
      }
      return;
    }
    if (ysShouldSkipAnswer(configStore)) {
      logStore.addLog("当前为非答题模式，跳过考试答题", "primary");
      return;
    }
    logStore.addLog("进入新版考试页面，开始准备答题", "primary");
    logStore.addLog("正在解析题目，请稍等", "warning");
    await new ChaoxingQuizPage("ks").init();
    if (true) {
      logStore.addLog("自动切换已开启，正在前往下一题", "success");
      await sleep(configStore.otherParams.params[0].value);
      if (clickNextStepButton()) {
        logStore.addLog("已经到最后一题，正在点击下一步", "success");
        return;
      }
      _unsafeWindow.getTheNextQuestion(1);
    }
  };
  class ZhihuishuQuizPage extends QuizPageBase {
    constructor() {
      super();
      __publicField(this, "init", async () => {
        var _a, _b, _c, _d;
        this.questions = [];
        // === 字体加密还原：必须在解析前执行，否则题干是异形字 ===
        try { if (typeof decrypt === "function" && this._document) decrypt(this._document); } catch (e) {}
        this.parseHtml();
        // 若仍有残留加密元素（异步渲染导致首解不完整），短暂等待后二次解密并重新解析
        try {
          if (this._document && this._document.querySelector && this._document.querySelector(".font-cxsecret")) {
            await new Promise((r) => setTimeout(r, 350));
            if (typeof decrypt === "function") decrypt(this._document);
            this.questions = [];
            this.parseHtml();
          }
        } catch (e) {}
        try { ysScanCollect(this.questions, { chapter: ysScanCurrentChapterName() }); } catch (e) {}
        if (this.questions.length) {
          const configStore = useConfigStore();
          this.addLog(`成功解析到${this.questions.length}个题目`, "primary");
          const concurrent = true;
          const rows = this.questions.map((parsedQuestion) => {
            const question = vue.reactive({ ...parsedQuestion, answerStatus: "searching" });
            this.addQuestion(question);
            return question;
          });
          let answerDataList;
          if (concurrent) {
            this.addLog(ysBankEnabled(configStore) ? `开始并发匹配全部 ${rows.length} 道题（读取本地思考结果库，不联网）` : `开始并发处理全部 ${rows.length} 道题`, "primary");
            answerDataList = await Promise.all(rows.map((question) => getAnswer(question, { skipDelay: true })));
          } else {
            answerDataList = [];
            for (const question of rows)
              answerDataList.push(await getAnswer(question));
          }
          const interval = Number(configStore.otherParams.params[0].value) || 0;
          const bankMode = ysBankEnabled(configStore);
          const thinkBase = bankMode ? ysCooldownSeconds(configStore, 3) : 0;
          const thinkJitter = false;
          for (const [index, question] of rows.entries()) {
            if (!isCurrent())
              return 0;
            // 同上：文稿模式逐题思考后再答，首题也等待
            let waitSeconds = 0;
            if (bankMode) {
              waitSeconds = ysThinkSeconds(thinkBase, thinkJitter);
              if (waitSeconds > 0)
                this.addLog(`第${index + 1}题：思考 ${waitSeconds} 秒后作答`, "primary");
            } else if (index > 0 && interval > 0) {
              waitSeconds = interval;
            }
            if (waitSeconds > 0)
              await sleep(waitSeconds);
            if (!isCurrent())
              return 0;
            const answerData = answerDataList[index];
            const values = getAnswerValues(answerData, question);
            if (values == null ? void 0 : values.length) {
              question.answer = values;
              question.answerStatus = "success";
              this.fillQuestion(question);
              this.addLog(`第${index + 1}道题搜索成功`, "success");
              this.addLog(`剩余次数:${String(((_a = answerData.meta) == null ? void 0 : _a.credit_remaining) ?? "未知")}`, "primary");
            } else {
              this.addLog(`第${index + 1}道题搜索失败，<a class="log-action-link" href="#" data-log-action="show-answer-tab">点击查看原因</a>`, "danger");
              question.answerStatus = "error";
              question.answer = [((_b = answerData.error) == null ? void 0 : _b.message) || "未查询到答案"];
            }
            await ((_d = (_c = this._document) == null ? void 0 : _c.querySelectorAll(".switch-btn-box > button")[1]) == null ? void 0 : _d.click());
          }
        } else
          this.addLog("未解析到题目，请刷新重试或进入答题页面", "danger");
      });
      __publicField(this, "parseHtml", () => {
        if (!this._document)
          return [];
        const questionElements = this._document.querySelectorAll(".examPaper_subject");
        this.addQuestions(questionElements);
      });
      __publicField(this, "fillQuestion", (question) => {
        if (!this._window)
          return;
        if (question.type === "单选题" || question.type === "多选题") {
          question.answer.forEach((answer) => {
            const optionElement = this.findMatchedOption(question.options, String(answer));
            if (optionElement)
              this.clickOptionIfNeeded(optionElement);
          });
        } else if (question.type === "判断题") {
          let answer = "true";
          if (String(question.answer[0]).match(/(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/)) {
            answer = "true";
          } else if (String(question.answer[0]).match(/(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/)) {
            answer = "false";
          }
          for (const key in question.options) {
            if (this.normalizeJudgementText(key) === answer) {
              this.clickOptionIfNeeded(question.options[key]);
            }
          }
        } else if (question.type === "填空题" || question.type === "简答题") {
          this.fillTextQuestion(question);
        } else
          ;
      });
    }
    extractOptions(optionElements, optionSelector) {
      const optionsObject = {};
      const optionTexts = [];
      optionElements.forEach((optionElement) => {
        var _a;
        const optionTextContent = this.removeHtml(((_a = optionElement.querySelector(optionSelector)) == null ? void 0 : _a.innerHTML) || "");
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
    addQuestions(questionElements) {
      questionElements.forEach((questionElement) => {
        var _a, _b;
        const titleElement = questionElement == null ? void 0 : questionElement.querySelector(".subject_describe div,.smallStem_describe p");
        const shadowDom = (_b = (_a = titleElement == null ? void 0 : titleElement.__Ivue__) == null ? void 0 : _a._data) == null ? void 0 : _b.shadowDom;
        const questionTitle = (shadowDom == null ? void 0 : shadowDom.textContent) || (titleElement == null ? void 0 : titleElement.textContent) || "";
        let searchStem = "";
        if (shadowDom && typeof shadowDom === "object" && "nodeType" in shadowDom) {
          searchStem = extractRawTextFromElement(shadowDom);
        } else if (typeof shadowDom === "string") {
          searchStem = extractRawTextFromHtml(shadowDom, this._document);
        } else if (typeof (shadowDom == null ? void 0 : shadowDom.innerHTML) === "string") {
          searchStem = extractRawTextFromHtml(shadowDom.innerHTML, this._document);
        }
        const optionElements = questionElement == null ? void 0 : questionElement.querySelectorAll(".label");
        const [optionsObject, optionTexts] = this.extractOptions(optionElements, ".node_detail");
        const questionKind = this.inferQuestionTypeByStructure(questionElement, Array.from(optionElements), optionTexts);
        let searchOptions = Array.from(optionElements).map((optionElement) => stripOptionLabel(extractRawTextFromElement(optionElement.querySelector(".node_detail"))));
        if (questionKind === "3") {
          searchOptions = Array.from(optionElements).map((optionElement, index) => extractJudgementToken(optionElement, searchOptions[index] || optionTexts[index]) || searchOptions[index]);
        }
        const questionType = this.mapQuestionType(questionKind);
        this.questions.push({
          element: questionElement,
          type: questionType,
          title: questionTitle,
          optionsText: optionTexts,
          options: optionsObject,
          searchText: { stem: searchStem, options: searchOptions },
          answer: [],
          workType: "zhs",
          refer: this._window.location.href
        });
      });
    }
    mapQuestionType(type) {
      const typeMap = {
        "0": "单选题",
        "1": "多选题",
        "2": "填空题",
        "3": "判断题",
        "4": "简答题",
        "8": "其他"
      };
      return typeMap[type] || "其他";
    }
    clickOptionIfNeeded(optionElement) {
      const input = optionElement.querySelector("input");
      const className = optionElement.getAttribute("class") || "";
      if (input == null ? void 0 : input.checked)
        return;
      if (optionElement.getAttribute("aria-checked") === "true")
        return;
      if (/\b(active|checked|selected|is-checked)\b/.test(className))
        return;
      if (optionElement.querySelector(".active, .checked, .selected, .is-checked"))
        return;
      optionElement.click();
    }
    fillTextQuestion(question) {
      const fields = [
        ...Array.from(question.element.querySelectorAll("input")),
        ...Array.from(question.element.querySelectorAll("textarea")),
        ...Array.from(question.element.querySelectorAll('[contenteditable="true"]'))
      ].filter((field) => {
        if (field instanceof HTMLInputElement) {
          const type = (field.getAttribute("type") || "text").toLowerCase();
          return ["", "text", "search", "number", "tel", "url", "email"].includes(type) && !field.disabled && !field.hidden;
        }
        return true;
      });
      fields.forEach((field, index) => {
        const answer = String(question.answer[index] ?? question.answer[0] ?? "");
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.value = String(answer);
          field.dispatchEvent(new Event("input", { bubbles: true }));
          field.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
        field.textContent = answer;
        field.dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
  }
  const hookError = () => {
    console.log("hookError");
    const oldset = _unsafeWindow.setInterval;
    const oldout = _unsafeWindow.setTimeout;
    _unsafeWindow.setInterval = function(...args) {
      const err = new Error();
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldset.call(this, ...args);
    };
    _unsafeWindow.setTimeout = function(...args) {
      const err = new Error();
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldout.call(this, ...args);
    };
  };
  class XMLHttpRequestInterceptor {
    constructor(urlList, callback) {
      __publicField(this, "xhr");
      __publicField(this, "originalOpen");
      __publicField(this, "originalSend");
      __publicField(this, "callback");
      this.xhr = new XMLHttpRequest();
      this.originalOpen = this.xhr.open;
      this.originalSend = this.xhr.send;
      this.callback = callback;
      this.intercept(urlList);
    }
    intercept(urlList) {
      const self = this;
      XMLHttpRequest.prototype.open = function(method, url2) {
        self.originalOpen.apply(this, [method, url2]);
        const shouldIntercept = urlList.some((urlItem) => url2.includes(urlItem));
        if (shouldIntercept) {
          self.callback(this.responseText);
        }
      };
    }
  }
  const useZhihuishuAnswer = async () => {
  if (/\/exam-ans\/|\/stuExamWeb\.html|\/exam\/|mooc2\/exam/.test(String(location.href || ""))) { try { useLogStore().addLog("考试栏目禁止自动作答，题库与思考结果功能不受限制", "warning"); } catch (e) {} return; }
    hookError();
    const logStore = useLogStore();
    const configStore = useConfigStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    if (ysScanOnly(configStore)) {
      logStore.addLog("扫题模式：正在收集本页题目（不填答、不提交）", "primary");
      try { ysScanCurrentPage().then((n) => logStore.addLog("扫题模式：本页收集 " + n + " 题", "success")); } catch (e) {}
      return;
    }
    if (ysShouldSkipAnswer(configStore)) {
      logStore.addLog("当前为非答题模式，跳过答题页", "primary");
      return;
    }
    logStore.addLog(`进入答题页面，开始准备答题`, "primary");
    logStore.addLog(`正在解析题目, 请等待5s`, "warning");
    new XMLHttpRequestInterceptor(["gateway/t/v1/answer/hasAnswer"], async () => {
      await sleep(1);
      _unsafeWindow.document.getSelection = function() {
        return {
          removeAllRanges: function() {
          }
        };
      };
      _unsafeWindow.document.onselectstart = true;
      _unsafeWindow.document.oncontextmenu = true;
      _unsafeWindow.document.oncut = true;
      _unsafeWindow.document.oncopy = true;
      _unsafeWindow.document.onpaste = true;
      await new ZhihuishuQuizPage().init();
      return true;
    });
  };
  const hookWebpack = () => {
    let originCall = _unsafeWindow.Function.prototype.call;
    _unsafeWindow.Function.prototype.call = function(...args) {
      var _a, _b;
      const result = originCall.apply(this, args);
      if (((_b = (_a = args[0]) == null ? void 0 : _a.a) == null ? void 0 : _b.version) === "2.5.0") {
        const install = args[1].exports.a.install;
        args[1].exports.a.install = function(...installArgs) {
          installArgs[0].mixin({
            mounted: function() {
              this.$el["__Ivue__"] = this;
            }
          });
          return install.apply(this, installArgs);
        };
        return result;
      }
      return result;
    };
  };

  /* ============================================================
   * 错题本模块 · 结果页全题录入 + 错题自动重做
   *   - 记录结果页的全部题目（含正确题与错题），所有选项照录，正确选项打 ✓ 记号
   *   - 章节页：每章答完先采集（首次覆盖原题库），之后再回到该章节检测到错题时点击「重做」直到满分
   *   - 单作业页：思考结果覆盖本页题目时，结果页采集后直接点击「重做」
   * ============================================================ */
  const YS_WRONG_MAX_REDO = 8;
  const ysWrongLog = (msg, type) => {
    try { useLogStore().addLog("[错题本] " + msg, type || "primary"); } catch (e) {}
  };
  const ysWrongKeyStem = (s) => {
    try { return ysScanNormStem(s || ""); } catch (e) { return String(s || "").replace(/\s+/g, ""); }
  };
  const ysWrongPoolMatch = (pool, q) => {
    const key = ysWrongKeyStem(q && q.stem);
    if (!key) return null;
    return (pool || []).find((p) => p && ysWrongKeyStem(p.stem) === key) || null;
  };
  const ysWrongCourseId = () => {
    try {
      let u = location.href || "";
      try { if (window.top && window.top !== window && window.top.location) u = window.top.location.href || u; } catch (e) {}
      const m = u.match(/[?&](?:courseId|courseid)=(\d+)/);
      return m ? m[1] : "";
    } catch (e) { return ""; }
  };
  const ysWrongState = () => {
    let meta = {};
    try { meta = ysScanReadMeta() || {}; } catch (e) {}
    if (!meta || typeof meta !== "object") meta = {};
    if (!meta.wrongRun || typeof meta.wrongRun !== "object") meta.wrongRun = {};
    const run = meta.wrongRun;
    if (typeof run.active !== "boolean") run.active = false;
    if (!run.courseId) run.courseId = "";
    if (!run.chapters || typeof run.chapters !== "object") run.chapters = {};
    if (!run.work || typeof run.work !== "object") run.work = {};
    return meta;
  };
  const ysWrongMarkChapter = (key, wrongCount) => {
    if (!key) return;
    try {
      const meta = ysWrongState();
      const prev = meta.wrongRun.chapters[key] || {};
      meta.wrongRun.chapters[key] = { collected: true, wrongCount: wrongCount || 0, attempts: prev.attempts || 0, at: Date.now() };
      meta.wrongRun.active = true;
      if (!meta.wrongRun.courseId) meta.wrongRun.courseId = ysWrongCourseId();
      ysScanWriteMeta(meta);
    } catch (e) {}
  };
  const ysWrongAttempts = (kind, key) => {
    try {
      const box = ysWrongState().wrongRun[kind === "work" ? "work" : "chapters"];
      return (box[key] && box[key].attempts) || 0;
    } catch (e) { return 0; }
  };
  const ysWrongBumpAttempt = (kind, key) => {
    try {
      const meta = ysWrongState();
      const box = meta.wrongRun[kind === "work" ? "work" : "chapters"];
      const prev = box[key] || { collected: true, wrongCount: 0, attempts: 0 };
      prev.attempts = (prev.attempts || 0) + 1;
      box[key] = prev;
      ysScanWriteMeta(meta);
      return prev.attempts;
    } catch (e) { return 1; }
  };
  const ysWrongResetAttempt = (kind, key) => {
    try {
      const meta = ysWrongState();
      const box = meta.wrongRun[kind === "work" ? "work" : "chapters"];
      if (box[key] && box[key].attempts) { box[key].attempts = 0; ysScanWriteMeta(meta); }
    } catch (e) {}
  };
  const ysWrongRunMarkFinished = () => {
    try {
      const meta = ysWrongState();
      if (meta.wrongRun.active) {
        meta.wrongRun.active = false;
        meta.wrongRun.finishedAt = Date.now();
        ysScanWriteMeta(meta);
      }
    } catch (e) {}
  };
  const ysWrongShouldAutoSubmitWork = (key) => {
    try {
      const st = ysWrongState().wrongRun.work[key];
      return !!(st && st.attempts > 0);
    } catch (e) { return false; }
  };
  const ysIsWorkFrameUrl = (src) => {
    const s = String(src || "");
    if (s.includes("api/work")) return true;
    return /\/mooc2\/work\/(dowork|view|task)/.test(s);
  };
  const ysWorkPageLooksLikeResult = (doc) => {
    try {
      return !!(doc && doc.querySelector && doc.querySelector(".questionLi") && doc.querySelector(".rightAnswerContent, .marking_dui, .marking_cuo"));
    } catch (e) { return false; }
  };

  // 把一页结果题（正确题 + 错题）全部写入扫题题库；错题使用官方正确答案，选项全部保留
  const ysWrongUpsert = (parsed, opts) => {
    const o = opts || {};
    const meta = ysWrongState();
    const run = meta.wrongRun;
    let pool = [];
    try { pool = ysScanRead() || []; } catch (e) {}
    const incoming = (parsed || []).filter(Boolean).map((q) => ({
      stem: String(q.stem || "").trim(),
      options: (q.options || []).map((x) => String(x)),
      answer: (q.answer || []).map((x) => String(x)),
      correctOptions: ysScanCorrectLetters(q),
      wrong: typeof q.wrong === "boolean" ? q.wrong : undefined,
      type: ysScanTypeLabel(q.type),
      chapter: o.chapter || q.chapter || "",
      source: o.source || q.source || "",
      no: q.no
    })).filter((q) => q.stem);
    const existingMatches = incoming.filter((q) => ysWrongPoolMatch(pool, q));
    const courseId = o.courseId || ysWrongCourseId();
    let overwritten = false;
    if (o.mode === "chapter") {
      const newRun = !run.active || (run.courseId && courseId && run.courseId !== courseId);
      if (!existingMatches.length && newRun) {
        pool = [];
        overwritten = true;
        run.active = true;
        run.courseId = courseId || run.courseId || "";
        run.startedAt = Date.now();
        run.finishedAt = 0;
        run.chapters = {};
        run.work = {};
      }
    }
    let added = 0, updated = 0;
    incoming.forEach((q) => {
      const prev = ysWrongPoolMatch(pool, q);
      if (!prev) {
        pool.push(q);
        added++;
        return;
      }
      let dirty = false;
      if (q.options && q.options.length && (!prev.options || prev.options.length !== q.options.length)) {
        // 结果页给出完整选项，比旧记录更全时以结果页为准
        if (!prev.options || !prev.options.length || q.options.length >= prev.options.length) { prev.options = q.options; dirty = true; }
      }
      if (q.answer && q.answer.length) {
        if ((prev.answer || []).join("|") !== q.answer.join("|")) { prev.answer = q.answer; dirty = true; }
      }
      if (q.correctOptions && q.correctOptions.length) {
        if ((prev.correctOptions || []).join(",") !== q.correctOptions.join(",")) { prev.correctOptions = q.correctOptions; dirty = true; }
      }
      if (typeof q.wrong === "boolean" && prev.wrong !== q.wrong) { prev.wrong = q.wrong; dirty = true; }
      if (q.type && !prev.type) { prev.type = q.type; dirty = true; }
      if (q.chapter && prev.chapter !== q.chapter) { prev.chapter = q.chapter; dirty = true; }
      if (dirty) updated++;
    });
    try { ysScanWrite(pool); ysScanWriteMeta(meta); } catch (e) {}
    return { added, updated, overwritten, pool };
  };

  // 错题本优先作答：训练/重做时命中题库里已有官方正确答案的题目
  const ysWrongPoolAnswer = (question, configStore) => {
    try {
      let pool = [];
      try { pool = ysScanRead() || []; } catch (e) { return null; }
      const withAns = pool.filter((q) => q && q.answer && q.answer.length);
      if (!withAns.length) return null;
      const items = withAns.map((q, i) => ({
        id: q.no || i + 1,
        stem: q.stem,
        options: q.options || [],
        answer: (q.answer || []).join(","),
        type: ysScanTypeLabel(q.type)
      }));
      const threshold = Math.max(50, Number(ysBankSetting(configStore, "答案相似度超过多少选择", 85)) || 82);
      const res = ysBankMatch(question, items);
      if (!res.hit || res.score < threshold) return null;
      let values = [];
      try { values = ysBankValues(res.hit, question) || []; } catch (e) {}
      if (!values.length) values = String(res.hit.answer || "").split(",").map((s) => s.trim()).filter(Boolean);
      if (!values.length) return null;
      const stem = ((question.searchText && question.searchText.stem) || question.title || "").toString();
      const pct = res.score.toFixed(0);
      const label = typeof shortStem === "function" ? shortStem(question) : stem.slice(0, 26);
      try { useLogStore().addLog(`【错题本】${label} → 命中题库第 ${res.hit.id} 题（匹配度 ${pct}%）→ ${values.join(" / ")}`, "success"); } catch (e) {}
      try {
        if (question) {
          question.aiVotes = [{ provider: "错题本", text: values.join(" / "), brief: `#${res.hit.id}·${pct}%`, ok: true, error: "", agree: true }];
          question.aiDiff = false;
          question.aiStage = `错题本命中 #${res.hit.id}`;
        }
      } catch (e) {}
      return { success: true, data: { items: [{ stem, answer: { kind: "single", values } }] }, error: null, meta: { credit_remaining: `错题本·第${res.hit.id}题·${pct}%` } };
    } catch (e) {
      return null;
    }
  };

  const ysWrongBankCoversPage = (parsed, configStore) => {
    let bank = [];
    try { bank = (ysBankState().parsed && ysBankState().parsed.items) || []; } catch (e) {}
    const total = (parsed || []).length;
    if (!bank.length || !total) return { covers: false, hit: 0, total, bankCount: bank.length, threshold: 0 };
    const threshold = Math.max(50, Number(ysBankSetting(configStore, "答案相似度超过多少选择", 85)) || 82);
    let hit = 0;
    parsed.forEach((q) => {
      const question = { title: q.stem, type: q.type, optionsText: q.options || [], searchText: { stem: q.stem, options: q.options || [] } };
      const res = ysBankMatch(question, bank);
      if (res.hit && res.score >= threshold) hit++;
    });
    return { covers: hit === total, hit, total, bankCount: bank.length, threshold };
  };

  const ysWrongClickRedo = (doc) => new Promise((resolve) => {
    try {
      if (!doc) { resolve(false); return; }
      let btn = null;
      try { btn = doc.querySelector("a.redo, .redo, [onclick*='redoWork']"); } catch (e) {}
      if (!btn) {
        try {
          const cands = Array.from(doc.querySelectorAll("a,button,span"));
          btn = cands.find((el) => /^(重做|重新作答)$/.test(String(el.textContent || "").replace(/\s+/g, "").trim())) || null;
        } catch (e) {}
      }
      if (!btn) { resolve(false); return; }
      try { btn.click(); } catch (e) { resolve(false); return; }
      setTimeout(() => {
        let ok = false;
        try {
          const pop = doc.querySelector("#popok");
          if (pop) {
            let visible = true;
            try {
              const wrap = doc.querySelector("#workpop");
              if (wrap && wrap.style && wrap.style.display === "none") visible = false;
            } catch (e) {}
            if (visible) { pop.click(); ok = true; }
          }
        } catch (e) {}
        resolve(ok);
      }, 550);
    } catch (e) { resolve(false); }
  });

  let ysWrongResultBusy = false;
  const ysWrongHandleResultDoc = async (doc, opts) => {
    if (!doc || ysWrongResultBusy) return "busy";
    const o = opts || {};
    let parsed = [];
    try { parsed = ysScanParseDoc(doc, { chapter: o.chapter || "", source: o.source || "" }); } catch (e) { return "error"; }
    if (!parsed.length) return "empty";
    const hasResult = !!(doc.querySelector(".marking_dui, .marking_cuo, .rightAnswerContent, .stuAnswerContent"));
    if (!hasResult || parsed.every((q) => !q.answer || !q.answer.length)) return "no_result";
    const configStore = useConfigStore();
    const wrongs = parsed.filter((q) => q.wrong === true);
    if (o.mode === "work") {
      const cover = ysWrongBankCoversPage(parsed, configStore);
      if (!cover.covers) {
        ysWrongLog("单作业页：思考结果与本页题目未完全匹配（命中 " + cover.hit + "/" + cover.total + "，文稿 " + cover.bankCount + " 题），不自动收集/重做", "warning");
        return "bank_mismatch";
      }
      ysWrongLog("单作业页：思考结果与本页题目匹配（" + cover.hit + "/" + cover.total + "）", "success");
    }
    const metaBefore = ysWrongState();
    const chapterState = o.mode === "chapter" ? (metaBefore.wrongRun.chapters[o.key] || null) : null;
    const alreadyCollected = !!(chapterState && chapterState.collected);
    ysWrongResultBusy = true;
    let rec;
    try {
      rec = ysWrongUpsert(parsed, { mode: o.mode, chapter: o.chapter, source: o.source, courseId: o.courseId });
    } finally {
      ysWrongResultBusy = false;
    }
    const correctCount = parsed.length - wrongs.length;
    if (!wrongs.length) {
      ysWrongLog((o.mode === "work" ? "单作业页" : "本章节") + "全部正确（" + parsed.length + " 题），已录入题库并标记正确选项" + (rec && rec.overwritten ? "（已覆盖原题库）" : ""), "success");
      const kind = o.mode === "work" ? "work" : "chapter";
      ysWrongResetAttempt(kind, o.key);
      if (o.mode === "chapter") ysWrongMarkChapter(o.key, 0);
      return "perfect";
    }
    const poolNow = ysScanRead();
    const missing = wrongs.filter((w) => {
      const p = ysWrongPoolMatch(poolNow, w);
      return !p || !p.answer || !p.answer.length;
    });
    if (o.mode === "chapter" && !alreadyCollected) {
      ysWrongMarkChapter(o.key, wrongs.length);
      ysWrongLog("本章答完：共 " + parsed.length + " 题，答对 " + correctCount + " 题、答错 " + wrongs.length + " 题，已全部录入题库（错题已写入正确答案，正确选项已打 ✓ 记号；" + (rec && rec.overwritten ? "已覆盖原题库" : "已合并入库") + "）", "success");
      return "collected";
    }
    if (o.mode === "work") {
      ysWrongLog("单作业页：共 " + parsed.length + " 题，答错 " + wrongs.length + " 题，错题与正确选项已写入题库，准备重做", "primary");
    }
    if (typeof ysShouldSkipAnswer === "function" && ysShouldSkipAnswer(configStore)) {
      ysWrongLog("发现 " + wrongs.length + " 道错题，但当前为不答题模式，跳过自动重做", "warning");
      return "skip_mode";
    }
    if (missing.length) {
      ysWrongLog("发现 " + wrongs.length + " 道错题，其中 " + missing.length + " 道缺少正确答案，暂不自动重做", "warning");
      return "no_answers";
    }
    const kind = o.mode === "work" ? "work" : "chapter";
    const used = ysWrongAttempts(kind, o.key);
    if (used >= YS_WRONG_MAX_REDO) {
      ysWrongLog("该页已自动重做 " + used + " 次仍未满分，已停止，请手动检查错题正确答案", "danger");
      return "limit";
    }
    const attempt = ysWrongBumpAttempt(kind, o.key);
    ysWrongLog((o.mode === "work" ? "单作业页" : "错题章节") + "：发现 " + wrongs.length + " 道错题，点击重做（第 " + attempt + "/" + YS_WRONG_MAX_REDO + " 次）", "primary");
    const clicked = await ysWrongClickRedo(doc);
    if (!clicked) {
      ysWrongLog("未能自动点击页面上的「重做」按钮，请手动重做", "warning");
      return "redo_failed";
    }
    return "redo_clicked";
  };

  // ---------- 收集当前页面及同源嵌套 iframe 的 document ----------
  const ysWrongDocsInFrame = (root) => {
    const out = [];
    const walk = (doc) => {
      if (!doc || out.indexOf(doc) >= 0) return;
      out.push(doc);
      let frames = [];
      try { frames = Array.from(doc.querySelectorAll("iframe")); } catch (e) {}
      frames.forEach((f) => {
        try { const fd = f.contentDocument; if (fd && fd !== doc) walk(fd); } catch (e) {}
      });
    };
    walk(root);
    return out;
  };

  // ---------- 章节页错题监听：答完采集，回访检测到错题则点击重做 ----------
  let ysWrongWatcherStarted = false;
  const ysWrongDocSignature = (doc, parsed, wrongs) => {
    let href = "";
    try { href = (doc.location && doc.location.href) || ""; } catch (e) {}
    return href + "|" + parsed.length + "|" + wrongs.map((w) => ysWrongKeyStem(w.stem)).join("|");
  };
  const ysWrongChapterTick = async () => {
    try {
      if (ysWrongResultBusy) return;
      if (!location.href || !location.href.includes("/mycourse/studentstudy")) return;
      const docs = ysWrongDocsInFrame(document);
      const chapter = (typeof ysScanCurrentChapterName === "function" && ysScanCurrentChapterName()) || "";
      const keyBase = (location.href.match(/[?&]chapterId=(\d+)/) || [])[1] || chapter || location.pathname;
      const key = "ch_" + keyBase;
      for (const doc of docs) {
        if (!doc || !doc.querySelector) continue;
        try {
          if (!doc.querySelector(".questionLi, .TiMu")) {
            // 兜底：某些已完成章节只展示「重做」入口，页面不是完整结果题单
            const redoOnly = doc.querySelector && doc.querySelector("a.redo, .redo, [onclick*='redoWork']");
            if (redoOnly) {
              const meta = ysWrongState();
              const st = meta.wrongRun.chapters[key];
              const cfg = useConfigStore();
              if (st && st.wrongCount > 0 && !ysShouldSkipAnswer(cfg) && !ysWrongResultBusy) {
                const sig = "redo_only|" + key + "|" + ysWrongAttempts("chapter", key);
                if (doc.__ysWrongSig !== sig) {
                  doc.__ysWrongSig = sig;
                  const used = ysWrongAttempts("chapter", key);
                  if (used < YS_WRONG_MAX_REDO) {
                    const attempt = ysWrongBumpAttempt("chapter", key);
                    ysWrongLog("错题章节：页面提供重做入口，点击重做（第 " + attempt + "/" + YS_WRONG_MAX_REDO + " 次）", "primary");
                    const ok = await ysWrongClickRedo(doc);
                    if (!ok) ysWrongLog("未能自动点击页面上的「重做」按钮，请手动重做", "warning");
                  }
                }
              }
            }
            continue;
          }
          if (!doc.querySelector(".marking_dui, .marking_cuo, .rightAnswerContent, .stuAnswerContent")) continue;
          const parsed = ysScanParseDoc(doc, { chapter });
          if (!parsed.length || parsed.every((q) => !q.answer || !q.answer.length)) continue;
          const wrongs = parsed.filter((q) => q.wrong === true);
          const sig = ysWrongDocSignature(doc, parsed, wrongs);
          if (doc.__ysWrongSig === sig) continue;
          doc.__ysWrongSig = sig;
          ysWrongHandleResultDoc(doc, { mode: "chapter", key, chapter, courseId: ysWrongCourseId() });
        } catch (e) {}
      }
    } catch (e) {}
  };
  const ysStartWrongWatcher = () => {
    if (ysWrongWatcherStarted) return;
    ysWrongWatcherStarted = true;
    setInterval(ysWrongChapterTick, 1200);
    setTimeout(ysWrongChapterTick, 900);
  };

  // ---------- 单作业页结果监听：文稿覆盖本页题目时采集并直接重做 ----------
  let ysWorkWatcherStarted = false;
  let ysWorkResultTickBusy = false;
  const ysWorkResultTick = async () => {
    if (ysWorkResultTickBusy) return;
    try {
      if (!ysWorkPageLooksLikeResult(document)) return;
      const chapter = (typeof ysScanCurrentChapterName === "function" && ysScanCurrentChapterName()) || document.title || "";
      let parsed = [];
      try { parsed = ysScanParseDoc(document, { chapter }); } catch (e) { return; }
      if (!parsed.length) return;
      const wrongs = parsed.filter((q) => q.wrong === true);
      const keyBase = (location.href.match(/[?&](?:workId|jobid)=(\d+)/) || [])[1] || (location.pathname + "|" + chapter);
      const key = "work_" + keyBase;
      const sig = "work|" + key + "|" + parsed.length + "|" + wrongs.map((w) => ysWrongKeyStem(w.stem)).join("|");
      if (window.__ysWorkResultSig === sig) return;
      window.__ysWorkResultSig = sig;
      ysWorkResultTickBusy = true;
      try {
        await ysWrongHandleResultDoc(document, { mode: "work", key, chapter, source: location.href, courseId: ysWrongCourseId() });
      } finally {
        ysWorkResultTickBusy = false;
      }
    } catch (e) {}
  };
  const ysStartWorkResultWatcher = () => {
    if (ysWorkWatcherStarted) return;
    ysWorkWatcherStarted = true;
    setInterval(ysWorkResultTick, 1200);
    setTimeout(ysWorkResultTick, 900);
  };
  const useWorkResultLogic = () => {
    ysStartWorkResultWatcher();
    return ysWorkResultTick();
  };


  /* ============================================================
   * 自动更新模块：从多个镜像源拉取最新版本，对比本地版本号
   * 大陆可达镜像优先、GitHub 直连兜底；检查/安装时下方实时显示
   * 「已尝试 X.Xs · 正在尝试 N/M 镜像名」进度
   * 授权更新后在后台下载（底部小提示条，不占屏幕），
   * 完成后仅在后台标签页打开安装页，提示「切换到安装页」
   * ============================================================ */
  const YS_UPDATE_FILE = "%E4%BC%98%E5%AD%A6%C2%B7%E4%B9%A0%E9%80%9A.user.js";
  // 按大陆实测延迟：jsdmirror(~0.3s) → fastly(~1.4s) → jsdelivr(~2s) → ghproxy(~6s) → raw(易超时)
  // @main 会被 CDN 缓存；探测到 Release 标签后优先用 @vX.Y.Z 标签地址
  const YS_UPDATE_GH_API = "https://api.github.com/repos/Yougest-Chen/youxue-xitong/releases/latest";
  const ysUpdateMirrorsFor = (tag) => {
    const suffix = tag ? ("@" + tag + "/") : "@main/";
    return [
      { name: "jsdmirror", url: "https://cdn.jsdmirror.com/gh/Yougest-Chen/youxue-xitong" + suffix + YS_UPDATE_FILE },
      { name: "fastly.jsdelivr", url: "https://fastly.jsdelivr.net/gh/Yougest-Chen/youxue-xitong" + suffix + YS_UPDATE_FILE },
      { name: "cdn.jsdelivr", url: "https://cdn.jsdelivr.net/gh/Yougest-Chen/youxue-xitong" + suffix + YS_UPDATE_FILE },
      { name: "release附件", url: "https://github.com/Yougest-Chen/youxue-xitong/releases/download/" + (tag || "v1") + "/user.js" },
      { name: "github直连", url: "https://raw.githubusercontent.com/Yougest-Chen/youxue-xitong/main/" + YS_UPDATE_FILE }
    ];
  };
  const YS_UPDATE_MIRRORS = ysUpdateMirrorsFor(null);
  const YS_UPDATE_URL = "https://cdn.jsdmirror.com/gh/Yougest-Chen/youxue-xitong@main/" + YS_UPDATE_FILE;
  const YS_UPDATE_AUTO_KEY = "ys_update_auto_v1";
  const YS_UPDATE_STATE_KEY = "ys_update_state_v1";
  const YS_UPDATE_CHECK_INTERVAL = 6 * 60 * 60 * 1000; // 6 小时

  // 进度文案：优先写进更新弹层内，否则用底部浮动条
  const ysUpdateProgress = (text) => {
    try {
      let el = document.querySelector("#ys-update-overlay #ys-update-progress");
      if (!el) el = document.getElementById("ys-update-progress");
      if (!el || !el.isConnected) {
        el = document.createElement("div");
        el.id = "ys-update-progress";
        el.style.cssText =
          "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483606;" +
          "padding:8px 14px;border-radius:12px;background:rgba(18,34,64,.92);color:#eaf1fb;" +
          "font:12px/1.5 -apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;" +
          "box-shadow:0 12px 28px rgba(8,26,58,.28);max-width:86vw;";
        document.body.appendChild(el);
      }
      el.textContent = text;
      el.style.display = "block";
    } catch (e) {}
  };
  const ysUpdateProgressHide = () => {
    try {
      const els = document.querySelectorAll("#ys-update-progress");
      els.forEach((el) => { el.style.display = "none"; });
    } catch (e) {}
  };
  // 完整下载整个脚本文件（后台下载用，带字节进度回调）
  const ysUpdateDownload = (item, onProgress) => new Promise((resolve) => {
    const xhr = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest
      : (typeof _GM_xmlhttpRequest === "function" ? _GM_xmlhttpRequest : null);
    if (typeof xhr !== "function") { resolve(null); return; }
    try {
      xhr({
        url: item.url,
        method: "GET",
        timeout: 30000,
        headers: { "Cache-Control": "no-cache" },
        onprogress: (ev) => {
          try {
            if (onProgress && ev) onProgress(ev.loaded || 0, ev.total || 0);
          } catch (e) {}
        },
        onload: (res) => {
          const text = String((res && res.responseText) || "");
          const v = ysUpdateParseVersion(text);
          resolve(v ? { version: v, url: item.url, name: item.name, text: text } : null);
        },
        onerror: () => resolve(null),
        ontimeout: () => resolve(null)
      });
    } catch (e) { resolve(null); }
  });
  // 小提示条（底部浮动，不遮挡页面）：text + 可选操作按钮
  const ysUpdateToast = (text, actions, autoHideMs) => {
    try {
      const old = document.getElementById("ys-update-toast");
      if (old) old.remove();
      const el = document.createElement("div");
      el.id = "ys-update-toast";
      el.style.cssText =
        "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483606;" +
        "display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;border-radius:14px;" +
        "background:rgba(18,34,64,.94);color:#eaf1fb;" +
        "font:12px/1.5 -apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;" +
        "box-shadow:0 12px 28px rgba(8,26,58,.3);max-width:86vw;";
      const span = document.createElement("span");
      span.textContent = text;
      el.appendChild(span);
      (actions || []).forEach((a) => {
        const btn = document.createElement("button");
        btn.textContent = a.label;
        btn.style.cssText =
          "padding:5px 12px;border:0;border-radius:9px;background:" + (a.primary ? "#2071e0" : "rgba(255,255,255,.16)") + ";" +
          "color:#fff;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;";
        btn.addEventListener("click", () => {
          try { if (a.act) a.act(); } catch (e) {}
          try { el.remove(); } catch (e) {}
        });
        el.appendChild(btn);
      });
      document.body.appendChild(el);
      if (autoHideMs > 0) setTimeout(() => { try { el.remove(); } catch (e) {} }, autoHideMs);
      return el;
    } catch (e) { return null; }
  };
  const ysUpdateProgressStart = () => ({ t0: Date.now() });
  const ysUpdateProgressLine = (st, idx, name, detail) => {
    const sec = ((Date.now() - st.t0) / 1000).toFixed(1);
    let line = "已尝试 " + sec + "s · 正在尝试 " + (idx + 1) + "/" + YS_UPDATE_MIRRORS.length + " " + name;
    if (detail) line += " · " + detail;
    ysUpdateProgress(line);
    return line;
  };

  const ysUpdateEnabled = () => {
    try {
      const getter = typeof _GM_getValue === "function" ? _GM_getValue : GM_getValue;
      const v = getter ? getter(YS_UPDATE_AUTO_KEY, true) : true;
      return v !== false;
    } catch (e) { return true; }
  };
  const ysUpdateSetEnabled = (on) => {
    try {
      const setter = typeof _GM_setValue === "function" ? _GM_setValue : GM_setValue;
      if (setter) setter(YS_UPDATE_AUTO_KEY, !!on);
    } catch (e) {}
  };
  const ysUpdateState = () => {
    try {
      const getter = typeof _GM_getValue === "function" ? _GM_getValue : GM_getValue;
      const raw = getter ? getter(YS_UPDATE_STATE_KEY, "") : "";
      const obj = typeof raw === "string" && raw ? JSON.parse(raw) : raw;
      return obj && typeof obj === "object" ? obj : {};
    } catch (e) { return {}; }
  };
  const ysUpdateSetState = (obj) => {
    try {
      const setter = typeof _GM_setValue === "function" ? _GM_setValue : GM_setValue;
      if (setter) setter(YS_UPDATE_STATE_KEY, JSON.stringify(obj || {}));
    } catch (e) {}
  };
  const ysUpdateVersionCompare = (a, b) => {
    const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  };
  const ysUpdateParseVersion = (text) => {
    const m = String(text || "").match(/\/\/\s*@version\s+([0-9][0-9A-Za-z.\-_]*)/);
    return m ? m[1] : "";
  };
  const ysUpdateFetchOne = (item) => new Promise((resolve) => {
    const xhr = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest
      : (typeof _GM_xmlhttpRequest === "function" ? _GM_xmlhttpRequest : null);
    if (typeof xhr !== "function") { resolve(null); return; }
    try {
      xhr({
        url: item.url,
        method: "GET",
        timeout: 10000,
        headers: { "Cache-Control": "no-cache" },
        onload: (res) => {
          const text = String((res && res.responseText) || "").slice(0, 8192);
          const v = ysUpdateParseVersion(text);
          resolve(v ? { version: v, url: item.url, name: item.name } : null);
        },
        onerror: () => resolve(null),
        ontimeout: () => resolve(null)
      });
    } catch (e) { resolve(null); }
  });
  // 先问 GitHub Releases API（不受 CDN 缓存影响），再按标签镜像取文件，最后 @main 兜底
  const ysUpdateFetch = (showProgress) => new Promise((resolve) => {
    const st = ysUpdateProgressStart();
    let best = null;
    const remember = (ok) => {
      if (!ok) return;
      if (!best || ysUpdateVersionCompare(ok.version, best.version) > 0) best = ok;
    };
    const fetchList = (list, label, done) => {
      let i = 0;
      const step = () => {
        if (i >= list.length) { done(); return; }
        const item = list[i];
        if (showProgress) ysUpdateProgressLine(st, i, item.name + (label ? " " + label : ""));
        ysUpdateFetchOne(item).then((ok) => {
          if (ok) {
            remember({ version: ok.version, url: item.url, name: item.name });
            if (showProgress) ysUpdateProgressLine(st, i, item.name, "v" + ok.version);
          } else if (showProgress) {
            ysUpdateProgressLine(st, i, item.name, "不可用");
          }
          i += 1;
          step();
        });
      };
      step();
    };
    // 0) Releases API 取 tag（v2.1.5 → 2.1.5）
    if (showProgress) ysUpdateProgressLine(st, 0, "GitHub Releases");
    const xhr = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest
      : (typeof _GM_xmlhttpRequest === "function" ? _GM_xmlhttpRequest : null);
    const apiDone = (tag) => {
      const ver = tag ? String(tag).replace(/^v/, "") : "";
      if (ver) remember({ version: ver, url: "https://github.com/Yougest-Chen/youxue-xitong/releases/tag/" + tag, name: "GitHub Release" });
      if (showProgress) ysUpdateProgressLine(st, 0, "GitHub Release", tag ? tag : "无");
      // 1) 标签镜像（绕开 @main 缓存） 2) @main 兜底
      fetchList(ysUpdateMirrorsFor(tag), tag ? tag : "@main", () => {
        fetchList(ysUpdateMirrorsFor(null), "@main", () => {
          if (best) {
            try {
              const s = ysUpdateState();
              s.okUrl = best.url;
              s.okName = best.name;
              s.okVersion = best.version;
              ysUpdateSetState(s);
            } catch (e) {}
            if (showProgress) ysUpdateProgressLine(st, 0, best.name, "取最高 v" + best.version);
            resolve(best);
          } else {
            if (showProgress) ysUpdateProgressLine(st, 0, "全部源失败", "请检查网络");
            resolve(null);
          }
        });
      });
    };
    if (typeof xhr !== "function") { apiDone(""); return; }
    try {
      xhr({
        url: YS_UPDATE_GH_API,
        method: "GET",
        timeout: 10000,
        headers: { "Accept": "application/vnd.github+json", "Cache-Control": "no-cache" },
        onload: (res) => {
          let tag = "";
          try {
            const j = JSON.parse(String((res && res.responseText) || "{}"));
            tag = j.tag_name || j.name || "";
            if (tag && !/^v/i.test(tag)) tag = "v" + tag;
          } catch (e) {}
          apiDone(tag);
        },
        onerror: () => apiDone(""),
        ontimeout: () => apiDone("")
      });
    } catch (e) { apiDone(""); }
  });
  // 「立即更新」授权后：后台下载（底部小条显进度，不占屏幕）→ 后台标签页打开安装页 → 小提示「切换到安装页」
  const ysUpdateInstallBackground = () => new Promise((resolve) => {
    const st = ysUpdateProgressStart();
    let best = null;
    let tag = "";
    try {
      const s0 = ysUpdateState();
      if (s0.okVersion) tag = "v" + String(s0.okVersion).replace(/^v/, "");
    } catch (e) {}
    const list = ysUpdateMirrorsFor(tag);
    const fail = (msg) => {
      ysUpdateToast(msg, [{ label: "知道了", act: null, primary: true }], 20000);
      resolve(null);
    };
    // 后台完整下载校验 → 仅开后台标签页，绝不抢前台
    const downloadAndOpen = (target) => {
      ysUpdateProgressLine(st, 0, target.name, "后台下载 v" + (target.version || "?"));
      ysUpdateDownload(target, (loaded, total) => {
        const pct = total > 0
          ? Math.floor((loaded / total) * 100) + "% · " + Math.round(loaded / 1024) + "/" + Math.round(total / 1024) + "KB"
          : Math.round(loaded / 1024) + "KB";
        ysUpdateProgress("正在后台下载 v" + (target.version || "?") + " · " + pct + " · " + target.name);
      }).then((ok) => {
        if (!ok) { fail("后台下载失败，请稍后重试（v" + (target.version || "?") + " · " + target.name + "）"); return; }
        let tab = null;
        try {
          if (typeof GM_openInTab === "function") {
            tab = GM_openInTab(ok.url, { active: false, insert: true }); // 后台标签页
          } else {
            tab = window.open(ok.url, "_blank");
          }
        } catch (e) {}
        ysUpdateProgressHide();
        ysUpdateToast(
          "v" + ok.version + " 已在后台下载完成，安装页已开在后台标签页，请切换过去点「安装」",
          [
            {
              label: "切换到安装页", act: () => {
                try {
                  if (tab && typeof tab.focus === "function") tab.focus();
                  else if (tab && tab.focus) tab.focus();
                } catch (e) {}
              }, primary: true
            },
            { label: "关闭", act: null }
          ],
          90000
        );
        resolve(ok);
      });
    };
    const tryAt = (i) => {
      if (i >= list.length) {
        if (!best) {
          try {
            const s = ysUpdateState();
            if (s.okUrl) best = { url: s.okUrl, name: s.okName || "上次可用", version: s.okVersion };
          } catch (e) {}
        }
        downloadAndOpen(best || { url: list[list.length - 1].url, name: "github直连", version: "" });
        return;
      }
      const item = list[i];
      ysUpdateProgressLine(st, i, item.name);
      ysUpdateFetchOne(item).then((ok) => {
        if (ok) {
          if (!best || ysUpdateVersionCompare(ok.version, best.version || "0") > 0) {
            best = { url: item.url, name: item.name, version: ok.version };
          }
          ysUpdateProgressLine(st, i, item.name, "v" + ok.version);
        } else {
          ysUpdateProgressLine(st, i, item.name, "不可用");
        }
        tryAt(i + 1);
      });
    };
    tryAt(0);
  });
  const ysUpdateOverlay = (remoteVersion, localVersion, kind) => {
    try {
      const old = document.getElementById("ys-update-overlay");
      if (old) old.remove();
    } catch (e) {}
    const mask = document.createElement("div");
    mask.id = "ys-update-overlay";
    mask.style.cssText =
      "position:fixed;inset:0;z-index:2147483605;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(8,22,48,.36);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);" +
      "font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','PingFang SC','Microsoft YaHei',sans-serif;";
    const isNew = kind === "new";
    const isIgnored = kind === "ignored";
    const title = isNew ? "发现新版本" : (kind === "error" ? "检查更新失败" : (isIgnored ? "已忽略版本" : "已是最新版本"));
    const body = isNew
      ? "优学·习通 v" + remoteVersion + " 已发布（当前 v" + localVersion + "）。点「立即更新」会先在后台下载（不打断当前页面），完成后安装页只开在后台标签页，再由篡改猴替换。"
      : (kind === "error"
        ? "没能连上更新源（已尝试国内镜像与 GitHub）。可稍后重试，或手动打开安装地址。"
        : (isIgnored
          ? "v" + remoteVersion + " 已被你忽略，自动检查不会再提示该版本。若要升级，可点「立即更新」。"
          : "当前 v" + localVersion + " 已是最新版，无需更新。"));
    const btns = isNew
      ? '<button data-u="later" style="padding:8px 14px;border:1px solid rgba(18,42,84,.14);border-radius:10px;background:#fff;color:#48586f;font-size:13px;cursor:pointer;">稍后</button>' +
        '<button data-u="ignore" style="padding:8px 14px;border:1px solid rgba(18,42,84,.14);border-radius:10px;background:#fff;color:#48586f;font-size:13px;cursor:pointer;">忽略此版本</button>' +
        '<button data-u="install" style="padding:8px 16px;border:0;border-radius:10px;background:#2071e0;color:#fff;font-size:13px;font-weight:600;cursor:pointer;">立即更新</button>'
      : (isIgnored
        ? '<button data-u="close" style="padding:8px 14px;border:1px solid rgba(18,42,84,.14);border-radius:10px;background:#fff;color:#48586f;font-size:13px;cursor:pointer;">知道了</button>' +
          '<button data-u="install" style="padding:8px 16px;border:0;border-radius:10px;background:#2071e0;color:#fff;font-size:13px;font-weight:600;cursor:pointer;">立即更新</button>'
        : '<button data-u="close" style="padding:8px 16px;border:0;border-radius:10px;background:#2071e0;color:#fff;font-size:13px;font-weight:600;cursor:pointer;">知道了</button>');
    mask.innerHTML =
      '<div style="width:min(420px,92vw);padding:20px;box-sizing:border-box;border-radius:18px;' +
      'background:rgba(252,253,255,.98);color:#13203a;box-shadow:0 32px 72px -24px rgba(8,26,58,.5);border:1px solid rgba(255,255,255,.75);">' +
      '<div style="font-size:17px;font-weight:680;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:13px;line-height:1.6;color:#48586f;margin-bottom:10px;">' + body + '</div>' +
      '<div id="ys-update-progress" style="display:none;min-height:18px;margin:0 0 12px;padding:7px 10px;border-radius:10px;background:#eef3fb;color:#2b4a78;font:11.5px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;"></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">' + btns + '</div></div>';
    mask.addEventListener("click", (e) => {
      const t = e.target;
      const act = t && t.getAttribute && t.getAttribute("data-u");
      if (e.target === mask || act === "close" || act === "later") {
        mask.remove();
        ysUpdateProgressHide();
      } else if (act === "ignore") {
        const st = ysUpdateState();
        st.dismissedVersion = remoteVersion;
        ysUpdateSetState(st);
        mask.remove();
        ysUpdateProgressHide();
      } else if (act === "install") {
        // 授权后立即收起全屏弹层：后台下载 + 底部小提示条，不占用全部屏幕
        try { mask.remove(); } catch (e) {}
        ysUpdateProgressHide();
        ysUpdateInstallBackground();
      }
    });
    try { document.body.appendChild(mask); } catch (e) {}
    return mask;
  };
  const ysCheckUpdate = (manual) => new Promise((resolve) => {
    const localVersion = (() => { try { return getScriptInfo().version; } catch (e) { return "2.0.0"; } })();
    // 手动检查时显示镜像进度，自动检查保持安静
    ysUpdateFetch(!!manual).then((remote) => {
      if (manual) setTimeout(() => { ysUpdateProgressHide(); }, 1200);
      const st = ysUpdateState();
      st.lastCheck = Date.now();
      if (!remote) {
        st.result = "error";
        ysUpdateSetState(st);
        if (manual) {
          try { logStore.addLog("检查更新失败，请稍后重试或检查网络", "warning"); } catch (e) {}
          ysUpdateOverlay("", localVersion, "error");
        }
        resolve({ result: "error", localVersion });
        return;
      }
      const remoteVersion = remote.version;
      st.remoteVersion = remoteVersion;
      const newer = ysUpdateVersionCompare(remoteVersion, localVersion) > 0;
      const dismissed = st.dismissedVersion === remoteVersion;
      st.result = newer ? "new" : "latest";
      ysUpdateSetState(st);
      if (newer && !dismissed) {
        try { logStore.addLog("发现新版本 v" + remoteVersion + "（当前 v" + localVersion + "），可点设置里的「检查更新」或提示框立即更新", "primary"); } catch (e) {}
        ysUpdateOverlay(remoteVersion, localVersion, "new");
      } else if (manual) {
        try { logStore.addLog(newer ? "已忽略版本 v" + remoteVersion : "已是最新版本 v" + localVersion, "success"); } catch (e) {}
        ysUpdateOverlay(remoteVersion, localVersion, newer ? "ignored" : "latest");
      }
      resolve({ result: newer ? "new" : "latest", localVersion, remoteVersion });
    });
  });
  const ysUpdateStatusText = () => {
    const st = ysUpdateState();
    const local = (() => { try { return getScriptInfo().version; } catch (e) { return "2.0.0"; } })();
    if (!st.lastCheck) return "当前 v" + local + " · 尚未检查更新";
    const t = new Date(st.lastCheck);
    const time = String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0");
    if (st.result === "new" && st.remoteVersion && ysUpdateVersionCompare(st.remoteVersion, local) > 0) {
      return "当前 v" + local + " · 发现新版本 v" + st.remoteVersion + "（" + time + "）";
    }
    if (st.result === "error") return "当前 v" + local + " · 上次检查失败（" + time + "）";
    return "当前 v" + local + " · 已是最新（" + time + "）";
  };
  const ysStartAutoUpdate = () => {
    if (window.__ysUpdateStarted) return;
    window.__ysUpdateStarted = true;
    const tick = () => {
      if (!ysUpdateEnabled()) return;
      const st = ysUpdateState();
      if (st.lastCheck && Date.now() - st.lastCheck < YS_UPDATE_CHECK_INTERVAL) return;
      ysCheckUpdate(false);
    };
    setTimeout(tick, 8000);
    setInterval(tick, YS_UPDATE_CHECK_INTERVAL);
  };


  /* ============================================================
   * 界面层 · 优学·习通控制面板
   * 纯 render 函数实现，不依赖任何 UI 组件库；样式在影子根内独立生效。
   * ============================================================ */
  const YS_TAB = { HOME: "0", ANSWER: "1", SETTING: "2", ABOUT: "3" };
  const YS_WIDTH = { compact: 376, answer: 760, settings: 430, about: 380, pill: 286 };
  const YS_MODE_CARDS = [
    { id: "video", key: YS_MODE_VIDEO, name: "刷视频", desc: "只完成视频任务点", icon: "play" },
    { id: "answer", key: YS_MODE_ANSWER, name: "答题", desc: "只答题，跳过视频", icon: "check" },
    { id: "both", key: YS_MODE_BOTH, name: "答题与刷视频", desc: "视频与题目都处理", icon: "both" },
    { id: "scan", key: YS_MODE_SCAN, name: "扫题", desc: "只收集题目不填写", icon: "scan" }
  ];
  const YS_PARAM_HINTS = {
    "章节作业自动提交": "章节测验填写完成后自动提交",
    "是否自动下一章节": "本节任务完成后推进到下一节",
    "视频弹题自动处理": "播放中途弹出的题目按本地思考结果处理",
    "是否自动切换": "答完一题后自动进入下一题",
    "切换、答题间隔，单位秒": "每道题作答与切换之间的等待时间（秒）",
    "正确率达到多少自动提交": "低于该比例时只暂存，不提交",
        "视频自动二倍速": "在播放器菜单中切换 2× 播放",
                            "只刷视频，不答题": "只完成视频任务点，跳过所有题目",
    "答题模式": "只答题，遇到视频任务点直接跳到测验",
    "答题与刷视频": "视频任务点与章节题目都正常处理",
    "扫题模式": "只收集题目，不填答也不提交"
  };
  const YS_PARAM_LABELS = {
    "切换、答题间隔，单位秒": "冷却秒数",
    "解除鼠标移出暂停": "持续播放",
    "启用文稿答案模式": "文稿思考模式",
    "答案相似度超过多少选择": "思考契合度"
  };
  // 手写笔画标记（按原图轮廓描摹的实心矢量，保留起笔细、弯钩粗、长撇收细的粗细变化）
  const YS_MARK_PATH = "M86.9 297.7L90.9 295.1L115.4 237.9L154.9 153.3L205.5 63.8L233 19.9L235 14.6L233.5 11.2L229.8 11L224.6 14.3L146.4 87.4L137 95L130 98.3L122.2 99.9L109.1 100.2L103.2 99.2L98.3 96.6L93 91.6L88.7 84.7L82.1 61.2L79.9 59.8L77.5 60.8L77.2 65.1L81.5 83.3L85.5 91.6L92.5 99.7L99.2 104.2L105.7 106.1L128.4 105.1L136.7 102.2L147.1 94.8L218.9 28.7L197.9 59L166.9 107.9L152.7 131.4L140.9 154.3L112 216.6L97.6 252.1L83.5 295.2L83.8 297.2L86.9 297.7Z";
  const YS_LOGO_SVG =
    '<svg viewBox="0 0 312 312" fill="currentColor" aria-hidden="true">' +
    '<path d="' + YS_MARK_PATH + '"/>' +
    "</svg>";
  const YS_EMPTY_SVG =
    '<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="22" y="14" width="76" height="52" rx="12" fill="currentColor" fill-opacity=".06"/>' +
    '<path d="M38 52c9-1 15-6 19-15 4 8 10 12 20 13"/>' +
    '<path d="M53 42c-1-7 3-12 10-14 1 7-3 12-10 14Z" fill="currentColor" fill-opacity=".16"/>' +
    '<path d="M36 22h20M36 58h12" stroke-opacity=".45"/>' +
    "</svg>";
  const YS_GITHUB_ICON =
    '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' +
    '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 ' +
    '0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-' +
    '.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-' +
    '3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82' +
    '.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 ' +
    '2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 ' +
    '1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
  const YS_GITHUB_URL = "https://github.com/Yougest-Chen";
  // 考试栏目判定：命中则禁止一切自动作答 / 自动任务；题库、思考结果与题目扫描功能不受限制
  const ysIsExamPage = (href) => {
    const h = String(href || "");
    return h.indexOf("/exam-ans/") >= 0
      || h.indexOf("/stuExamWeb.html") >= 0
      || h.indexOf("/exam/") >= 0
      || h.indexOf("mooc2/exam") >= 0;
  };

  const YS_ICONS = {
    home: '<path d="M4 10.6 12 4l8 6.6V19a1.5 1.5 0 0 1-1.5 1.5h-4V15h-5v5.5h-4A1.5 1.5 0 0 1 4 19z"/>',
    check: '<path d="M20 6.5 9.2 17.3 4 12.1"/>',
    play: '<path d="M7.5 5.2v13.6a.6.6 0 0 0 .92.5l10.6-6.8a.6.6 0 0 0 0-1L8.42 4.7a.6.6 0 0 0-.92.5Z"/>',
    both: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M7.5 9.5h4M7.5 14h3"/><path d="m13.5 13 2 2 4-4"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
    list: '<path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11"/><path d="M4.2 6.5h.01M4.2 12h.01M4.2 17.5h.01" stroke-width="2.4"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    minus: '<path d="M5 12h14"/>',
    expand: '<path d="m6 9 6 6 6-6"/>',
    reset: '<circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
    upload: '<path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
    key: '<circle cx="8" cy="15" r="3.2"/><path d="m10.4 12.6 7.1-7.1M14.5 8.5l2.2 2.2M17 6l1.8 1.8"/>',
    clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.8"/>',
    alert: '<path d="M12 4.5 21 19.5H3z"/><path d="M12 10v4.2M12 16.8v.2"/>',
    spark: '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9 12 3.5Z"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.2"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'
  };
  const ysIcon = (name, size = 16) =>
    vue.h("span", {
      class: "ys-ico",
      style: { width: size + "px", height: size + "px" },
      innerHTML:
        '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        (YS_ICONS[name] || "") +
        "</svg>"
    });

  const ysSwitch = (value, onChange) =>
    vue.h(
      "button",
      {
        class: ["ys-switch", value && "is-on"],
        type: "button",
        role: "switch",
        "aria-checked": value ? "true" : "false",
        onClick: (event) => {
          event.preventDefault();
          event.stopPropagation();
          onChange(!value);
        }
      },
      [vue.h("span", { class: "ys-switch-knob" })]
    );

  const ysLogRow = (item) =>
    vue.h("div", { class: ["ys-log", "is-" + (item.type || "primary")], key: item.time + item.message }, [
      vue.h("i", { class: "ys-log-dot" }),
      vue.h("span", { class: "ys-log-time" }, item.time || ""),
      vue.h("span", { class: "ys-log-msg", innerHTML: item.message || "" })
    ]);

  const YsPanel = vue.defineComponent({
    name: "YsPanel",
    setup() {
      const cfg = useConfigStore();
      const logStore = useLogStore();
      const questionStore = useQuestionStore();
      const scriptInfo = (() => {
        try { return getScriptInfo(); } catch (e) { return { version: "1.0.0" }; }
      })();
      const version = scriptInfo.version || "1.0.0";

      /* ---------- 页面识别与自动任务入口 ---------- */
      const currentUrl = window.location.href;
      if (currentUrl.includes("zhihuishu")) cfg.platformName = "zhs";
      else if (currentUrl.includes("chaoxing")) cfg.platformName = "cx";
      try {
        const shortcut = document.querySelector("li>a.experience:not([onclick])");
        if (shortcut) shortcut.click();
      } catch (e) {}
      if (!window.__ysBootLogged) {
        window.__ysBootLogged = true;
        logStore.addLog("优学·习通已就绪，正在识别当前页面", "primary");
      }
      const runByUrl = (href) => {
        // 考试栏目禁用自动作答；题库、思考结果与题目扫描功能不限，仍可手动使用
        if (ysIsExamPage(href)) {
          logStore.addLog("考试栏目禁止自动作答，题库与思考结果功能不受限制", "warning");
          return;
        }
        const rules = [
          { match: "/mycourse/studentstudy", run: () => useChaoxingChapter() },
          { match: "/mooc2/work/view", run: () => { if (typeof useWorkResultLogic === "function") useWorkResultLogic(); } },
          { match: "/mooc2/work/dowork", run: () => useChaoxingWork() },
          {
            match: "mycourse/stu?courseid",
            run: () => logStore.addLog("当前是课程列表页，进入章节或答题页面后开始工作", "warning")
          }
        ];
        const hit = rules.find((rule) => href.includes(rule.match));
        if (hit) hit.run();
        else logStore.addLog("当前页面没有自动任务，可进入章节或答题页面使用", "warning");
      };
      runByUrl(currentUrl);
      try {
        if (currentUrl.includes("/mycourse/studentstudy") && typeof ysStartWrongWatcher === "function") ysStartWrongWatcher();
        if (/\/mooc2\/work\/(dowork|view)/.test(currentUrl) && typeof ysStartWorkResultWatcher === "function") ysStartWorkResultWatcher();
      } catch (e) {}
      ysNormalizeSettings(cfg);

      /* ---------- 基础响应式状态 ---------- */
      const tab = vue.computed(() => String(cfg.menuIndex ?? YS_TAB.HOME));
      const aboutTick = vue.ref(0);
      const platformLabel = vue.computed(() =>
        cfg.platformName === "zhs" ? "智慧树" : cfg.platformName === "cx" ? "学习通" : "通用"
      );
      const modeId = vue.computed(() => ysRunMode(cfg));
      const modeInfo = vue.computed(
        () => YS_MODE_CARDS.find((m) => m.id === modeId.value) || YS_MODE_CARDS[0]
      );
      const vpTick = vue.ref(0);
      const dragging = vue.ref(false);
      const left = vue.ref(0);
      const top = vue.ref(88);
      const toPx = (value, fallback) => {
        const n = Math.round(Number(String(value == null ? "" : value).replace(/px$/i, "")));
        return Number.isFinite(n) ? n : fallback;
      };
      const viewport = () => ({
        w: Math.max(320, window.innerWidth || 1280),
        h: Math.max(360, window.innerHeight || 800)
      });
      const desiredWidth = vue.computed(() => {
        if (cfg.isMinus) return YS_WIDTH.pill;
        if (tab.value === YS_TAB.ANSWER) return YS_WIDTH.answer;
        if (tab.value === YS_TAB.SETTING) return YS_WIDTH.settings;
        if (tab.value === YS_TAB.ABOUT) return YS_WIDTH.about;
        return YS_WIDTH.compact;
      });
      const cardWidth = vue.computed(() => {
        vpTick.value;
        const vp = viewport();
        return Math.min(desiredWidth.value, Math.max(280, vp.w - 24));
      });
      const clampPos = (nx, ny, widthValue) => {
        const vp = viewport();
        const maxX = Math.max(10, vp.w - widthValue - 10);
        const maxY = Math.max(10, vp.h - 72);
        return {
          x: Math.min(Math.max(10, Math.round(nx)), maxX),
          y: Math.min(Math.max(10, Math.round(ny)), maxY)
        };
      };
      const savePos = () => {
        try {
          cfg.position = { x: left.value + "px", y: top.value + "px", v: 2 };
        } catch (e) {}
      };
      const dock = () => {
        const vp = viewport();
        const w = Math.min(desiredWidth.value, Math.max(280, vp.w - 24));
        left.value = Math.max(12, vp.w - w - 18);
        top.value = 84;
        savePos();
      };
      (() => {
        const saved = cfg.position || {};
        const vp = viewport();
        const w = Math.min(desiredWidth.value, Math.max(280, vp.w - 24));
        if (Number(saved.v) === 2) {
          const pos = clampPos(toPx(saved.x, vp.w - w - 18), toPx(saved.y, 84), w);
          left.value = pos.x;
          top.value = pos.y;
        } else {
          dock();
        }
      })();
      window.__ysResetPanel = () => {
        try {
          cfg.isMinus = false;
          cfg.menuIndex = YS_TAB.HOME;
        } catch (e) {}
        dock();
      };
      const onResetEvent = () => {
        try { if (typeof window.__ysResetPanel === "function") window.__ysResetPanel(); } catch (e) {}
      };
      window.addEventListener("ys-reset-panel", onResetEvent);
      const onResize = () => {
        vpTick.value += 1;
        const pos = clampPos(left.value, top.value, cardWidth.value);
        left.value = pos.x;
        top.value = pos.y;
      };
      window.addEventListener("resize", onResize);

      // 宽度变化（切到答题页 / 收起）时保持右边缘不动，面板向左或向右伸缩
      let lastCardWidth = cardWidth.value;
      vue.watch(cardWidth, (newWidth, oldWidth) => {
        const prev = oldWidth || lastCardWidth;
        const right = left.value + prev;
        const vp = viewport();
        const nx = Math.min(Math.max(10, right - newWidth), Math.max(10, vp.w - newWidth - 10));
        left.value = nx;
        lastCardWidth = newWidth;
        savePos();
      });

      /* ---------- 拖动 ---------- */
      let dragState = null;
      const onHeadDown = (event) => {
        if (event.button !== 0) return;
        const target = event.target;
        if (target && target.closest && target.closest("button, input, a, summary, textarea, select")) return;
        dragState = { sx: event.clientX, sy: event.clientY, ox: left.value, oy: top.value, moved: false };
        const onMove = (ev) => {
          if (!dragState) return;
          const dx = ev.clientX - dragState.sx;
          const dy = ev.clientY - dragState.sy;
          if (!dragState.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
          dragState.moved = true;
          dragging.value = true;
          const pos = clampPos(dragState.ox + dx, dragState.oy + dy, cardWidth.value);
          left.value = pos.x;
          top.value = pos.y;
          savePos();
        };
        const onUp = () => {
          document.removeEventListener("mousemove", onMove, true);
          document.removeEventListener("mouseup", onUp, true);
          const moved = dragState && dragState.moved;
          dragState = null;
          dragging.value = false;
          if (!moved && cfg.isMinus) cfg.isMinus = false;
        };
        document.addEventListener("mousemove", onMove, true);
        document.addEventListener("mouseup", onUp, true);
        event.preventDefault();
      };

      /* ---------- 配置持久化 ---------- */
      vue.watch(cfg, (value) => persistConfig(value), { deep: true });

      /* ---------- 概览数据 ---------- */
      const bankCount = vue.computed(() => {
        try {
          const parsed = ysBankState().parsed;
          return parsed && parsed.items ? parsed.items.length : 0;
        } catch (e) {
          return 0;
        }
      });
      const recentLogs = vue.computed(() => logStore.logList.slice().reverse());
      const heroDesc = vue.computed(
        () =>
          ({
            video: "只完成视频任务点：自动播放、2× 倍速、持续播放，坐电脑前即可自动往下看。",
            answer: "只处理题目：按本地思考结果逐题推进，跳过视频任务点。",
            both: "视频任务点与章节题目都处理：按冷却秒数自动推进，解放双手。",
            scan: "安静收集题目与已做过的正确答案，不填答、不提交。"
          }[modeId.value] || "")
      );
      const onLogClick = (event) => {
        const link = event.target && event.target.closest ? event.target.closest('[data-log-action="show-answer-tab"]') : null;
        if (!link) return;
        event.preventDefault();
        cfg.menuIndex = YS_TAB.ANSWER;
      };
      const openBank = () => {
        try {
          if (typeof window.__ysOpenBankDialog === "function") window.__ysOpenBankDialog();
        } catch (e) {}
      };
      const openScan = () => {
        try { if (typeof ysScanOpenPanel === "function") ysScanOpenPanel(); } catch (e) {}
      };

      /* ---------- 答题数据 ---------- */
      const qList = vue.computed(() => questionStore.questionList || []);
      const qCount = vue.computed(() => {
        const out = { ok: 0, search: 0, wait: 0, err: 0 };
        qList.value.forEach((q) => {
          const st = q.answerStatus || ((q.answer && q.answer.length) ? "success" : "pending");
          if (st === "success") out.ok += 1;
          else if (st === "searching") out.search += 1;
          else if (st === "error") out.err += 1;
          else out.wait += 1;
        });
        return out;
      });
      const qStatus = (q) => {
        const st = q.answerStatus || ((q.answer && q.answer.length) ? "success" : "pending");
        if (st === "success") return { cls: "ok", label: "有答案", icon: "check" };
        if (st === "searching") return { cls: "search", label: "检索中", icon: "clock" };
        if (st === "error") return { cls: "err", label: "未找到", icon: "alert" };
        return { cls: "wait", label: "等待中", icon: "clock" };
      };

      /* ---------- 渲染片段 ---------- */
      const statTile = (label, value, suffix) =>
        vue.h("div", { class: "ys-stat" }, [
          vue.h("div", { class: "ys-stat-label" }, label),
          vue.h("div", { class: "ys-stat-value" }, [String(value), suffix ? vue.h("small", null, suffix) : null])
        ]);

      const renderHead = () =>
        vue.h(
          "header",
          {
            class: ["ys-head", dragging.value && "is-drag"],
            onMousedown: onHeadDown,
            title: cfg.isMinus ? "按住可拖动，单击展开" : "按住拖动面板"
          },
          [
            vue.h("span", { class: "ys-brand", innerHTML: YS_LOGO_SVG }),
            vue.h("div", { class: "ys-brand-text" }, [
              vue.h("div", { class: "ys-brand-name" }, "优学·习通"),
              vue.h("div", { class: "ys-brand-sub" }, [
                vue.h("i", { class: "ys-dot" }),
                platformLabel.value + " · " + modeInfo.value.name + "模式"
              ])
            ]),
            vue.h("div", { class: "ys-head-actions" }, [
              vue.h(
                "button",
                {
                  class: "ys-icon-btn",
                  type: "button",
                  title: "回到右上角",
                  "aria-label": "回到右上角",
                  onClick: (event) => {
                    event.stopPropagation();
                    dock();
                  }
                },
                [ysIcon("reset", 15)]
              ),
              vue.h(
                "button",
                {
                  class: "ys-icon-btn",
                  type: "button",
                  title: cfg.isMinus ? "展开面板" : "收起面板",
                  "aria-label": cfg.isMinus ? "展开面板" : "收起面板",
                  onClick: (event) => {
                    event.stopPropagation();
                    cfg.isMinus = !cfg.isMinus;
                  }
                },
                [ysIcon(cfg.isMinus ? "expand" : "minus", 16)]
              )
            ])
          ]
        );

      const renderTabs = () => {
        const tabs = [
          { id: YS_TAB.HOME, label: "概览", icon: "home" },
          { id: YS_TAB.ANSWER, label: "答题", icon: "list" },
          { id: YS_TAB.SETTING, label: "设置", icon: "sliders" },
          { id: YS_TAB.ABOUT, label: "关于", icon: "info" }
        ];
        return vue.h(
          "nav",
          { class: "ys-tabs", role: "tablist", "aria-label": "面板导航" },
          tabs.map((t) => {
            const active = tab.value === t.id;
            const badge = t.id === YS_TAB.ANSWER && qList.value.length ? qList.value.length : 0;
            return vue.h(
              "button",
              {
                class: ["ys-tab", active && "is-on"],
                type: "button",
                role: "tab",
                "aria-selected": active ? "true" : "false",
                onClick: () => { cfg.menuIndex = t.id; }
              },
              [
                ysIcon(t.icon, 14),
                vue.h("span", null, t.label),
                badge ? vue.h("span", { class: "ys-badge" }, badge > 99 ? "99+" : String(badge)) : null
              ]
            );
          })
        );
      };

      const renderAbout = () => {
        aboutTick.value;
        const updateOn = typeof ysUpdateEnabled === "function" ? ysUpdateEnabled() : true;
        const statusText = typeof ysUpdateStatusText === "function" ? ysUpdateStatusText() : "当前 v" + version;
        return vue.h("div", { class: "ys-view ys-about" }, [
          vue.h("div", { class: "ys-about-hero" }, [
            vue.h("div", { class: "ys-about-logo", innerHTML: YS_LOGO_SVG }),
            vue.h("div", { class: "ys-about-name" }, "优学·习通"),
            vue.h("div", { class: "ys-about-ver" }, "v" + version + " · 学习辅助工具 · 请规范使用")
          ]),
          vue.h("div", { class: "ys-about-notice" },
            "本工具定位为自学与错题整理辅助：解放双手，坐在电脑前即可自动往下看，无需反复按键。禁止用于考试栏目，题库与思考结果整理不受限制；请规范使用，仅用于合法自主学习场景。"),
          vue.h("section", { class: "ys-set-block" }, [
            vue.h("div", { class: "ys-sec-head" }, [
              vue.h("span", { class: "ys-sec-title" }, [ysIcon("refresh", 13), "自动更新"])
            ]),
            vue.h("div", { class: "ys-card-box" }, [
              vue.h("div", { class: "ys-set-row", "data-param": "自动检查更新" }, [
                vue.h("div", { class: "ys-set-text" }, [
                  vue.h("div", { class: "ys-set-label" }, "自动检查更新"),
                  vue.h("div", { class: "ys-set-hint" }, statusText)
                ]),
                ysSwitch(updateOn, (value) => {
                  if (typeof ysUpdateSetEnabled === "function") ysUpdateSetEnabled(value);
                  aboutTick.value++;
                })
              ]),
              vue.h("div", { class: "ys-about-check" }, [
                vue.h(
                  "button",
                  {
                    class: "ys-btn ys-btn--primary",
                    type: "button",
                    onClick: () => {
                      if (typeof ysCheckUpdate === "function") ysCheckUpdate(true).then(() => aboutTick.value++);
                    }
                  },
                  [ysIcon("refresh", 13), vue.h("span", null, "立即检查更新")]
                )
              ])
            ])
          ]),
          vue.h("div", { class: "ys-about-copy" }, [
            vue.h("div", { class: "ys-about-copyright" }, "Copyright © 2026 Yougest. All rights reserved."),
            vue.h(
              "a",
              {
                class: "ys-about-link",
                href: YS_GITHUB_URL,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              [
                vue.h("span", { class: "ys-about-ico", innerHTML: YS_GITHUB_ICON }),
                vue.h("span", null, "Yougest-Chen")
              ]
            )
          ])
        ]);
      };

      const renderFoot = () =>
        vue.h("div", { class: "ys-foot" }, [
          vue.h("span", null, "优学·习通 v" + version),
          vue.h("span", null, "学习辅助工具 · 请规范使用")
        ]);

      /* ---------- 概览 ---------- */
      const renderOverview = () =>
        vue.h("div", { class: "ys-view" }, [
          vue.h("section", { class: "ys-hero", "data-mode": modeId.value }, [
            vue.h("div", { class: "ys-hero-top" }, [
              vue.h("span", { class: "ys-orb" }, [vue.h("i")]),
              vue.h("div", { class: "ys-hero-text" }, [
                vue.h("p", { class: "ys-kicker" }, "当前运行模式"),
                vue.h("h2", { class: "ys-hero-title" }, modeInfo.value.name + "模式")
              ]),
              vue.h("span", { class: "ys-chip" }, platformLabel.value)
            ]),
            vue.h("p", { class: "ys-hero-desc" }, heroDesc.value)
          ]),
          vue.h(
            "div",
            { class: "ys-modes" },
            YS_MODE_CARDS.map((m) => {
              const active = modeId.value === m.id;
              return vue.h(
                "button",
                {
                  class: ["ys-mode", active && "is-on"],
                  type: "button",
                  "aria-pressed": active ? "true" : "false",
                  onClick: () => { if (!active) ysSelectMode(cfg, m.key); }
                },
                [
                  vue.h("span", { class: "ys-mode-ico" }, [ysIcon(m.icon, 15)]),
                  vue.h("span", { class: "ys-mode-copy" }, [
                    vue.h("span", { class: "ys-mode-name" }, m.name),
                    vue.h("span", { class: "ys-mode-desc" }, m.desc)
                  ]),
                  vue.h("span", { class: "ys-mode-check" }, [ysIcon("check", 10)])
                ]
              );
            })
          ),
          vue.h("div", { class: "ys-stats" }, [
            statTile("待答题目", qList.value.length, "道"),
            statTile("思考结果", bankCount.value, "题")
          ]),
          vue.h("div", { class: "ys-sec-head" }, [
            vue.h("span", { class: "ys-sec-title" }, [ysIcon("clock", 13), "最近动态"]),
            vue.h("span", { class: "ys-sec-meta" }, "共 " + logStore.logList.length + " 条 · 上下滑动查看全部")
          ]),
          vue.h(
            "div",
            { class: "ys-logs", onClick: onLogClick },
            recentLogs.value.length
              ? recentLogs.value.map(ysLogRow)
              : [vue.h("div", { class: "ys-log-empty" }, "脚本启动后的运行记录会显示在这里")]
          ),
          vue.h("div", { class: "ys-quick" }, [
            vue.h(
              "button",
              { class: "ys-btn ys-btn--soft", type: "button", onClick: openBank },
              [ysIcon("upload", 14), "导入思考结果"]
            ),
            vue.h(
              "button",
              { class: "ys-btn ys-btn--soft", type: "button", onClick: openScan },
              [ysIcon("scan", 14), "题目扫描"]
            )
          ]),
          renderFoot()
        ]);

      /* ---------- 答题 ---------- */
      const renderVote = (vote) => {
        const ok = vote.ok !== false;
        const diff = !vote.agree;
        const text = ok
          ? (vote.brief ? vote.brief + " → " : "") + (vote.text || "")
          : "失败 · " + (vote.error || "未知原因");
        return vue.h("div", { class: ["ys-vote", !ok && "is-fail", ok && diff && "is-diff"] }, [
          vue.h("i", { class: "ys-vote-dot" }),
          vue.h("span", { class: "ys-vote-name", title: vote.provider || "" }, vote.provider || "未知"),
          vue.h("span", { class: "ys-vote-text" }, text)
        ]);
      };

      const renderQuestion = (q, index) => {
        const st = qStatus(q);
        const stem = (q.searchText && q.searchText.stem) || q.title || "";
        const votes = q.aiVotes || [];
        const answers = (q.answer || []).filter(Boolean);
        let result;
        if (st.cls === "ok") {
          result = vue.h("span", { class: "ys-ans-text", innerHTML: answers.join("，") });
        } else {
          result = vue.h(
            "span",
            { class: "ys-ans-hint" },
            st.cls === "search" ? "正在按节奏处理…" : st.cls === "wait" ? "尚未开始处理" : "可在「思考结果」中查看本地内容"
          );
        }
        return vue.h("article", { class: "ys-q", key: (q.id || "") + ":" + index }, [
          vue.h("span", { class: "ys-q-no" }, String(index + 1).padStart(2, "0")),
          vue.h("div", { class: "ys-q-main" }, [
            vue.h("div", { class: "ys-q-stem", innerHTML: stem }),
            vue.h("div", { class: "ys-q-row" }, [
              vue.h("span", { class: ["ys-pill", "ys-pill--" + st.cls] }, [ysIcon(st.icon, 11), st.label]),
              result,
              q.aiStage ? vue.h("span", { class: "ys-stage" }, q.aiStage) : null
            ]),
            votes.length
              ? vue.h("div", { class: "ys-votes" }, [
                  q.aiDiff
                    ? vue.h("div", { class: "ys-divergence" }, [ysIcon("alert", 12), "结果存在差异 · 已复核"])
                    : null,
                  votes.map(renderVote)
                ])
              : null
          ])
        ]);
      };

      const renderAnswer = () => {
        const counts = qCount.value;
        const countChip = (cls, label, n) =>
          vue.h("span", { class: ["ys-count", "is-" + cls] }, [vue.h("i"), label + " " + n]);
        return vue.h("div", { class: "ys-view" }, [
          vue.h("div", { class: "ys-answer-top" }, [
            vue.h("div", { class: "ys-counts" }, [
              countChip("ok", "有答案", counts.ok),
              countChip("search", "检索中", counts.search),
              countChip("wait", "等待中", counts.wait),
              countChip("err", "未找到", counts.err)
            ]),
            vue.h("span", { class: "ys-total" }, "共 " + qList.value.length + " 题")
          ]),
          vue.h("div", { class: "ys-sec-head" }, [
            vue.h("span", { class: "ys-sec-title" }, [ysIcon("list", 13), "作答列表"]),
            vue.h("span", { class: "ys-sec-meta" }, qList.value.length ? "实时更新" : "暂无题目")
          ]),
          qList.value.length
            ? vue.h("div", { class: "ys-qlist" }, qList.value.map(renderQuestion))
            : vue.h("div", { class: "ys-empty" }, [
                vue.h("div", { class: "ys-empty-art", innerHTML: YS_EMPTY_SVG }),
                vue.h("p", { class: "ys-empty-title" }, "当前页面没有待作答的题目"),
                vue.h("p", { class: "ys-empty-sub" }, "打开章节测验或作业页面后，识别到的题目会出现在这里；考试栏目不支持自动作答，题库功能可正常使用。")
              ])
        ]);
      };

      /* ---------- 设置 ---------- */
      const makeStepper = (param) => {
        const step = Number(param.step) || 1;
        const min = param.min !== undefined && param.min !== null ? Number(param.min) : 0;
        const max = param.max !== undefined && param.max !== null ? Number(param.max) : null;
        const setValue = (raw, inputEl) => {
          let n = Number(String(raw).replace(/[^\d.-]/g, ""));
          if (!Number.isFinite(n)) n = Number(param.value) || 0;
          n = Math.round(n);
          if (n < min) n = min;
          if (max !== null && n > max) n = max;
          param.value = n;
          if (inputEl) inputEl.value = String(n);
        };
        const cur = Number(param.value) || 0;
        return vue.h("div", { class: "ys-stepper" }, [
          vue.h(
            "button",
            {
              class: "ys-step-btn",
              type: "button",
              "aria-label": "减小",
              disabled: cur <= min,
              onClick: () => setValue(cur - step)
            },
            "−"
          ),
          vue.h("input", {
            class: "ys-step-input",
            type: "text",
            inputmode: "decimal",
            value: String(param.value),
            onChange: (event) => setValue(event.target.value, event.target),
            onKeydown: (event) => {
              if (event.key === "Enter") event.target.blur();
            }
          }),
          vue.h(
            "button",
            {
              class: "ys-step-btn",
              type: "button",
              "aria-label": "增大",
              disabled: max !== null && cur >= max,
              onClick: () => setValue(cur + step)
            },
            "+"
          )
        ]);
      };

      const renderSettingRow = (param) =>
        vue.h("div", { class: "ys-set-row", "data-param": param.name }, [
          vue.h("div", { class: "ys-set-text" }, [
            vue.h("div", { class: "ys-set-label" }, YS_PARAM_LABELS[param.name] || param.name),
            YS_PARAM_HINTS[param.name] ? vue.h("div", { class: "ys-set-hint" }, YS_PARAM_HINTS[param.name]) : null
          ]),
          param.type === "boolean"
            ? ysSwitch(!!param.value, (value) => { param.value = value; })
            : makeStepper(param)
        ]);

      const renderSettings = () => {
        const platform = cfg.platformParams[cfg.platformName];
        const parts = platform && Array.isArray(platform.parts) ? platform.parts : [];
        const rows = ysBuildRows(cfg.otherParams.params, cfg);
        const modeKeys = YS_MODE_CARDS.map((m) => m.key);
        const blocks = [];
        let current = null;
        rows.forEach((row) => {
          if (row.__divider) {
            current = { title: row.__divider, items: [] };
            blocks.push(current);
            return;
          }
          if (modeKeys.indexOf(row.name) >= 0) return;
          if (!current) {
            current = { title: "", items: [] };
            blocks.push(current);
          }
          current.items.push(row);
        });
        const otherBlocks = blocks.filter((block) => block.items.length);
        return vue.h("div", { class: "ys-view" }, [
          vue.h("p", { class: "ys-note" }, "修改即时保存到本机；标有单位或“秒”的项按原值填写。"),
          vue.h("div", { class: "ys-sec-head" }, [
            vue.h("span", { class: "ys-sec-title" }, [ysIcon("spark", 13), "运行模式"]),
            vue.h("span", { class: "ys-sec-meta" }, "四选一")
          ]),
          vue.h(
            "div",
            { class: "ys-modebar" },
            YS_MODE_CARDS.map((m) => {
              const active = modeId.value === m.id;
              return vue.h(
                "button",
                {
                  class: ["ys-modechip", active && "is-on"],
                  type: "button",
                  "aria-pressed": active ? "true" : "false",
                  onClick: () => { if (!active) ysSelectMode(cfg, m.key); }
                },
                [ysIcon(m.icon, 13), m.name]
              );
            })
          ),
          parts.map((part) => {
            if (!part || part.name === "考试设置") return null;
            const visible = (part.params || []).filter((p) => ysSettingVisible(p.name, cfg));
            if (!visible.length) return null;
            return vue.h("section", { class: "ys-set-block" }, [
              vue.h("div", { class: "ys-sec-head" }, [vue.h("span", { class: "ys-sec-title" }, part.name)]),
              vue.h("div", { class: "ys-card-box" }, visible.map(renderSettingRow))
            ]);
          }),
          otherBlocks.map((block) =>
            vue.h("section", { class: "ys-set-block" }, [
              vue.h("div", { class: "ys-sec-head" }, [
                vue.h("span", { class: "ys-sec-title" }, block.title),
                vue.h("span", { class: "ys-sec-meta" }, block.items.length + " 项")
              ]),
              vue.h("div", { class: "ys-card-box" }, block.items.map(renderSettingRow))
            ])
          ),
          renderFoot()
        ]);
      };

      /* ---------- 根渲染 ---------- */
      return () => {
        const view = !cfg.isMinus && (
          tab.value === YS_TAB.ANSWER
            ? renderAnswer()
            : tab.value === YS_TAB.SETTING
              ? renderSettings()
              : tab.value === YS_TAB.ABOUT
                ? renderAbout()
                : renderOverview()
        );
        const body = cfg.isMinus ? null : vue.h("div", { class: "ys-body" }, [view]);
        return vue.h(
          "div",
          {
            class: ["ys-root", cfg.isMinus && "is-pill"],
            style: { left: left.value + "px", top: top.value + "px", width: cardWidth.value + "px" }
          },
          [
            vue.h("div", { class: ["ys-card", dragging.value && "is-drag"] }, [
              vue.h(
                "div",
                {
                  onClick: cfg.isMinus
                    ? () => { cfg.isMinus = false; }
                    : undefined
                },
                [renderHead()]
              ),
              cfg.isMinus ? null : renderTabs(),
              body
            ])
          ]
        );
      };
    }
  });

  const YsApp = vue.defineComponent({
    name: "YsApp",
    setup() {
      return () => vue.h(YsPanel);
    }
  });


  /* ============================================================
   * 启动 · 样式注入与面板挂载
   * ============================================================ */
  const YS_PANEL_CSS = ".ys-root {\n  --ys-accent: #2071e0;\n  --ys-accent-strong: #1559b8;\n  --ys-accent-soft: #e7f0fd;\n  --ys-ink: #13203a;\n  --ys-ink-2: #48586f;\n  --ys-ink-3: #8493a8;\n  --ys-line: rgba(18, 42, 84, 0.09);\n  --ys-line-strong: rgba(18, 42, 84, 0.16);\n  --ys-card: rgba(252, 253, 255, 0.92);\n  --ys-panel: #ffffff;\n  --ys-surface: #eff3fa;\n  --ys-surface-2: #e7edf7;\n  --ys-amber: #b45309;\n  --ys-amber-soft: #fdf1e3;\n  --ys-rose: #be123c;\n  --ys-rose-soft: #fce8ed;\n  --ys-shadow: 0 28px 64px -24px rgba(8, 28, 66, 0.32), 0 10px 24px -12px rgba(8, 28, 66, 0.15);\n  --ys-radius: 20px;\n  position: fixed;\n  z-index: 2147483000;\n  color: var(--ys-ink);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  font-size: 13px;\n  line-height: 1.5;\n  letter-spacing: 0;\n  -webkit-font-smoothing: antialiased;\n  text-align: left;\n}\n\n.ys-root *,\n.ys-root *::before,\n.ys-root *::after {\n  box-sizing: border-box;\n}\n\n.ys-root button,\n.ys-root input {\n  font-family: inherit;\n  letter-spacing: 0;\n}\n\n.ys-root button:focus-visible,\n.ys-root input:focus-visible {\n  outline: 2px solid rgba(32, 113, 224, 0.55);\n  outline-offset: 1px;\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-root {\n    --ys-accent: #4c94f5;\n    --ys-accent-strong: #8ab6ff;\n    --ys-accent-soft: rgba(76, 148, 245, 0.16);\n    --ys-ink: #eaf1fb;\n    --ys-ink-2: #b4c3da;\n    --ys-ink-3: #8093ad;\n    --ys-line: rgba(188, 212, 248, 0.13);\n    --ys-line-strong: rgba(188, 212, 248, 0.22);\n    --ys-card: rgba(18, 27, 44, 0.92);\n    --ys-panel: #17243a;\n    --ys-surface: rgba(255, 255, 255, 0.06);\n    --ys-surface-2: rgba(255, 255, 255, 0.1);\n    --ys-amber: #f0b35c;\n    --ys-amber-soft: rgba(240, 179, 92, 0.14);\n    --ys-rose: #fb7f9b;\n    --ys-rose-soft: rgba(251, 127, 155, 0.14);\n    --ys-shadow: 0 28px 64px -20px rgba(0, 0, 0, 0.66), 0 8px 20px -10px rgba(0, 0, 0, 0.44);\n  }\n}\n\n.ys-card {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-height: min(82vh, 780px);\n  background: var(--ys-card);\n  -webkit-backdrop-filter: blur(26px) saturate(170%);\n  backdrop-filter: blur(26px) saturate(170%);\n  border: 1px solid rgba(255, 255, 255, 0.6);\n  box-shadow: var(--ys-shadow), 0 0 0 1px var(--ys-line);\n  border-radius: var(--ys-radius);\n  overflow: hidden;\n  transition: width 0.22s cubic-bezier(0.25, 0.8, 0.3, 1), max-height 0.22s ease;\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-card {\n    border-color: rgba(255, 255, 255, 0.08);\n  }\n}\n\n.ys-card.is-drag {\n  transition: none;\n  user-select: none;\n}\n\n.ys-ico {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n  color: inherit;\n}\n\n.ys-ico svg {\n  display: block;\n}\n\n/* ---------- 顶部栏 ---------- */\n\n.ys-head {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 11px 10px 11px 12px;\n  cursor: grab;\n  user-select: none;\n  border-bottom: 1px solid var(--ys-line);\n  position: relative;\n}\n\n.ys-head.is-drag {\n  cursor: grabbing;\n}\n\n.ys-brand {\n  width: 34px;\n  height: 34px;\n  flex: 0 0 34px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  color: #0c0d10;\n  background: #f2f2f2;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  box-shadow: 0 6px 12px -8px rgba(8, 28, 66, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n\n.ys-brand svg {\n  display: block;\n  width: 26px;\n  height: 26px;\n}\n\n.ys-brand-text {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  line-height: 1.2;\n}\n\n.ys-brand-name {\n  font-size: 14px;\n  font-weight: 650;\n  letter-spacing: 0.3px;\n  color: var(--ys-ink);\n}\n\n.ys-brand-sub {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 3px;\n  font-size: 11px;\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ys-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--ys-accent);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.14);\n  flex: 0 0 6px;\n}\n\n.ys-head-actions {\n  margin-left: auto;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n\n.ys-icon-btn {\n  width: 28px;\n  height: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--ys-ink-3);\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.ys-icon-btn:hover {\n  background: var(--ys-surface);\n  color: var(--ys-ink);\n}\n\n/* ---------- 标签栏 ---------- */\n\n.ys-tabs {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 3px;\n  margin: 12px 14px 0;\n  padding: 4px;\n  border-radius: 12px;\n  background: var(--ys-surface);\n}\n\n.ys-tab {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 31px;\n  padding: 0 6px;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--ys-ink-2);\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: background 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;\n}\n\n.ys-tab:hover {\n  color: var(--ys-ink);\n}\n\n.ys-tab.is-on {\n  background: var(--ys-panel);\n  color: var(--ys-accent-strong);\n  box-shadow: 0 1px 2px rgba(14, 34, 70, 0.07), 0 5px 12px -6px rgba(14, 34, 70, 0.18);\n}\n\n.ys-badge {\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  display: inline-grid;\n  place-items: center;\n  border-radius: 8px;\n  background: var(--ys-accent);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 650;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---------- 内容区 ---------- */\n\n.ys-body {\n  flex: 1 1 auto;\n  min-height: 0;\n  padding: 12px 14px 14px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(18, 42, 84, 0.2) transparent;\n}\n\n.ys-body::-webkit-scrollbar {\n  width: 6px;\n}\n\n.ys-body::-webkit-scrollbar-thumb {\n  background: rgba(18, 42, 84, 0.18);\n  border-radius: 999px;\n}\n\n.ys-body::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.ys-view {\n  animation: ys-fade 0.22s ease;\n}\n\n@keyframes ys-fade {\n  from { opacity: 0; transform: translateY(4px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .ys-view, .ys-card, .ys-mode, .ys-switch, .ys-switch-knob { animation: none !important; transition: none !important; }\n}\n\n/* ---------- 概览：状态卡 ---------- */\n\n.ys-hero {\n  position: relative;\n  padding: 13px 14px 12px;\n  border-radius: 16px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  background: linear-gradient(136deg, #eaf2fe 0%, #f7faff 58%, #ffffff 100%);\n  overflow: hidden;\n}\n\n.ys-hero::after {\n  content: \"\";\n  position: absolute;\n  right: -32px;\n  top: -46px;\n  width: 138px;\n  height: 138px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 35% 35%, rgba(32, 113, 224, 0.2), rgba(32, 113, 224, 0) 70%);\n  pointer-events: none;\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-hero {\n    background: linear-gradient(136deg, rgba(76, 148, 245, 0.16) 0%, rgba(23, 34, 54, 0.7) 60%, rgba(23, 34, 54, 0.4) 100%);\n    border-color: rgba(76, 148, 245, 0.22);\n  }\n}\n\n.ys-hero-top {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  position: relative;\n  z-index: 1;\n}\n\n.ys-orb {\n  position: relative;\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(32, 113, 224, 0.14);\n}\n\n.ys-orb i {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--ys-accent);\n  box-shadow: 0 0 0 4px rgba(32, 113, 224, 0.18);\n}\n\n.ys-orb::before {\n  content: \"\";\n  position: absolute;\n  inset: 3px;\n  border-radius: 50%;\n  border: 1.5px solid rgba(32, 113, 224, 0.45);\n  animation: ys-pulse 2.6s ease-out infinite;\n}\n\n@keyframes ys-pulse {\n  0% { transform: scale(0.72); opacity: 0.85; }\n  70% { transform: scale(1.18); opacity: 0; }\n  100% { transform: scale(1.18); opacity: 0; }\n}\n\n.ys-hero-text {\n  min-width: 0;\n}\n\n.ys-kicker {\n  margin: 0;\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n  letter-spacing: 0.6px;\n}\n\n.ys-hero-title {\n  margin: 2px 0 0;\n  font-size: 17px;\n  font-weight: 680;\n  letter-spacing: -0.2px;\n  color: var(--ys-ink);\n  line-height: 1.25;\n}\n\n.ys-chip {\n  margin-left: auto;\n  flex: 0 0 auto;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.72);\n  border: 1px solid rgba(32, 113, 224, 0.22);\n  color: var(--ys-accent-strong);\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 18px;\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-chip {\n    background: rgba(23, 34, 54, 0.75);\n  }\n}\n\n.ys-hero-desc {\n  margin: 10px 0 0;\n  position: relative;\n  z-index: 1;\n  font-size: 11.5px;\n  line-height: 1.6;\n  color: var(--ys-ink-2);\n}\n\n/* ---------- 概览：模式卡片（四选一，2×2） ---------- */\n\n.ys-modes {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n  margin-top: 10px;\n}\n\n.ys-mode {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 8px 9px;\n  border: 1px solid var(--ys-line);\n  border-radius: 14px;\n  background: var(--ys-panel);\n  color: var(--ys-ink);\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.16s ease, background 0.18s ease;\n}\n\n.ys-mode:hover {\n  border-color: rgba(32, 113, 224, 0.36);\n  transform: translateY(-1px);\n}\n\n.ys-mode.is-on {\n  border-color: rgba(32, 113, 224, 0.72);\n  background: linear-gradient(180deg, #edf4ff 0%, #ffffff 100%);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.09), 0 10px 18px -14px rgba(18, 86, 178, 0.6);\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-mode.is-on {\n    background: linear-gradient(180deg, rgba(76, 148, 245, 0.18) 0%, rgba(23, 36, 58, 0.88) 100%);\n  }\n}\n\n.ys-mode-ico {\n  flex: 0 0 28px;\n  width: 28px;\n  height: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  background: var(--ys-surface);\n  color: var(--ys-ink-2);\n  transition: background 0.18s ease, color 0.18s ease;\n}\n\n.ys-mode.is-on .ys-mode-ico {\n  background: var(--ys-accent);\n  color: #fff;\n}\n\n.ys-mode-copy {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding-right: 2px;\n}\n\n.ys-mode.is-on .ys-mode-copy {\n  padding-right: 12px;\n}\n\n.ys-mode-name {\n  font-size: 12px;\n  font-weight: 650;\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ys-mode-desc {\n  font-size: 10px;\n  line-height: 1.35;\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ys-mode-check {\n  position: absolute;\n  top: 6px;\n  right: 6px;\n  width: 15px;\n  height: 15px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: var(--ys-accent);\n  color: #fff;\n  opacity: 0;\n  transform: scale(0.5);\n  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.3);\n}\n\n.ys-mode.is-on .ys-mode-check {\n  opacity: 1;\n  transform: scale(1);\n}\n\n/* ---------- 概览：统计（按实际张数均分，避免缺卡留空 ---------- */\n\n.ys-stats {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));\n  gap: 7px;\n  margin-top: 9px;\n}\n\n.ys-stat {\n  padding: 9px 10px 10px;\n  border: 1px solid var(--ys-line);\n  border-radius: 13px;\n  background: var(--ys-panel);\n  min-width: 0;\n}\n\n.ys-stat-label {\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n}\n\n.ys-stat-value {\n  margin-top: 3px;\n  font-size: 17px;\n  font-weight: 650;\n  letter-spacing: -0.3px;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  color: var(--ys-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ys-stat-value small {\n  margin-left: 3px;\n  font-size: 10.5px;\n  font-weight: 500;\n  color: var(--ys-ink-3);\n  letter-spacing: 0;\n}\n\n/* ---------- 分区标题 ---------- */\n\n.ys-sec-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin: 14px 2px 7px;\n}\n\n.ys-view > .ys-sec-head:first-child {\n  margin-top: 0;\n}\n\n.ys-sec-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 650;\n  letter-spacing: 0.4px;\n  color: var(--ys-ink-2);\n}\n\n.ys-sec-meta {\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n}\n\n/* ---------- 概览：日志 ---------- */\n\n.ys-logs {\n  max-height: 176px;\n  border: 1px solid var(--ys-line);\n  border-radius: 14px;\n  background: var(--ys-panel);\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  -webkit-overflow-scrolling: touch;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(18, 42, 84, 0.22) transparent;\n}\n\n.ys-logs::-webkit-scrollbar {\n  width: 7px;\n}\n\n.ys-logs::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.ys-logs::-webkit-scrollbar-thumb {\n  background: rgba(18, 42, 84, 0.18);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n\n.ys-logs::-webkit-scrollbar-thumb:hover {\n  background: rgba(18, 42, 84, 0.3);\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n\n.ys-log {\n  display: grid;\n  grid-template-columns: 6px 46px 1fr;\n  column-gap: 8px;\n  align-items: start;\n  padding: 7px 11px 7px 10px;\n  border-bottom: 1px solid var(--ys-line);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n\n.ys-log:last-child {\n  border-bottom: 0;\n}\n\n.ys-log-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  margin-top: 5px;\n  background: var(--ys-ink-3);\n}\n\n.ys-log.is-success .ys-log-dot { background: var(--ys-accent); }\n.ys-log.is-warning .ys-log-dot { background: #d98b1f; }\n.ys-log.is-danger .ys-log-dot,\n.ys-log.is-error .ys-log-dot { background: var(--ys-rose); }\n.ys-log.is-primary .ys-log-dot { background: #5b8fb9; }\n\n.ys-log-time {\n  padding-top: 1px;\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.ys-log-msg {\n  color: var(--ys-ink-2);\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n\n.ys-log-msg .log-action-link {\n  color: var(--ys-accent-strong);\n  text-decoration: none;\n  font-weight: 600;\n}\n\n.ys-log-msg .log-action-link:hover {\n  text-decoration: underline;\n}\n\n.ys-log-empty {\n  padding: 16px 12px;\n  text-align: center;\n  font-size: 11.5px;\n  color: var(--ys-ink-3);\n}\n\n/* ---------- 快捷按钮与通用按钮 ---------- */\n\n.ys-quick {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));\n  gap: 7px;\n  margin-top: 10px;\n}\n\n.ys-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px;\n  border-radius: 11px;\n  border: 1px solid transparent;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.ys-btn--soft {\n  background: var(--ys-panel);\n  border-color: var(--ys-line);\n  color: var(--ys-ink-2);\n}\n\n.ys-btn--soft:hover {\n  color: var(--ys-accent-strong);\n  border-color: rgba(32, 113, 224, 0.35);\n  background: var(--ys-accent-soft);\n}\n\n.ys-btn--primary {\n  background: var(--ys-accent);\n  color: #fff;\n  box-shadow: 0 8px 16px -10px rgba(18, 86, 178, 0.8);\n}\n\n.ys-btn--primary:hover {\n  background: var(--ys-accent-strong);\n}\n\n.ys-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 12px;\n  padding: 0 2px;\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n}\n\n/* ---------- 答题页 ---------- */\n\n.ys-answer-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 1px 2px 0;\n}\n\n.ys-counts {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px;\n}\n\n.ys-count {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 550;\n  line-height: 17px;\n  background: var(--ys-surface);\n  color: var(--ys-ink-2);\n}\n\n.ys-count i {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n.ys-count.is-ok { background: var(--ys-accent-soft); color: var(--ys-accent-strong); }\n.ys-count.is-search { background: var(--ys-amber-soft); color: var(--ys-amber); }\n.ys-count.is-err { background: var(--ys-rose-soft); color: var(--ys-rose); }\n.ys-count.is-wait { background: var(--ys-surface); color: var(--ys-ink-2); }\n\n.ys-total {\n  font-size: 11.5px;\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.ys-fold {\n  margin-top: 10px;\n  border: 1px solid var(--ys-line);\n  border-radius: 14px;\n  background: var(--ys-panel);\n  overflow: hidden;\n}\n\n.ys-fold-head {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 12px;\n  border: 0;\n  background: transparent;\n  color: var(--ys-ink);\n  font-size: 12px;\n  font-weight: 620;\n  cursor: pointer;\n  text-align: left;\n}\n\n.ys-fold-meta {\n  margin-left: auto;\n  font-size: 10.5px;\n  font-weight: 500;\n  color: var(--ys-accent-strong);\n}\n\n.ys-fold-chev {\n  display: inline-flex;\n  color: var(--ys-ink-3);\n  transition: transform 0.2s ease;\n}\n\n.ys-fold-chev.is-open {\n  transform: rotate(180deg);\n}\n\n.ys-fold-body {\n  padding: 0 10px 10px;\n}\n\n.ys-pcards {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.ys-pcard {\n  padding: 9px 10px 10px;\n  border: 1px solid var(--ys-line);\n  border-radius: 12px;\n  background: var(--ys-card);\n  transition: opacity 0.15s ease, border-color 0.15s ease;\n}\n\n.ys-pcard.is-off {\n  opacity: 0.66;\n  background: transparent;\n}\n\n.ys-pcard-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ys-pname {\n  font-size: 12.5px;\n  font-weight: 650;\n  color: var(--ys-ink);\n}\n\n.ys-ptag {\n  margin-left: auto;\n  font-size: 10.5px;\n  color: var(--ys-ink-3);\n}\n\n.ys-ptag.is-ready {\n  color: var(--ys-accent-strong);\n  font-weight: 600;\n}\n\n.ys-pinputs {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.ys-input {\n  width: 100%;\n  height: 30px;\n  padding: 0 9px;\n  border: 1px solid var(--ys-line);\n  border-radius: 9px;\n  background: var(--ys-surface);\n  color: var(--ys-ink);\n  font-size: 11.5px;\n  outline: none;\n  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;\n}\n\n.ys-input--full {\n  grid-column: 1 / -1;\n}\n\n.ys-input::placeholder {\n  color: var(--ys-ink-3);\n}\n\n.ys-input:focus {\n  border-color: rgba(32, 113, 224, 0.55);\n  background: var(--ys-panel);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.12);\n}\n\n.ys-qlist {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.ys-q {\n  display: grid;\n  grid-template-columns: 26px 1fr;\n  column-gap: 10px;\n  padding: 10px 12px 11px 10px;\n  border: 1px solid var(--ys-line);\n  border-radius: 14px;\n  background: var(--ys-panel);\n}\n\n.ys-q-no {\n  width: 26px;\n  height: 26px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  background: var(--ys-surface);\n  color: var(--ys-ink-2);\n  font-size: 11px;\n  font-weight: 650;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n.ys-q-main {\n  min-width: 0;\n}\n\n.ys-q-stem {\n  font-size: 12.5px;\n  line-height: 1.6;\n  color: var(--ys-ink);\n  overflow-wrap: anywhere;\n}\n\n.ys-q-stem img {\n  max-width: 100%;\n  height: auto;\n  vertical-align: middle;\n}\n\n.ys-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 7px 2px 6px;\n  border-radius: 999px;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 17px;\n  white-space: nowrap;\n}\n\n.ys-pill--ok { background: var(--ys-accent-soft); color: var(--ys-accent-strong); }\n.ys-pill--search { background: var(--ys-amber-soft); color: var(--ys-amber); }\n.ys-pill--wait { background: var(--ys-surface); color: var(--ys-ink-2); }\n.ys-pill--err { background: var(--ys-rose-soft); color: var(--ys-rose); }\n\n.ys-q-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px 8px;\n  margin-top: 7px;\n}\n\n.ys-ans-text {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--ys-ink);\n  overflow-wrap: anywhere;\n}\n\n.ys-ans-hint {\n  font-size: 11px;\n  color: var(--ys-ink-3);\n}\n\n.ys-stage {\n  font-size: 10px;\n  color: var(--ys-ink-3);\n  padding: 1px 6px;\n  border-radius: 6px;\n  background: var(--ys-surface);\n  white-space: nowrap;\n}\n\n.ys-votes {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px dashed var(--ys-line);\n}\n\n.ys-vote {\n  display: grid;\n  grid-template-columns: 6px 58px 1fr;\n  column-gap: 7px;\n  align-items: start;\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n.ys-vote-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  margin-top: 5px;\n  background: var(--ys-accent);\n}\n\n.ys-vote.is-diff .ys-vote-dot { background: #d98b1f; }\n.ys-vote.is-fail .ys-vote-dot { background: var(--ys-rose); }\n\n.ys-vote-name {\n  color: var(--ys-ink-3);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ys-vote-text {\n  color: var(--ys-ink);\n  overflow-wrap: anywhere;\n}\n\n.ys-vote.is-fail .ys-vote-text {\n  color: var(--ys-rose);\n}\n\n.ys-divergence {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin-bottom: 2px;\n  padding: 4px 8px;\n  border-radius: 8px;\n  background: var(--ys-amber-soft);\n  color: var(--ys-amber);\n  font-size: 10.5px;\n  font-weight: 600;\n}\n\n.ys-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 28px 16px 30px;\n  text-align: center;\n  border: 1px dashed var(--ys-line-strong);\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.35);\n}\n\n.ys-empty-art {\n  width: 108px;\n  height: 76px;\n  color: var(--ys-accent);\n  opacity: 0.75;\n}\n\n.ys-empty-art svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.ys-empty-title {\n  margin: 10px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--ys-ink);\n}\n\n.ys-empty-sub {\n  margin: 4px 0 0;\n  max-width: 260px;\n  font-size: 11px;\n  line-height: 1.6;\n  color: var(--ys-ink-3);\n}\n\n/* ---------- 设置页 ---------- */\n\n.ys-note {\n  margin: 0 0 10px;\n  padding: 8px 10px;\n  border-radius: 11px;\n  background: var(--ys-accent-soft);\n  color: var(--ys-accent-strong);\n  font-size: 11px;\n  line-height: 1.55;\n}\n\n.ys-modebar {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 5px;\n  padding: 4px;\n  border-radius: 12px;\n  background: var(--ys-surface);\n}\n\n.ys-modechip {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 6px;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--ys-ink-2);\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: background 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;\n}\n\n.ys-modechip:hover {\n  color: var(--ys-ink);\n}\n\n.ys-modechip.is-on {\n  background: var(--ys-panel);\n  color: var(--ys-accent-strong);\n  font-weight: 620;\n  box-shadow: 0 1px 2px rgba(14, 34, 70, 0.07), 0 4px 10px -6px rgba(14, 34, 70, 0.18);\n}\n\n.ys-set-block {\n  margin-top: 4px;\n}\n\n.ys-card-box {\n  border: 1px solid var(--ys-line);\n  border-radius: 14px;\n  background: var(--ys-panel);\n  overflow: hidden;\n}\n\n.ys-set-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 9px 12px;\n  border-bottom: 1px solid var(--ys-line);\n}\n\n.ys-set-row:last-child {\n  border-bottom: 0;\n}\n\n.ys-set-text {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.ys-set-label {\n  font-size: 12.5px;\n  font-weight: 500;\n  line-height: 1.45;\n  color: var(--ys-ink);\n}\n\n.ys-set-hint {\n  margin-top: 2px;\n  font-size: 10.5px;\n  line-height: 1.45;\n  color: var(--ys-ink-3);\n}\n\n.ys-switch {\n  position: relative;\n  flex: 0 0 auto;\n  width: 36px;\n  height: 20px;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  background: #cfd8e6;\n  cursor: pointer;\n  transition: background 0.18s ease;\n}\n\n.ys-switch.is-on {\n  background: var(--ys-accent);\n}\n\n.ys-switch-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(10, 26, 56, 0.28);\n  transition: transform 0.2s cubic-bezier(0.3, 0.9, 0.3, 1.15);\n}\n\n.ys-switch.is-on .ys-switch-knob {\n  transform: translateX(16px);\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-switch {\n    background: rgba(255, 255, 255, 0.18);\n  }\n}\n\n.ys-stepper {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 1px;\n  padding: 2px;\n  border: 1px solid var(--ys-line);\n  border-radius: 10px;\n  background: var(--ys-surface);\n}\n\n.ys-step-btn {\n  width: 24px;\n  height: 24px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--ys-ink-2);\n  font-size: 15px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.14s ease, color 0.14s ease;\n}\n\n.ys-step-btn:hover:not(:disabled) {\n  background: var(--ys-panel);\n  color: var(--ys-accent-strong);\n  box-shadow: 0 1px 3px rgba(15, 38, 76, 0.1);\n}\n\n.ys-step-btn:disabled {\n  opacity: 0.32;\n  cursor: default;\n}\n\n.ys-step-input {\n  width: 38px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--ys-ink);\n  font-size: 12px;\n  font-weight: 600;\n  text-align: center;\n  outline: none;\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---------- 收起态 ---------- */\n\n.ys-root.is-pill .ys-card {\n  max-height: none;\n}\n\n.ys-root.is-pill .ys-head {\n  border-bottom: 0;\n  cursor: pointer;\n}\n\n.ys-sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  padding: 0;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n/* ---------- 关于页 ---------- */\n\n.ys-about {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.ys-about-hero {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 22px 16px 18px;\n}\n\n.ys-about-logo {\n  width: 64px;\n  height: 64px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 20px;\n  background: #f2f2f2;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  color: #0c0d10;\n  box-shadow: 0 12px 24px -14px rgba(8, 28, 66, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n\n.ys-about-logo svg {\n  display: block;\n  width: 46px;\n  height: 46px;\n}\n\n.ys-about-name {\n  margin-top: 12px;\n  font-size: 19px;\n  font-weight: 700;\n  letter-spacing: 0.4px;\n  color: var(--ys-ink);\n}\n\n.ys-about-ver {\n  margin-top: 4px;\n  font-size: 11.5px;\n  color: var(--ys-ink-3);\n}\n\n.ys-about-check {\n  display: flex;\n  justify-content: flex-start;\n  padding: 0 2px 2px;\n}\n\n.ys-about-copy {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 12px 8px 18px;\n  text-align: center;\n}\n\n.ys-about-copyright {\n  font-size: 11.5px;\n  color: var(--ys-ink-3);\n  line-height: 1.5;\n}\n\n.ys-about-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  font-size: 12.5px;\n  font-weight: 550;\n  color: var(--ys-accent);\n  text-decoration: none;\n  line-height: 1.5;\n  padding: 3px 6px;\n  border-radius: 8px;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.ys-about-link:hover {\n  color: var(--ys-accent-strong);\n  background: var(--ys-accent-soft);\n  text-decoration: underline;\n}\n\n.ys-about-link svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor;\n}\n\n@media (prefers-color-scheme: dark) {\n  .ys-about-logo { background: #2b3446; color: #eaf1fb; border-color: rgba(255, 255, 255, 0.1); }\n}\n\n.ys-about-ico {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.ys-about-ico svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor;\n}\n\n.ys-about-notice {\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.2);\n  border-radius: 12px;\n  background: var(--ys-accent-soft);\n  color: var(--ys-ink-2);\n  font-size: 11.5px;\n  line-height: 1.6;\n  text-align: center;\n}\n";
  const YS_OVERLAY_CSS = "/* ============ 优学·习通 · 弹层视觉（注入到页面，匹配影子根之外的对话框） ============ */\n.ysbank-mask,\n.ysscan-mask {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysbank-mask { z-index: 2147483600; }\n.ysscan-mask { z-index: 2147483601; }\n\n.ysbank-panel,\n.ysscan-panel {\n  display: flex;\n  flex-direction: column;\n  width: min(720px, 92vw);\n  max-height: 86vh;\n  overflow: hidden;\n  color: #13203a;\n  background: rgba(252, 253, 252, 0.96);\n  border: 1px solid rgba(255, 255, 255, 0.7);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysscan-panel { width: min(700px, 92vw); }\n.ysbank-panel *,\n.ysscan-panel * { box-sizing: border-box; }\n\n.ysbank-head,\n.ysscan-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 18px 22px 14px;\n  background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);\n  border-bottom: 1px solid rgba(18, 42, 84, 0.08);\n}\n.ysbank-title,\n.ysscan-title {\n  font-size: 16px;\n  font-weight: 650;\n  letter-spacing: 0.2px;\n  color: #13203a;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ysbank-title::before,\n.ysscan-title::before {\n  content: \"\";\n  width: 24px;\n  height: 24px;\n  flex: 0 0 24px;\n  border-radius: 8px;\n  background-color: #f2f2f2;\n  background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20312%20312%27%3E%3Cpath%20d%3D%27M86.9%20297.7L90.9%20295.1L115.4%20237.9L154.9%20153.3L205.5%2063.8L233%2019.9L235%2014.6L233.5%2011.2L229.8%2011L224.6%2014.3L146.4%2087.4L137%2095L130%2098.3L122.2%2099.9L109.1%20100.2L103.2%2099.2L98.3%2096.6L93%2091.6L88.7%2084.7L82.1%2061.2L79.9%2059.8L77.5%2060.8L77.2%2065.1L81.5%2083.3L85.5%2091.6L92.5%2099.7L99.2%20104.2L105.7%20106.1L128.4%20105.1L136.7%20102.2L147.1%2094.8L218.9%2028.7L197.9%2059L166.9%20107.9L152.7%20131.4L140.9%20154.3L112%20216.6L97.6%20252.1L83.5%20295.2L83.8%20297.2L86.9%20297.7Z%27%20fill%3D%27%230c0d10%27%2F%3E%3C%2Fsvg%3E\");\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: 84%;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysbank-sub,\n.ysscan-sub {\n  margin-top: 5px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysbank-x,\n.ysscan-x {\n  flex: 0 0 auto;\n  width: 30px;\n  height: 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-x:hover,\n.ysscan-x:hover { background: #eaf1fb; color: #13203a; }\n\n.ysbank-status {\n  margin: 12px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  max-height: 92px;\n  overflow: auto;\n}\n.ysbank-status.warn {\n  border-color: rgba(180, 83, 9, 0.22);\n  background: #fdf1e3;\n  color: #8a4a0f;\n}\n\n.ysbank-tabs {\n  display: inline-flex;\n  align-self: flex-start;\n  gap: 3px;\n  margin: 12px 22px 0;\n  padding: 3px;\n  border-radius: 11px;\n  background: #eff3fa;\n}\n.ysbank-tabs button {\n  border: 0;\n  background: transparent;\n  padding: 5px 14px;\n  border-radius: 8px;\n  color: #5d6f8a;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-tabs button.on {\n  background: #ffffff;\n  color: #1559b8;\n  font-weight: 650;\n  box-shadow: 0 1px 2px rgba(14, 34, 70, 0.08), 0 4px 10px -6px rgba(14, 34, 70, 0.2);\n}\n\n.ysbank-body {\n  flex: 1;\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  padding: 12px 22px 0;\n}\n.ysbank-edit > textarea,\n.ysbank-spec > textarea {\n  width: 100%;\n  flex: 1;\n  min-height: 210px;\n  resize: vertical;\n  padding: 12px 13px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 12px;\n  background: #fbfdff;\n  color: #1d2c26;\n  font: 12px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.ysbank-edit > textarea:focus,\n.ysbank-spec > textarea:focus {\n  border-color: rgba(32, 113, 224, 0.6);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.12);\n}\n.ysbank-preview {\n  margin-top: 10px;\n  max-height: 150px;\n  overflow: auto;\n  padding: 10px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #56655e;\n  font: 11px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n\n.ysbank-foot,\n.ysscan-foot {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 15px 22px 19px;\n}\n.ysbank-foot button,\n.ysscan-foot button {\n  padding: 7px 14px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 10px;\n  background: #ffffff;\n  color: #3b4a44;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;\n}\n.ysbank-foot button:hover,\n.ysscan-foot button:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  color: #1559b8;\n  background: #edf4ff;\n}\n.ysbank-foot button.primary,\n.ysscan-foot button.primary {\n  background: #2071e0;\n  border-color: #2071e0;\n  color: #ffffff;\n  font-weight: 600;\n}\n.ysbank-foot button.primary:hover,\n.ysscan-foot button.primary:hover {\n  background: #1559b8;\n  border-color: #1559b8;\n  color: #ffffff;\n}\n.ysscan-foot button.danger {\n  color: #be123c;\n}\n.ysscan-foot button.danger:hover {\n  border-color: rgba(190, 18, 60, 0.4);\n  color: #be123c;\n  background: #fce8ed;\n}\n.ysscan-foot button[data-act=\"testnotify\"] {\n  flex-basis: 100%;\n  padding: 11px 14px;\n  font-size: 13px;\n  font-weight: 650;\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.28);\n  background: #fdf1e3;\n  box-shadow: none;\n}\n.ysscan-foot button[data-act=\"testnotify\"]:hover {\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.5);\n  background: #fbe6cf;\n}\n\n.ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat {\n  margin: 14px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.7;\n  white-space: pre-wrap;\n}\n.ysscan-list {\n  flex: 1;\n  min-height: 180px;\n  margin: 12px 22px 0;\n  padding: 10px 13px;\n  overflow: auto;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #46564f;\n  font: 12px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n@media (prefers-color-scheme: dark) {\n  .ysbank-panel,\n  .ysscan-panel {\n    color: #eaf1fb;\n    background: rgba(18, 27, 44, 0.97);\n    border-color: rgba(255, 255, 255, 0.08);\n  }\n  .ysbank-head,\n  .ysscan-head { background: linear-gradient(180deg, #1c2a42 0%, #16233a 100%); border-bottom-color: rgba(255, 255, 255, 0.08); }\n  .ysbank-title, .ysscan-title { color: #eaf1fb; }\n  .ysbank-sub, .ysscan-sub { color: #8ea3c0; }\n  .ysbank-tabs { background: rgba(255, 255, 255, 0.06); }\n  .ysbank-tabs button { color: #a9bad4; }\n  .ysbank-tabs button.on { background: rgba(255, 255, 255, 0.1); color: #8ab6ff; }\n  .ysbank-edit > textarea, .ysbank-spec > textarea, .ysbank-preview, .ysscan-list { background: rgba(255, 255, 255, 0.04); color: #d7e3f5; border-color: rgba(255, 255, 255, 0.1); }\n  .ysbank-foot button, .ysscan-foot button { background: rgba(255, 255, 255, 0.05); color: #c4d2e8; border-color: rgba(255, 255, 255, 0.12); }\n  .ysbank-status, .ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat { background: rgba(76, 148, 245, 0.15); color: #9cc4ff; }\n}\n\n/* ============ 优学·习通 · 篡改猴菜单卡片 ============ */\n.ysmenu-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483602;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysmenu-panel {\n  width: min(440px, 92vw);\n  padding: 18px 18px 16px;\n  color: #13203a;\n  background: rgba(252, 253, 255, 0.97);\n  border: 1px solid rgba(255, 255, 255, 0.75);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  box-sizing: border-box;\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysmenu-panel * { box-sizing: border-box; }\n.ysmenu-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 2px 12px;\n}\n.ysmenu-title {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  font-size: 17px;\n  font-weight: 680;\n  letter-spacing: 0.2px;\n  color: #13203a;\n}\n.ysmenu-logo {\n  width: 26px;\n  height: 26px;\n  flex: 0 0 26px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  background: #f2f2f2;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  color: #0c0d10;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysmenu-logo svg {\n  display: block;\n  width: 21px;\n  height: 21px;\n}\n.ysmenu-sub {\n  margin: 4px 0 0 35px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysmenu-x {\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysmenu-x:hover { background: #eaf1fb; color: #13203a; }\n.ysmenu-list { display: flex; flex-direction: column; gap: 8px; }\n.ysmenu-card,\n.ysmenu-test {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 11px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.09);\n  border-radius: 14px;\n  background: #ffffff;\n  color: #13203a;\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease, background 0.16s ease;\n}\n.ysmenu-card:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  background: linear-gradient(180deg, #f3f8ff 0%, #ffffff 100%);\n  box-shadow: 0 12px 22px -16px rgba(18, 86, 178, 0.55);\n  transform: translateY(-1px);\n}\n.ysmenu-card:active { transform: translateY(0); }\n.ysmenu-ico {\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  background: #e7f0fd;\n  color: #2071e0;\n}\n.ysmenu-ico svg { display: block; width: 18px; height: 18px; }\n.ysmenu-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ysmenu-copy b {\n  font-size: 13.5px;\n  font-weight: 650;\n  color: #13203a;\n  line-height: 1.35;\n}\n.ysmenu-copy small {\n  font-size: 11px;\n  line-height: 1.5;\n  color: #7c8da6;\n}\n.ysmenu-arrow {\n  flex: 0 0 auto;\n  color: #a6b3c5;\n  font-size: 18px;\n  line-height: 1;\n  transition: transform 0.16s ease, color 0.16s ease;\n}\n.ysmenu-card:hover .ysmenu-arrow { color: #2071e0; transform: translateX(2px); }\n.ysmenu-card.is-done .ysmenu-ico { background: #2071e0; color: #ffffff; }\n.ysmenu-card.is-done .ysmenu-arrow { color: #2071e0; }\n\n.ysmenu-test {\n  margin-top: 12px;\n  padding: 10px 12px;\n  border-style: dashed;\n  border-color: rgba(32, 113, 224, 0.28);\n  background: linear-gradient(180deg, #f4f8ff 0%, #fbfdff 100%);\n}\n.ysmenu-test:hover {\n  border-color: rgba(32, 113, 224, 0.55);\n  background: #eef5ff;\n}\n.ysmenu-test .ysmenu-ico.is-soft {\n  background: #ffffff;\n  color: #2071e0;\n  box-shadow: 0 0 0 1px rgba(32, 113, 224, 0.16);\n}\n.ysmenu-test-status {\n  flex: 0 0 auto;\n  max-width: 132px;\n  font-size: 10.5px;\n  line-height: 1.4;\n  color: #2071e0;\n  text-align: right;\n}\n@media (prefers-color-scheme: dark) {\n  .ysmenu-panel { color: #eaf1fb; background: rgba(20, 30, 48, 0.97); border-color: rgba(255, 255, 255, 0.08); }\n  .ysmenu-title, .ysmenu-card, .ysmenu-test, .ysmenu-copy b { color: #eaf1fb; }\n  .ysmenu-sub, .ysmenu-copy small, .ysmenu-test-status { color: #8fa3c0; }\n  .ysmenu-x { color: #8fa3c0; }\n  .ysmenu-x:hover { background: rgba(255, 255, 255, 0.07); color: #ffffff; }\n  .ysmenu-card, .ysmenu-test { background: #1b2942; border-color: rgba(188, 212, 248, 0.12); }\n  .ysmenu-card:hover { background: #203152; border-color: rgba(76, 148, 245, 0.5); }\n  .ysmenu-test { background: rgba(76, 148, 245, 0.1); }\n  .ysmenu-ico { background: rgba(76, 148, 245, 0.16); color: #8ab6ff; }\n}\n";

  const createStyleSheet = (cssText) => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(cssText);
    return sheet;
  };

  const createShadowMountNode = () => {
    const host = document.createElement("div");
    host.setAttribute("data-ys-host", "1");
    const mountNode = document.createElement("div");
    const shadowRoot = host.attachShadow({ mode: "closed" });
    document.body.append(host);
    try { window.__ysPanelHostEl = host; } catch (e) {}
    shadowRoot.appendChild(mountNode);
    try {
      shadowRoot.adoptedStyleSheets = [createStyleSheet(YS_PANEL_CSS)];
    } catch (e) {
      const styleEl = document.createElement("style");
      styleEl.textContent = YS_PANEL_CSS;
      shadowRoot.appendChild(styleEl);
    }
    return mountNode;
  };

  const pageUrl = _unsafeWindow.location.href;
  if (pageUrl.includes("zhihuishu.com")) {
    try { hookWebpack(); } catch (e) {}
    try { hookError(); } catch (e) {}
  }

  const mountApp = () => {
    // 面板只在顶层窗口挂载一次；iframe 里仅运行答题 / 视频等核心逻辑
    try {
      const w = typeof _unsafeWindow !== "undefined" && _unsafeWindow ? _unsafeWindow : window;
      if (w.self !== w.top) return;
      if (window.__ysPanelHostEl && document.body.contains(window.__ysPanelHostEl)) return;
    } catch (e) {}
    const app = vue.createApp(YsApp);
    app.use(pinia.createPinia());
    app.mount(createShadowMountNode());
    try { if (typeof ysStartAutoUpdate === "function") ysStartAutoUpdate(); } catch (e) {}
  };

  const bootTimer = setInterval(() => {
    if (document.readyState !== "complete") return;
    clearInterval(bootTimer);
    mountApp();
    // 课程页局部刷新会替换 body 子节点，面板丢失时自动补挂
    setInterval(() => {
      try {
        const host = window.__ysPanelHostEl;
        if (!host || !document.body.contains(host)) mountApp();
      } catch (e) {}
    }, 5000);
  }, 100);


  /* ============================================================
   * 篡改猴菜单 · 展开卡片（入口一）
   * 三个功能卡片：题目扫描 / 规范复制 / 答案填写；下方为提醒测试卡片。
   * ============================================================ */
  let ysOverlayCssInjected = false;
  const ysEnsureOverlayCss = () => {
    if (ysOverlayCssInjected) return;
    ysOverlayCssInjected = true;
    try {
      const cssText = typeof YS_OVERLAY_CSS !== "undefined" ? YS_OVERLAY_CSS : "";
      if (!cssText) return;
      if (typeof GM_addStyle === "function") {
        GM_addStyle(cssText);
      } else {
        const styleEl = document.createElement("style");
        styleEl.textContent = cssText;
        document.head.appendChild(styleEl);
      }
    } catch (e) {}
  };
  const YS_MENU_ICON = {
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="12" rx="2.5"/><path d="M15.5 5.5A2.5 2.5 0 0 0 13 3H6.5A2.5 2.5 0 0 0 4 5.5V15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 8.5h8M8 12.5h5"/><path d="m8 16.5 1.8 1.8L13 15"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>'
  };
  const ysMenuClose = () => {
    try {
      const mask = document.querySelector(".ysmenu-mask");
      if (mask) mask.style.display = "none";
    } catch (e) {}
  };
  const ysMenuStartScan = () => {
    ysMenuClose();
    try { ysScanOpenPanel(); } catch (e) {}
    try {
      Promise.resolve(ysScanCurrentPage(true))
        .then((n) => {
          ysScanLog("题目扫描完成：新增 " + n + " 题；已做过的题目已同时保存页面上的正确答案", "success");
          try { ysScanRenderPanel(); } catch (e) {}
        })
        .catch(() => {});
    } catch (e) {}
  };
  const ysOpenMenuCard = () => {
    try {
      if (!document.body) return;
      ysEnsureOverlayCss();
      let mask = document.querySelector(".ysmenu-mask");
      if (mask && mask.getAttribute("data-ys-v") !== "2") { mask.remove(); mask = null; }
      if (!mask) {
        mask = document.createElement("div");
        mask.className = "ysmenu-mask";
        mask.setAttribute("data-ys-v", "2");
        mask.innerHTML = [
          '<div class="ysmenu-panel" role="dialog" aria-label="优学·习通菜单卡片">',
          '  <div class="ysmenu-head">',
          '    <div><div class="ysmenu-title"><span class="ysmenu-logo">' + YS_LOGO_SVG + '</span>优学·习通</div><div class="ysmenu-sub">选择接下来要做的事</div></div>',
          '    <button type="button" class="ysmenu-x" data-act="close" aria-label="关闭">×</button>',
          '  </div>',
          '  <div class="ysmenu-list">',
          '    <button type="button" class="ysmenu-card" data-act="scan">',
          '      <span class="ysmenu-ico">' + YS_MENU_ICON.scan + '</span>',
          '      <span class="ysmenu-copy"><b>题目扫描</b><small>扫描当前页题目；已做过的题会一并保存页面上的正确答案</small></span>',
          '      <span class="ysmenu-arrow">›</span>',
          '    </button>',
          '    <button type="button" class="ysmenu-card" data-act="spec">',
          '      <span class="ysmenu-ico">' + YS_MENU_ICON.copy + '</span>',
          '      <span class="ysmenu-copy"><b>规范复制</b><small>复制思考结果规范，直接交给其他 AI 整理题目</small></span>',
          '      <span class="ysmenu-arrow">›</span>',
          '    </button>',
          '    <button type="button" class="ysmenu-card" data-act="bank">',
          '      <span class="ysmenu-ico">' + YS_MENU_ICON.bank + '</span>',
          '      <span class="ysmenu-copy"><b>答案填写</b><small>打开思考结果弹窗，导入课程题目与答案</small></span>',
          '      <span class="ysmenu-arrow">›</span>',
          '    </button>',
          '  </div>',
          '  <button type="button" class="ysmenu-test" data-act="testnotify">',
          '    <span class="ysmenu-ico is-soft">' + YS_MENU_ICON.bell + '</span>',
          '    <span class="ysmenu-copy"><b>提醒测试</b><small>发送一条测试提醒，确认通知能够正常到达</small></span>',
          '    <span class="ysmenu-test-status" data-role="test-status"></span>',
          '  </button>',
          '</div>'
        ].join("");
        document.body.appendChild(mask);
        mask.addEventListener("click", (event) => {
          const target = event.target;
          const btn = target && target.closest ? target.closest("[data-act]") : null;
          if (target === mask) { ysMenuClose(); return; }
          if (!btn) return;
          const act = btn.getAttribute("data-act");
          if (act === "close") { ysMenuClose(); return; }
          if (act === "scan") { ysMenuStartScan(); return; }
          if (act === "bank") {
            ysMenuClose();
            try { if (typeof window.__ysOpenBankDialog === "function") window.__ysOpenBankDialog(); } catch (e) {}
            return;
          }
          if (act === "spec") {
            Promise.resolve(ysCopyText(ANSWER_BANK_SPEC)).then((ok) => {
              btn.classList.toggle("is-done", !!ok);
              const small = btn.querySelector("small");
              if (small) small.textContent = ok ? "已复制规范" : "复制失败，请再点一次";
              setTimeout(() => {
                btn.classList.remove("is-done");
                if (small) small.textContent = "复制思考结果规范，直接交给其他 AI 整理题目";
              }, 2600);
            });
            return;
          }
          if (act === "testnotify") {
            // 提醒测试不看提醒开关状态：开或关都直接发送一条测试提醒
            try { ysNotifyTest(true); } catch (e) {}
            const statusEl = mask.querySelector('[data-role="test-status"]');
            if (statusEl) statusEl.textContent = "已发送测试提醒";
            return;
          }
        });
        document.addEventListener("keydown", (event) => {
          if (event.key === "Escape") ysMenuClose();
        });
      }
      mask.style.display = "flex";
    } catch (e) {}
  };

  // 篡改猴菜单：只保留两个入口
  try {
    let ysMenuIsTop = false;
    try { ysMenuIsTop = window.top === window.self; } catch (e) {}
    if (ysMenuIsTop && typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("优学·习通 · 展开卡片", ysOpenMenuCard);
      // 入口二固定显示「关闭提醒」，不随提醒状态改变；点击始终关闭提醒（已是关闭状态则保持不变）
      GM_registerMenuCommand("优学·习通 · 关闭提醒", () => {
        const alreadyMuted = ysNotifyMuted();
        ysNotifySetMuted(true);
        try { const box = document.getElementById("ys-notify-overlay"); if (box) box.remove(); } catch (e) {}
        ysScanLog(alreadyMuted ? "提醒保持关闭状态" : "已关闭提醒", "warning");
      });
    }
  } catch (e) {}

  // ===== 思考结果库：篡改猴菜单 + 独立导入弹窗（不依赖主面板，避免面板异常时不可用）=====
  try {
    const ysBankCss = "/* ============ 优学·习通 · 弹层视觉（注入到页面，匹配影子根之外的对话框） ============ */\n.ysbank-mask,\n.ysscan-mask {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysbank-mask { z-index: 2147483600; }\n.ysscan-mask { z-index: 2147483601; }\n\n.ysbank-panel,\n.ysscan-panel {\n  display: flex;\n  flex-direction: column;\n  width: min(720px, 92vw);\n  max-height: 86vh;\n  overflow: hidden;\n  color: #13203a;\n  background: rgba(252, 253, 252, 0.96);\n  border: 1px solid rgba(255, 255, 255, 0.7);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysscan-panel { width: min(700px, 92vw); }\n.ysbank-panel *,\n.ysscan-panel * { box-sizing: border-box; }\n\n.ysbank-head,\n.ysscan-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 18px 22px 14px;\n  background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);\n  border-bottom: 1px solid rgba(18, 42, 84, 0.08);\n}\n.ysbank-title,\n.ysscan-title {\n  font-size: 16px;\n  font-weight: 650;\n  letter-spacing: 0.2px;\n  color: #13203a;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ysbank-title::before,\n.ysscan-title::before {\n  content: \"\";\n  width: 24px;\n  height: 24px;\n  flex: 0 0 24px;\n  border-radius: 8px;\n  background-color: #f2f2f2;\n  background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20312%20312%27%3E%3Cpath%20d%3D%27M86.9%20297.7L90.9%20295.1L115.4%20237.9L154.9%20153.3L205.5%2063.8L233%2019.9L235%2014.6L233.5%2011.2L229.8%2011L224.6%2014.3L146.4%2087.4L137%2095L130%2098.3L122.2%2099.9L109.1%20100.2L103.2%2099.2L98.3%2096.6L93%2091.6L88.7%2084.7L82.1%2061.2L79.9%2059.8L77.5%2060.8L77.2%2065.1L81.5%2083.3L85.5%2091.6L92.5%2099.7L99.2%20104.2L105.7%20106.1L128.4%20105.1L136.7%20102.2L147.1%2094.8L218.9%2028.7L197.9%2059L166.9%20107.9L152.7%20131.4L140.9%20154.3L112%20216.6L97.6%20252.1L83.5%20295.2L83.8%20297.2L86.9%20297.7Z%27%20fill%3D%27%230c0d10%27%2F%3E%3C%2Fsvg%3E\");\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: 84%;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysbank-sub,\n.ysscan-sub {\n  margin-top: 5px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysbank-x,\n.ysscan-x {\n  flex: 0 0 auto;\n  width: 30px;\n  height: 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-x:hover,\n.ysscan-x:hover { background: #eaf1fb; color: #13203a; }\n\n.ysbank-status {\n  margin: 12px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  max-height: 92px;\n  overflow: auto;\n}\n.ysbank-status.warn {\n  border-color: rgba(180, 83, 9, 0.22);\n  background: #fdf1e3;\n  color: #8a4a0f;\n}\n\n.ysbank-tabs {\n  display: inline-flex;\n  align-self: flex-start;\n  gap: 3px;\n  margin: 12px 22px 0;\n  padding: 3px;\n  border-radius: 11px;\n  background: #eff3fa;\n}\n.ysbank-tabs button {\n  border: 0;\n  background: transparent;\n  padding: 5px 14px;\n  border-radius: 8px;\n  color: #5d6f8a;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysbank-tabs button.on {\n  background: #ffffff;\n  color: #1559b8;\n  font-weight: 650;\n  box-shadow: 0 1px 2px rgba(14, 34, 70, 0.08), 0 4px 10px -6px rgba(14, 34, 70, 0.2);\n}\n\n.ysbank-body {\n  flex: 1;\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  padding: 12px 22px 0;\n}\n.ysbank-edit > textarea,\n.ysbank-spec > textarea {\n  width: 100%;\n  flex: 1;\n  min-height: 210px;\n  resize: vertical;\n  padding: 12px 13px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 12px;\n  background: #fbfdff;\n  color: #1d2c26;\n  font: 12px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.ysbank-edit > textarea:focus,\n.ysbank-spec > textarea:focus {\n  border-color: rgba(32, 113, 224, 0.6);\n  box-shadow: 0 0 0 3px rgba(32, 113, 224, 0.12);\n}\n.ysbank-preview {\n  margin-top: 10px;\n  max-height: 150px;\n  overflow: auto;\n  padding: 10px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #56655e;\n  font: 11px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n\n.ysbank-foot,\n.ysscan-foot {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 15px 22px 19px;\n}\n.ysbank-foot button,\n.ysscan-foot button {\n  padding: 7px 14px;\n  border: 1px solid rgba(18, 42, 84, 0.12);\n  border-radius: 10px;\n  background: #ffffff;\n  color: #3b4a44;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;\n}\n.ysbank-foot button:hover,\n.ysscan-foot button:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  color: #1559b8;\n  background: #edf4ff;\n}\n.ysbank-foot button.primary,\n.ysscan-foot button.primary {\n  background: #2071e0;\n  border-color: #2071e0;\n  color: #ffffff;\n  font-weight: 600;\n}\n.ysbank-foot button.primary:hover,\n.ysscan-foot button.primary:hover {\n  background: #1559b8;\n  border-color: #1559b8;\n  color: #ffffff;\n}\n.ysscan-foot button.danger {\n  color: #be123c;\n}\n.ysscan-foot button.danger:hover {\n  border-color: rgba(190, 18, 60, 0.4);\n  color: #be123c;\n  background: #fce8ed;\n}\n.ysscan-foot button[data-act=\"testnotify\"] {\n  flex-basis: 100%;\n  padding: 11px 14px;\n  font-size: 13px;\n  font-weight: 650;\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.28);\n  background: #fdf1e3;\n  box-shadow: none;\n}\n.ysscan-foot button[data-act=\"testnotify\"]:hover {\n  color: #7a4a0c;\n  border-color: rgba(180, 83, 9, 0.5);\n  background: #fbe6cf;\n}\n\n.ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat {\n  margin: 14px 22px 0;\n  padding: 10px 12px;\n  border: 1px solid rgba(32, 113, 224, 0.16);\n  border-radius: 12px;\n  background: #e7f0fd;\n  color: #1559b8;\n  font-size: 12px;\n  line-height: 1.7;\n  white-space: pre-wrap;\n}\n.ysscan-list {\n  flex: 1;\n  min-height: 180px;\n  margin: 12px 22px 0;\n  padding: 10px 13px;\n  overflow: auto;\n  border: 1px solid rgba(18, 42, 84, 0.08);\n  border-radius: 12px;\n  background: #ffffff;\n  color: #46564f;\n  font: 12px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  white-space: pre-wrap;\n}\n@media (prefers-color-scheme: dark) {\n  .ysbank-panel,\n  .ysscan-panel {\n    color: #eaf1fb;\n    background: rgba(18, 27, 44, 0.97);\n    border-color: rgba(255, 255, 255, 0.08);\n  }\n  .ysbank-head,\n  .ysscan-head { background: linear-gradient(180deg, #1c2a42 0%, #16233a 100%); border-bottom-color: rgba(255, 255, 255, 0.08); }\n  .ysbank-title, .ysscan-title { color: #eaf1fb; }\n  .ysbank-sub, .ysscan-sub { color: #8ea3c0; }\n  .ysbank-tabs { background: rgba(255, 255, 255, 0.06); }\n  .ysbank-tabs button { color: #a9bad4; }\n  .ysbank-tabs button.on { background: rgba(255, 255, 255, 0.1); color: #8ab6ff; }\n  .ysbank-edit > textarea, .ysbank-spec > textarea, .ysbank-preview, .ysscan-list { background: rgba(255, 255, 255, 0.04); color: #d7e3f5; border-color: rgba(255, 255, 255, 0.1); }\n  .ysbank-foot button, .ysscan-foot button { background: rgba(255, 255, 255, 0.05); color: #c4d2e8; border-color: rgba(255, 255, 255, 0.12); }\n  .ysbank-status, .ysscan-copygroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ysscan-opt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 11px;\n  border: 1px dashed rgba(32, 113, 224, 0.38);\n  border-radius: 10px;\n  background: #f2f7ff;\n  color: #1559b8;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1.4;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.ysscan-opt:hover {\n  border-color: rgba(32, 113, 224, 0.65);\n  background: #e8f1fd;\n}\n.ysscan-opt input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: #2071e0;\n  cursor: pointer;\n}\n\n.ysscan-stat { background: rgba(76, 148, 245, 0.15); color: #9cc4ff; }\n}\n\n/* ============ 优学·习通 · 篡改猴菜单卡片 ============ */\n.ysmenu-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483602;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(8, 22, 48, 0.36);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n.ysmenu-panel {\n  width: min(440px, 92vw);\n  padding: 18px 18px 16px;\n  color: #13203a;\n  background: rgba(252, 253, 255, 0.97);\n  border: 1px solid rgba(255, 255, 255, 0.75);\n  border-radius: 20px;\n  box-shadow: 0 32px 72px -24px rgba(8, 26, 58, 0.5), 0 0 0 1px rgba(18, 42, 84, 0.08);\n  box-sizing: border-box;\n  font-size: 13px;\n  line-height: 1.5;\n}\n.ysmenu-panel * { box-sizing: border-box; }\n.ysmenu-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 2px 12px;\n}\n.ysmenu-title {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  font-size: 17px;\n  font-weight: 680;\n  letter-spacing: 0.2px;\n  color: #13203a;\n}\n.ysmenu-logo {\n  width: 26px;\n  height: 26px;\n  flex: 0 0 26px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  background: #f2f2f2;\n  border: 1px solid rgba(18, 42, 84, 0.10);\n  color: #0c0d10;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n.ysmenu-logo svg {\n  display: block;\n  width: 21px;\n  height: 21px;\n}\n.ysmenu-sub {\n  margin: 4px 0 0 35px;\n  font-size: 11.5px;\n  color: #7c8da6;\n}\n.ysmenu-x {\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: #8493a8;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.ysmenu-x:hover { background: #eaf1fb; color: #13203a; }\n.ysmenu-list { display: flex; flex-direction: column; gap: 8px; }\n.ysmenu-card,\n.ysmenu-test {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 11px 12px;\n  border: 1px solid rgba(18, 42, 84, 0.09);\n  border-radius: 14px;\n  background: #ffffff;\n  color: #13203a;\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease, background 0.16s ease;\n}\n.ysmenu-card:hover {\n  border-color: rgba(32, 113, 224, 0.45);\n  background: linear-gradient(180deg, #f3f8ff 0%, #ffffff 100%);\n  box-shadow: 0 12px 22px -16px rgba(18, 86, 178, 0.55);\n  transform: translateY(-1px);\n}\n.ysmenu-card:active { transform: translateY(0); }\n.ysmenu-ico {\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  background: #e7f0fd;\n  color: #2071e0;\n}\n.ysmenu-ico svg { display: block; width: 18px; height: 18px; }\n.ysmenu-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ysmenu-copy b {\n  font-size: 13.5px;\n  font-weight: 650;\n  color: #13203a;\n  line-height: 1.35;\n}\n.ysmenu-copy small {\n  font-size: 11px;\n  line-height: 1.5;\n  color: #7c8da6;\n}\n.ysmenu-arrow {\n  flex: 0 0 auto;\n  color: #a6b3c5;\n  font-size: 18px;\n  line-height: 1;\n  transition: transform 0.16s ease, color 0.16s ease;\n}\n.ysmenu-card:hover .ysmenu-arrow { color: #2071e0; transform: translateX(2px); }\n.ysmenu-card.is-done .ysmenu-ico { background: #2071e0; color: #ffffff; }\n.ysmenu-card.is-done .ysmenu-arrow { color: #2071e0; }\n\n.ysmenu-test {\n  margin-top: 12px;\n  padding: 10px 12px;\n  border-style: dashed;\n  border-color: rgba(32, 113, 224, 0.28);\n  background: linear-gradient(180deg, #f4f8ff 0%, #fbfdff 100%);\n}\n.ysmenu-test:hover {\n  border-color: rgba(32, 113, 224, 0.55);\n  background: #eef5ff;\n}\n.ysmenu-test .ysmenu-ico.is-soft {\n  background: #ffffff;\n  color: #2071e0;\n  box-shadow: 0 0 0 1px rgba(32, 113, 224, 0.16);\n}\n.ysmenu-test-status {\n  flex: 0 0 auto;\n  max-width: 132px;\n  font-size: 10.5px;\n  line-height: 1.4;\n  color: #2071e0;\n  text-align: right;\n}\n@media (prefers-color-scheme: dark) {\n  .ysmenu-panel { color: #eaf1fb; background: rgba(20, 30, 48, 0.97); border-color: rgba(255, 255, 255, 0.08); }\n  .ysmenu-title, .ysmenu-card, .ysmenu-test, .ysmenu-copy b { color: #eaf1fb; }\n  .ysmenu-sub, .ysmenu-copy small, .ysmenu-test-status { color: #8fa3c0; }\n  .ysmenu-x { color: #8fa3c0; }\n  .ysmenu-x:hover { background: rgba(255, 255, 255, 0.07); color: #ffffff; }\n  .ysmenu-card, .ysmenu-test { background: #1b2942; border-color: rgba(188, 212, 248, 0.12); }\n  .ysmenu-card:hover { background: #203152; border-color: rgba(76, 148, 245, 0.5); }\n  .ysmenu-test { background: rgba(76, 148, 245, 0.1); }\n  .ysmenu-ico { background: rgba(76, 148, 245, 0.16); color: #8ab6ff; }\n}\n";
    let isTop = false;
    try { isTop = window.top === window.self; } catch (e) {}
    if (isTop && typeof GM_addStyle === 'function') GM_addStyle(ysBankCss);

    const ysBankSet = (v) => {
      try {
        const setter = typeof _GM_setValue === 'function' ? _GM_setValue : (typeof GM_setValue === 'function' ? GM_setValue : null);
        if (setter) setter(YS_BANK_KEY, v);
        else if (typeof localStorage !== 'undefined') localStorage.setItem(YS_BANK_KEY, v);
      } catch (e) { console.warn('[优学·习通] 文稿保存失败', e); }
      ysBankCache = { raw: null, parsed: null };
    };

    const ysOpenBankDialog = () => {
      try {
        if (!document.body) return;
        let mask = document.querySelector('.ysbank-mask');
        if (mask && mask.getAttribute('data-ys-v') === '2') { mask.style.display = 'flex'; return; }
        if (mask) mask.remove();
        mask = document.createElement('div');
        mask.className = 'ysbank-mask';
        mask.setAttribute('data-ys-v', '2');
        mask.innerHTML = [
          '<div class="ysbank-panel">',
          '  <div class="ysbank-head"><div><div class="ysbank-title">思考结果</div>',
          '  <div class="ysbank-sub">本地匹配 · 不联网 · 逐题按节奏推进 · 解放双手 · 随时可从菜单再次打开</div></div>',
          '  <button class="ysbank-x" data-act="close" title="关闭">×</button></div>',
          '  <div class="ysbank-status"></div>',
          '',
          '  <div class="ysbank-body">',
          '    <div class="ysbank-edit" style="flex:1;display:flex;flex-direction:column"><textarea spellcheck="false" placeholder="把整理好的课程题目与答案粘贴到这里，然后点「保存并校验」。格式见「复制规范」。"></textarea>',
          '    <div class="ysbank-preview"></div></div>',
          '',
          '  </div>',
          '  <div class="ysbank-foot">',
          '    <button class="primary" data-act="save">保存并校验</button>',
          '    <button data-act="example">填入示例（演示用）</button>',
          '    <button data-act="copy">复制规范</button>',
          '    <button data-act="clear">清空文稿</button>',
          '  </div></div>'
        ].join('');
        document.body.appendChild(mask);

        const $ = (sel) => mask.querySelector(sel);
        const editArea = $('.ysbank-edit textarea');
        const statusEl = $('.ysbank-status');
        const previewEl = $('.ysbank-preview');
        editArea.value = ysBankState().raw || '';

        const render = () => {
          const parsed = ysBankState().parsed;
          const n = parsed.items.length;
          const srcName = { json: 'JSON 数组', text: '结构化文本', empty: '空', none: '未识别' }[parsed.mode] || parsed.mode;
          let text = n
            ? '已保存 ' + n + ' 题 · 来源格式：' + srcName + ' · 命中后按「冷却秒数」逐题作答'
            : '当前没有可用文稿';
          if (parsed.warnings.length) text += '\n⚠ ' + parsed.warnings.join('\n⚠ ');
          statusEl.textContent = text;
          statusEl.className = 'ysbank-status' + (parsed.warnings.length ? ' warn' : '');
          const rows = parsed.items.slice(0, 30).map((it) => {
            const stem = it.stem.length > 34 ? it.stem.slice(0, 34) + '…' : it.stem;
            const ans = it.answer.replace(/\n/g, ' ⏎ ');
            return '[' + it.id + '] ' + (it.type || '自动') + ' · ' + stem + '\n     → ' + ans;
          });
          if (parsed.items.length > 30) rows.push('…… 其余 ' + (parsed.items.length - 30) + ' 题已载入');
          previewEl.textContent = rows.length ? rows.join('\n') : '暂无可预览的题目';
        };
        render();

        const copySpec = () => {
          const done = () => {
            const old = statusEl.textContent;
            statusEl.textContent = '已复制规范';
            setTimeout(() => { statusEl.textContent = old; }, 2200);
          };
          // 回退方案用临时 textarea，不依赖规范标签
          const fallbackCopy = () => {
            try {
              const ta = document.createElement('textarea');
              ta.value = ANSWER_BANK_SPEC;
              ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
              done();
            } catch (e) {}
          };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(ANSWER_BANK_SPEC).then(done, fallbackCopy);
              return;
            }
          } catch (e) {}
          fallbackCopy();
        };

        mask.addEventListener('click', (ev) => {
          const btn = ev.target && ev.target.closest ? ev.target.closest('[data-act],[data-tab]') : null;
          if (!btn && ev.target !== mask) return;
          if (ev.target === mask) { mask.style.display = 'none'; return; }
          const tab = btn.getAttribute('data-tab');
          if (tab) {
            $('.ysbank-edit').style.display = tab === 'edit' ? 'flex' : 'none';
            return;
          }
          const act = btn.getAttribute('data-act');
          if (act === 'close') mask.style.display = 'none';
          if (act === 'save') { ysBankSet(editArea.value); render(); }
          if (act === 'example') {
            editArea.value = ANSWER_BANK_EXAMPLE;
            statusEl.textContent = '已填入 5 道演示题，仅用于看格式。请替换成真实课程文稿后再点「保存并校验」。';
            statusEl.className = 'ysbank-status warn';
          }
          if (act === 'copy') copySpec();
          if (act === 'clear') {
            if (window.confirm('确定清空已保存的思考结果吗？')) {
              ysBankSet(''); editArea.value = ''; render();
            }
          }
        });
        const onKey = (ev) => { if (ev.key === 'Escape') mask.style.display = 'none'; };
        document.addEventListener('keydown', onKey);
      } catch (e) {
        console.warn('[优学·习通] 文稿弹窗打开失败', e);
      }
    };

    try { window.__ysOpenBankDialog = ysOpenBankDialog; } catch (e) {}
  } catch (e) {
    console.warn('[优学·习通] 思考结果菜单注册失败（不影响其他功能）', e);
  }


})(Vue, Pinia, rxjs, md5);
