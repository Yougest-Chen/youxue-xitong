# 优学·习通

面向超星学习通与智慧树的课程学习面板用户脚本（Tampermonkey / 篡改猴）。

- 脚本文件：`优学·习通.user.js`（本仓库根目录，唯一交付文件）
- 命名空间：`youxue.xitong`
- 当前版本：`2.1.0`
- 安装地址（raw）：`https://raw.githubusercontent.com/Yougest-Chen/youxue-xitong/main/%E4%BC%98%E5%AD%A6%C2%B7%E4%B9%A0%E9%80%9A.user.js`

功能概要：刷视频 / 答题 / 答题与刷视频 / 扫题 四选一；三模型并行作答与交叉校验（DeepSeek / 智谱清言 / 小米 MiMo，不预置任何 API Key）；本地答案文稿；题目扫描与已做题正确答案保存；结果页全题录入（含全部选项与正确项标记）与错题重做；视频 2 倍速、移出暂停拦截、冷却节奏控制；关于页与自动更新。

---

## 给 AI Agent 的安装指引

> 本节写给拿到本仓库的任何 AI Agent（Claude、Codex、Cursor、WorkBuddy 等）。
> 当用户说「把仓库里的脚本装进篡改猴 / 帮我安装这个脚本」时，请按下面步骤自行完成安装与核验，不要只把链接丢给用户。

### 目标

把本仓库的 `优学·习通.user.js` 安装（或更新）到用户浏览器的 Tampermonkey / 篡改猴扩展中，并确认生效。

### 步骤 0：先确认 / 安装篡改猴（Tampermonkey）扩展

脚本必须跑在篡改猴里，安装脚本前先确保浏览器已装好扩展。若尚未安装，请引导（或自行）完成：

1. **去官网下载篡改猴**：打开 Tampermonkey 官网 <https://www.tampermonkey.net/>，选择与当前浏览器对应的安装方式：
   - Chrome / Edge：进入 Chrome 网上应用店 <https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo> 点「添加至 Chrome / 扩展」；
   - 若网络无法访问商店，可从官网下载 `.crx` 离线包，用下面的开发者模式安装。
2. **打开浏览器扩展管理页并开启「开发者模式」**：
   - 地址栏输入 `chrome://extensions`（Edge 为 `edge://extensions`）回车；
   - 打开页面**右上角「开发者模式」开关**（见下图位置，开启后才会出现「加载已解压的扩展程序」以及支持拖入 `.crx` 安装）；
   - 离线安装时，把下载好的 `.crx` 直接拖进该页面，或点「加载已解压的扩展程序」选择解压后的扩展目录。
3. **确认扩展已启用**：扩展列表中应出现「篡改猴」，其 ID 为 `dhdgffkkebhmkfjojejmpbldmpobfkfo`，且卡片右下角开关为开启状态。
4. **打开「允许访问用户脚本」（完全运行权限）**：点击篡改猴卡片上的「详情」按钮，进入扩展详情页，找到 **「允许访问用户脚本」**（说明为「允许扩展程序访问和更改来自非 Google 商店的代码……」），把这个开关**打开**。不打开它，用户脚本无法完全运行。

> 若用户浏览器里已经有启用中的篡改猴，步骤 0 的第 1～3 项可跳过，但仍要确认第 4 项「允许访问用户脚本」已开启，再进入步骤 1。

### 步骤 1：拿到脚本文件

仓库根目录的 `优学·习通.user.js` 即最终脚本，可直接安装，无需构建、无需依赖其他文件。
若用户本地已有该文件，优先使用用户指定的那份。

### 步骤 2：让浏览器打开安装确认页

Tampermonkey 会拦截 `.user.js` 的加载并弹出「安装 / 更新用户脚本」确认页（扩展页地址形如 `chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo/ask.html?...`）。任选一种方式触发：

- **方式 A（最稳，推荐）**：本地临时 HTTP 服务 + 浏览器打开。
  1. 把脚本复制到一个临时目录，例如 `cp 优学·习通.user.js /tmp/tm_serve/youxue.user.js`
  2. 启动静态服务：`python3 -m http.server 8897 --bind 127.0.0.1 --directory /tmp/tm_serve`（后台运行，用完关闭）
  3. 让浏览器新标签打开 `http://127.0.0.1:8897/youxue.user.js`
- **方式 B**：直接让浏览器打开 raw 安装地址（需网络可达）：
  `https://raw.githubusercontent.com/Yougest-Chen/youxue-xitong/main/%E4%BC%98%E5%AD%A6%C2%B7%E4%B9%A0%E9%80%9A.user.js`
- **方式 C**：用浏览器自动化工具（Playwright / browser-use / computer-use）打开上述任一地址。

### 步骤 3：点击确认页上的安装按钮

确认页的按钮文字可能是「安装」「更新」或「重新安装」（取决于是否已装过及版本号变化）。通过页面脚本或自动化点击即可：

```js
(function () {
  var btns = Array.from(document.querySelectorAll('input.button, button'));
  var btn = btns.find(function (b) {
    var t = (b.value || b.innerText || '').trim();
    return t === '安装' || t === '更新' || t === '重新安装';
  });
  if (!btn) return 'not_found:' + btns.map(function (b) { return (b.value || b.innerText || '').trim(); }).join('|');
  btn.click();
  return 'clicked:' + ((btn.value || btn.innerText || '').trim());
})()
```

在 macOS + Chrome 下，可用 AppleScript 在一个会话内完成「打开标签 → 延迟 → 执行上述 JS」：

```applescript
tell application "Google Chrome"
  activate
  tell front window
    set newTab to make new tab at end of tabs with properties {URL:"http://127.0.0.1:8897/youxue.user.js"}
    set active tab index to (count of tabs)
  end tell
  delay 3
  set u to URL of active tab of front window
  if u contains "ask.html" then
    set js to read POSIX file "/tmp/tm_click.js" as «class utf8»
    set res to execute active tab of front window javascript js
  else
    set res to "not_ask:" & u
  end if
  return res
end tell
```

> 若当前浏览器未启用「允许 Apple Events 中的 JavaScript」，改用浏览器自动化工具或提示用户在确认页手动点一次按钮。

### 步骤 4：核验是否真正写入

点击安装后，Tampermonkey 会把脚本写入扩展本地存储。确认写入成功再向用户报告完成。

- Chrome 扩展目录：`~/Library/Application Support/Google/Chrome/Default/Local Extension Settings/dhdgffkkebhmkfjojejmpbldmpobfkfo/`（Windows / Linux 请找对应浏览器的 User Data 下同名扩展 ID 目录）
- 用 `strings -n 8 *.ldb *.log | grep -c "YS_UPDATE_URL"` 等本脚本独有标识检查计数是否大于 0；若刚安装尚未落盘，等待 2 秒后复查。

### 步骤 5：收尾与告知用户

1. 关闭步骤 2 启动的临时 HTTP 服务。
2. 告诉用户刷新已打开的课程页即可生效。
3. 提醒首次使用需要在面板「答题」页展开 AI 通道，自行填写 DeepSeek / 智谱清言 / 小米 MiMo 的 API Key；脚本不预置任何密钥，配置只保存在用户本机。
4. 脚本已配置 `@updateURL` / `@downloadURL`，后续篡改猴会自动检查新版本；也可在「关于」页点「立即检查更新」。

### 注意事项

- 不要修改脚本里的 `@namespace`（`youxue.xitong`），否则会被篡改猴当成另一个脚本而重复安装。
- 版本升级后确认页按钮可能显示为「更新」；脚本内容相同但版本号变化时，按钮可能是「重新安装」。
- 若用户使用 Edge / QQ 浏览器，扩展 ID 与存储路径可能不同，安装流程一致，只需改用对应浏览器。

---

## 首次配置

1. 安装后在超星学习通或智慧树页面打开右下角「优学·习通」面板。
2. 「概览」页选择运行模式：刷视频 / 答题 / 答题与刷视频 / 扫题。
3. 「答题」页展开 AI 通道，填写至少一家模型的 API Key（DeepSeek / 智谱清言 / 小米 MiMo），三路都填可启用交叉校验。
4. 需要按自己的答案作答时，用篡改猴菜单「优学·习通 · 展开卡片」→「答案填写」导入 `===ANSWER_BANK v1===` 文稿；「题目扫描」可收集题目并一键复制题库。

## 许可

MIT
