var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// node_modules/.pnpm/@cloudflare+unenv-preset@2._5f203095c3344a503a562b2515b54134/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// node_modules/.pnpm/@cloudflare+unenv-preset@2._5f203095c3344a503a562b2515b54134/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// node_modules/.pnpm/wrangler@4.46.0_@cloudflare+workers-types@4.20251109.0/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// node_modules/.pnpm/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// node_modules/.pnpm/@cloudflare+unenv-preset@2._5f203095c3344a503a562b2515b54134/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var isWorkerdProcessV2 = globalThis.Cloudflare.compatibilityFlags.enable_nodejs_process_v2;
var unenvProcess = new Process({
  env: globalProcess.env,
  // `hrtime` is only available from workerd process v2
  hrtime: isWorkerdProcessV2 ? workerdProcess.hrtime : hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  // Always implemented by workerd
  env,
  // Only implemented in workerd v2
  hrtime: hrtime3,
  // Always implemented by workerd
  nextTick
} = unenvProcess;
var {
  _channel,
  _disconnect,
  _events,
  _eventsCount,
  _handleQueue,
  _maxListeners,
  _pendingMessage,
  _send,
  assert: assert2,
  disconnect,
  mainModule
} = unenvProcess;
var {
  // @ts-expect-error `_debugEnd` is missing typings
  _debugEnd,
  // @ts-expect-error `_debugProcess` is missing typings
  _debugProcess,
  // @ts-expect-error `_exiting` is missing typings
  _exiting,
  // @ts-expect-error `_fatalException` is missing typings
  _fatalException,
  // @ts-expect-error `_getActiveHandles` is missing typings
  _getActiveHandles,
  // @ts-expect-error `_getActiveRequests` is missing typings
  _getActiveRequests,
  // @ts-expect-error `_kill` is missing typings
  _kill,
  // @ts-expect-error `_linkedBinding` is missing typings
  _linkedBinding,
  // @ts-expect-error `_preload_modules` is missing typings
  _preload_modules,
  // @ts-expect-error `_rawDebug` is missing typings
  _rawDebug,
  // @ts-expect-error `_startProfilerIdleNotifier` is missing typings
  _startProfilerIdleNotifier,
  // @ts-expect-error `_stopProfilerIdleNotifier` is missing typings
  _stopProfilerIdleNotifier,
  // @ts-expect-error `_tickCallback` is missing typings
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  availableMemory,
  // @ts-expect-error `binding` is missing typings
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  // @ts-expect-error `domain` is missing typings
  domain,
  emit,
  emitWarning,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  // @ts-expect-error `initgroups` is missing typings
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  memoryUsage,
  // @ts-expect-error `moduleLoadList` is missing typings
  moduleLoadList,
  off,
  on,
  once,
  // @ts-expect-error `openStdin` is missing typings
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  // @ts-expect-error `reallyExit` is missing typings
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = isWorkerdProcessV2 ? workerdProcess : unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// node_modules/.pnpm/wrangler@4.46.0_@cloudflare+workers-types@4.20251109.0/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/utils/url.js
var splitPath = /* @__PURE__ */ __name((path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
}, "splitPath");
var splitRoutingPath = /* @__PURE__ */ __name((routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
}, "splitRoutingPath");
var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match, index) => {
    const mark = `@${index}`;
    groups.push([mark, match]);
    return mark;
  });
  return { groups, path };
}, "extractGroupsFromPath");
var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
}, "replaceGroupMarks");
var patternCache = {};
var getPattern = /* @__PURE__ */ __name((label) => {
  if (label === "*") {
    return "*";
  }
  const match = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match) {
    if (!patternCache[label]) {
      if (match[2]) {
        patternCache[label] = [label, match[1], new RegExp("^" + match[2] + "$")];
      } else {
        patternCache[label] = [label, match[1], true];
      }
    }
    return patternCache[label];
  }
  return null;
}, "getPattern");
var getPath = /* @__PURE__ */ __name((request) => {
  const match = request.url.match(/^https?:\/\/[^/]+(\/[^?]*)/);
  return match ? match[1] : "";
}, "getPath");
var getQueryStrings = /* @__PURE__ */ __name((url) => {
  const queryIndex = url.indexOf("?", 8);
  return queryIndex === -1 ? "" : "?" + url.slice(queryIndex + 1);
}, "getQueryStrings");
var getPathNoStrict = /* @__PURE__ */ __name((request) => {
  const result = getPath(request);
  return result.length > 1 && result[result.length - 1] === "/" ? result.slice(0, -1) : result;
}, "getPathNoStrict");
var mergePath = /* @__PURE__ */ __name((...paths) => {
  let p = "";
  let endsWithSlash = false;
  for (let path of paths) {
    if (p[p.length - 1] === "/") {
      p = p.slice(0, -1);
      endsWithSlash = true;
    }
    if (path[0] !== "/") {
      path = `/${path}`;
    }
    if (path === "/" && endsWithSlash) {
      p = `${p}/`;
    } else if (path !== "/") {
      p = `${p}${path}`;
    }
    if (path === "/" && p === "") {
      p = "/";
    }
  }
  return p;
}, "mergePath");
var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
  if (!path.match(/\:.+\?$/)) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
}, "checkOptionalParameter");
var _decodeURI = /* @__PURE__ */ __name((value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return /%/.test(value) ? decodeURIComponent_(value) : value;
}, "_decodeURI");
var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf(`?${key}`, 8);
    if (keyIndex2 === -1) {
      keyIndex2 = url.indexOf(`&${key}`, 8);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ?? (encoded = /[%+]/.test(url));
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(
      keyIndex + 1,
      valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex
    );
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      ;
      results[name].push(value);
    } else {
      results[name] ?? (results[name] = value);
    }
  }
  return key ? results[key] : results;
}, "_getQueryParam");
var getQueryParam = _getQueryParam;
var getQueryParams = /* @__PURE__ */ __name((url, key) => {
  return _getQueryParam(url, key, true);
}, "getQueryParams");
var decodeURIComponent_ = decodeURIComponent;

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/utils/cookie.js
var validCookieNameRegEx = /^[\w!#$%&'*.^`|~+-]+$/;
var validCookieValueRegEx = /^[ !#-:<-[\]-~]*$/;
var parse = /* @__PURE__ */ __name((cookie, name) => {
  const pairs = cookie.trim().split(";");
  return pairs.reduce((parsedCookie, pairStr) => {
    pairStr = pairStr.trim();
    const valueStartPos = pairStr.indexOf("=");
    if (valueStartPos === -1) {
      return parsedCookie;
    }
    const cookieName = pairStr.substring(0, valueStartPos).trim();
    if (name && name !== cookieName || !validCookieNameRegEx.test(cookieName)) {
      return parsedCookie;
    }
    let cookieValue = pairStr.substring(valueStartPos + 1).trim();
    if (cookieValue.startsWith('"') && cookieValue.endsWith('"')) {
      cookieValue = cookieValue.slice(1, -1);
    }
    if (validCookieValueRegEx.test(cookieValue)) {
      parsedCookie[cookieName] = decodeURIComponent_(cookieValue);
    }
    return parsedCookie;
  }, {});
}, "parse");
var _serialize = /* @__PURE__ */ __name((name, value, opt = {}) => {
  let cookie = `${name}=${value}`;
  if (opt && typeof opt.maxAge === "number" && opt.maxAge >= 0) {
    cookie += `; Max-Age=${Math.floor(opt.maxAge)}`;
  }
  if (opt.domain) {
    cookie += `; Domain=${opt.domain}`;
  }
  if (opt.path) {
    cookie += `; Path=${opt.path}`;
  }
  if (opt.expires) {
    cookie += `; Expires=${opt.expires.toUTCString()}`;
  }
  if (opt.httpOnly) {
    cookie += "; HttpOnly";
  }
  if (opt.secure) {
    cookie += "; Secure";
  }
  if (opt.sameSite) {
    cookie += `; SameSite=${opt.sameSite}`;
  }
  if (opt.partitioned) {
    cookie += "; Partitioned";
  }
  return cookie;
}, "_serialize");
var serialize = /* @__PURE__ */ __name((name, value, opt = {}) => {
  value = encodeURIComponent(value);
  return _serialize(name, value, opt);
}, "serialize");

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = /* @__PURE__ */ __name((value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
}, "raw");
var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context2, buffer) => {
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({ phase, buffer, context: context2 }))).then(
    (res) => Promise.all(
      res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context2, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
}, "resolveCallback");

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/utils/stream.js
var StreamingApi = class {
  static {
    __name(this, "StreamingApi");
  }
  constructor(writable, _readable) {
    this.abortSubscribers = [];
    this.writable = writable;
    this.writer = writable.getWriter();
    this.encoder = new TextEncoder();
    const reader = _readable.getReader();
    this.responseReadable = new ReadableStream({
      async pull(controller) {
        const { done, value } = await reader.read();
        done ? controller.close() : controller.enqueue(value);
      },
      cancel: /* @__PURE__ */ __name(() => {
        this.abortSubscribers.forEach((subscriber) => subscriber());
      }, "cancel")
    });
  }
  async write(input) {
    try {
      if (typeof input === "string") {
        input = this.encoder.encode(input);
      }
      await this.writer.write(input);
    } catch (e) {
    }
    return this;
  }
  async writeln(input) {
    await this.write(input + "\n");
    return this;
  }
  sleep(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }
  async close() {
    try {
      await this.writer.close();
    } catch (e) {
    }
  }
  async pipe(body) {
    this.writer.releaseLock();
    await body.pipeTo(this.writable, { preventClose: true });
    this.writer = this.writable.getWriter();
  }
  async onAbort(listener) {
    this.abortSubscribers.push(listener);
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/context.js
var __accessCheck = /* @__PURE__ */ __name((obj, member, msg) => {
  if (!member.has(obj))
    throw TypeError("Cannot " + msg);
}, "__accessCheck");
var __privateGet = /* @__PURE__ */ __name((obj, member, getter) => {
  __accessCheck(obj, member, "read from private field");
  return getter ? getter.call(obj) : member.get(obj);
}, "__privateGet");
var __privateAdd = /* @__PURE__ */ __name((obj, member, value) => {
  if (member.has(obj))
    throw TypeError("Cannot add the same private member more than once");
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
}, "__privateAdd");
var __privateSet = /* @__PURE__ */ __name((obj, member, value, setter) => {
  __accessCheck(obj, member, "write to private field");
  setter ? setter.call(obj, value) : member.set(obj, value);
  return value;
}, "__privateSet");
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setHeaders = /* @__PURE__ */ __name((headers, map = {}) => {
  Object.entries(map).forEach(([key, value]) => headers.set(key, value));
  return headers;
}, "setHeaders");
var _status;
var _executionCtx;
var _headers;
var _preparedHeaders;
var _res;
var _isFresh;
var Context = class {
  static {
    __name(this, "Context");
  }
  constructor(req, options) {
    this.env = {};
    this._var = {};
    this.finalized = false;
    this.error = void 0;
    __privateAdd(this, _status, 200);
    __privateAdd(this, _executionCtx, void 0);
    __privateAdd(this, _headers, void 0);
    __privateAdd(this, _preparedHeaders, void 0);
    __privateAdd(this, _res, void 0);
    __privateAdd(this, _isFresh, true);
    this.renderer = (content) => this.html(content);
    this.notFoundHandler = () => new Response();
    this.render = (...args) => this.renderer(...args);
    this.setRenderer = (renderer) => {
      this.renderer = renderer;
    };
    this.header = (name, value, options2) => {
      if (value === void 0) {
        if (__privateGet(this, _headers)) {
          __privateGet(this, _headers).delete(name);
        } else if (__privateGet(this, _preparedHeaders)) {
          delete __privateGet(this, _preparedHeaders)[name.toLocaleLowerCase()];
        }
        if (this.finalized) {
          this.res.headers.delete(name);
        }
        return;
      }
      if (options2?.append) {
        if (!__privateGet(this, _headers)) {
          __privateSet(this, _isFresh, false);
          __privateSet(this, _headers, new Headers(__privateGet(this, _preparedHeaders)));
          __privateSet(this, _preparedHeaders, {});
        }
        __privateGet(this, _headers).append(name, value);
      } else {
        if (__privateGet(this, _headers)) {
          __privateGet(this, _headers).set(name, value);
        } else {
          __privateGet(this, _preparedHeaders) ?? __privateSet(this, _preparedHeaders, {});
          __privateGet(this, _preparedHeaders)[name.toLowerCase()] = value;
        }
      }
      if (this.finalized) {
        if (options2?.append) {
          this.res.headers.append(name, value);
        } else {
          this.res.headers.set(name, value);
        }
      }
    };
    this.status = (status) => {
      __privateSet(this, _isFresh, false);
      __privateSet(this, _status, status);
    };
    this.set = (key, value) => {
      this._var ?? (this._var = {});
      this._var[key] = value;
    };
    this.get = (key) => {
      return this._var ? this._var[key] : void 0;
    };
    this.newResponse = (data, arg, headers) => {
      if (__privateGet(this, _isFresh) && !headers && !arg && __privateGet(this, _status) === 200) {
        return new Response(data, {
          headers: __privateGet(this, _preparedHeaders)
        });
      }
      if (arg && typeof arg !== "number") {
        const headers2 = setHeaders(new Headers(arg.headers), __privateGet(this, _preparedHeaders));
        return new Response(data, {
          headers: headers2,
          status: arg.status
        });
      }
      const status = typeof arg === "number" ? arg : __privateGet(this, _status);
      __privateGet(this, _preparedHeaders) ?? __privateSet(this, _preparedHeaders, {});
      __privateGet(this, _headers) ?? __privateSet(this, _headers, new Headers());
      setHeaders(__privateGet(this, _headers), __privateGet(this, _preparedHeaders));
      if (__privateGet(this, _res)) {
        __privateGet(this, _res).headers.forEach((v, k) => {
          __privateGet(this, _headers)?.set(k, v);
        });
        setHeaders(__privateGet(this, _headers), __privateGet(this, _preparedHeaders));
      }
      headers ?? (headers = {});
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          __privateGet(this, _headers).set(k, v);
        } else {
          __privateGet(this, _headers).delete(k);
          for (const v2 of v) {
            __privateGet(this, _headers).append(k, v2);
          }
        }
      }
      return new Response(data, {
        status,
        headers: __privateGet(this, _headers)
      });
    };
    this.body = (data, arg, headers) => {
      return typeof arg === "number" ? this.newResponse(data, arg, headers) : this.newResponse(data, arg);
    };
    this.text = (text, arg, headers) => {
      if (!__privateGet(this, _preparedHeaders)) {
        if (__privateGet(this, _isFresh) && !headers && !arg) {
          return new Response(text);
        }
        __privateSet(this, _preparedHeaders, {});
      }
      __privateGet(this, _preparedHeaders)["content-type"] = TEXT_PLAIN;
      return typeof arg === "number" ? this.newResponse(text, arg, headers) : this.newResponse(text, arg);
    };
    this.json = (object, arg, headers) => {
      const body = JSON.stringify(object);
      __privateGet(this, _preparedHeaders) ?? __privateSet(this, _preparedHeaders, {});
      __privateGet(this, _preparedHeaders)["content-type"] = "application/json; charset=UTF-8";
      return typeof arg === "number" ? this.newResponse(body, arg, headers) : this.newResponse(body, arg);
    };
    this.jsonT = (object, arg, headers) => {
      return this.json(object, arg, headers);
    };
    this.html = (html, arg, headers) => {
      __privateGet(this, _preparedHeaders) ?? __privateSet(this, _preparedHeaders, {});
      __privateGet(this, _preparedHeaders)["content-type"] = "text/html; charset=UTF-8";
      if (typeof html === "object") {
        if (!(html instanceof Promise)) {
          html = html.toString();
        }
        if (html instanceof Promise) {
          return html.then((html2) => resolveCallback(html2, HtmlEscapedCallbackPhase.Stringify, false, {})).then((html2) => {
            return typeof arg === "number" ? this.newResponse(html2, arg, headers) : this.newResponse(html2, arg);
          });
        }
      }
      return typeof arg === "number" ? this.newResponse(html, arg, headers) : this.newResponse(html, arg);
    };
    this.redirect = (location, status = 302) => {
      __privateGet(this, _headers) ?? __privateSet(this, _headers, new Headers());
      __privateGet(this, _headers).set("Location", location);
      return this.newResponse(null, status);
    };
    this.streamText = (cb, arg, headers) => {
      headers ?? (headers = {});
      this.header("content-type", TEXT_PLAIN);
      this.header("x-content-type-options", "nosniff");
      this.header("transfer-encoding", "chunked");
      return this.stream(cb, arg, headers);
    };
    this.stream = (cb, arg, headers) => {
      const { readable, writable } = new TransformStream();
      const stream = new StreamingApi(writable, readable);
      cb(stream).finally(() => stream.close());
      return typeof arg === "number" ? this.newResponse(stream.responseReadable, arg, headers) : this.newResponse(stream.responseReadable, arg);
    };
    this.cookie = (name, value, opt) => {
      const cookie = serialize(name, value, opt);
      this.header("set-cookie", cookie, { append: true });
    };
    this.notFound = () => {
      return this.notFoundHandler(this);
    };
    this.req = req;
    if (options) {
      __privateSet(this, _executionCtx, options.executionCtx);
      this.env = options.env;
      if (options.notFoundHandler) {
        this.notFoundHandler = options.notFoundHandler;
      }
    }
  }
  get event() {
    if (__privateGet(this, _executionCtx) && "respondWith" in __privateGet(this, _executionCtx)) {
      return __privateGet(this, _executionCtx);
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  get executionCtx() {
    if (__privateGet(this, _executionCtx)) {
      return __privateGet(this, _executionCtx);
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  get res() {
    __privateSet(this, _isFresh, false);
    return __privateGet(this, _res) || __privateSet(this, _res, new Response("404 Not Found", { status: 404 }));
  }
  set res(_res2) {
    __privateSet(this, _isFresh, false);
    if (__privateGet(this, _res) && _res2) {
      __privateGet(this, _res).headers.delete("content-type");
      for (const [k, v] of __privateGet(this, _res).headers.entries()) {
        if (k === "set-cookie") {
          const cookies = __privateGet(this, _res).headers.getSetCookie();
          _res2.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res2.headers.append("set-cookie", cookie);
          }
        } else {
          _res2.headers.set(k, v);
        }
      }
    }
    __privateSet(this, _res, _res2);
    this.finalized = true;
  }
  get var() {
    return { ...this._var };
  }
  get runtime() {
    const global = globalThis;
    if (global?.Deno !== void 0) {
      return "deno";
    }
    if (global?.Bun !== void 0) {
      return "bun";
    }
    if (typeof global?.WebSocketPair === "function") {
      return "workerd";
    }
    if (typeof global?.EdgeRuntime === "string") {
      return "edge-light";
    }
    if (global?.fastly !== void 0) {
      return "fastly";
    }
    if (global?.__lagon__ !== void 0) {
      return "lagon";
    }
    if (global?.process?.release?.name === "node") {
      return "node";
    }
    return "other";
  }
};
_status = /* @__PURE__ */ new WeakMap();
_executionCtx = /* @__PURE__ */ new WeakMap();
_headers = /* @__PURE__ */ new WeakMap();
_preparedHeaders = /* @__PURE__ */ new WeakMap();
_res = /* @__PURE__ */ new WeakMap();
_isFresh = /* @__PURE__ */ new WeakMap();

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/compose.js
var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
  return (context2, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        if (context2 instanceof Context) {
          context2.req.routeIndex = i;
        }
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (!handler) {
        if (context2 instanceof Context && context2.finalized === false && onNotFound) {
          res = await onNotFound(context2);
        }
      } else {
        try {
          res = await handler(context2, () => {
            return dispatch(i + 1);
          });
        } catch (err) {
          if (err instanceof Error && context2 instanceof Context && onError) {
            context2.error = err;
            res = await onError(err, context2);
            isError = true;
          } else {
            throw err;
          }
        }
      }
      if (res && (context2.finalized === false || isError)) {
        context2.res = res;
      }
      return context2;
    }
    __name(dispatch, "dispatch");
  };
}, "compose");

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/http-exception.js
var HTTPException = class extends Error {
  static {
    __name(this, "HTTPException");
  }
  constructor(status = 500, options) {
    super(options?.message);
    this.res = options?.res;
    this.status = status;
  }
  getResponse() {
    if (this.res) {
      return this.res;
    }
    return new Response(this.message, {
      status: this.status
    });
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/utils/body.js
var parseBody = /* @__PURE__ */ __name(async (request, options = { all: false }) => {
  const contentType = request.headers.get("Content-Type");
  if (isFormDataContent(contentType)) {
    return parseFormData(request, options);
  }
  return {};
}, "parseBody");
function isFormDataContent(contentType) {
  if (contentType === null) {
    return false;
  }
  return contentType.startsWith("multipart/form-data") || contentType.startsWith("application/x-www-form-urlencoded");
}
__name(isFormDataContent, "isFormDataContent");
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
__name(parseFormData, "parseFormData");
function convertFormDataToBodyData(formData, options) {
  const form = {};
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form[key] = value;
    } else {
      handleParsingAllValues(form, key, value);
    }
  });
  return form;
}
__name(convertFormDataToBodyData, "convertFormDataToBodyData");
var handleParsingAllValues = /* @__PURE__ */ __name((form, key, value) => {
  if (form[key] && isArrayField(form[key])) {
    appendToExistingArray(form[key], value);
  } else if (form[key]) {
    convertToNewArray(form, key, value);
  } else {
    form[key] = value;
  }
}, "handleParsingAllValues");
function isArrayField(field) {
  return Array.isArray(field);
}
__name(isArrayField, "isArrayField");
var appendToExistingArray = /* @__PURE__ */ __name((arr, value) => {
  arr.push(value);
}, "appendToExistingArray");
var convertToNewArray = /* @__PURE__ */ __name((form, key, value) => {
  form[key] = [form[key], value];
}, "convertToNewArray");

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/request.js
var __accessCheck2 = /* @__PURE__ */ __name((obj, member, msg) => {
  if (!member.has(obj))
    throw TypeError("Cannot " + msg);
}, "__accessCheck");
var __privateGet2 = /* @__PURE__ */ __name((obj, member, getter) => {
  __accessCheck2(obj, member, "read from private field");
  return getter ? getter.call(obj) : member.get(obj);
}, "__privateGet");
var __privateAdd2 = /* @__PURE__ */ __name((obj, member, value) => {
  if (member.has(obj))
    throw TypeError("Cannot add the same private member more than once");
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
}, "__privateAdd");
var __privateSet2 = /* @__PURE__ */ __name((obj, member, value, setter) => {
  __accessCheck2(obj, member, "write to private field");
  setter ? setter.call(obj, value) : member.set(obj, value);
  return value;
}, "__privateSet");
var _validatedData;
var _matchResult;
var HonoRequest = class {
  static {
    __name(this, "HonoRequest");
  }
  constructor(request, path = "/", matchResult = [[]]) {
    __privateAdd2(this, _validatedData, void 0);
    __privateAdd2(this, _matchResult, void 0);
    this.routeIndex = 0;
    this.bodyCache = {};
    this.cachedBody = (key) => {
      const { bodyCache, raw: raw2 } = this;
      const cachedBody = bodyCache[key];
      if (cachedBody) {
        return cachedBody;
      }
      if (bodyCache.arrayBuffer) {
        return (async () => {
          return await new Response(bodyCache.arrayBuffer)[key]();
        })();
      }
      return bodyCache[key] = raw2[key]();
    };
    this.raw = request;
    this.path = path;
    __privateSet2(this, _matchResult, matchResult);
    __privateSet2(this, _validatedData, {});
  }
  param(key) {
    return key ? this.getDecodedParam(key) : this.getAllDecodedParams();
  }
  getDecodedParam(key) {
    const paramKey = __privateGet2(this, _matchResult)[0][this.routeIndex][1][key];
    const param = this.getParamValue(paramKey);
    return param ? /\%/.test(param) ? decodeURIComponent_(param) : param : void 0;
  }
  getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(__privateGet2(this, _matchResult)[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.getParamValue(__privateGet2(this, _matchResult)[0][this.routeIndex][1][key]);
      if (value && typeof value === "string") {
        decoded[key] = /\%/.test(value) ? decodeURIComponent_(value) : value;
      }
    }
    return decoded;
  }
  getParamValue(paramKey) {
    return __privateGet2(this, _matchResult)[1] ? __privateGet2(this, _matchResult)[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name.toLowerCase()) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  cookie(key) {
    const cookie = this.raw.headers.get("Cookie");
    if (!cookie) {
      return;
    }
    const obj = parse(cookie);
    if (key) {
      const value = obj[key];
      return value;
    } else {
      return obj;
    }
  }
  async parseBody(options) {
    if (this.bodyCache.parsedBody) {
      return this.bodyCache.parsedBody;
    }
    const parsedBody = await parseBody(this, options);
    this.bodyCache.parsedBody = parsedBody;
    return parsedBody;
  }
  json() {
    return this.cachedBody("json");
  }
  text() {
    return this.cachedBody("text");
  }
  arrayBuffer() {
    return this.cachedBody("arrayBuffer");
  }
  blob() {
    return this.cachedBody("blob");
  }
  formData() {
    return this.cachedBody("formData");
  }
  addValidatedData(target, data) {
    __privateGet2(this, _validatedData)[target] = data;
  }
  valid(target) {
    return __privateGet2(this, _validatedData)[target];
  }
  get url() {
    return this.raw.url;
  }
  get method() {
    return this.raw.method;
  }
  get matchedRoutes() {
    return __privateGet2(this, _matchResult)[0].map(([[, route]]) => route);
  }
  get routePath() {
    return __privateGet2(this, _matchResult)[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
  get headers() {
    return this.raw.headers;
  }
  get body() {
    return this.raw.body;
  }
  get bodyUsed() {
    return this.raw.bodyUsed;
  }
  get integrity() {
    return this.raw.integrity;
  }
  get keepalive() {
    return this.raw.keepalive;
  }
  get referrer() {
    return this.raw.referrer;
  }
  get signal() {
    return this.raw.signal;
  }
};
_validatedData = /* @__PURE__ */ new WeakMap();
_matchResult = /* @__PURE__ */ new WeakMap();

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router.js
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
  static {
    __name(this, "UnsupportedPathError");
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/hono-base.js
var __accessCheck3 = /* @__PURE__ */ __name((obj, member, msg) => {
  if (!member.has(obj))
    throw TypeError("Cannot " + msg);
}, "__accessCheck");
var __privateGet3 = /* @__PURE__ */ __name((obj, member, getter) => {
  __accessCheck3(obj, member, "read from private field");
  return getter ? getter.call(obj) : member.get(obj);
}, "__privateGet");
var __privateAdd3 = /* @__PURE__ */ __name((obj, member, value) => {
  if (member.has(obj))
    throw TypeError("Cannot add the same private member more than once");
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
}, "__privateAdd");
var __privateSet3 = /* @__PURE__ */ __name((obj, member, value, setter) => {
  __accessCheck3(obj, member, "write to private field");
  setter ? setter.call(obj, value) : member.set(obj, value);
  return value;
}, "__privateSet");
var COMPOSED_HANDLER = Symbol("composedHandler");
function defineDynamicClass() {
  return class {
  };
}
__name(defineDynamicClass, "defineDynamicClass");
var notFoundHandler = /* @__PURE__ */ __name((c) => {
  return c.text("404 Not Found", 404);
}, "notFoundHandler");
var errorHandler = /* @__PURE__ */ __name((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse();
  }
  console.error(err);
  const message2 = "Internal Server Error";
  return c.text(message2, 500);
}, "errorHandler");
var _path;
var _Hono = class extends defineDynamicClass() {
  static {
    __name(this, "_Hono");
  }
  constructor(options = {}) {
    super();
    this._basePath = "/";
    __privateAdd3(this, _path, "/");
    this.routes = [];
    this.notFoundHandler = notFoundHandler;
    this.errorHandler = errorHandler;
    this.onError = (handler) => {
      this.errorHandler = handler;
      return this;
    };
    this.notFound = (handler) => {
      this.notFoundHandler = handler;
      return this;
    };
    this.head = () => {
      console.warn("`app.head()` is no longer used. `app.get()` implicitly handles the HEAD method.");
      return this;
    };
    this.handleEvent = (event) => {
      return this.dispatch(event.request, event, void 0, event.request.method);
    };
    this.fetch = (request, Env3, executionCtx) => {
      return this.dispatch(request, executionCtx, Env3, request.method);
    };
    this.request = (input, requestInit, Env3, executionCtx) => {
      if (input instanceof Request) {
        if (requestInit !== void 0) {
          input = new Request(input, requestInit);
        }
        return this.fetch(input, Env3, executionCtx);
      }
      input = input.toString();
      const path = /^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`;
      const req = new Request(path, requestInit);
      return this.fetch(req, Env3, executionCtx);
    };
    this.fire = () => {
      addEventListener("fetch", (event) => {
        event.respondWith(this.dispatch(event.request, event, void 0, event.request.method));
      });
    };
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.map((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          __privateSet3(this, _path, args1);
        } else {
          this.addRoute(method, __privateGet3(this, _path), args1);
        }
        args.map((handler) => {
          if (typeof handler !== "string") {
            this.addRoute(method, __privateGet3(this, _path), handler);
          }
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      if (!method) {
        return this;
      }
      __privateSet3(this, _path, path);
      for (const m of [method].flat()) {
        handlers.map((handler) => {
          this.addRoute(m.toUpperCase(), __privateGet3(this, _path), handler);
        });
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        __privateSet3(this, _path, arg1);
      } else {
        handlers.unshift(arg1);
      }
      handlers.map((handler) => {
        this.addRoute(METHOD_NAME_ALL, __privateGet3(this, _path), handler);
      });
      return this;
    };
    const strict = options.strict ?? true;
    delete options.strict;
    Object.assign(this, options);
    this.getPath = strict ? options.getPath ?? getPath : getPathNoStrict;
  }
  clone() {
    const clone = new _Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone.routes = this.routes;
    return clone;
  }
  route(path, app2) {
    const subApp = this.basePath(path);
    if (!app2) {
      return subApp;
    }
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = /* @__PURE__ */ __name(async (c, next) => (await compose([], app2.errorHandler)(c, () => r.handler(c, next))).res, "handler");
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.addRoute(r.method, r.path, handler);
    });
    return this;
  }
  basePath(path) {
    const subApp = this.clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  showRoutes() {
    const length = 8;
    this.routes.map((route) => {
      console.log(
        `\x1B[32m${route.method}\x1B[0m ${" ".repeat(length - route.method.length)} ${route.path}`
      );
    });
  }
  mount(path, applicationHandler, optionHandler) {
    const mergedPath = mergePath(this._basePath, path);
    const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
    const handler = /* @__PURE__ */ __name(async (c, next) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      const options = optionHandler ? optionHandler(c) : [c.env, executionContext];
      const optionsArray = Array.isArray(options) ? options : [options];
      const queryStrings = getQueryStrings(c.req.url);
      const res = await applicationHandler(
        new Request(
          new URL((c.req.path.slice(pathPrefixLength) || "/") + queryStrings, c.req.url),
          c.req.raw
        ),
        ...optionsArray
      );
      if (res) {
        return res;
      }
      await next();
    }, "handler");
    this.addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  get routerName() {
    this.matchRoute("GET", "/");
    return this.router.name;
  }
  addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = { path, method, handler };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  matchRoute(method, path) {
    return this.router.match(method, path);
  }
  handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  dispatch(request, executionCtx, env2, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.dispatch(request, executionCtx, env2, "GET")))();
    }
    const path = this.getPath(request, { env: env2 });
    const matchResult = this.matchRoute(method, path);
    const c = new Context(new HonoRequest(request, path, matchResult), {
      env: env2,
      executionCtx,
      notFoundHandler: this.notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.notFoundHandler(c);
        });
      } catch (err) {
        return this.handleError(err, c);
      }
      return res instanceof Promise ? res.then(
        (resolved) => resolved || (c.finalized ? c.res : this.notFoundHandler(c))
      ).catch((err) => this.handleError(err, c)) : res;
    }
    const composed = compose(matchResult[0], this.errorHandler, this.notFoundHandler);
    return (async () => {
      try {
        const context2 = await composed(c);
        if (!context2.finalized) {
          throw new Error(
            "Context is not finalized. You may forget returning Response object or `await next()`"
          );
        }
        return context2.res;
      } catch (err) {
        return this.handleError(err, c);
      }
    })();
  }
};
var Hono = _Hono;
_path = /* @__PURE__ */ new WeakMap();

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = Symbol();
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (b === ONLY_WILDCARD_REG_EXP_STR || b === TAIL_WILDCARD_REG_EXP_STR) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
__name(compareKey, "compareKey");
var Node = class {
  static {
    __name(this, "Node");
  }
  constructor() {
    this.children = {};
  }
  insert(tokens, index, paramMap, context2, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.index = index;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern = token === "*" ? restTokens.length === 0 ? ["", "", ONLY_WILDCARD_REG_EXP_STR] : ["", "", LABEL_REG_EXP_STR] : token === "/*" ? ["", "", TAIL_WILDCARD_REG_EXP_STR] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name && pattern[2]) {
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.children[regexpStr];
      if (!node) {
        if (Object.keys(this.children).some(
          (k) => k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.children[regexpStr] = new Node();
        if (name !== "") {
          node.varIndex = context2.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name !== "") {
        paramMap.push([name, node.varIndex]);
      }
    } else {
      node = this.children[token];
      if (!node) {
        if (Object.keys(this.children).some(
          (k) => k.length > 1 && k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.children[token] = new Node();
      }
    }
    node.insert(restTokens, index, paramMap, context2, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.children[k];
      return (typeof c.varIndex === "number" ? `(${k})@${c.varIndex}` : k) + c.buildRegExpStr();
    });
    if (typeof this.index === "number") {
      strList.unshift(`#${this.index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  static {
    __name(this, "Trie");
  }
  constructor() {
    this.context = { varIndex: 0 };
    this.root = new Node();
  }
  insert(path, index, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.root.insert(tokens, index, paramAssoc, this.context, pathErrorCheckOnly);
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (typeof handlerIndex !== "undefined") {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (typeof paramIndex !== "undefined") {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/reg-exp-router/router.js
var methodNames = [METHOD_NAME_ALL, ...METHODS].map((method) => method.toUpperCase());
var emptyParam = [];
var nullMatcher = [/^$/, [], {}];
var wildcardRegExpCache = {};
function buildWildcardRegExp(path) {
  return wildcardRegExpCache[path] ?? (wildcardRegExpCache[path] = new RegExp(
    path === "*" ? "" : `^${path.replace(/\/\*/, "(?:|/.*)")}$`
  ));
}
__name(buildWildcardRegExp, "buildWildcardRegExp");
function clearWildcardRegExpCache() {
  wildcardRegExpCache = {};
}
__name(clearWildcardRegExpCache, "clearWildcardRegExpCache");
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes.map(
    (route) => [!/\*|\/:/.test(route[0]), ...route]
  ).sort(
    ([isStaticA, pathA], [isStaticB, pathB]) => isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
  );
  const staticMap = {};
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [handlers.map(([h]) => [h, {}]), emptyParam];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = {};
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
__name(buildMatcherFromPreprocessedRoutes, "buildMatcherFromPreprocessedRoutes");
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
__name(findMiddleware, "findMiddleware");
var RegExpRouter = class {
  static {
    __name(this, "RegExpRouter");
  }
  constructor() {
    this.name = "RegExpRouter";
    this.middleware = { [METHOD_NAME_ALL]: {} };
    this.routes = { [METHOD_NAME_ALL]: {} };
  }
  add(method, path, handler) {
    var _a;
    const { middleware, routes } = this;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (methodNames.indexOf(method) === -1) {
      methodNames.push(method);
    }
    if (!middleware[method]) {
      ;
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = {};
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          var _a2;
          (_a2 = middleware[m])[path] || (_a2[path] = findMiddleware(middleware[m], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || []);
        });
      } else {
        (_a = middleware[method])[path] || (_a[path] = findMiddleware(middleware[method], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || []);
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        var _a2;
        if (method === METHOD_NAME_ALL || method === m) {
          (_a2 = routes[m])[path2] || (_a2[path2] = [
            ...findMiddleware(middleware[m], path2) || findMiddleware(middleware[METHOD_NAME_ALL], path2) || []
          ]);
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match(method, path) {
    clearWildcardRegExpCache();
    const matchers = this.buildAllMatchers();
    this.match = (method2, path2) => {
      const matcher = matchers[method2];
      const staticMatch = matcher[2][path2];
      if (staticMatch) {
        return staticMatch;
      }
      const match = path2.match(matcher[0]);
      if (!match) {
        return [[], emptyParam];
      }
      const index = match.indexOf("", 1);
      return [matcher[1][index], match];
    };
    return this.match(method, path);
  }
  buildAllMatchers() {
    const matchers = {};
    methodNames.forEach((method) => {
      matchers[method] = this.buildMatcher(method) || matchers[METHOD_NAME_ALL];
    });
    this.middleware = this.routes = void 0;
    return matchers;
  }
  buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.middleware, this.routes].forEach((r) => {
      const ownRoute = r[method] ? Object.keys(r[method]).map((path) => [path, r[method][path]]) : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute || (hasOwnRoute = true);
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [path, r[METHOD_NAME_ALL][path]])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  static {
    __name(this, "SmartRouter");
  }
  constructor(init) {
    this.name = "SmartRouter";
    this.routers = [];
    this.routes = [];
    Object.assign(this, init);
  }
  add(method, path, handler) {
    if (!this.routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.routes) {
      throw new Error("Fatal error");
    }
    const { routers, routes } = this;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        routes.forEach((args) => {
          router.add(...args);
        });
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.routers = [router];
      this.routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.routes || this.routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.routers[0];
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/trie-router/node.js
var Node2 = class {
  static {
    __name(this, "Node");
  }
  constructor(method, handler, children) {
    this.order = 0;
    this.params = {};
    this.children = children || {};
    this.methods = [];
    this.name = "";
    if (method && handler) {
      const m = {};
      m[method] = { handler, possibleKeys: [], score: 0, name: this.name };
      this.methods = [m];
    }
    this.patterns = [];
  }
  insert(method, path, handler) {
    this.name = `${method} ${path}`;
    this.order = ++this.order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    const parentPatterns = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      if (Object.keys(curNode.children).includes(p)) {
        parentPatterns.push(...curNode.patterns);
        curNode = curNode.children[p];
        const pattern2 = getPattern(p);
        if (pattern2) {
          possibleKeys.push(pattern2[1]);
        }
        continue;
      }
      curNode.children[p] = new Node2();
      const pattern = getPattern(p);
      if (pattern) {
        curNode.patterns.push(pattern);
        parentPatterns.push(...curNode.patterns);
        possibleKeys.push(pattern[1]);
      }
      parentPatterns.push(...curNode.patterns);
      curNode = curNode.children[p];
    }
    if (!curNode.methods.length) {
      curNode.methods = [];
    }
    const m = {};
    const handlerSet = {
      handler,
      possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
      name: this.name,
      score: this.order
    };
    m[method] = handlerSet;
    curNode.methods.push(m);
    return curNode;
  }
  gHSets(node, method, nodeParams, params) {
    const handlerSets = [];
    for (let i = 0, len = node.methods.length; i < len; i++) {
      const m = node.methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = {};
        handlerSet.possibleKeys.forEach((key) => {
          const processed = processedSet[handlerSet.name];
          handlerSet.params[key] = params[key] && !processed ? params[key] : nodeParams[key] ?? params[key];
          processedSet[handlerSet.name] = true;
        });
        handlerSets.push(handlerSet);
      }
    }
    return handlerSets;
  }
  search(method, path) {
    const handlerSets = [];
    this.params = {};
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    for (let i = 0, len = parts.length; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.children[part];
        if (nextNode) {
          nextNode.params = node.params;
          if (isLast === true) {
            if (nextNode.children["*"]) {
              handlerSets.push(...this.gHSets(nextNode.children["*"], method, node.params, {}));
            }
            handlerSets.push(...this.gHSets(nextNode, method, node.params, {}));
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.patterns.length; k < len3; k++) {
          const pattern = node.patterns[k];
          const params = { ...node.params };
          if (pattern === "*") {
            const astNode = node.children["*"];
            if (astNode) {
              handlerSets.push(...this.gHSets(astNode, method, node.params, {}));
              tempNodes.push(astNode);
            }
            continue;
          }
          if (part === "") {
            continue;
          }
          const [key, name, matcher] = pattern;
          const child = node.children[key];
          const restPathString = parts.slice(i).join("/");
          if (matcher instanceof RegExp && matcher.test(restPathString)) {
            params[name] = restPathString;
            handlerSets.push(...this.gHSets(child, method, node.params, params));
            continue;
          }
          if (matcher === true || matcher instanceof RegExp && matcher.test(part)) {
            if (typeof key === "string") {
              params[name] = part;
              if (isLast === true) {
                handlerSets.push(...this.gHSets(child, method, params, node.params));
                if (child.children["*"]) {
                  handlerSets.push(...this.gHSets(child.children["*"], method, params, node.params));
                }
              } else {
                child.params = params;
                tempNodes.push(child);
              }
            }
          }
        }
      }
      curNodes = tempNodes;
    }
    const results = handlerSets.sort((a, b) => {
      return a.score - b.score;
    });
    return [results.map(({ handler, params }) => [handler, params])];
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  static {
    __name(this, "TrieRouter");
  }
  constructor() {
    this.name = "TrieRouter";
    this.node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (const p of results) {
        this.node.insert(method, p, handler);
      }
      return;
    }
    this.node.insert(method, path, handler);
  }
  match(method, path) {
    return this.node.search(method, path);
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  static {
    __name(this, "Hono");
  }
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({
      routers: [new RegExpRouter(), new TrieRouter()]
    });
  }
};

// node_modules/.pnpm/hono@3.12.12/node_modules/hono/dist/middleware/cors/index.js
var cors = /* @__PURE__ */ __name((options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      return () => optsOrigin;
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => optsOrigin.includes(origin) ? origin : optsOrigin[0];
    }
  })(opts.origin);
  return /* @__PURE__ */ __name(async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    __name(set, "set");
    const allowOrigin = findAllowOrigin(c.req.header("origin") || "");
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.origin !== "*") {
      set("Vary", "Origin");
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      if (opts.allowMethods?.length) {
        set("Access-Control-Allow-Methods", opts.allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: c.res.statusText
      });
    }
    await next();
  }, "cors2");
}, "cors");

// src/middleware/compression.ts
function compressJSON(obj) {
  return JSON.stringify(obj);
}
__name(compressJSON, "compressJSON");
var compressionMiddleware = /* @__PURE__ */ __name(async (c, next) => {
  await next();
  const contentType = c.res.headers.get("Content-Type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    try {
      const originalBody = await c.res.text();
      const parsedBody = JSON.parse(originalBody);
      const compressedBody = compressJSON(parsedBody);
      const headers = new Headers(c.res.headers);
      headers.set("Content-Type", "application/json; charset=utf-8");
      headers.set("X-JSON-Compressed", "whitespace-removed");
      c.res = new Response(compressedBody, {
        status: c.res.status,
        headers
      });
    } catch (error3) {
      console.warn("Failed to compress JSON response:", error3);
    }
  }
}, "compressionMiddleware");

// src/services/OCRService.ts
var OCRService = class {
  static {
    __name(this, "OCRService");
  }
  env;
  constructor(env2) {
    this.env = env2;
  }
  /**
   * Main function: process image and extract structured student records
   */
  async processStudentList(imageData) {
    try {
      const base64Data = imageData.includes(",") ? imageData.split(",")[1] : imageData;
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const response = await this.env.AI.run("@cf/qwen/qwq-32b", {
        image: Array.from(bytes),
        prompt: 'You are an OCR system. Extract student records from the image. Each student\u2019s full name appears as "LastName FirstName" (last name first). Return ONLY a JSON array of objects with EXACTLY these fields: firstName, lastName. DO NOT OUTPUT ANYTHING ELSE \u2014 NO EXPLANATIONS, NO TEXT BEFORE OR AFTER JSON. Example: [{"firstName":"John","lastName":"Doe"}]'
      });
      console.log("Raw AI response:", JSON.stringify(response, null, 2));
      const rawText = response?.choices?.[0]?.text?.trim() || "";
      const cleanedJson = this.extractJson(rawText);
      const parsed = JSON.parse(cleanedJson);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => this.validateStudentRecord(item));
      }
      return [];
    } catch (error3) {
      console.error("OCR processing failed:", error3);
      return [];
    }
  }
  /**
   * Extracts the first balanced JSON array from model output
   */
  extractJson(text) {
    const start = text.match(/\[/)?.index;
    if (start === void 0) throw new Error("No JSON array found");
    let depth = 0;
    let end = -1;
    const chars = text.split("");
    for (let i = start; i < chars.length; i++) {
      if (chars[i] === "[") depth++;
      else if (chars[i] === "]") {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) throw new Error("Unbalanced JSON brackets");
    return text.slice(start, end + 1);
  }
  /**
   * Validates and sanitizes a single student record
   */
  validateStudentRecord(item) {
    if (typeof item !== "object" || item === null) {
      return { firstName: "", lastName: "" };
    }
    return {
      firstName: typeof item.firstName === "string" ? item.firstName.trim() : "",
      lastName: typeof item.lastName === "string" ? item.lastName.trim() : ""
    };
  }
};

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/webcrypto.js
var webcrypto_default = crypto;
var isCryptoKey = /* @__PURE__ */ __name((key) => key instanceof CryptoKey, "isCryptoKey");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/buffer_utils.js
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var MAX_INT32 = 2 ** 32;
function concat(...buffers) {
  const size = buffers.reduce((acc, { length }) => acc + length, 0);
  const buf = new Uint8Array(size);
  let i = 0;
  for (const buffer of buffers) {
    buf.set(buffer, i);
    i += buffer.length;
  }
  return buf;
}
__name(concat, "concat");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/base64url.js
var encodeBase64 = /* @__PURE__ */ __name((input) => {
  let unencoded = input;
  if (typeof unencoded === "string") {
    unencoded = encoder.encode(unencoded);
  }
  const CHUNK_SIZE = 32768;
  const arr = [];
  for (let i = 0; i < unencoded.length; i += CHUNK_SIZE) {
    arr.push(String.fromCharCode.apply(null, unencoded.subarray(i, i + CHUNK_SIZE)));
  }
  return btoa(arr.join(""));
}, "encodeBase64");
var encode = /* @__PURE__ */ __name((input) => {
  return encodeBase64(input).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}, "encode");
var decodeBase64 = /* @__PURE__ */ __name((encoded) => {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}, "decodeBase64");
var decode = /* @__PURE__ */ __name((input) => {
  let encoded = input;
  if (encoded instanceof Uint8Array) {
    encoded = decoder.decode(encoded);
  }
  encoded = encoded.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
  try {
    return decodeBase64(encoded);
  } catch {
    throw new TypeError("The input to be decoded is not correctly encoded.");
  }
}, "decode");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/util/errors.js
var JOSEError = class extends Error {
  static {
    __name(this, "JOSEError");
  }
  constructor(message2, options) {
    super(message2, options);
    this.code = "ERR_JOSE_GENERIC";
    this.name = this.constructor.name;
    Error.captureStackTrace?.(this, this.constructor);
  }
};
JOSEError.code = "ERR_JOSE_GENERIC";
var JWTClaimValidationFailed = class extends JOSEError {
  static {
    __name(this, "JWTClaimValidationFailed");
  }
  constructor(message2, payload, claim = "unspecified", reason = "unspecified") {
    super(message2, { cause: { claim, reason, payload } });
    this.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
    this.claim = claim;
    this.reason = reason;
    this.payload = payload;
  }
};
JWTClaimValidationFailed.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
var JWTExpired = class extends JOSEError {
  static {
    __name(this, "JWTExpired");
  }
  constructor(message2, payload, claim = "unspecified", reason = "unspecified") {
    super(message2, { cause: { claim, reason, payload } });
    this.code = "ERR_JWT_EXPIRED";
    this.claim = claim;
    this.reason = reason;
    this.payload = payload;
  }
};
JWTExpired.code = "ERR_JWT_EXPIRED";
var JOSEAlgNotAllowed = class extends JOSEError {
  static {
    __name(this, "JOSEAlgNotAllowed");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_ALG_NOT_ALLOWED";
  }
};
JOSEAlgNotAllowed.code = "ERR_JOSE_ALG_NOT_ALLOWED";
var JOSENotSupported = class extends JOSEError {
  static {
    __name(this, "JOSENotSupported");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_NOT_SUPPORTED";
  }
};
JOSENotSupported.code = "ERR_JOSE_NOT_SUPPORTED";
var JWEDecryptionFailed = class extends JOSEError {
  static {
    __name(this, "JWEDecryptionFailed");
  }
  constructor(message2 = "decryption operation failed", options) {
    super(message2, options);
    this.code = "ERR_JWE_DECRYPTION_FAILED";
  }
};
JWEDecryptionFailed.code = "ERR_JWE_DECRYPTION_FAILED";
var JWEInvalid = class extends JOSEError {
  static {
    __name(this, "JWEInvalid");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JWE_INVALID";
  }
};
JWEInvalid.code = "ERR_JWE_INVALID";
var JWSInvalid = class extends JOSEError {
  static {
    __name(this, "JWSInvalid");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JWS_INVALID";
  }
};
JWSInvalid.code = "ERR_JWS_INVALID";
var JWTInvalid = class extends JOSEError {
  static {
    __name(this, "JWTInvalid");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JWT_INVALID";
  }
};
JWTInvalid.code = "ERR_JWT_INVALID";
var JWKInvalid = class extends JOSEError {
  static {
    __name(this, "JWKInvalid");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JWK_INVALID";
  }
};
JWKInvalid.code = "ERR_JWK_INVALID";
var JWKSInvalid = class extends JOSEError {
  static {
    __name(this, "JWKSInvalid");
  }
  constructor() {
    super(...arguments);
    this.code = "ERR_JWKS_INVALID";
  }
};
JWKSInvalid.code = "ERR_JWKS_INVALID";
var JWKSNoMatchingKey = class extends JOSEError {
  static {
    __name(this, "JWKSNoMatchingKey");
  }
  constructor(message2 = "no applicable key found in the JSON Web Key Set", options) {
    super(message2, options);
    this.code = "ERR_JWKS_NO_MATCHING_KEY";
  }
};
JWKSNoMatchingKey.code = "ERR_JWKS_NO_MATCHING_KEY";
var JWKSMultipleMatchingKeys = class extends JOSEError {
  static {
    __name(this, "JWKSMultipleMatchingKeys");
  }
  constructor(message2 = "multiple matching keys found in the JSON Web Key Set", options) {
    super(message2, options);
    this.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
  }
};
JWKSMultipleMatchingKeys.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
var JWKSTimeout = class extends JOSEError {
  static {
    __name(this, "JWKSTimeout");
  }
  constructor(message2 = "request timed out", options) {
    super(message2, options);
    this.code = "ERR_JWKS_TIMEOUT";
  }
};
JWKSTimeout.code = "ERR_JWKS_TIMEOUT";
var JWSSignatureVerificationFailed = class extends JOSEError {
  static {
    __name(this, "JWSSignatureVerificationFailed");
  }
  constructor(message2 = "signature verification failed", options) {
    super(message2, options);
    this.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
  }
};
JWSSignatureVerificationFailed.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/crypto_key.js
function unusable(name, prop = "algorithm.name") {
  return new TypeError(`CryptoKey does not support this operation, its ${prop} must be ${name}`);
}
__name(unusable, "unusable");
function isAlgorithm(algorithm, name) {
  return algorithm.name === name;
}
__name(isAlgorithm, "isAlgorithm");
function getHashLength(hash) {
  return parseInt(hash.name.slice(4), 10);
}
__name(getHashLength, "getHashLength");
function getNamedCurve(alg) {
  switch (alg) {
    case "ES256":
      return "P-256";
    case "ES384":
      return "P-384";
    case "ES512":
      return "P-521";
    default:
      throw new Error("unreachable");
  }
}
__name(getNamedCurve, "getNamedCurve");
function checkUsage(key, usages) {
  if (usages.length && !usages.some((expected) => key.usages.includes(expected))) {
    let msg = "CryptoKey does not support this operation, its usages must include ";
    if (usages.length > 2) {
      const last = usages.pop();
      msg += `one of ${usages.join(", ")}, or ${last}.`;
    } else if (usages.length === 2) {
      msg += `one of ${usages[0]} or ${usages[1]}.`;
    } else {
      msg += `${usages[0]}.`;
    }
    throw new TypeError(msg);
  }
}
__name(checkUsage, "checkUsage");
function checkSigCryptoKey(key, alg, ...usages) {
  switch (alg) {
    case "HS256":
    case "HS384":
    case "HS512": {
      if (!isAlgorithm(key.algorithm, "HMAC"))
        throw unusable("HMAC");
      const expected = parseInt(alg.slice(2), 10);
      const actual = getHashLength(key.algorithm.hash);
      if (actual !== expected)
        throw unusable(`SHA-${expected}`, "algorithm.hash");
      break;
    }
    case "RS256":
    case "RS384":
    case "RS512": {
      if (!isAlgorithm(key.algorithm, "RSASSA-PKCS1-v1_5"))
        throw unusable("RSASSA-PKCS1-v1_5");
      const expected = parseInt(alg.slice(2), 10);
      const actual = getHashLength(key.algorithm.hash);
      if (actual !== expected)
        throw unusable(`SHA-${expected}`, "algorithm.hash");
      break;
    }
    case "PS256":
    case "PS384":
    case "PS512": {
      if (!isAlgorithm(key.algorithm, "RSA-PSS"))
        throw unusable("RSA-PSS");
      const expected = parseInt(alg.slice(2), 10);
      const actual = getHashLength(key.algorithm.hash);
      if (actual !== expected)
        throw unusable(`SHA-${expected}`, "algorithm.hash");
      break;
    }
    case "EdDSA": {
      if (key.algorithm.name !== "Ed25519" && key.algorithm.name !== "Ed448") {
        throw unusable("Ed25519 or Ed448");
      }
      break;
    }
    case "Ed25519": {
      if (!isAlgorithm(key.algorithm, "Ed25519"))
        throw unusable("Ed25519");
      break;
    }
    case "ES256":
    case "ES384":
    case "ES512": {
      if (!isAlgorithm(key.algorithm, "ECDSA"))
        throw unusable("ECDSA");
      const expected = getNamedCurve(alg);
      const actual = key.algorithm.namedCurve;
      if (actual !== expected)
        throw unusable(expected, "algorithm.namedCurve");
      break;
    }
    default:
      throw new TypeError("CryptoKey does not support this operation");
  }
  checkUsage(key, usages);
}
__name(checkSigCryptoKey, "checkSigCryptoKey");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/invalid_key_input.js
function message(msg, actual, ...types2) {
  types2 = types2.filter(Boolean);
  if (types2.length > 2) {
    const last = types2.pop();
    msg += `one of type ${types2.join(", ")}, or ${last}.`;
  } else if (types2.length === 2) {
    msg += `one of type ${types2[0]} or ${types2[1]}.`;
  } else {
    msg += `of type ${types2[0]}.`;
  }
  if (actual == null) {
    msg += ` Received ${actual}`;
  } else if (typeof actual === "function" && actual.name) {
    msg += ` Received function ${actual.name}`;
  } else if (typeof actual === "object" && actual != null) {
    if (actual.constructor?.name) {
      msg += ` Received an instance of ${actual.constructor.name}`;
    }
  }
  return msg;
}
__name(message, "message");
var invalid_key_input_default = /* @__PURE__ */ __name((actual, ...types2) => {
  return message("Key must be ", actual, ...types2);
}, "default");
function withAlg(alg, actual, ...types2) {
  return message(`Key for the ${alg} algorithm must be `, actual, ...types2);
}
__name(withAlg, "withAlg");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/is_key_like.js
var is_key_like_default = /* @__PURE__ */ __name((key) => {
  if (isCryptoKey(key)) {
    return true;
  }
  return key?.[Symbol.toStringTag] === "KeyObject";
}, "default");
var types = ["CryptoKey"];

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/is_disjoint.js
var isDisjoint = /* @__PURE__ */ __name((...headers) => {
  const sources = headers.filter(Boolean);
  if (sources.length === 0 || sources.length === 1) {
    return true;
  }
  let acc;
  for (const header of sources) {
    const parameters = Object.keys(header);
    if (!acc || acc.size === 0) {
      acc = new Set(parameters);
      continue;
    }
    for (const parameter of parameters) {
      if (acc.has(parameter)) {
        return false;
      }
      acc.add(parameter);
    }
  }
  return true;
}, "isDisjoint");
var is_disjoint_default = isDisjoint;

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/is_object.js
function isObjectLike(value) {
  return typeof value === "object" && value !== null;
}
__name(isObjectLike, "isObjectLike");
function isObject(input) {
  if (!isObjectLike(input) || Object.prototype.toString.call(input) !== "[object Object]") {
    return false;
  }
  if (Object.getPrototypeOf(input) === null) {
    return true;
  }
  let proto = input;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }
  return Object.getPrototypeOf(input) === proto;
}
__name(isObject, "isObject");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/check_key_length.js
var check_key_length_default = /* @__PURE__ */ __name((alg, key) => {
  if (alg.startsWith("RS") || alg.startsWith("PS")) {
    const { modulusLength } = key.algorithm;
    if (typeof modulusLength !== "number" || modulusLength < 2048) {
      throw new TypeError(`${alg} requires key modulusLength to be 2048 bits or larger`);
    }
  }
}, "default");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/is_jwk.js
function isJWK(key) {
  return isObject(key) && typeof key.kty === "string";
}
__name(isJWK, "isJWK");
function isPrivateJWK(key) {
  return key.kty !== "oct" && typeof key.d === "string";
}
__name(isPrivateJWK, "isPrivateJWK");
function isPublicJWK(key) {
  return key.kty !== "oct" && typeof key.d === "undefined";
}
__name(isPublicJWK, "isPublicJWK");
function isSecretJWK(key) {
  return isJWK(key) && key.kty === "oct" && typeof key.k === "string";
}
__name(isSecretJWK, "isSecretJWK");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/jwk_to_key.js
function subtleMapping(jwk) {
  let algorithm;
  let keyUsages;
  switch (jwk.kty) {
    case "RSA": {
      switch (jwk.alg) {
        case "PS256":
        case "PS384":
        case "PS512":
          algorithm = { name: "RSA-PSS", hash: `SHA-${jwk.alg.slice(-3)}` };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "RS256":
        case "RS384":
        case "RS512":
          algorithm = { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${jwk.alg.slice(-3)}` };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "RSA-OAEP":
        case "RSA-OAEP-256":
        case "RSA-OAEP-384":
        case "RSA-OAEP-512":
          algorithm = {
            name: "RSA-OAEP",
            hash: `SHA-${parseInt(jwk.alg.slice(-3), 10) || 1}`
          };
          keyUsages = jwk.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
          break;
        default:
          throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
      }
      break;
    }
    case "EC": {
      switch (jwk.alg) {
        case "ES256":
          algorithm = { name: "ECDSA", namedCurve: "P-256" };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "ES384":
          algorithm = { name: "ECDSA", namedCurve: "P-384" };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "ES512":
          algorithm = { name: "ECDSA", namedCurve: "P-521" };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "ECDH-ES":
        case "ECDH-ES+A128KW":
        case "ECDH-ES+A192KW":
        case "ECDH-ES+A256KW":
          algorithm = { name: "ECDH", namedCurve: jwk.crv };
          keyUsages = jwk.d ? ["deriveBits"] : [];
          break;
        default:
          throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
      }
      break;
    }
    case "OKP": {
      switch (jwk.alg) {
        case "Ed25519":
          algorithm = { name: "Ed25519" };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "EdDSA":
          algorithm = { name: jwk.crv };
          keyUsages = jwk.d ? ["sign"] : ["verify"];
          break;
        case "ECDH-ES":
        case "ECDH-ES+A128KW":
        case "ECDH-ES+A192KW":
        case "ECDH-ES+A256KW":
          algorithm = { name: jwk.crv };
          keyUsages = jwk.d ? ["deriveBits"] : [];
          break;
        default:
          throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
      }
      break;
    }
    default:
      throw new JOSENotSupported('Invalid or unsupported JWK "kty" (Key Type) Parameter value');
  }
  return { algorithm, keyUsages };
}
__name(subtleMapping, "subtleMapping");
var parse2 = /* @__PURE__ */ __name(async (jwk) => {
  if (!jwk.alg) {
    throw new TypeError('"alg" argument is required when "jwk.alg" is not present');
  }
  const { algorithm, keyUsages } = subtleMapping(jwk);
  const rest = [
    algorithm,
    jwk.ext ?? false,
    jwk.key_ops ?? keyUsages
  ];
  const keyData = { ...jwk };
  delete keyData.alg;
  delete keyData.use;
  return webcrypto_default.subtle.importKey("jwk", keyData, ...rest);
}, "parse");
var jwk_to_key_default = parse2;

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/normalize_key.js
var exportKeyValue = /* @__PURE__ */ __name((k) => decode(k), "exportKeyValue");
var privCache;
var pubCache;
var isKeyObject = /* @__PURE__ */ __name((key) => {
  return key?.[Symbol.toStringTag] === "KeyObject";
}, "isKeyObject");
var importAndCache = /* @__PURE__ */ __name(async (cache, key, jwk, alg, freeze = false) => {
  let cached = cache.get(key);
  if (cached?.[alg]) {
    return cached[alg];
  }
  const cryptoKey = await jwk_to_key_default({ ...jwk, alg });
  if (freeze)
    Object.freeze(key);
  if (!cached) {
    cache.set(key, { [alg]: cryptoKey });
  } else {
    cached[alg] = cryptoKey;
  }
  return cryptoKey;
}, "importAndCache");
var normalizePublicKey = /* @__PURE__ */ __name((key, alg) => {
  if (isKeyObject(key)) {
    let jwk = key.export({ format: "jwk" });
    delete jwk.d;
    delete jwk.dp;
    delete jwk.dq;
    delete jwk.p;
    delete jwk.q;
    delete jwk.qi;
    if (jwk.k) {
      return exportKeyValue(jwk.k);
    }
    pubCache || (pubCache = /* @__PURE__ */ new WeakMap());
    return importAndCache(pubCache, key, jwk, alg);
  }
  if (isJWK(key)) {
    if (key.k)
      return decode(key.k);
    pubCache || (pubCache = /* @__PURE__ */ new WeakMap());
    const cryptoKey = importAndCache(pubCache, key, key, alg, true);
    return cryptoKey;
  }
  return key;
}, "normalizePublicKey");
var normalizePrivateKey = /* @__PURE__ */ __name((key, alg) => {
  if (isKeyObject(key)) {
    let jwk = key.export({ format: "jwk" });
    if (jwk.k) {
      return exportKeyValue(jwk.k);
    }
    privCache || (privCache = /* @__PURE__ */ new WeakMap());
    return importAndCache(privCache, key, jwk, alg);
  }
  if (isJWK(key)) {
    if (key.k)
      return decode(key.k);
    privCache || (privCache = /* @__PURE__ */ new WeakMap());
    const cryptoKey = importAndCache(privCache, key, key, alg, true);
    return cryptoKey;
  }
  return key;
}, "normalizePrivateKey");
var normalize_key_default = { normalizePublicKey, normalizePrivateKey };

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/asn1.js
var findOid = /* @__PURE__ */ __name((keyData, oid, from = 0) => {
  if (from === 0) {
    oid.unshift(oid.length);
    oid.unshift(6);
  }
  const i = keyData.indexOf(oid[0], from);
  if (i === -1)
    return false;
  const sub = keyData.subarray(i, i + oid.length);
  if (sub.length !== oid.length)
    return false;
  return sub.every((value, index) => value === oid[index]) || findOid(keyData, oid, i + 1);
}, "findOid");
var getNamedCurve2 = /* @__PURE__ */ __name((keyData) => {
  switch (true) {
    case findOid(keyData, [42, 134, 72, 206, 61, 3, 1, 7]):
      return "P-256";
    case findOid(keyData, [43, 129, 4, 0, 34]):
      return "P-384";
    case findOid(keyData, [43, 129, 4, 0, 35]):
      return "P-521";
    case findOid(keyData, [43, 101, 110]):
      return "X25519";
    case findOid(keyData, [43, 101, 111]):
      return "X448";
    case findOid(keyData, [43, 101, 112]):
      return "Ed25519";
    case findOid(keyData, [43, 101, 113]):
      return "Ed448";
    default:
      throw new JOSENotSupported("Invalid or unsupported EC Key Curve or OKP Key Sub Type");
  }
}, "getNamedCurve");
var genericImport = /* @__PURE__ */ __name(async (replace, keyFormat, pem, alg, options) => {
  let algorithm;
  let keyUsages;
  const keyData = new Uint8Array(atob(pem.replace(replace, "")).split("").map((c) => c.charCodeAt(0)));
  const isPublic = keyFormat === "spki";
  switch (alg) {
    case "PS256":
    case "PS384":
    case "PS512":
      algorithm = { name: "RSA-PSS", hash: `SHA-${alg.slice(-3)}` };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "RS256":
    case "RS384":
    case "RS512":
      algorithm = { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${alg.slice(-3)}` };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512":
      algorithm = {
        name: "RSA-OAEP",
        hash: `SHA-${parseInt(alg.slice(-3), 10) || 1}`
      };
      keyUsages = isPublic ? ["encrypt", "wrapKey"] : ["decrypt", "unwrapKey"];
      break;
    case "ES256":
      algorithm = { name: "ECDSA", namedCurve: "P-256" };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "ES384":
      algorithm = { name: "ECDSA", namedCurve: "P-384" };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "ES512":
      algorithm = { name: "ECDSA", namedCurve: "P-521" };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "ECDH-ES":
    case "ECDH-ES+A128KW":
    case "ECDH-ES+A192KW":
    case "ECDH-ES+A256KW": {
      const namedCurve = getNamedCurve2(keyData);
      algorithm = namedCurve.startsWith("P-") ? { name: "ECDH", namedCurve } : { name: namedCurve };
      keyUsages = isPublic ? [] : ["deriveBits"];
      break;
    }
    case "Ed25519":
      algorithm = { name: "Ed25519" };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    case "EdDSA":
      algorithm = { name: getNamedCurve2(keyData) };
      keyUsages = isPublic ? ["verify"] : ["sign"];
      break;
    default:
      throw new JOSENotSupported('Invalid or unsupported "alg" (Algorithm) value');
  }
  return webcrypto_default.subtle.importKey(keyFormat, keyData, algorithm, options?.extractable ?? false, keyUsages);
}, "genericImport");
var fromPKCS8 = /* @__PURE__ */ __name((pem, alg, options) => {
  return genericImport(/(?:-----(?:BEGIN|END) PRIVATE KEY-----|\s)/g, "pkcs8", pem, alg, options);
}, "fromPKCS8");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/key/import.js
async function importPKCS8(pkcs8, alg, options) {
  if (typeof pkcs8 !== "string" || pkcs8.indexOf("-----BEGIN PRIVATE KEY-----") !== 0) {
    throw new TypeError('"pkcs8" must be PKCS#8 formatted string');
  }
  return fromPKCS8(pkcs8, alg, options);
}
__name(importPKCS8, "importPKCS8");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/check_key_type.js
var tag = /* @__PURE__ */ __name((key) => key?.[Symbol.toStringTag], "tag");
var jwkMatchesOp = /* @__PURE__ */ __name((alg, key, usage) => {
  if (key.use !== void 0 && key.use !== "sig") {
    throw new TypeError("Invalid key for this operation, when present its use must be sig");
  }
  if (key.key_ops !== void 0 && key.key_ops.includes?.(usage) !== true) {
    throw new TypeError(`Invalid key for this operation, when present its key_ops must include ${usage}`);
  }
  if (key.alg !== void 0 && key.alg !== alg) {
    throw new TypeError(`Invalid key for this operation, when present its alg must be ${alg}`);
  }
  return true;
}, "jwkMatchesOp");
var symmetricTypeCheck = /* @__PURE__ */ __name((alg, key, usage, allowJwk) => {
  if (key instanceof Uint8Array)
    return;
  if (allowJwk && isJWK(key)) {
    if (isSecretJWK(key) && jwkMatchesOp(alg, key, usage))
      return;
    throw new TypeError(`JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present`);
  }
  if (!is_key_like_default(key)) {
    throw new TypeError(withAlg(alg, key, ...types, "Uint8Array", allowJwk ? "JSON Web Key" : null));
  }
  if (key.type !== "secret") {
    throw new TypeError(`${tag(key)} instances for symmetric algorithms must be of type "secret"`);
  }
}, "symmetricTypeCheck");
var asymmetricTypeCheck = /* @__PURE__ */ __name((alg, key, usage, allowJwk) => {
  if (allowJwk && isJWK(key)) {
    switch (usage) {
      case "sign":
        if (isPrivateJWK(key) && jwkMatchesOp(alg, key, usage))
          return;
        throw new TypeError(`JSON Web Key for this operation be a private JWK`);
      case "verify":
        if (isPublicJWK(key) && jwkMatchesOp(alg, key, usage))
          return;
        throw new TypeError(`JSON Web Key for this operation be a public JWK`);
    }
  }
  if (!is_key_like_default(key)) {
    throw new TypeError(withAlg(alg, key, ...types, allowJwk ? "JSON Web Key" : null));
  }
  if (key.type === "secret") {
    throw new TypeError(`${tag(key)} instances for asymmetric algorithms must not be of type "secret"`);
  }
  if (usage === "sign" && key.type === "public") {
    throw new TypeError(`${tag(key)} instances for asymmetric algorithm signing must be of type "private"`);
  }
  if (usage === "decrypt" && key.type === "public") {
    throw new TypeError(`${tag(key)} instances for asymmetric algorithm decryption must be of type "private"`);
  }
  if (key.algorithm && usage === "verify" && key.type === "private") {
    throw new TypeError(`${tag(key)} instances for asymmetric algorithm verifying must be of type "public"`);
  }
  if (key.algorithm && usage === "encrypt" && key.type === "private") {
    throw new TypeError(`${tag(key)} instances for asymmetric algorithm encryption must be of type "public"`);
  }
}, "asymmetricTypeCheck");
function checkKeyType(allowJwk, alg, key, usage) {
  const symmetric = alg.startsWith("HS") || alg === "dir" || alg.startsWith("PBES2") || /^A\d{3}(?:GCM)?KW$/.test(alg);
  if (symmetric) {
    symmetricTypeCheck(alg, key, usage, allowJwk);
  } else {
    asymmetricTypeCheck(alg, key, usage, allowJwk);
  }
}
__name(checkKeyType, "checkKeyType");
var check_key_type_default = checkKeyType.bind(void 0, false);
var checkKeyTypeWithJwk = checkKeyType.bind(void 0, true);

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/validate_crit.js
function validateCrit(Err, recognizedDefault, recognizedOption, protectedHeader, joseHeader) {
  if (joseHeader.crit !== void 0 && protectedHeader?.crit === void 0) {
    throw new Err('"crit" (Critical) Header Parameter MUST be integrity protected');
  }
  if (!protectedHeader || protectedHeader.crit === void 0) {
    return /* @__PURE__ */ new Set();
  }
  if (!Array.isArray(protectedHeader.crit) || protectedHeader.crit.length === 0 || protectedHeader.crit.some((input) => typeof input !== "string" || input.length === 0)) {
    throw new Err('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
  }
  let recognized;
  if (recognizedOption !== void 0) {
    recognized = new Map([...Object.entries(recognizedOption), ...recognizedDefault.entries()]);
  } else {
    recognized = recognizedDefault;
  }
  for (const parameter of protectedHeader.crit) {
    if (!recognized.has(parameter)) {
      throw new JOSENotSupported(`Extension Header Parameter "${parameter}" is not recognized`);
    }
    if (joseHeader[parameter] === void 0) {
      throw new Err(`Extension Header Parameter "${parameter}" is missing`);
    }
    if (recognized.get(parameter) && protectedHeader[parameter] === void 0) {
      throw new Err(`Extension Header Parameter "${parameter}" MUST be integrity protected`);
    }
  }
  return new Set(protectedHeader.crit);
}
__name(validateCrit, "validateCrit");
var validate_crit_default = validateCrit;

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/subtle_dsa.js
function subtleDsa(alg, algorithm) {
  const hash = `SHA-${alg.slice(-3)}`;
  switch (alg) {
    case "HS256":
    case "HS384":
    case "HS512":
      return { hash, name: "HMAC" };
    case "PS256":
    case "PS384":
    case "PS512":
      return { hash, name: "RSA-PSS", saltLength: alg.slice(-3) >> 3 };
    case "RS256":
    case "RS384":
    case "RS512":
      return { hash, name: "RSASSA-PKCS1-v1_5" };
    case "ES256":
    case "ES384":
    case "ES512":
      return { hash, name: "ECDSA", namedCurve: algorithm.namedCurve };
    case "Ed25519":
      return { name: "Ed25519" };
    case "EdDSA":
      return { name: algorithm.name };
    default:
      throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
  }
}
__name(subtleDsa, "subtleDsa");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/get_sign_verify_key.js
async function getCryptoKey(alg, key, usage) {
  if (usage === "sign") {
    key = await normalize_key_default.normalizePrivateKey(key, alg);
  }
  if (usage === "verify") {
    key = await normalize_key_default.normalizePublicKey(key, alg);
  }
  if (isCryptoKey(key)) {
    checkSigCryptoKey(key, alg, usage);
    return key;
  }
  if (key instanceof Uint8Array) {
    if (!alg.startsWith("HS")) {
      throw new TypeError(invalid_key_input_default(key, ...types));
    }
    return webcrypto_default.subtle.importKey("raw", key, { hash: `SHA-${alg.slice(-3)}`, name: "HMAC" }, false, [usage]);
  }
  throw new TypeError(invalid_key_input_default(key, ...types, "Uint8Array", "JSON Web Key"));
}
__name(getCryptoKey, "getCryptoKey");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/epoch.js
var epoch_default = /* @__PURE__ */ __name((date) => Math.floor(date.getTime() / 1e3), "default");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/lib/secs.js
var minute = 60;
var hour = minute * 60;
var day = hour * 24;
var week = day * 7;
var year = day * 365.25;
var REGEX = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
var secs_default = /* @__PURE__ */ __name((str) => {
  const matched = REGEX.exec(str);
  if (!matched || matched[4] && matched[1]) {
    throw new TypeError("Invalid time period format");
  }
  const value = parseFloat(matched[2]);
  const unit = matched[3].toLowerCase();
  let numericDate;
  switch (unit) {
    case "sec":
    case "secs":
    case "second":
    case "seconds":
    case "s":
      numericDate = Math.round(value);
      break;
    case "minute":
    case "minutes":
    case "min":
    case "mins":
    case "m":
      numericDate = Math.round(value * minute);
      break;
    case "hour":
    case "hours":
    case "hr":
    case "hrs":
    case "h":
      numericDate = Math.round(value * hour);
      break;
    case "day":
    case "days":
    case "d":
      numericDate = Math.round(value * day);
      break;
    case "week":
    case "weeks":
    case "w":
      numericDate = Math.round(value * week);
      break;
    default:
      numericDate = Math.round(value * year);
      break;
  }
  if (matched[1] === "-" || matched[4] === "ago") {
    return -numericDate;
  }
  return numericDate;
}, "default");

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/runtime/sign.js
var sign = /* @__PURE__ */ __name(async (alg, key, data) => {
  const cryptoKey = await getCryptoKey(alg, key, "sign");
  check_key_length_default(alg, cryptoKey);
  const signature = await webcrypto_default.subtle.sign(subtleDsa(alg, cryptoKey.algorithm), cryptoKey, data);
  return new Uint8Array(signature);
}, "sign");
var sign_default = sign;

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/jws/flattened/sign.js
var FlattenedSign = class {
  static {
    __name(this, "FlattenedSign");
  }
  constructor(payload) {
    if (!(payload instanceof Uint8Array)) {
      throw new TypeError("payload must be an instance of Uint8Array");
    }
    this._payload = payload;
  }
  setProtectedHeader(protectedHeader) {
    if (this._protectedHeader) {
      throw new TypeError("setProtectedHeader can only be called once");
    }
    this._protectedHeader = protectedHeader;
    return this;
  }
  setUnprotectedHeader(unprotectedHeader) {
    if (this._unprotectedHeader) {
      throw new TypeError("setUnprotectedHeader can only be called once");
    }
    this._unprotectedHeader = unprotectedHeader;
    return this;
  }
  async sign(key, options) {
    if (!this._protectedHeader && !this._unprotectedHeader) {
      throw new JWSInvalid("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
    }
    if (!is_disjoint_default(this._protectedHeader, this._unprotectedHeader)) {
      throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
    }
    const joseHeader = {
      ...this._protectedHeader,
      ...this._unprotectedHeader
    };
    const extensions = validate_crit_default(JWSInvalid, /* @__PURE__ */ new Map([["b64", true]]), options?.crit, this._protectedHeader, joseHeader);
    let b64 = true;
    if (extensions.has("b64")) {
      b64 = this._protectedHeader.b64;
      if (typeof b64 !== "boolean") {
        throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
      }
    }
    const { alg } = joseHeader;
    if (typeof alg !== "string" || !alg) {
      throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
    }
    checkKeyTypeWithJwk(alg, key, "sign");
    let payload = this._payload;
    if (b64) {
      payload = encoder.encode(encode(payload));
    }
    let protectedHeader;
    if (this._protectedHeader) {
      protectedHeader = encoder.encode(encode(JSON.stringify(this._protectedHeader)));
    } else {
      protectedHeader = encoder.encode("");
    }
    const data = concat(protectedHeader, encoder.encode("."), payload);
    const signature = await sign_default(alg, key, data);
    const jws = {
      signature: encode(signature),
      payload: ""
    };
    if (b64) {
      jws.payload = decoder.decode(payload);
    }
    if (this._unprotectedHeader) {
      jws.header = this._unprotectedHeader;
    }
    if (this._protectedHeader) {
      jws.protected = decoder.decode(protectedHeader);
    }
    return jws;
  }
};

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/jws/compact/sign.js
var CompactSign = class {
  static {
    __name(this, "CompactSign");
  }
  constructor(payload) {
    this._flattened = new FlattenedSign(payload);
  }
  setProtectedHeader(protectedHeader) {
    this._flattened.setProtectedHeader(protectedHeader);
    return this;
  }
  async sign(key, options) {
    const jws = await this._flattened.sign(key, options);
    if (jws.payload === void 0) {
      throw new TypeError("use the flattened module for creating JWS with b64: false");
    }
    return `${jws.protected}.${jws.payload}.${jws.signature}`;
  }
};

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/jwt/produce.js
function validateInput(label, input) {
  if (!Number.isFinite(input)) {
    throw new TypeError(`Invalid ${label} input`);
  }
  return input;
}
__name(validateInput, "validateInput");
var ProduceJWT = class {
  static {
    __name(this, "ProduceJWT");
  }
  constructor(payload = {}) {
    if (!isObject(payload)) {
      throw new TypeError("JWT Claims Set MUST be an object");
    }
    this._payload = payload;
  }
  setIssuer(issuer) {
    this._payload = { ...this._payload, iss: issuer };
    return this;
  }
  setSubject(subject) {
    this._payload = { ...this._payload, sub: subject };
    return this;
  }
  setAudience(audience) {
    this._payload = { ...this._payload, aud: audience };
    return this;
  }
  setJti(jwtId) {
    this._payload = { ...this._payload, jti: jwtId };
    return this;
  }
  setNotBefore(input) {
    if (typeof input === "number") {
      this._payload = { ...this._payload, nbf: validateInput("setNotBefore", input) };
    } else if (input instanceof Date) {
      this._payload = { ...this._payload, nbf: validateInput("setNotBefore", epoch_default(input)) };
    } else {
      this._payload = { ...this._payload, nbf: epoch_default(/* @__PURE__ */ new Date()) + secs_default(input) };
    }
    return this;
  }
  setExpirationTime(input) {
    if (typeof input === "number") {
      this._payload = { ...this._payload, exp: validateInput("setExpirationTime", input) };
    } else if (input instanceof Date) {
      this._payload = { ...this._payload, exp: validateInput("setExpirationTime", epoch_default(input)) };
    } else {
      this._payload = { ...this._payload, exp: epoch_default(/* @__PURE__ */ new Date()) + secs_default(input) };
    }
    return this;
  }
  setIssuedAt(input) {
    if (typeof input === "undefined") {
      this._payload = { ...this._payload, iat: epoch_default(/* @__PURE__ */ new Date()) };
    } else if (input instanceof Date) {
      this._payload = { ...this._payload, iat: validateInput("setIssuedAt", epoch_default(input)) };
    } else if (typeof input === "string") {
      this._payload = {
        ...this._payload,
        iat: validateInput("setIssuedAt", epoch_default(/* @__PURE__ */ new Date()) + secs_default(input))
      };
    } else {
      this._payload = { ...this._payload, iat: validateInput("setIssuedAt", input) };
    }
    return this;
  }
};

// node_modules/.pnpm/jose@5.10.0/node_modules/jose/dist/browser/jwt/sign.js
var SignJWT = class extends ProduceJWT {
  static {
    __name(this, "SignJWT");
  }
  setProtectedHeader(protectedHeader) {
    this._protectedHeader = protectedHeader;
    return this;
  }
  async sign(key, options) {
    const sig = new CompactSign(encoder.encode(JSON.stringify(this._payload)));
    sig.setProtectedHeader(this._protectedHeader);
    if (Array.isArray(this._protectedHeader?.crit) && this._protectedHeader.crit.includes("b64") && this._protectedHeader.b64 === false) {
      throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
    }
    return sig.sign(key, options);
  }
};

// src/config/firebase.ts
var tokenRefreshLocks = /* @__PURE__ */ new Map();
var FirebaseRestClient = class {
  static {
    __name(this, "FirebaseRestClient");
  }
  projectId;
  clientEmail;
  privateKey;
  env;
  tokenCacheKey;
  requestTimeout = 1e4;
  // ms
  constructor(env2) {
    if (!env2.FIREBASE_PROJECT_ID || !env2.FIREBASE_CLIENT_EMAIL || !env2.FIREBASE_PRIVATE_KEY) {
      throw new Error("Missing required Firebase environment variables");
    }
    this.projectId = env2.FIREBASE_PROJECT_ID;
    this.clientEmail = env2.FIREBASE_CLIENT_EMAIL;
    this.privateKey = env2.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n");
    this.env = env2;
    this.tokenCacheKey = `firebase_token:${this.projectId}:${this.clientEmail.replace(/[^a-zA-Z0-9]/g, "_")}`;
  }
  getProjectId() {
    return this.projectId;
  }
  async getAccessToken() {
    const lockKey = `token_refresh:${this.tokenCacheKey}`;
    if (tokenRefreshLocks.has(lockKey)) {
      return tokenRefreshLocks.get(lockKey);
    }
    const promise = this._refreshAccessToken();
    tokenRefreshLocks.set(lockKey, promise);
    try {
      return await promise;
    } finally {
      tokenRefreshLocks.delete(lockKey);
    }
  }
  async _refreshAccessToken() {
    try {
      const cached = await this.env.FIREBASE_TOKEN_CACHE?.get(this.tokenCacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.expiresAt > Date.now() / 1e3 + 300) return parsed.token;
      }
      if (!this.privateKey.startsWith("-----BEGIN PRIVATE KEY-----")) {
        throw new Error("Invalid private key format");
      }
      const now = Math.floor(Date.now() / 1e3);
      const jwt = await new SignJWT({
        scope: "https://www.googleapis.com/auth/datastore",
        aud: "https://oauth2.googleapis.com/token"
      }).setProtectedHeader({ alg: "RS256" }).setIssuer(this.clientEmail).setSubject(this.clientEmail).setAudience("https://oauth2.googleapis.com/token").setIssuedAt().setExpirationTime(now + 3600).sign(await importPKCS8(this.privateKey, "RS256"));
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);
      try {
        const resp = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: jwt
          }),
          signal: controller.signal
        });
        if (!resp.ok) {
          const data2 = await resp.json().catch(() => ({}));
          throw new Error(`Token exchange failed: ${data2.error_description || resp.status}`);
        }
        const data = await resp.json();
        const expiresAt = now + 3600;
        await this.env.FIREBASE_TOKEN_CACHE?.put(this.tokenCacheKey, JSON.stringify({ token: data.access_token, expiresAt }), { expirationTtl: 3600 });
        return data.access_token;
      } finally {
        clearTimeout(timeoutId);
      }
    } catch (err) {
      throw new Error(`Authentication failed: ${err.message}`);
    }
  }
  async firestoreRequest(method, path, data) {
    const token = await this.getAccessToken();
    const cleanPath = path.replace(/^\//g, "");
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents/${cleanPath}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);
    try {
      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          // Enable connection pooling optimization
          "Keep-Alive": "timeout=30, max=1000"
        },
        body: data ? JSON.stringify(data) : void 0,
        signal: controller.signal,
        // Prevent Cloudflare from caching API requests
        cf: { cacheEverything: false }
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Firestore ${response.status}: ${text}`);
      }
      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  async createDocument(collection, data, docId) {
    const clean = collection.startsWith("/") ? collection.slice(1) : collection;
    const path = docId ? `${clean}?documentId=${docId}` : clean;
    const res = await this.firestoreRequest("POST", path, { fields: this.mapToFirestoreFields(data) });
    return res.json();
  }
  async listDocuments(collection) {
    const res = await this.firestoreRequest("GET", collection);
    const json = await res.json();
    return json.documents || [];
  }
  async listDocumentsWithPagination(collection, limit = 50, cursor) {
    const clean = collection.replace(/^\//g, "");
    let query = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" }],
        limit
      }
    };
    if (cursor) {
      query.structuredQuery.startAt = {
        values: [{ referenceValue: `projects/${this.projectId}/databases/(default)/documents/${clean}/${cursor}` }]
      };
    }
    const results = await this.runQuery(query);
    const documents = results.filter((r) => r.document).map((r) => r.document);
    return {
      documents,
      nextPageCursor: documents.length === limit ? documents[documents.length - 1].name.split("/").pop() : void 0
    };
  }
  async deleteDocument(collection, docId) {
    await this.firestoreRequest("DELETE", `${collection}/${docId}`);
  }
  async getDocument(collection, docId) {
    const res = await this.firestoreRequest("GET", `${collection}/${docId}`);
    return res.json();
  }
  async getDocumentWithFields(collection, docId, fields) {
    const queryParams = fields ? `?mask.fieldPaths=${fields.join("&mask.fieldPaths=")}` : "";
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents/${collection}/${docId}${queryParams}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    return response.json();
  }
  async updateDocument(collection, docId, data) {
    const clean = collection.startsWith("/") ? collection.slice(1) : collection;
    const mask = Object.keys(data).map((f) => `updateMask.fieldPaths=${f}`).join("&");
    const path = `${clean}/${docId}?${mask}`;
    const res = await this.firestoreRequest("PATCH", path, { fields: this.mapToFirestoreFields(data) });
    return res.json();
  }
  async batchWrite(writes) {
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:batchWrite`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ writes })
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Batch write failed: ${response.status} ${text}`);
    }
  }
  async queryByField(collection, field, value) {
    const clean = collection.startsWith("/") ? collection.slice(1) : collection;
    const body = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        where: { fieldFilter: { field: { fieldPath: field }, op: "EQUAL", value: { stringValue: value } } }
      }
    };
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    const arr = await response.json();
    return arr.filter((r) => r.document).map((r) => r.document);
  }
  async runQuery(query) {
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(query)
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    const arr = await response.json();
    return arr.filter((r) => r.document);
  }
  // Helper method for complex queries with multiple filters
  async queryWithFilters(collection, filters) {
    const clean = collection.startsWith("/") ? collection.slice(1) : collection;
    let whereClause;
    if (filters.length === 1) {
      const filter = filters[0];
      whereClause = {
        fieldFilter: {
          field: { fieldPath: filter.field },
          op: filter.op,
          value: this.mapValueToFirestore(filter.value)
        }
      };
    } else if (filters.length > 1) {
      whereClause = {
        compositeFilter: {
          op: "AND",
          filters: filters.map((filter) => ({
            fieldFilter: {
              field: { fieldPath: filter.field },
              op: filter.op,
              value: this.mapValueToFirestore(filter.value)
            }
          }))
        }
      };
    }
    const body = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        where: whereClause
      }
    };
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    const arr = await response.json();
    return arr.filter((r) => r.document).map((r) => r.document);
  }
  mapValueToFirestore(value) {
    if (value === null) return { nullValue: null };
    if (typeof value === "string") return { stringValue: value };
    if (typeof value === "number") return { doubleValue: value };
    if (typeof value === "boolean") return { booleanValue: value };
    if (Array.isArray(value)) return { arrayValue: { values: value.map((v) => this.mapValueToFirestore(v)) } };
    if (typeof value === "object") return { mapValue: { fields: this.mapToFirestoreFields(value) } };
    return { stringValue: String(value) };
  }
  mapToFirestoreFields(data) {
    const fields = {};
    for (const [key, value] of Object.entries(data)) {
      fields[key] = this.mapValueToFirestore(value);
    }
    return fields;
  }
  // Helper method to extract document data from Firestore response
  extractDocumentData(doc) {
    if (!doc.fields) return {};
    const data = {};
    for (const [key, value] of Object.entries(doc.fields)) {
      data[key] = this.extractFirestoreValue(value);
    }
    if (doc.name) {
      const pathParts = doc.name.split("/");
      data.id = pathParts[pathParts.length - 1];
    }
    return data;
  }
  extractFirestoreValue(value) {
    if (value.stringValue !== void 0) return value.stringValue;
    if (value.doubleValue !== void 0) return value.doubleValue;
    if (value.integerValue !== void 0) return parseInt(value.integerValue);
    if (value.booleanValue !== void 0) return value.booleanValue;
    if (value.nullValue !== void 0) return null;
    if (value.arrayValue) return value.arrayValue.values?.map((v) => this.extractFirestoreValue(v)) || [];
    if (value.mapValue) {
      const obj = {};
      for (const [k, v] of Object.entries(value.mapValue.fields || {})) {
        obj[k] = this.extractFirestoreValue(v);
      }
      return obj;
    }
    return value;
  }
};

// src/utils/id.ts
function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
__name(generateUUID, "generateUUID");

// src/services/DatabaseService.ts
var DatabaseService = class {
  static {
    __name(this, "DatabaseService");
  }
  client;
  // Student Operations
  async createStudent(data) {
    const student = {
      id: generateUUID(),
      ...data,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.client.createDocument("students", student, student.id);
    return student;
  }
  async createStudentsBatch(students) {
    const studentsWithIds = students.map((student) => ({
      id: generateUUID(),
      ...student,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }));
    await this.batchCreateStudents(studentsWithIds);
    return studentsWithIds;
  }
  async batchCreateStudents(students) {
    const writes = students.map((student) => ({
      update: {
        name: `projects/${this.client.projectId}/databases/(default)/documents/students/${student.id}`,
        fields: this.mapToFirestoreFields(student)
      }
    }));
    for (let i = 0; i < writes.length; i += 500) {
      const batch = writes.slice(i, i + 500);
      await this.client.batchWrite(batch);
    }
  }
  mapToFirestoreFields(data) {
    const fields = {};
    for (const [key, value] of Object.entries(data)) {
      if (value === null || value === void 0) continue;
      if (typeof value === "string") {
        fields[key] = { stringValue: value };
      } else if (typeof value === "number") {
        if (Number.isInteger(value)) {
          fields[key] = { integerValue: value.toString() };
        } else {
          fields[key] = { doubleValue: value };
        }
      } else if (typeof value === "boolean") {
        fields[key] = { booleanValue: value };
      } else if (Array.isArray(value)) {
        fields[key] = {
          arrayValue: {
            values: value.map((item) => {
              if (typeof item === "string") return { stringValue: item };
              if (typeof item === "number") return Number.isInteger(item) ? { integerValue: item.toString() } : { doubleValue: item };
              if (typeof item === "boolean") return { booleanValue: item };
              return { mapValue: { fields: this.mapToFirestoreFields(item) } };
            })
          }
        };
      } else if (typeof value === "object") {
        fields[key] = { mapValue: { fields: this.mapToFirestoreFields(value) } };
      }
    }
    return fields;
  }
  async getStudent(id) {
    return this.cachedQuery(
      `student_${id}`,
      async () => {
        try {
          const doc = await this.client.getDocument("students", id);
          return this.client.extractDocumentData(doc);
        } catch (error3) {
          return null;
        }
      },
      300
      // 5 minute cache - student data changes infrequently
    );
  }
  async listStudents(limit, cursor) {
    if (limit) {
      const result = await this.client.listDocumentsWithPagination("students", limit, cursor);
      return {
        students: result.documents.map((doc) => this.client.extractDocumentData(doc)),
        nextCursor: result.nextPageCursor
      };
    }
    const docs = await this.client.listDocuments("students");
    return { students: docs.map((doc) => this.client.extractDocumentData(doc)) };
  }
  async getStudentsByGradeLevel(gradeLevel, schoolId) {
    if (schoolId) {
      const docs2 = await this.client.queryWithFilters("students", [
        { field: "gradeLevel", op: "EQUAL", value: gradeLevel },
        { field: "schoolId", op: "EQUAL", value: schoolId }
      ]);
      return docs2.map((doc) => this.client.extractDocumentData(doc));
    }
    const docs = await this.client.queryByField("students", "gradeLevel", gradeLevel);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  async getStudentsBySchoolId(schoolId) {
    const docs = await this.client.queryByField("students", "schoolId", schoolId);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // Subject Operations
  async createSubject(data) {
    const subject = {
      id: generateUUID(),
      ...data,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.client.createDocument("subjects", subject, subject.id);
    return subject;
  }
  async getSubject(id) {
    return this.cachedQuery(
      `subject_${id}`,
      async () => {
        try {
          const doc = await this.client.getDocument("subjects", id);
          return this.client.extractDocumentData(doc);
        } catch (error3) {
          return null;
        }
      },
      600
      // 10 minute cache - subject data rarely changes
    );
  }
  async listSubjects() {
    const docs = await this.client.listDocuments("subjects");
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  async getSubjectsByGradeLevel(gradeLevel) {
    const docs = await this.client.queryByField("subjects", "gradeLevel", gradeLevel);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  async getCoreSubjects(gradeLevel) {
    const docs = await this.client.queryWithFilters("subjects", [
      { field: "gradeLevel", op: "EQUAL", value: gradeLevel },
      { field: "isCore", op: "EQUAL", value: true }
    ]);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // Term Operations
  async createTerm(data) {
    const term = {
      id: generateUUID(),
      ...data,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.client.createDocument("terms", term, term.id);
    return term;
  }
  async getTerm(id) {
    try {
      const doc = await this.client.getDocument("terms", id);
      return this.client.extractDocumentData(doc);
    } catch (error3) {
      return null;
    }
  }
  async listTerms() {
    const docs = await this.client.listDocuments("terms");
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  async getActiveTerm() {
    const docs = await this.client.queryByField("terms", "status", "active");
    const terms = docs.map((doc) => this.client.extractDocumentData(doc));
    return terms.length > 0 ? terms[0] : null;
  }
  env;
  constructor(env2) {
    this.client = new FirebaseRestClient(env2);
    this.env = env2;
  }
  async cachedQuery(cacheKey, queryFn, ttl = 300) {
    if (!this.env.CACHE) return queryFn();
    const cached = await this.env.CACHE.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
    const result = await queryFn();
    await this.env.CACHE.put(cacheKey, JSON.stringify(result), { expirationTtl: ttl });
    return result;
  }
  async getActiveTermBySchool(schoolId) {
    return this.cachedQuery(`active_term_${schoolId}`, async () => {
      const docs = await this.client.queryWithFilters("terms", [
        { field: "schoolId", op: "EQUAL", value: schoolId },
        { field: "status", op: "EQUAL", value: "active" }
      ]);
      const terms = docs.map((doc) => this.client.extractDocumentData(doc));
      return terms.length > 0 ? terms[0] : null;
    }, 60);
  }
  async getActiveTerms() {
    return this.cachedQuery("all_active_terms", async () => {
      const docs = await this.client.queryByField("terms", "status", "active");
      return docs.map((doc) => this.client.extractDocumentData(doc));
    }, 60);
  }
  async getTermsBySchool(schoolId) {
    return this.cachedQuery(`terms_school_${schoolId}`, async () => {
      const docs = await this.client.queryByField("terms", "schoolId", schoolId);
      return docs.map((doc) => this.client.extractDocumentData(doc)).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
    }, 300);
  }
  async updateTermWeek(termId, week2) {
    await this.client.updateDocument("terms", termId, { currentWeek: week2 });
  }
  async completeTerm(termId) {
    await this.client.updateDocument("terms", termId, {
      status: "completed",
      completedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  // Grade Record Operations
  async createGradeRecord(data) {
    await this.client.createDocument("grade_records", data, data.id);
    return data;
  }
  async batchCreateGradeRecords(records) {
    const writes = records.map((record) => ({
      update: {
        name: `projects/${this.client.getProjectId()}/databases/(default)/documents/grade_records/${record.id}`,
        fields: this.mapToFirestoreFields(record)
      }
    }));
    for (let i = 0; i < writes.length; i += 500) {
      const batch = writes.slice(i, i + 500);
      await this.client.batchWrite(batch);
    }
  }
  async getGradeRecord(id) {
    try {
      const doc = await this.client.getDocument("grade_records", id);
      return this.client.extractDocumentData(doc);
    } catch (error3) {
      return null;
    }
  }
  async getStudentGradeRecords(studentId, termId) {
    return this.cachedQuery(
      `student_grades_${studentId}_${termId}`,
      async () => {
        const docs = await this.client.queryWithFilters("grade_records", [
          { field: "studentId", op: "EQUAL", value: studentId },
          { field: "termId", op: "EQUAL", value: termId }
        ]);
        return docs.map((doc) => this.client.extractDocumentData(doc));
      },
      120
      // 2 minute cache
    );
  }
  async getStudentSubjectGrades(studentId, subjectId, termId) {
    const docs = await this.client.queryWithFilters("grade_records", [
      { field: "studentId", op: "EQUAL", value: studentId },
      { field: "subjectId", op: "EQUAL", value: subjectId },
      { field: "termId", op: "EQUAL", value: termId }
    ]);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // Subject Total Operations
  async createOrUpdateSubjectTotal(data) {
    const existing = await this.getSubjectTotal(data.studentId, data.subjectId, data.termId);
    if (existing) {
      await this.client.updateDocument("subject_totals", data.id, data);
    } else {
      await this.client.createDocument("subject_totals", data, data.id);
    }
    return data;
  }
  async getSubjectTotal(studentId, subjectId, termId) {
    const docs = await this.client.queryWithFilters("subject_totals", [
      { field: "studentId", op: "EQUAL", value: studentId },
      { field: "subjectId", op: "EQUAL", value: subjectId },
      { field: "termId", op: "EQUAL", value: termId }
    ]);
    const totals = docs.map((doc) => this.client.extractDocumentData(doc));
    return totals.length > 0 ? totals[0] : null;
  }
  async getStudentSubjectTotals(studentId, termId) {
    return this.cachedQuery(
      `student_totals_${studentId}_${termId}`,
      async () => {
        const docs = await this.client.queryWithFilters("subject_totals", [
          { field: "studentId", op: "EQUAL", value: studentId },
          { field: "termId", op: "EQUAL", value: termId }
        ]);
        return docs.map((doc) => this.client.extractDocumentData(doc));
      },
      120
      // 2 minute cache
    );
  }
  async getTermSubjectTotals(termId) {
    const docs = await this.client.queryByField("subject_totals", "termId", termId);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // Term Result Operations
  async createOrUpdateTermResult(data) {
    const existing = await this.getTermResult(data.studentId, data.termId);
    if (existing) {
      await this.client.updateDocument("term_results", data.id, data);
    } else {
      await this.client.createDocument("term_results", data, data.id);
    }
    return data;
  }
  async getTermResult(studentId, termId) {
    return this.cachedQuery(
      `term_result_${studentId}_${termId}`,
      async () => {
        const docs = await this.client.queryWithFilters("term_results", [
          { field: "studentId", op: "EQUAL", value: studentId },
          { field: "termId", op: "EQUAL", value: termId }
        ]);
        const results = docs.map((doc) => this.client.extractDocumentData(doc));
        return results.length > 0 ? results[0] : null;
      },
      180
      // 3 minute cache - term results change when recalculated
    );
  }
  async getTermResults(termId) {
    const docs = await this.client.queryByField("term_results", "termId", termId);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // async getGradeLevelTermResults(termId: string, gradeLevel: GradeLevel): Promise<TermResult[]> {
  //   // OPTIMIZATION: Use proper database filtering instead of in-memory filtering (90% less data transfer)
  //   const docs = await this.client.queryWithFilters('term_results', [
  //     { field: 'termId', op: 'EQUAL', value: termId },
  //     { field: 'gradeLevel', op: 'EQUAL', value: gradeLevel }
  //   ]);
  //   return docs.map(doc => this.client.extractDocumentData(doc) as TermResult);
  // }
  async getGradeLevelTermResults(termId, gradeLevel, schoolId) {
    const students = await this.getStudentsByGradeLevel(gradeLevel, schoolId);
    const studentIds = students.map((s) => s.id);
    if (studentIds.length === 0) {
      return [];
    }
    const allTermResults = await this.getTermResults(termId);
    return allTermResults.filter((result) => studentIds.includes(result.studentId));
  }
  // Promotion Result Operations
  async createPromotionResult(data) {
    const id = generateUUID();
    const promotionData = { ...data, id };
    await this.client.createDocument("promotion_results", promotionData, id);
    return promotionData;
  }
  async getPromotionResult(studentId, termId) {
    const docs = await this.client.queryWithFilters("promotion_results", [
      { field: "studentId", op: "EQUAL", value: studentId },
      { field: "termId", op: "EQUAL", value: termId }
    ]);
    const results = docs.map((doc) => this.client.extractDocumentData(doc));
    return results.length > 0 ? results[0] : null;
  }
  async getPromotionResults(termId) {
    const docs = await this.client.queryByField("promotion_results", "termId", termId);
    return docs.map((doc) => this.client.extractDocumentData(doc));
  }
  // Analytics Operations
  async getClassAnalytics(termId, gradeLevel) {
    const precomputed = await this.getPrecomputedAnalytics(termId, gradeLevel);
    if (precomputed) {
      return precomputed;
    }
    const [students, termResults, subjectTotals, subjects] = await Promise.all([
      this.getStudentsByGradeLevel(gradeLevel),
      this.getGradeLevelTermResults(termId, gradeLevel),
      this.getTermSubjectTotals(termId),
      this.getSubjectsByGradeLevel(gradeLevel)
    ]);
    const totalStudents = students.length;
    const averageScore = termResults.reduce((sum, result2) => sum + result2.overallAverage, 0) / totalStudents;
    const promoted = termResults.filter((result2) => result2.promotionStatus === "promoted").length;
    const promotionRate = promoted / totalStudents * 100;
    const subjectPerformance = subjects.map((subject) => {
      const subjectScores = subjectTotals.filter((total) => total.subjectId === subject.id);
      const totalScores = subjectScores.reduce((sum, total) => sum + total.percentage, 0);
      const averageScore2 = subjectScores.length > 0 ? totalScores / subjectScores.length : 0;
      const passedCount = subjectScores.filter((total) => total.passStatus).length;
      const passRate = subjectScores.length > 0 ? passedCount / subjectScores.length * 100 : 0;
      return {
        subjectName: subject.name,
        averageScore: averageScore2,
        passRate
      };
    });
    const result = {
      totalStudents,
      averageScore,
      promotionRate,
      subjectPerformance
    };
    await this.storePrecomputedAnalytics(termId, gradeLevel, result);
    return result;
  }
  // Additional Methods for Controllers
  async getAllStudents() {
    const result = await this.listStudents();
    return result.students;
  }
  async getStudentAssessments(studentId, termId) {
    return this.cachedQuery(
      `student_assessments_${studentId}_${termId}`,
      async () => {
        const [gradeRecords, subjectTotals] = await Promise.all([
          this.getStudentGradeRecords(studentId, termId),
          this.getStudentSubjectTotals(studentId, termId)
        ]);
        return {
          gradeRecords,
          subjectTotals
        };
      },
      120
      // 2 minute cache - assessment data changes infrequently
    );
  }
  async getClassResults(termId, gradeLevel, schoolId) {
    return this.getGradeLevelTermResults(termId, gradeLevel, schoolId);
  }
  async getTableRowCount(tableName) {
    try {
      const docs = await this.client.listDocuments(tableName);
      return docs.length;
    } catch (error3) {
      console.error(`Error getting row count for ${tableName}:`, error3);
      return 0;
    }
  }
  // Precomputed Analytics for instant report generation
  async storePrecomputedAnalytics(termId, gradeLevel, data) {
    const id = `analytics_${termId}_${gradeLevel}`;
    const analyticsData = {
      id,
      termId,
      gradeLevel,
      data,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.client.createDocument("analytics_cache", analyticsData, id);
  }
  isCacheValid(cached, maxAgeMinutes = 30) {
    if (!cached.updatedAt) return false;
    const cacheAge = Date.now() - new Date(cached.updatedAt).getTime();
    return cacheAge < maxAgeMinutes * 60 * 1e3;
  }
  async getPrecomputedAnalytics(termId, gradeLevel) {
    try {
      const cacheKey = `analytics_${termId}_${gradeLevel}`;
      const cached = await this.client.getDocument("analytics_cache", cacheKey);
      const data = this.client.extractDocumentData(cached);
      if (data && this.isCacheValid(data)) {
        return data.data;
      }
      return null;
    } catch (error3) {
      return null;
    }
  }
  async executeRawQuery(query, params) {
    console.log("Executing query:", query, params);
    return [];
  }
  // School Operations (Missing Methods)
  async getAllSchools() {
    return this.cachedQuery("all_schools", async () => {
      try {
        const docs = await this.client.listDocuments("schools");
        return docs.map((doc) => this.client.extractDocumentData(doc));
      } catch (error3) {
        console.error("Error fetching schools:", error3);
        throw new Error("Failed to retrieve schools from database");
      }
    }, 120);
  }
  async getSchoolById(id, fields) {
    try {
      const doc = fields ? await this.client.getDocumentWithFields("schools", id, fields) : await this.client.getDocument("schools", id);
      return this.client.extractDocumentData(doc);
    } catch (error3) {
      console.error(`Error fetching school ${id}:`, error3);
      return null;
    }
  }
  async getSchoolByName(name) {
    try {
      const docs = await this.client.queryByField("schools", "name", name);
      if (docs.length > 0) {
        return this.client.extractDocumentData(docs[0]);
      }
      return null;
    } catch (error3) {
      console.error(`Error fetching school by name ${name}:`, error3);
      return null;
    }
  }
  async createSchool(school) {
    try {
      await this.client.createDocument("schools", school, school.id);
      return school;
    } catch (error3) {
      console.error("Error creating school:", error3);
      throw new Error("Failed to create school in database");
    }
  }
  async updateSchool(id, updates) {
    try {
      await this.client.updateDocument("schools", id, updates);
      return { id, ...updates };
    } catch (error3) {
      console.error(`Error updating school ${id}:`, error3);
      throw new Error("Failed to update school in database");
    }
  }
  async getSchoolStatistics(schoolId) {
    return this.cachedQuery(`school_stats_${schoolId}`, async () => {
      try {
        const [students, subjects, terms] = await Promise.all([
          this.client.queryByField("students", "schoolId", schoolId),
          this.client.queryByField("subjects", "schoolId", schoolId),
          this.client.queryWithFilters("terms", [
            { field: "schoolId", op: "EQUAL", value: schoolId },
            { field: "status", op: "EQUAL", value: "active" }
          ])
        ]);
        return {
          totalStudents: students.length,
          totalSubjects: subjects.length,
          activeTerms: terms.length,
          lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
        };
      } catch (error3) {
        console.error(`Error getting school statistics for ${schoolId}:`, error3);
        return {
          totalStudents: 0,
          totalSubjects: 0,
          activeTerms: 0,
          lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
    }, 300);
  }
  async validateTermStartDateUnique(schoolId, startDate, excludeTermId) {
    try {
      const docs = await this.client.queryWithFilters("terms", [
        { field: "schoolId", op: "EQUAL", value: schoolId },
        { field: "startDate", op: "EQUAL", value: startDate }
      ]);
      if (excludeTermId) {
        const filteredDocs = docs.filter((doc) => {
          const data = this.client.extractDocumentData(doc);
          return data.id !== excludeTermId;
        });
        return filteredDocs.length === 0;
      }
      return docs.length === 0;
    } catch (error3) {
      console.error("Error validating term start date:", error3);
      return false;
    }
  }
};

// src/services/GradingService.ts
var GradingService = class {
  static {
    __name(this, "GradingService");
  }
  db;
  constructor(env2) {
    this.db = new DatabaseService(env2);
  }
  async recordAssessment(studentId, subjectId, termId, assessmentType, score, week2) {
    const gradeRecord = {
      id: generateUUID(),
      studentId,
      subjectId,
      termId,
      assessmentType,
      score,
      maxPoints: this.getMaxPoints(assessmentType),
      week: week2,
      gradedAt: (/* @__PURE__ */ new Date()).toISOString(),
      percentageCached: Math.round(score / this.getMaxPoints(assessmentType) * 100)
    };
    await this.db.createGradeRecord(gradeRecord);
    await this.calculateSubjectTotal(studentId, subjectId, termId);
    return gradeRecord;
  }
  getMaxPoints(type) {
    return type === "weekly" ? 5 : 20;
  }
  async calculateSubjectTotal(studentId, subjectId, termId) {
    const records = await this.db.getStudentSubjectGrades(studentId, subjectId, termId);
    const weeklyRecords = records.filter((r) => r.assessmentType === "weekly");
    const weeklyAvg = weeklyRecords.length > 0 ? weeklyRecords.reduce((sum, r) => sum + r.score, 0) / weeklyRecords.length : 0;
    const summative = records.find((r) => r.assessmentType === "summative")?.score || 0;
    const exam = records.find((r) => r.assessmentType === "exam")?.score || 0;
    const totalScore = weeklyAvg * 0.6 + summative * 0.2 + exam * 0.2;
    const subjectTotal = {
      id: `${studentId}_${subjectId}_${termId}`,
      studentId,
      subjectId,
      termId,
      weeklyAverage: Math.round(weeklyAvg * 100) / 100,
      summativeScore: summative,
      examScore: exam,
      totalScore: Math.round(totalScore * 100) / 100,
      percentage: Math.round(totalScore * 100) / 100,
      grade: this.calculateGrade(totalScore),
      passStatus: totalScore >= 40,
      calculatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.db.createOrUpdateSubjectTotal(subjectTotal);
    return subjectTotal;
  }
  calculateGrade(percentage) {
    if (percentage >= 70) return "A";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    if (percentage >= 40) return "D";
    return "F";
  }
  async calculateTermResult(studentId, termId) {
    const student = await this.db.getStudent(studentId);
    if (!student) throw new Error("Student not found");
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    if (subjectTotals.length === 0) throw new Error("No assessments found");
    const totalSubjects = subjectTotals.length;
    const subjectsPassed = subjectTotals.filter((st) => st.passStatus).length;
    const subjectsFailed = totalSubjects - subjectsPassed;
    const overallAverage = Math.round(
      subjectTotals.reduce((sum, st) => sum + st.percentage, 0) / totalSubjects * 100
    ) / 100;
    const coreSubjects = await this.db.getCoreSubjects(student.gradeLevel);
    const coreSubjectIds = coreSubjects.map((s) => s.id);
    const coreSubjectTotals = subjectTotals.filter((st) => coreSubjectIds.includes(st.subjectId));
    const coreSubjectsPassed = coreSubjectTotals.filter((st) => st.passStatus).length;
    const promotionStatus = this.calculatePromotionStatus(subjectsPassed, coreSubjectsPassed, coreSubjects.length, overallAverage);
    const termResult = {
      id: `${studentId}_${termId}`,
      studentId,
      termId,
      totalSubjects,
      subjectsPassed,
      subjectsFailed,
      coreSubjectsPassed,
      overallAverage,
      overallGrade: this.calculateGrade(overallAverage),
      promotionStatus,
      calculatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.db.createOrUpdateTermResult(termResult);
    return termResult;
  }
  calculatePromotionStatus(subjectsPassed, coreSubjectsPassed, totalCoreSubjects, overallAverage) {
    if (coreSubjectsPassed < totalCoreSubjects || subjectsPassed < 5) {
      return "retained";
    }
    if (overallAverage < 40) {
      return overallAverage >= 35 ? "conditional" : "retained";
    }
    return "promoted";
  }
  // Additional methods needed by controllers
  async validateAssessmentSchedule(studentId, subjectId, termId, assessmentType, week2) {
    const student = await this.db.getStudent(studentId);
    if (!student) {
      return { valid: false, error: "Student not found" };
    }
    const subject = await this.db.getSubject(subjectId);
    if (!subject) {
      return { valid: false, error: "Subject not found" };
    }
    const term = await this.db.getTerm(termId);
    if (!term) {
      return { valid: false, error: "Term not found" };
    }
    if (term.status !== "active") {
      return { valid: false, error: "Cannot record assessments for inactive term" };
    }
    if (assessmentType === "weekly") {
      if (!week2 || week2 < 2 || week2 > 11) {
        return { valid: false, error: "Weekly assessments must be for weeks 2-11" };
      }
      if (week2 > term.currentWeek) {
        return { valid: false, error: `Cannot record assessment for future week ${week2}. Current week is ${term.currentWeek}` };
      }
    }
    if (assessmentType === "exam") {
      if (!week2) {
        return { valid: false, error: "Week parameter is required for exam assessments" };
      }
      if (week2 > term.currentWeek) {
        return { valid: false, error: `Cannot record exam for future week ${week2}. Current week is ${term.currentWeek}` };
      }
    }
    const existingGrades = await this.db.getStudentSubjectGrades(studentId, subjectId, termId);
    const duplicateCheck = existingGrades.find((grade) => {
      if (assessmentType === "exam") {
        return grade.assessmentType === "exam";
      } else {
        return grade.week === week2 && grade.assessmentType === assessmentType;
      }
    });
    if (duplicateCheck) {
      if (assessmentType === "exam") {
        return { valid: false, error: "An exam grade already exists for this student and subject in this term" };
      } else {
        return { valid: false, error: `A ${assessmentType} assessment already exists for week ${week2} in this subject` };
      }
    }
    return { valid: true };
  }
  async calculateClassRankings(termId, gradeLevel) {
    const termResults = await this.db.getGradeLevelTermResults(termId, gradeLevel);
    const sortedResults = termResults.sort((a, b) => b.overallAverage - a.overallAverage);
    for (let i = 0; i < sortedResults.length; i++) {
      const result = sortedResults[i];
      result.classPosition = i + 1;
      await this.db.createOrUpdateTermResult(result);
    }
  }
};

// src/utils/errors.ts
function createSuccessResponse(data, message2) {
  return {
    success: true,
    data,
    message: message2,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
}
__name(createSuccessResponse, "createSuccessResponse");
function createErrorResponse(message2, code = "INTERNAL_ERROR", details) {
  return {
    success: false,
    error: message2,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
}
__name(createErrorResponse, "createErrorResponse");
var AppError = class extends Error {
  static {
    __name(this, "AppError");
  }
  code;
  statusCode;
  details;
  constructor(message2, code = "INTERNAL_ERROR", statusCode = 500, details) {
    super(message2);
    this.name = "AppError";
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
};
var NotFoundError = class extends AppError {
  static {
    __name(this, "NotFoundError");
  }
  constructor(resource) {
    super(`${resource} not found`, "NOT_FOUND", 404);
    this.name = "NotFoundError";
  }
};
function handleError(error3) {
  if (error3 instanceof AppError) {
    return createErrorResponse(error3.message, error3.code, error3.details);
  }
  if (error3 instanceof Error) {
    return createErrorResponse(error3.message, "INTERNAL_ERROR");
  }
  return createErrorResponse("An unknown error occurred", "UNKNOWN_ERROR");
}
__name(handleError, "handleError");
function asyncHandler(handler) {
  return async (c) => {
    try {
      return await handler(c);
    } catch (error3) {
      const errorResponse = handleError(error3);
      const status = error3 instanceof AppError ? error3.statusCode : 500;
      return c.json(errorResponse, { status });
    }
  };
}
__name(asyncHandler, "asyncHandler");

// src/types.ts
var SchoolType = {
  PRIMARY: "PRIMARY",
  SECONDARY: "SECONDARY",
  MIXED: "MIXED"
};
var SchoolStatus = {
  ONBOARDED: "ONBOARDED",
  PENDING: "PENDING",
  SUSPENDED: "SUSPENDED"
};
var NIGERIAN_GRADING_CONFIG = {
  // Assessment Weights (must total 100%)
  WEIGHTS: {
    WEEKLY: 0.6,
    // 60%
    SUMMATIVE: 0.2,
    // 20% 
    EXAM: 0.2
    // 20%
  },
  // Maximum Points per Assessment Type
  MAX_POINTS: {
    WEEKLY: 5,
    SUMMATIVE: 20,
    EXAM: 20
  },
  // Grade Boundaries
  GRADE_BOUNDARIES: {
    A: { min: 70, max: 100, description: "Distinction" },
    B: { min: 60, max: 69, description: "Credit" },
    C: { min: 50, max: 59, description: "Pass" },
    D: { min: 40, max: 49, description: "Pass" },
    F: { min: 0, max: 39, description: "Fail" }
  },
  // Promotion Criteria
  PROMOTION: {
    PASS_MARK: 40,
    // Minimum 40% to pass a subject
    MIN_SUBJECTS_PASS: 5,
    // Must pass at least 5 subjects
    MIN_AVERAGE: 40,
    // Must have 40%+ overall average
    CORE_SUBJECTS: ["English Language", "Mathematics", "Basic Science"]
  },
  // Term Structure
  TERM: {
    TOTAL_WEEKS: 12,
    REVISION_WEEK: 1,
    // Week 1 - No assessments
    WEEKLY_WEEKS: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    // Weeks 2-11 - Weekly assessments
    SUMMATIVE_WEEK: 12,
    // Week 12 - Summative tests
    MAX_WEEKLY_ASSESSMENTS: 10
    // Maximum weekly assessments per term
  }
};

// src/utils/validation.ts
function validateAssessmentRequest(request) {
  const errors = [];
  if (!request.studentId || request.studentId.trim().length === 0) {
    errors.push({ field: "studentId", message: "Student ID is required" });
  }
  if (!request.subjectId || request.subjectId.trim().length === 0) {
    errors.push({ field: "subjectId", message: "Subject ID is required" });
  }
  if (!request.termId || request.termId.trim().length === 0) {
    errors.push({ field: "termId", message: "Term ID is required" });
  }
  const validAssessmentTypes = ["weekly", "summative", "exam"];
  if (!validAssessmentTypes.includes(request.assessmentType)) {
    errors.push({
      field: "assessmentType",
      message: "Assessment type must be weekly, summative, or exam"
    });
  }
  if (typeof request.score !== "number" || isNaN(request.score)) {
    errors.push({ field: "score", message: "Score must be a valid number" });
  } else {
    const maxPoints = getMaxPointsForAssessmentType(request.assessmentType);
    if (request.score < 0 || request.score > maxPoints) {
      errors.push({
        field: "score",
        message: `Score must be between 0 and ${maxPoints} for ${request.assessmentType} assessment`
      });
    }
  }
  if (request.assessmentType === "weekly") {
    if (!request.week || request.week < 2 || request.week === 7) {
      errors.push({
        field: "week",
        message: "Weekly assessments allowed for weeks 2-11 excluding week 7 (summative week)"
      });
    }
  } else if (request.assessmentType === "summative") {
    if (!request.week || request.week !== 7) {
      errors.push({
        field: "week",
        message: "Summative assessment must be in week 7"
      });
    }
  } else if (request.assessmentType === "exam") {
    if (!request.week) {
      errors.push({
        field: "week",
        message: "Week parameter is required for exam assessments"
      });
    } else if (request.week < 1) {
      errors.push({
        field: "week",
        message: "Exam week must be a valid positive number"
      });
    }
  }
  return {
    valid: errors.length === 0,
    errors
  };
}
__name(validateAssessmentRequest, "validateAssessmentRequest");
function validateCreateStudentRequest(request) {
  const errors = [];
  if (!request.firstName || request.firstName.trim().length === 0) {
    errors.push({ field: "firstName", message: "First name is required" });
  } else if (request.firstName.trim().length < 2) {
    errors.push({ field: "firstName", message: "First name must be at least 2 characters long" });
  } else if (request.firstName.trim().length > 50) {
    errors.push({ field: "firstName", message: "First name must not exceed 50 characters" });
  }
  if (!request.lastName || request.lastName.trim().length === 0) {
    errors.push({ field: "lastName", message: "Last name is required" });
  } else if (request.lastName.trim().length < 2) {
    errors.push({ field: "lastName", message: "Last name must be at least 2 characters long" });
  } else if (request.lastName.trim().length > 50) {
    errors.push({ field: "lastName", message: "Last name must not exceed 50 characters" });
  }
  return {
    valid: errors.length === 0,
    errors
  };
}
__name(validateCreateStudentRequest, "validateCreateStudentRequest");
function validateCreateStudentsBatchRequest(request) {
  const errors = [];
  if (!request.schoolId || request.schoolId.trim().length === 0) {
    errors.push({ field: "schoolId", message: "School ID is required" });
  }
  if (!request.students || !Array.isArray(request.students)) {
    errors.push({ field: "students", message: "Students must be an array" });
  } else if (request.students.length === 0) {
    errors.push({ field: "students", message: "At least one student is required" });
  } else if (request.students.length > 100) {
    errors.push({ field: "students", message: "Cannot create more than 100 students at once" });
  } else {
    request.students.forEach((student, index) => {
      const studentValidation = validateCreateStudentRequest(student);
      if (!studentValidation.valid) {
        studentValidation.errors.forEach((error3) => {
          errors.push({
            field: `students[${index}].${error3.field}`,
            message: error3.message
          });
        });
      }
    });
  }
  return {
    valid: errors.length === 0,
    errors
  };
}
__name(validateCreateStudentsBatchRequest, "validateCreateStudentsBatchRequest");
function validateCreateTermRequest(request) {
  const errors = [];
  if (!request.name || request.name.trim().length === 0) {
    errors.push({ field: "name", message: "Term name is required" });
  } else if (request.name.trim().length > 100) {
    errors.push({ field: "name", message: "Term name must not exceed 100 characters" });
  }
  if (!request.startDate) {
    errors.push({ field: "startDate", message: "Start date is required" });
  } else if (isNaN(Date.parse(request.startDate))) {
    errors.push({ field: "startDate", message: "Start date must be a valid date" });
  }
  if (!request.endDate) {
    errors.push({ field: "endDate", message: "End date is required" });
  } else if (isNaN(Date.parse(request.endDate))) {
    errors.push({ field: "endDate", message: "End date must be a valid date" });
  }
  if (request.startDate && request.endDate) {
    const startDate = new Date(request.startDate);
    const endDate = new Date(request.endDate);
    if (endDate <= startDate) {
      errors.push({ field: "endDate", message: "End date must be after start date" });
    }
  }
  return {
    valid: errors.length === 0,
    errors
  };
}
__name(validateCreateTermRequest, "validateCreateTermRequest");
function getMaxPointsForAssessmentType(assessmentType) {
  const { MAX_POINTS } = NIGERIAN_GRADING_CONFIG;
  switch (assessmentType) {
    case "weekly":
      return MAX_POINTS.WEEKLY;
    case "summative":
      return MAX_POINTS.SUMMATIVE;
    case "exam":
      return MAX_POINTS.EXAM;
    default:
      return 0;
  }
}
__name(getMaxPointsForAssessmentType, "getMaxPointsForAssessmentType");

// src/controllers/GradingController.ts
var GradingController = class {
  static {
    __name(this, "GradingController");
  }
  db;
  gradingService;
  constructor(db, gradingService2) {
    this.db = db;
    this.gradingService = gradingService2;
  }
  /**
   * Record assessment score
   * POST /api/v1/grading/assessments/record
   */
  recordAssessment = asyncHandler(async (c) => {
    const request = await c.req.json();
    const validation = validateAssessmentRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse(
        "Validation failed: " + validation.errors.map((e) => `${e.field}: ${e.message}`).join(", ")
      ), 400);
    }
    const scheduleValidation = await this.gradingService.validateAssessmentSchedule(
      request.studentId,
      request.subjectId,
      request.termId,
      request.assessmentType,
      request.week
    );
    if (!scheduleValidation.valid) {
      return c.json(createErrorResponse(scheduleValidation.error), 400);
    }
    const gradeRecord = await this.gradingService.recordAssessment(
      request.studentId,
      request.subjectId,
      request.termId,
      request.assessmentType,
      request.score,
      request.week
    );
    return c.json(createSuccessResponse(gradeRecord, "Assessment recorded successfully"));
  });
  /**
   * Record batch assessments for multiple subjects
   * POST /api/v1/grading/assessments/batch
   */
  recordBatchAssessments = asyncHandler(async (c) => {
    const request = await c.req.json();
    const { studentId, termId, assessmentType, week: week2, subjects } = request;
    if (!studentId || !termId || !assessmentType || !subjects || !Array.isArray(subjects)) {
      return c.json(createErrorResponse("Missing required fields: studentId, termId, assessmentType, subjects"), 400);
    }
    if (subjects.length === 0) {
      return c.json(createErrorResponse("Subjects array cannot be empty"), 400);
    }
    const maxPoints = getMaxPointsForAssessmentType(assessmentType);
    for (const subject of subjects) {
      if (!subject.subjectId || typeof subject.score !== "number") {
        return c.json(createErrorResponse("Each subject must have subjectId and score"), 400);
      }
      if (subject.score < 0 || subject.score > maxPoints) {
        return c.json(createErrorResponse(
          `Score must be between 0 and ${maxPoints} for ${assessmentType} assessment`
        ), 400);
      }
    }
    if (week2) {
      const term = await this.db.getTerm(termId);
      if (!term) {
        return c.json(createErrorResponse("Term not found"), 400);
      }
      if (term.status !== "active") {
        return c.json(createErrorResponse("Cannot record assessments for inactive term"), 400);
      }
      if (assessmentType === "weekly") {
        if (week2 < 2 || week2 >= NIGERIAN_GRADING_CONFIG.TERM.TOTAL_WEEKS || week2 === 7) {
          return c.json(createErrorResponse(
            `Weekly assessments allowed for weeks 2-${NIGERIAN_GRADING_CONFIG.TERM.TOTAL_WEEKS - 1}, excluding week 7 (summative week).`
          ), 400);
        }
        if (week2 > term.currentWeek) {
          return c.json(createErrorResponse(
            `Cannot record assessment for future week ${week2}. Current week is ${term.currentWeek}.`
          ), 400);
        }
      }
      if (assessmentType === "summative") {
        if (week2 !== 7) {
          return c.json(createErrorResponse(
            "Summative assessments must be recorded in week 7."
          ), 400);
        }
        if (week2 > term.currentWeek) {
          return c.json(createErrorResponse(
            `Cannot record summative assessment for future week ${week2}. Current week is ${term.currentWeek}.`
          ), 400);
        }
      }
    }
    const results = [];
    const errors = [];
    for (const subject of subjects) {
      try {
        const subjectValidation = await this.gradingService.validateAssessmentSchedule(
          studentId,
          subject.subjectId,
          termId,
          assessmentType,
          week2
        );
        if (!subjectValidation.valid) {
          if (subjectValidation.error?.includes("not available for grade level")) {
            continue;
          }
          errors.push({
            subjectId: subject.subjectId,
            error: subjectValidation.error
          });
          continue;
        }
        const gradeRecord = await this.gradingService.recordAssessment(
          studentId,
          subject.subjectId,
          termId,
          assessmentType,
          subject.score,
          week2
        );
        results.push(gradeRecord);
      } catch (error3) {
        errors.push({
          subjectId: subject.subjectId,
          error: error3.message
        });
      }
    }
    const response = {
      successful: results.length,
      failed: errors.length,
      results,
      errors: errors.length > 0 ? errors : void 0
    };
    const message2 = errors.length > 0 ? `Batch assessment completed with ${errors.length} errors` : "All assessments recorded successfully";
    if (week2 && results.length > 0) {
      const term = await this.db.getTerm(termId);
      if (term && week2 === term.totalWeeks) {
        console.log(`\u{1F504} Last week detected (week ${week2}/${term.totalWeeks}). Triggering automatic calculations for student ${studentId}...`);
        try {
          const student = await this.db.getStudent(studentId);
          if (student) {
            const allSubjects = await this.db.getSubjectsByGradeLevel(student.gradeLevel);
            for (const subject of allSubjects) {
              try {
                await this.gradingService.calculateSubjectTotal(studentId, subject.id, termId);
              } catch (error3) {
                console.error(`Failed to calculate subject total for ${subject.name}:`, error3);
              }
            }
          }
          await this.gradingService.calculateTermResult(studentId, termId);
          if (student) {
            await this.gradingService.calculateClassRankings(termId, student.gradeLevel);
          }
          console.log(`\u2705 Automatic calculations completed for student ${studentId}`);
        } catch (error3) {
          console.error(`\u274C Error during automatic calculations:`, error3);
        }
      }
    }
    return c.json(createSuccessResponse(response, message2));
  });
  /**
   * Get student assessments for a term
   * GET /api/v1/grading/students/:studentId/assessments/:termId
   */
  getStudentAssessments = asyncHandler(async (c) => {
    const studentId = c.req.param("studentId");
    const termId = c.req.param("termId");
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError("Student");
    }
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    const assessments = await this.db.getStudentAssessments(studentId, termId);
    const assessmentsBySubject = {};
    for (const assessment of assessments.gradeRecords) {
      if (!assessmentsBySubject[assessment.subjectId]) {
        const subject = await this.db.getSubject(assessment.subjectId);
        assessmentsBySubject[assessment.subjectId] = {
          subjectId: assessment.subjectId,
          subjectName: subject?.name || "Unknown Subject",
          assessments: []
        };
      }
      assessmentsBySubject[assessment.subjectId].assessments.push({
        week: assessment.week,
        maxPoints: assessment.maxPoints,
        score: assessment.score
      });
    }
    return c.json(createSuccessResponse({
      studentId,
      studentName: student.name,
      termId,
      termName: term.name,
      subjects: Object.values(assessmentsBySubject)
    }, "Student assessments retrieved successfully"));
  });
  /**
   * Calculate subject total
   * POST /api/v1/grading/subject-totals/calculate
   */
  calculateSubjectTotal = asyncHandler(async (c) => {
    const { studentId, subjectId, termId } = await c.req.json();
    if (!studentId || !subjectId || !termId) {
      return c.json(createErrorResponse("studentId, subjectId, and termId are required"), 400);
    }
    const subjectTotal = await this.gradingService.calculateSubjectTotal(
      studentId,
      subjectId,
      termId
    );
    return c.json(createSuccessResponse(subjectTotal, "Subject total calculated successfully"));
  });
  /**
   * Get student subject totals for a term
   * GET /api/v1/grading/subject-totals/:studentId/:termId
   */
  getStudentSubjectTotals = asyncHandler(async (c) => {
    const studentId = c.req.param("studentId");
    const termId = c.req.param("termId");
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const enrichedTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedTotals.push({
        ...total,
        subjectName: subject?.name || "Unknown Subject",
        subjectCode: subject?.code || "N/A"
      });
    }
    return c.json(createSuccessResponse({
      studentId,
      termId,
      totalSubjects: enrichedTotals.length,
      subjectTotals: enrichedTotals
    }, "Subject totals retrieved successfully"));
  });
  /**
   * Calculate term result for student
   * POST /api/v1/grading/term-results/calculate
   */
  calculateTermResult = asyncHandler(async (c) => {
    const { studentId, termId } = await c.req.json();
    if (!studentId || !termId) {
      return c.json(createErrorResponse("studentId and termId are required"), 400);
    }
    const termResult = await this.gradingService.calculateTermResult(studentId, termId);
    return c.json(createSuccessResponse(termResult, "Term result calculated successfully"));
  });
  /**
   * Calculate class rankings
   * POST /api/v1/grading/class-rankings/calculate
   */
  calculateClassRankings = asyncHandler(async (c) => {
    const { termId, gradeLevel } = await c.req.json();
    if (!termId || !gradeLevel) {
      return c.json(createErrorResponse("termId and gradeLevel are required"), 400);
    }
    await this.gradingService.calculateClassRankings(termId, gradeLevel);
    return c.json(createSuccessResponse(
      { termId, gradeLevel },
      "Class rankings updated successfully"
    ));
  });
  /**
   * Get class results with rankings
   * GET /api/v1/grading/class-results/:termId
   */
  getClassResults = asyncHandler(async (c) => {
    const termId = c.req.param("termId");
    const gradeLevel = c.req.query("gradeLevel");
    const results = await this.db.getClassResults(termId, gradeLevel);
    const enrichedResults = [];
    for (const result of results) {
      const student = await this.db.getStudent(result.studentId);
      enrichedResults.push({
        ...result,
        studentName: student?.name || "Unknown Student"
      });
    }
    return c.json(createSuccessResponse({
      termId,
      gradeLevel,
      totalStudents: enrichedResults.length,
      results: enrichedResults
    }, "Class results retrieved successfully"));
  });
  /**
   * Get individual term result
   * GET /api/v1/grading/term-results/:studentId/:termId
   */
  getTermResult = asyncHandler(async (c) => {
    const studentId = c.req.param("studentId");
    const termId = c.req.param("termId");
    const termResult = await this.db.getTermResult(studentId, termId);
    if (!termResult) {
      throw new NotFoundError("Term result");
    }
    const student = await this.db.getStudent(studentId);
    const term = await this.db.getTerm(termId);
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const enrichedSubjectTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedSubjectTotals.push({
        ...total,
        subjectName: subject?.name || "Unknown Subject",
        subjectCode: subject?.code || "N/A",
        isCore: subject?.isCore || false
      });
    }
    return c.json(createSuccessResponse({
      ...termResult,
      studentName: student?.name || "Unknown Student",
      termName: term?.name || "Unknown Term",
      subjectTotals: enrichedSubjectTotals
    }, "Term result retrieved successfully"));
  });
  /**
   * Health check endpoint
   * GET /api/v1/grading/health
   */
  healthCheck = asyncHandler(async (c) => {
    const studentCount = await this.db.getTableRowCount("students");
    const subjectCount = await this.db.getTableRowCount("subjects");
    const termCount = await this.db.getTableRowCount("terms");
    return c.json(createSuccessResponse({
      status: "healthy",
      database: "connected",
      tables: {
        students: studentCount,
        subjects: subjectCount,
        terms: termCount
      },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  });
};

// src/services/ReportsService.ts
var ReportsService = class {
  static {
    __name(this, "ReportsService");
  }
  db;
  gradingService;
  gradingController;
  constructor(db, gradingService2) {
    this.db = db;
    this.gradingService = gradingService2;
    this.gradingController = new GradingController(db, gradingService2);
  }
  /**
   * Generate comprehensive class sheet using existing grading endpoints
   */
  async generateClassSheet(termId, gradeLevel, schoolId) {
    console.log(`\u2713 Generating class sheet for ${gradeLevel}, term ${termId}`);
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new Error("\u2715 Term not found");
    }
    const classResultsResponse = await this.getClassResults(termId, gradeLevel, schoolId);
    const classResults = classResultsResponse.data.results;
    console.log(`\u2713 Found ${classResults.length} class results with positions`);
    const classSheetStudents = [];
    const subjectNamesSet = /* @__PURE__ */ new Set();
    for (const classResult of classResults) {
      try {
        const subjectTotalsResponse = await this.getStudentSubjectTotals(classResult.studentId, termId);
        const assessmentsResponse = await this.getStudentAssessments(classResult.studentId, termId);
        assessmentsResponse.data.subjects?.forEach((subject) => {
          if (subject.subjectName) {
            subjectNamesSet.add(subject.subjectName);
          }
        });
        const studentData = await this.buildStudentFromExistingData(
          classResult,
          subjectTotalsResponse.data,
          assessmentsResponse.data
        );
        classSheetStudents.push(studentData);
      } catch (error3) {
        console.error(`\u2715 Error building data for student ${classResult.studentId}:`, error3);
      }
    }
    const subjectNames = Array.from(subjectNamesSet);
    console.log(`\u2713 Found ${subjectNames.length} subjects from student assessments`);
    this.calculateClassPositions(classSheetStudents);
    console.log(`\u2713 Calculated class positions for ${classSheetStudents.length} students`);
    const classStats = this.calculateClassStatistics(classSheetStudents);
    console.log(`\u2713 Class sheet generated successfully for ${classSheetStudents.length} students`);
    return {
      class: gradeLevel,
      term: term.name,
      session: "2024/2025",
      subjects: subjectNames,
      students: classSheetStudents,
      classStats
    };
  }
  /**
   * Build student data from existing endpoint responses
   */
  async buildStudentFromExistingData(classResult, subjectTotalsData, assessmentsData) {
    const grades = {};
    let termTotal = 0;
    const subjects = assessmentsData.subjects || [];
    for (const subjectData of subjects) {
      const subjectTotal = subjectTotalsData.subjectTotals?.find((st) => st.subjectId === subjectData.subjectId);
      const weekly = this.calculateWeeklyFromAssessments(subjectData.assessments || []);
      const summative = this.getSummativeFromAssessments(subjectData.assessments || []);
      const exam = this.getExamFromAssessments(subjectData.assessments || []);
      const total = subjectTotal?.totalScore || 0;
      grades[subjectData.subjectName] = {
        weekly,
        summative,
        exam,
        total
      };
      termTotal += total;
    }
    const average = Math.round((classResult.overallAverage || 0) * 10) / 10;
    const position = "";
    const remarks = await this.getRemarks(classResult, assessmentsData.termName);
    const broughtForward = Math.round(0 * 10) / 10;
    const cumulative = Math.round((termTotal + broughtForward) * 10) / 10;
    const roundedTermTotal = Math.round(termTotal * 10) / 10;
    return {
      id: classResult.studentId,
      name: classResult.studentName,
      grades,
      termTotal: roundedTermTotal,
      broughtForward,
      cumulative,
      average,
      position,
      remarks
    };
  }
  /**
   * Check if student has complete assessments for term result calculation
   */
  async hasCompleteAssessments(studentId, termId) {
    try {
      const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
      if (subjectTotals.length === 0) {
        return false;
      }
      const student = await this.db.getStudent(studentId);
      if (!student) return false;
      let expectedSubjects = await this.db.getSubjectsByGradeLevel(student.gradeLevel);
      if (student.schoolId) {
        expectedSubjects = expectedSubjects.filter((subject) => subject.schoolId === student.schoolId);
      }
      const recordedSubjectIds = subjectTotals.map((st) => st.subjectId);
      if (expectedSubjects.length === 0) {
        console.log(`\u2715 No expected subjects found for student ${studentId} (grade: ${student.gradeLevel}, school: ${student.schoolId})`);
        return subjectTotals.length >= 3;
      }
      const completionRate = recordedSubjectIds.length / expectedSubjects.length;
      console.log(`\u2713 Student ${studentId} completion rate: ${Math.round(completionRate * 100)}% (${recordedSubjectIds.length}/${expectedSubjects.length} subjects)`);
      return completionRate >= 0.7;
    } catch (error3) {
      console.error(`\u2715 Error checking assessment completion for student ${studentId}:`, error3);
      return false;
    }
  }
  /**
   * Use existing grading endpoint to get class results - with automatic term result calculation for complete assessments
   */
  async getClassResults(termId, gradeLevel, schoolId) {
    const students = await this.db.getStudentsByGradeLevel(gradeLevel, schoolId);
    console.log(`\u2713 Found ${students.length} students in grade ${gradeLevel} for school ${schoolId}`);
    const enrichedResults = [];
    for (const student of students) {
      try {
        if (student.schoolId !== schoolId) {
          console.log(`\u2713 Skipping student ${student.name} - belongs to different school (${student.schoolId})`);
          continue;
        }
        const hasComplete = await this.hasCompleteAssessments(student.id, termId);
        if (!hasComplete) {
          console.log(`\u2713 Skipping student ${student.name} - incomplete assessments`);
          continue;
        }
        let termResult = await this.db.getTermResult(student.id, termId);
        if (!termResult) {
          console.log(`\u2713 Auto-calculating term result for student ${student.name} (complete assessments)`);
          termResult = await this.gradingService.calculateTermResult(student.id, termId);
        } else {
          console.log(`\u2713 Using existing term result for student ${student.name}`);
        }
        enrichedResults.push({
          ...termResult,
          studentName: student.name
        });
      } catch (error3) {
        console.error(`\u2713 Error processing student ${student.id}:`, error3);
      }
    }
    console.log(`\u2713 Processed ${enrichedResults.length} students with complete assessments and term results`);
    return {
      data: {
        termId,
        gradeLevel,
        totalStudents: enrichedResults.length,
        results: enrichedResults
      }
    };
  }
  /**
   * Use existing grading endpoint to get student subject totals
   */
  async getStudentSubjectTotals(studentId, termId) {
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const enrichedTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedTotals.push({
        ...total,
        subjectName: subject?.name || "Unknown Subject",
        subjectCode: subject?.code || "N/A"
      });
    }
    return {
      data: {
        studentId,
        termId,
        totalSubjects: enrichedTotals.length,
        subjectTotals: enrichedTotals
      }
    };
  }
  /**
   * Use existing grading endpoint to get student assessments
   */
  async getStudentAssessments(studentId, termId) {
    const assessments = await this.db.getStudentAssessments(studentId, termId);
    const assessmentsBySubject = {};
    for (const assessment of assessments.gradeRecords) {
      if (!assessmentsBySubject[assessment.subjectId]) {
        const subject = await this.db.getSubject(assessment.subjectId);
        assessmentsBySubject[assessment.subjectId] = {
          subjectId: assessment.subjectId,
          subjectName: subject?.name || "Unknown Subject",
          assessments: []
        };
      }
      assessmentsBySubject[assessment.subjectId].assessments.push({
        assessmentType: assessment.assessmentType,
        week: assessment.week,
        maxPoints: assessment.maxPoints,
        score: assessment.score
      });
    }
    const student = await this.db.getStudent(studentId);
    const term = await this.db.getTerm(termId);
    return {
      data: {
        studentId,
        studentName: student?.name,
        termId,
        termName: term?.name,
        subjects: Object.values(assessmentsBySubject)
      }
    };
  }
  /**
   * Calculate weekly total from assessment data (existing endpoint format)
   */
  calculateWeeklyFromAssessments(assessments) {
    return assessments.filter((a) => a.assessmentType === "weekly").reduce((sum, a) => sum + a.score, 0);
  }
  /**
   * Get summative score from assessment data (existing endpoint format)
   */
  getSummativeFromAssessments(assessments) {
    const summative = assessments.find((a) => a.assessmentType === "summative");
    return summative?.score || 0;
  }
  /**
   * Get exam score from assessment data (existing endpoint format)
   */
  getExamFromAssessments(assessments) {
    const exam = assessments.find((a) => a.assessmentType === "exam");
    return exam?.score || 0;
  }
  /**
   * Generate remarks based on class result data and term
   */
  async getRemarks(classResult, termName) {
    if (!classResult) return "";
    const isThirdTerm = termName ? termName.toLowerCase().includes("third") || termName.toLowerCase().includes("3rd") || termName.toLowerCase().includes("term 3") || termName.toLowerCase().includes("term_3") : false;
    switch (classResult.promotionStatus) {
      case "PROMOTED":
      case "promoted":
        return "PASSED";
      case "REPEAT":
      case "retained":
        return isThirdTerm ? "REPEAT" : "FAILED";
      case "CONDITIONAL":
      case "conditional":
        return "PASSED";
      default:
        return isThirdTerm ? "REPEAT" : "FAILED";
    }
  }
  /**
   * Format position number as ordinal (1st, 2nd, 3rd, etc.)
   */
  formatPosition(position) {
    const suffix = position === 1 ? "st" : position === 2 ? "nd" : position === 3 ? "rd" : "th";
    return `${position}${suffix}`;
  }
  /**
   * Calculate class positions based on termTotal (highest gets 1st, next gets 2nd, etc.)
   */
  calculateClassPositions(students) {
    const sortedStudents = [...students].sort((a, b) => b.termTotal - a.termTotal);
    sortedStudents.forEach((student, index) => {
      const originalStudent = students.find((s) => s.id === student.id);
      if (originalStudent) {
        originalStudent.position = this.formatPosition(index + 1);
      }
    });
    console.log(`\u2713 Assigned positions: ${students.map((s) => `${s.name}: ${s.position}`).join(", ")}`);
  }
  /**
   * Calculate class-wide statistics
   */
  calculateClassStatistics(students) {
    const totalStudents = students.length;
    const passedStudents = students.filter((s) => s.remarks === "PASSED").length;
    const failedStudents = students.filter((s) => s.remarks === "FAILED" || s.remarks === "REPEAT").length;
    const averages = students.map((s) => s.average);
    const classAverage = averages.length > 0 ? Math.round(averages.reduce((sum, avg) => sum + avg, 0) / averages.length * 10) / 10 : 0;
    const highestScore = averages.length > 0 ? Math.max(...averages) : 0;
    const lowestScore = averages.length > 0 ? Math.min(...averages) : 0;
    return {
      totalStudents,
      passedStudents,
      failedStudents,
      classAverage,
      highestScore,
      lowestScore
    };
  }
  /**
   * Generate student performance summary
   */
  async generateStudentSummary(studentId, termId) {
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new Error("Student not found");
    }
    const termResult = await this.db.getTermResult(studentId, termId);
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const assessments = await this.db.getStudentAssessments(studentId, termId);
    const enrichedSubjects = [];
    for (const subjectTotal of subjectTotals) {
      const subject = await this.db.getSubject(subjectTotal.subjectId);
      const subjectAssessments = assessments.gradeRecords.filter((gr) => gr.subjectId === subjectTotal.subjectId);
      enrichedSubjects.push({
        ...subjectTotal,
        subjectName: subject?.name || "Unknown Subject",
        weekly: this.calculateWeeklyFromAssessments(subjectAssessments),
        summative: this.getSummativeFromAssessments(subjectAssessments),
        exam: this.getExamFromAssessments(subjectAssessments)
      });
    }
    return {
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      termResult,
      subjects: enrichedSubjects,
      broughtForward: 0
    };
  }
};

// src/controllers/OCRController.ts
var OCRController = class {
  static {
    __name(this, "OCRController");
  }
  ocrService;
  constructor(ocrService2) {
    this.ocrService = ocrService2;
  }
  /**
   * Process student list from image (base64)
   * POST /api/v1/ocr/student-list
   */
  async processStudentList(c) {
    console.log("\u{1F680} OCRController.processStudentList() started");
    try {
      console.log("\u{1F4E5} Parsing request body...");
      const body = await c.req.json();
      console.log("\u{1F4CA} Request body keys:", Object.keys(body || {}));
      console.log("\u{1F4CA} Body image field exists:", !!body?.image);
      console.log("\u{1F4CA} Body image type:", typeof body?.image);
      console.log("\u{1F4CA} Body image length:", body?.image?.length || 0);
      if (!body.image) {
        console.error("\u274C No image data provided in request");
        return c.json(createErrorResponse("Image data (base64) is required"), 400);
      }
      console.log("\u{1F504} Calling OCRService.processStudentList...");
      const students = await this.ocrService.processStudentList(body.image);
      console.log("\u2705 OCRService.processStudentList completed");
      console.log("\u{1F4CA} Students extracted:", students.length);
      console.log("\u{1F4CA} Student records:", JSON.stringify(students, null, 2));
      const response = createSuccessResponse(
        {
          students,
          total: students.length,
          processedAt: (/* @__PURE__ */ new Date()).toISOString()
        },
        `Successfully extracted ${students.length} student records`
      );
      console.log("\u{1F4E4} Sending success response");
      console.log("\u{1F4CA} Response:", JSON.stringify(response, null, 2));
      return c.json(response);
    } catch (error3) {
      console.error("\u274C OCR student list processing error in controller:", error3);
      console.error("\u274C Error name:", error3 instanceof Error ? error3.name : "Unknown");
      console.error("\u274C Error message:", error3 instanceof Error ? error3.message : String(error3));
      console.error("\u274C Error stack:", error3 instanceof Error ? error3.stack : "No stack trace");
      const errorResponse = createErrorResponse("Failed to process student list image");
      console.log("\u{1F4E4} Sending error response:", errorResponse);
      return c.json(errorResponse, 500);
    }
  }
};

// src/controllers/TermController.ts
var TermController = class {
  static {
    __name(this, "TermController");
  }
  db;
  constructor(db) {
    this.db = db;
  }
  /**
   * Create new term
   * POST /api/v1/terms
   */
  createTerm = asyncHandler(async (c) => {
    const request = await c.req.json();
    const validation = validateCreateTermRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse(
        "Validation failed: " + validation.errors.map((e) => `${e.field}: ${e.message}`).join(", ")
      ), 400);
    }
    const term = await this.db.createTerm({
      schoolId: request.schoolId,
      name: request.name.trim(),
      startDate: request.startDate,
      endDate: request.endDate,
      currentWeek: 1,
      totalWeeks: request.totalWeeks,
      status: "active",
      academicYear: request.academicYear
    });
    return c.json(createSuccessResponse(term, "Term created successfully"));
  });
  /**
   * Get all terms
   * GET /api/v1/terms
   */
  getAllTerms = asyncHandler(async (c) => {
    const terms = await this.db.listTerms();
    return c.json(createSuccessResponse({
      totalTerms: terms.length,
      terms
    }, "Terms retrieved successfully"));
  });
  /**
   * Get term by ID
   * GET /api/v1/terms/:id
   */
  getTerm = asyncHandler(async (c) => {
    const termId = c.req.param("id");
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    return c.json(createSuccessResponse(term, "Term retrieved successfully"));
  });
  /**
   * Get active term
   * GET /api/v1/terms/active
   */
  getActiveTerm = asyncHandler(async (c) => {
    const term = await this.db.getActiveTerm();
    if (!term) {
      return c.json(createErrorResponse("No active term found"), 404);
    }
    return c.json(createSuccessResponse(term, "Active term retrieved successfully"));
  });
  /**
   * Get active term for specific school
   * GET /api/v1/terms/active/school/:schoolId
   */
  getActiveTermBySchool = asyncHandler(async (c) => {
    const schoolId = c.req.param("schoolId");
    if (!schoolId) {
      return c.json(createErrorResponse("School ID is required"), 400);
    }
    const term = await this.db.getActiveTermBySchool(schoolId);
    if (!term) {
      return c.json(createErrorResponse(`No active term found for school: ${schoolId}`), 404);
    }
    return c.json(createSuccessResponse(term, "Active term for school retrieved successfully"));
  });
  /**
   * Update term week
   * PUT /api/v1/terms/:id/week
   */
  updateTermWeek = asyncHandler(async (c) => {
    const termId = c.req.param("id");
    const { currentWeek } = await c.req.json();
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    if (!currentWeek || currentWeek < 1 || currentWeek > term.totalWeeks) {
      return c.json(createErrorResponse(`Current week must be between 1 and ${term.totalWeeks}`), 400);
    }
    await this.db.updateTermWeek(termId, currentWeek);
    const updatedTerm = await this.db.getTerm(termId);
    return c.json(createSuccessResponse(updatedTerm, "Term week updated successfully"));
  });
  /**
   * Complete term (set status to completed)
   * PUT /api/v1/terms/:id/complete
   */
  completeTerm = asyncHandler(async (c) => {
    const termId = c.req.param("id");
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    if (term.status === "completed") {
      return c.json(createErrorResponse("Term is already completed"), 400);
    }
    await this.db.completeTerm(termId);
    const updatedTerm = await this.db.getTerm(termId);
    return c.json(createSuccessResponse(updatedTerm, "Term completed successfully"));
  });
  /**
   * Get term progress/statistics
   * GET /api/v1/terms/:id/progress
   */
  getTermProgress = asyncHandler(async (c) => {
    const termId = c.req.param("id");
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    const assessmentStats = [];
    const activeStudents = 0;
    const weekProgress = {
      currentWeek: term.currentWeek,
      totalWeeks: term.totalWeeks,
      progressPercentage: Math.round(term.currentWeek / term.totalWeeks * 100),
      weeksRemaining: term.totalWeeks - term.currentWeek
    };
    return c.json(createSuccessResponse({
      term,
      weekProgress,
      assessmentStatistics: assessmentStats,
      activeStudents,
      assessmentPhase: this.getAssessmentPhase(term.currentWeek, term.totalWeeks)
    }, "Term progress retrieved successfully"));
  });
  /**
   * Health check for term service
   * GET /api/v1/terms/health
   */
  healthCheck = asyncHandler(async (c) => {
    const totalTerms = await this.db.getTableRowCount("terms");
    const activeTerm = await this.db.getActiveTerm();
    return c.json(createSuccessResponse({
      status: "healthy",
      totalTerms,
      hasActiveTerm: !!activeTerm,
      activeTerm: activeTerm ? {
        id: activeTerm.id,
        name: activeTerm.name,
        currentWeek: activeTerm.currentWeek
      } : null,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  });
  /**
   * Helper method to determine assessment phase
   */
  getAssessmentPhase(currentWeek, totalWeeks) {
    if (currentWeek === 1) {
      return "revision";
    } else if (currentWeek === 7) {
      return "summative_tests";
    } else if (currentWeek === totalWeeks) {
      return "final_revision";
    } else if (currentWeek >= 2 && currentWeek < totalWeeks && currentWeek !== 7) {
      return "weekly_assessments";
    } else {
      return "term_completed";
    }
  }
};

// node_modules/.pnpm/uuid@13.0.0/node_modules/uuid/dist/stringify.js
var byteToHex = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}
function unsafeStringify(arr, offset = 0) {
  return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
}
__name(unsafeStringify, "unsafeStringify");

// node_modules/.pnpm/uuid@13.0.0/node_modules/uuid/dist/rng.js
var getRandomValues;
var rnds8 = new Uint8Array(16);
function rng() {
  if (!getRandomValues) {
    if (typeof crypto === "undefined" || !crypto.getRandomValues) {
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    }
    getRandomValues = crypto.getRandomValues.bind(crypto);
  }
  return getRandomValues(rnds8);
}
__name(rng, "rng");

// node_modules/.pnpm/uuid@13.0.0/node_modules/uuid/dist/v7.js
var _state = {};
function v7(options, buf, offset) {
  let bytes;
  if (options) {
    bytes = v7Bytes(options.random ?? options.rng?.() ?? rng(), options.msecs, options.seq, buf, offset);
  } else {
    const now = Date.now();
    const rnds = rng();
    updateV7State(_state, now, rnds);
    bytes = v7Bytes(rnds, _state.msecs, _state.seq, buf, offset);
  }
  return buf ?? unsafeStringify(bytes);
}
__name(v7, "v7");
function updateV7State(state, now, rnds) {
  state.msecs ??= -Infinity;
  state.seq ??= 0;
  if (now > state.msecs) {
    state.seq = rnds[6] << 23 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
    state.msecs = now;
  } else {
    state.seq = state.seq + 1 | 0;
    if (state.seq === 0) {
      state.msecs++;
    }
  }
  return state;
}
__name(updateV7State, "updateV7State");
function v7Bytes(rnds, msecs, seq, buf, offset = 0) {
  if (rnds.length < 16) {
    throw new Error("Random bytes length must be >= 16");
  }
  if (!buf) {
    buf = new Uint8Array(16);
    offset = 0;
  } else {
    if (offset < 0 || offset + 16 > buf.length) {
      throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
    }
  }
  msecs ??= Date.now();
  seq ??= rnds[6] * 127 << 24 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
  buf[offset++] = msecs / 1099511627776 & 255;
  buf[offset++] = msecs / 4294967296 & 255;
  buf[offset++] = msecs / 16777216 & 255;
  buf[offset++] = msecs / 65536 & 255;
  buf[offset++] = msecs / 256 & 255;
  buf[offset++] = msecs & 255;
  buf[offset++] = 112 | seq >>> 28 & 15;
  buf[offset++] = seq >>> 20 & 255;
  buf[offset++] = 128 | seq >>> 14 & 63;
  buf[offset++] = seq >>> 6 & 255;
  buf[offset++] = seq << 2 & 255 | rnds[10] & 3;
  buf[offset++] = rnds[11];
  buf[offset++] = rnds[12];
  buf[offset++] = rnds[13];
  buf[offset++] = rnds[14];
  buf[offset++] = rnds[15];
  return buf;
}
__name(v7Bytes, "v7Bytes");
var v7_default = v7;

// src/controllers/SchoolController.ts
var SchoolController = class {
  static {
    __name(this, "SchoolController");
  }
  dbService;
  constructor(dbService2) {
    this.dbService = dbService2;
  }
  // Health check endpoint
  async healthCheck(c) {
    return c.json(createSuccessResponse({
      controller: "SchoolController",
      status: "healthy",
      timestamp: Date.now()
    }, "School controller is healthy"));
  }
  // Get all schools
  async getAllSchools(c) {
    try {
      const schools = await this.dbService.getAllSchools();
      const slimSchools = schools.map((school) => ({
        id: school.id,
        name: school.name,
        tenantId: school.tenantId,
        status: school.status
      }));
      return c.json(createSuccessResponse({
        totalSchools: slimSchools.length,
        schools: slimSchools
      }, "Schools retrieved successfully"));
    } catch (error3) {
      return c.json(createErrorResponse(
        "Failed to retrieve schools",
        "RETRIEVAL_ERROR"
      ), 500);
    }
  }
  // Get school by ID
  async getSchool(c) {
    try {
      const id = c.req.param("id");
      if (!id) {
        return c.json(createErrorResponse(
          "School ID is required",
          "MISSING_PARAMETER"
        ), 400);
      }
      const school = await this.dbService.getSchoolById(id);
      if (!school) {
        return c.json(createErrorResponse(
          "School not found",
          "NOT_FOUND"
        ), 404);
      }
      return c.json(createSuccessResponse(
        school,
        "School retrieved successfully"
      ));
    } catch (error3) {
      return c.json(createErrorResponse(
        "Failed to retrieve school",
        "RETRIEVAL_ERROR"
      ), 500);
    }
  }
  // Create new school
  async createSchool(c) {
    try {
      const request = await c.req.json();
      if (!request.name || !request.schoolHead || !request.contact?.email || !request.contact?.phone) {
        return c.json(createErrorResponse(
          "Missing required fields: name, schoolHead, contact.email, contact.phone",
          "VALIDATION_ERROR"
        ), 400);
      }
      if (!request.type || request.type.length === 0) {
        return c.json(createErrorResponse(
          "At least one school type is required",
          "VALIDATION_ERROR"
        ), 400);
      }
      const invalidTypes = request.type.filter((type) => !Object.values(SchoolType).includes(type));
      if (invalidTypes.length > 0) {
        return c.json(createErrorResponse(
          `Invalid school types: ${invalidTypes.join(", ")}`,
          "VALIDATION_ERROR"
        ), 400);
      }
      const existingSchool = await this.dbService.getSchoolByName(request.name);
      if (existingSchool) {
        return c.json(createErrorResponse(
          "A school with this name already exists",
          "DUPLICATE_SCHOOL"
        ), 409);
      }
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const schoolId = v7_default();
      const tenantId = v7_default();
      const school = {
        id: schoolId,
        tenantId,
        name: request.name,
        schoolHead: request.schoolHead,
        type: request.type,
        status: SchoolStatus.ONBOARDED,
        // Auto-approve for demo
        contact: {
          email: request.contact.email,
          phone: request.contact.phone,
          website: request.contact.website || void 0,
          address: {
            street: request.contact.address.street,
            city: request.contact.address.city,
            state: request.contact.address.state,
            country: request.contact.address.country || "Nigeria",
            postalCode: request.contact.address.postalCode
          }
        },
        configuration: {
          academicYear: {
            start: request.configuration?.academicYear?.start || "09-01",
            end: request.configuration?.academicYear?.end || "06-30"
          },
          timezone: request.configuration?.timezone || "Africa/Lagos",
          currency: request.configuration?.currency || "NGN",
          language: request.configuration?.language || ["English"]
        },
        createdAt: now
      };
      const createdSchool = await this.dbService.createSchool(school);
      return c.json({
        success: true,
        message: "School created successfully",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, 201);
    } catch (error3) {
      console.error("Error creating school:", error3);
      return c.json(createErrorResponse(
        "Failed to create school",
        "CREATION_ERROR"
      ), 500);
    }
  }
  // Update school
  async updateSchool(c) {
    try {
      const id = c.req.param("id");
      const updates = await c.req.json();
      if (!id) {
        return c.json(createErrorResponse(
          "School ID is required",
          "MISSING_PARAMETER"
        ), 400);
      }
      const existingSchool = await this.dbService.getSchoolById(id);
      if (!existingSchool) {
        return c.json(createErrorResponse(
          "School not found",
          "NOT_FOUND"
        ), 404);
      }
      if (updates.name && updates.name !== existingSchool.name) {
        const nameExists = await this.dbService.getSchoolByName(updates.name);
        if (nameExists) {
          return c.json(createErrorResponse(
            "A school with this name already exists",
            "DUPLICATE_SCHOOL"
          ), 409);
        }
      }
      updates.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      const updatedSchool = await this.dbService.updateSchool(id, updates);
      return c.json(createSuccessResponse(
        updatedSchool,
        "School updated successfully"
      ));
    } catch (error3) {
      return c.json(createErrorResponse(
        "Failed to update school",
        "UPDATE_ERROR"
      ), 500);
    }
  }
  // Get school statistics
  async getSchoolStats(c) {
    try {
      const schoolId = c.req.param("id");
      if (!schoolId) {
        return c.json(createErrorResponse(
          "School ID is required",
          "MISSING_PARAMETER"
        ), 400);
      }
      const school = await this.dbService.getSchoolById(schoolId);
      if (!school) {
        return c.json(createErrorResponse(
          "School not found",
          "NOT_FOUND"
        ), 404);
      }
      const stats = await this.dbService.getSchoolStatistics(schoolId);
      return c.json(createSuccessResponse({
        school: {
          id: school.id,
          name: school.name,
          status: school.status
        },
        statistics: stats
      }, "School statistics retrieved successfully"));
    } catch (error3) {
      return c.json(createErrorResponse(
        "Failed to retrieve school statistics",
        "RETRIEVAL_ERROR"
      ), 500);
    }
  }
  // Validate term start date uniqueness for school
  async validateTermStartDate(c) {
    try {
      const { schoolId, startDate, excludeTermId } = await c.req.json();
      if (!schoolId || !startDate) {
        return c.json(createErrorResponse(
          "School ID and start date are required",
          "MISSING_PARAMETER"
        ), 400);
      }
      const isValid = await this.dbService.validateTermStartDateUnique(
        schoolId,
        startDate,
        excludeTermId
      );
      return c.json(createSuccessResponse({
        isValid,
        message: isValid ? "Start date is available for this school" : "Another term with this start date already exists for this school"
      }, "Validation completed"));
    } catch (error3) {
      return c.json(createErrorResponse(
        "Failed to validate term start date",
        "VALIDATION_ERROR"
      ), 500);
    }
  }
};

// src/controllers/StudentController.ts
var StudentController = class {
  static {
    __name(this, "StudentController");
  }
  db;
  constructor(db) {
    this.db = db;
  }
  /**
   * Create new student
   * POST /api/v1/students
   */
  createStudent = asyncHandler(async (c) => {
    const request = await c.req.json();
    const schoolId = c.req.query("schoolId") || c.req.header("X-School-ID");
    if (!schoolId) {
      return c.json(createErrorResponse(
        "School ID is required (provide via ?schoolId= query param or X-School-ID header)",
        "MISSING_SCHOOL_ID"
      ), 400);
    }
    const validation = validateCreateStudentRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse(
        "Validation failed: " + validation.errors.map((e) => `${e.field}: ${e.message}`).join(", ")
      ), 400);
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const student = {
      id: v7_default(),
      schoolId,
      firstName: request.firstName.trim(),
      lastName: request.lastName.trim(),
      name: `${request.firstName.trim()} ${request.lastName.trim()}`,
      gradeLevel: request.gradeLevel,
      dateOfBirth: request.dateOfBirth,
      gender: request.gender,
      guardianName: request.guardianName,
      guardianPhone: request.guardianPhone,
      address: request.address,
      enrollmentDate: request.enrollmentDate || now,
      isActive: true,
      createdAt: now
    };
    const createdStudent = await this.db.createStudent(student);
    return c.json({
      success: true,
      message: "Student created successfully",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }, 201);
  });
  /**
   * Create multiple students in batch
   * POST /api/v1/students/batch
   */
  createStudentsBatch = asyncHandler(async (c) => {
    const request = await c.req.json();
    const validation = validateCreateStudentsBatchRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse(
        "Validation failed: " + validation.errors.map((e) => `${e.field}: ${e.message}`).join(", ")
      ), 400);
    }
    const school = await this.db.getSchoolById(request.schoolId);
    if (!school) {
      return c.json(createErrorResponse("School not found", "SCHOOL_NOT_FOUND"), 404);
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const students = request.students.map((studentRequest) => ({
      id: v7_default(),
      schoolId: request.schoolId,
      firstName: studentRequest.firstName.trim(),
      lastName: studentRequest.lastName.trim(),
      name: `${studentRequest.firstName.trim()} ${studentRequest.lastName.trim()}`,
      gradeLevel: studentRequest.gradeLevel,
      dateOfBirth: studentRequest.dateOfBirth,
      gender: studentRequest.gender,
      guardianName: studentRequest.guardianName,
      guardianPhone: studentRequest.guardianPhone,
      address: studentRequest.address,
      enrollmentDate: studentRequest.enrollmentDate || now,
      isActive: true,
      createdAt: now
    }));
    const createdStudents = await this.db.createStudentsBatch(students);
    return c.json({
      success: true,
      message: `${createdStudents.length} students created successfully`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }, 201);
  });
  /**
   * Get all students
   * GET /api/v1/students
   */
  getAllStudents = asyncHandler(async (c) => {
    const gradeLevel = c.req.query("gradeLevel");
    const students = gradeLevel ? await this.db.getStudentsByGradeLevel(gradeLevel) : await this.db.getAllStudents();
    return c.json(createSuccessResponse({
      totalStudents: students.length,
      gradeLevel: gradeLevel || "all",
      students
    }, "Students retrieved successfully"));
  });
  /**
   * Get student by ID
   * GET /api/v1/students/:id
   */
  getStudent = asyncHandler(async (c) => {
    const studentId = c.req.param("id");
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError("Student");
    }
    return c.json(createSuccessResponse(student, "Student retrieved successfully"));
  });
  /**
   * Get students by grade level
   * GET /api/v1/students/grade/:gradeLevel
   */
  getStudentsByGrade = asyncHandler(async (c) => {
    const gradeLevel = c.req.param("gradeLevel");
    const validGradeLevels = [
      "Basic_1",
      "Basic_2",
      "Basic_3",
      "Basic_4",
      "Basic_5",
      "Basic_6"
    ];
    if (!validGradeLevels.includes(gradeLevel)) {
      return c.json(createErrorResponse("Invalid grade level"), 400);
    }
    const students = await this.db.getStudentsByGradeLevel(gradeLevel);
    return c.json(createSuccessResponse({
      gradeLevel,
      totalStudents: students.length,
      students
    }, "Students retrieved successfully"));
  });
  /**
   * Get students by school (minimal fields for performance)
   * GET /api/v1/students/school/:schoolId
   */
  getStudentsBySchool = asyncHandler(async (c) => {
    const schoolId = c.req.param("schoolId");
    if (!schoolId) {
      return c.json(createErrorResponse("School ID is required"), 400);
    }
    const students = await this.db.getStudentsBySchoolId(schoolId);
    const minimalStudents = students.map((student) => ({
      id: student.id,
      name: student.name,
      gradeLevel: student.gradeLevel,
      gender: student.gender
    }));
    return c.json(createSuccessResponse({
      schoolId,
      totalStudents: minimalStudents.length,
      students: minimalStudents
    }, "Students retrieved successfully"));
  });
  /**
   * Get student academic summary
   * GET /api/v1/students/:id/summary/:termId
   */
  getStudentSummary = asyncHandler(async (c) => {
    const studentId = c.req.param("id");
    const termId = c.req.param("termId");
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError("Student");
    }
    const termResult = await this.db.getTermResult(studentId, termId);
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const assessments = await this.db.getStudentAssessments(studentId, termId);
    const enrichedSubjectTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedSubjectTotals.push({
        ...total,
        subjectName: subject?.name || "Unknown Subject",
        subjectCode: subject?.code || "N/A",
        isCore: subject?.isCore || false
      });
    }
    return c.json(createSuccessResponse({
      student,
      termResult,
      subjectTotals: enrichedSubjectTotals,
      totalAssessments: assessments.gradeRecords.length,
      completedSubjects: subjectTotals.length
    }, "Student summary retrieved successfully"));
  });
  /**
   * Health check for student service
   * GET /api/v1/students/health
   */
  healthCheck = asyncHandler(async (c) => {
    const totalStudents = await this.db.getTableRowCount("students");
    const gradeCounts = {};
    const allStudents = await this.db.getAllStudents();
    for (const student of allStudents) {
      gradeCounts[student.gradeLevel] = (gradeCounts[student.gradeLevel] || 0) + 1;
    }
    return c.json(createSuccessResponse({
      status: "healthy",
      totalStudents,
      gradeDistribution: gradeCounts,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  });
};

// src/services/PromotionService.ts
var PromotionService = class {
  static {
    __name(this, "PromotionService");
  }
  db;
  gradingService;
  constructor(env2) {
    this.db = new DatabaseService(env2);
    this.gradingService = new GradingService(env2);
  }
  async calculatePromotion(studentId, termId) {
    const student = await this.db.getStudent(studentId);
    if (!student) throw new Error("Student not found");
    let termResult = await this.db.getTermResult(studentId, termId);
    if (!termResult) {
      termResult = await this.gradingService.calculateTermResult(studentId, termId);
    }
    const [subjectTotals, coreSubjects] = await Promise.all([
      this.db.getStudentSubjectTotals(studentId, termId),
      this.db.getCoreSubjects(student.gradeLevel)
    ]);
    const coreSubjectsStatus = coreSubjects.map((subject) => {
      const subjectTotal = subjectTotals.find((st) => st.subjectId === subject.id);
      return {
        subjectName: subject.name,
        passed: subjectTotal ? subjectTotal.passStatus : false,
        score: subjectTotal ? subjectTotal.percentage : 0,
        required: true
      };
    });
    const meetsMinimumSubjects = termResult.subjectsPassed >= 5;
    const meetsAverageRequirement = termResult.overallAverage >= 40;
    const meetsCoreCriteria = termResult.coreSubjectsPassed === coreSubjects.length;
    const promotionResult = {
      studentId,
      termId,
      currentGradeLevel: student.gradeLevel,
      nextGradeLevel: this.getNextGradeLevel(student.gradeLevel),
      promotionStatus: termResult.promotionStatus,
      termAverage: termResult.overallAverage,
      totalSubjects: termResult.totalSubjects,
      passedSubjects: termResult.subjectsPassed,
      failedSubjects: termResult.subjectsFailed,
      coreSubjectsStatus,
      recommendations: ["Basic recommendations"],
      meetsMinimumSubjects,
      meetsAverageRequirement,
      meetsCoreCriteria,
      calculatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await this.db.createPromotionResult(promotionResult);
    return promotionResult;
  }
  async getPromotionStatistics(termId, gradeLevel) {
    const students = await this.db.getStudentsByGradeLevel(gradeLevel);
    const promotionResults = await Promise.all(
      students.map((student) => this.calculatePromotion(student.id, termId).catch(() => null))
    );
    const validResults = promotionResults.filter((r) => r !== null);
    return {
      totalStudents: students.length,
      promotedCount: validResults.filter((r) => r.promotionStatus === "promoted").length,
      retainedCount: validResults.filter((r) => r.promotionStatus === "retained").length,
      conditionalCount: validResults.filter((r) => r.promotionStatus === "conditional").length,
      averageScore: validResults.reduce((sum, r) => sum + r.termAverage, 0) / validResults.length
    };
  }
  async getPromotionPreview(studentId, termId) {
    return this.calculatePromotion(studentId, termId);
  }
  getNextGradeLevel(currentGrade) {
    const progression = {
      "Basic_1": "Basic_2",
      "Basic_2": "Basic_3",
      "Basic_3": "Basic_4",
      "Basic_4": "Basic_5",
      "Basic_5": "Basic_6",
      "Basic_6": "JSS_1"
    };
    const next = progression[currentGrade];
    return next === "JSS_1" ? null : next;
  }
};

// src/controllers/PromotionController.ts
var PromotionController = class {
  static {
    __name(this, "PromotionController");
  }
  db;
  promotionService;
  constructor(env2) {
    this.db = new DatabaseService(env2);
    this.promotionService = new PromotionService(env2);
  }
  // REMOVED: Manual promotion calculation endpoints
  // Promotions are now calculated automatically when assessments are recorded in final weeks
  // This ensures immediate processing without requiring manual intervention
  /**
   * Get promotion statistics for term
   * GET /api/v1/promotions/statistics/:termId
   */
  getPromotionStatistics = asyncHandler(async (c) => {
    const termId = c.req.param("termId");
    const gradeLevel = c.req.query("gradeLevel");
    if (!termId) {
      return c.json(createErrorResponse("termId is required"), 400);
    }
    const statistics = await this.promotionService.getPromotionStatistics(termId, gradeLevel);
    return c.json(createSuccessResponse({
      termId,
      gradeLevel: gradeLevel || "all",
      ...statistics
    }, "Promotion statistics retrieved successfully"));
  });
  /**
   * Get promotion preview (eligibility check)
   * GET /api/v1/promotions/preview/:studentId/:termId
   */
  getPromotionPreview = asyncHandler(async (c) => {
    const studentId = c.req.param("studentId");
    const termId = c.req.param("termId");
    if (!studentId || !termId) {
      return c.json(createErrorResponse("studentId and termId are required"), 400);
    }
    const preview = await this.promotionService.getPromotionPreview(studentId, termId);
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError("Student");
    }
    return c.json(createSuccessResponse({
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      ...preview
    }, "Promotion preview retrieved successfully"));
  });
  /**
   * Get detailed promotion analysis
   * GET /api/v1/promotions/analysis/:studentId/:termId
   */
  getPromotionAnalysis = asyncHandler(async (c) => {
    const studentId = c.req.param("studentId");
    const termId = c.req.param("termId");
    if (!studentId || !termId) {
      return c.json(createErrorResponse("studentId and termId are required"), 400);
    }
    const promotionResult = await this.promotionService.calculatePromotion(studentId, termId);
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError("Student");
    }
    const term = await this.db.getTerm(termId);
    const coreSubjects = await this.db.getCoreSubjects(student.gradeLevel);
    return c.json(createSuccessResponse({
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      term: {
        id: term?.id,
        name: term?.name
      },
      promotion: promotionResult,
      coreSubjectsRequired: coreSubjects.map((s) => ({
        id: s.id,
        name: s.name,
        code: s.code
      })),
      analysis: {
        strengths: promotionResult.coreSubjectsStatus.filter((cs) => cs.passed).map((cs) => cs.subjectName),
        weaknesses: promotionResult.coreSubjectsStatus.filter((cs) => !cs.passed).map((cs) => cs.subjectName),
        improvementAreas: promotionResult.recommendations.filter(
          (r) => r.includes("Focus") || r.includes("Improve") || r.includes("extra")
        )
      }
    }, "Promotion analysis retrieved successfully"));
  });
  /**
   * Get class promotion summary
   * GET /api/v1/promotions/class-summary/:termId/:gradeLevel
   */
  getClassPromotionSummary = asyncHandler(async (c) => {
    const termId = c.req.param("termId");
    const gradeLevel = c.req.param("gradeLevel");
    if (!termId || !gradeLevel) {
      return c.json(createErrorResponse("termId and gradeLevel are required"), 400);
    }
    const statistics = await this.promotionService.getPromotionStatistics(termId, gradeLevel);
    const classResults = await this.db.getClassResults(termId, gradeLevel);
    const subjectTotals = [];
    for (const result of classResults) {
      const totals = await this.db.getStudentSubjectTotals(result.studentId, termId);
      subjectTotals.push(...totals);
    }
    const subjectPerformance = {};
    for (const total of subjectTotals) {
      if (!subjectPerformance[total.subjectId]) {
        subjectPerformance[total.subjectId] = {
          totalScore: 0,
          count: 0,
          passCount: 0
        };
      }
      subjectPerformance[total.subjectId].totalScore += total.percentage;
      subjectPerformance[total.subjectId].count += 1;
      if (total.passStatus) {
        subjectPerformance[total.subjectId].passCount += 1;
      }
    }
    const subjectAnalysis = [];
    for (const [subjectId, perf] of Object.entries(subjectPerformance)) {
      const subject = await this.db.getSubject(subjectId);
      subjectAnalysis.push({
        subjectId,
        subjectName: subject?.name || "Unknown Subject",
        averageScore: Math.round(perf.totalScore / perf.count * 100) / 100,
        passRate: Math.round(perf.passCount / perf.count * 100 * 100) / 100,
        totalStudents: perf.count
      });
    }
    return c.json(createSuccessResponse({
      termId,
      gradeLevel,
      statistics,
      subjectPerformance: subjectAnalysis.sort((a, b) => b.averageScore - a.averageScore),
      topPerformers: classResults.slice(0, 5).map((result) => ({
        studentId: result.studentId,
        overallAverage: result.overallAverage,
        classPosition: result.classPosition
      }))
    }, "Class promotion summary retrieved successfully"));
  });
  /**
   * Health check for promotion service
   * GET /api/v1/promotions/health
   */
  healthCheck = asyncHandler(async (c) => {
    const termResultsCount = await this.db.getTableRowCount("term_results");
    const subjectTotalsCount = await this.db.getTableRowCount("subject_totals");
    return c.json(createSuccessResponse({
      status: "healthy",
      termResults: termResultsCount,
      subjectTotals: subjectTotalsCount,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  });
};

// src/controllers/ReportsController.ts
var ReportsController = class {
  static {
    __name(this, "ReportsController");
  }
  db;
  reportsService;
  constructor(db, reportsService2) {
    this.db = db;
    this.reportsService = reportsService2;
  }
  /**
   * Generate comprehensive class sheet report
   * GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId
   */
  generateClassSheet = asyncHandler(async (c) => {
    const termId = c.req.param("termId");
    const gradeLevel = c.req.param("gradeLevel");
    const schoolId = c.req.param("schoolId");
    if (!schoolId) {
      return c.json(createErrorResponse("schoolId path parameter is required"), 400);
    }
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError("Term");
    }
    const validGradeLevels = ["Basic_1", "Basic_2", "Basic_3", "Basic_4", "Basic_5", "Basic_6"];
    if (!validGradeLevels.includes(gradeLevel)) {
      return c.json(createErrorResponse("Invalid grade level. Must be one of: " + validGradeLevels.join(", ")), 400);
    }
    console.log(`\u2713 Generating class sheet report for ${gradeLevel}, term ${termId}, school ${schoolId}`);
    const classSheet = await this.reportsService.generateClassSheet(termId, gradeLevel, schoolId);
    return c.json(createSuccessResponse(classSheet, "Class sheet generated successfully"));
  });
  /**
   * Get class sheet in different formats
   * GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId/export
   * Query params: ?format=json|csv|pdf
   */
  exportClassSheet = asyncHandler(async (c) => {
    const termId = c.req.param("termId");
    const gradeLevel = c.req.param("gradeLevel");
    const schoolId = c.req.param("schoolId");
    const format = c.req.query("format") || "json";
    const classSheet = await this.reportsService.generateClassSheet(termId, gradeLevel, schoolId);
    switch (format.toLowerCase()) {
      case "csv":
        const csvData = this.convertToCSV(classSheet);
        c.res.headers.set("Content-Type", "text/csv");
        c.res.headers.set("Content-Disposition", `attachment; filename="class-sheet-${gradeLevel}-${termId}.csv"`);
        return c.text(csvData);
      case "json":
      default:
        return c.json(createSuccessResponse(classSheet, "Class sheet exported successfully"));
    }
  });
  /**
   * Convert class sheet to CSV format
   */
  convertToCSV(classSheet) {
    const headers = [
      "Student Name",
      ...classSheet.subjects.map((subject) => `${subject} (Weekly)`),
      ...classSheet.subjects.map((subject) => `${subject} (Summative)`),
      ...classSheet.subjects.map((subject) => `${subject} (Exam)`),
      ...classSheet.subjects.map((subject) => `${subject} (Total)`),
      "Term Total",
      "Brought Forward",
      "Cumulative",
      "Average",
      "Position",
      "Remarks"
    ];
    const rows = classSheet.students.map((student) => {
      const row = [student.name];
      classSheet.subjects.forEach((subject) => {
        const grade = student.grades[subject] || { weekly: 0, summative: 0, exam: 0, total: 0 };
        row.push(grade.weekly, grade.summative, grade.exam, grade.total);
      });
      row.push(
        student.termTotal,
        student.broughtForward,
        student.cumulative,
        student.average,
        student.position,
        student.remarks
      );
      return row;
    });
    const csvLines = [headers, ...rows];
    return csvLines.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  }
  /**
   * Health check endpoint
   * GET /api/v1/reports/health
   */
  healthCheck = asyncHandler(async (c) => {
    const termCount = await this.db.getTableRowCount("terms");
    const studentCount = await this.db.getTableRowCount("students");
    const subjectCount = await this.db.getTableRowCount("subjects");
    return c.json(createSuccessResponse({
      status: "healthy",
      service: "reports",
      database: "connected",
      dataAvailability: {
        terms: termCount,
        students: studentCount,
        subjects: subjectCount,
        reportsReady: termCount > 0 && studentCount > 0 && subjectCount > 0
      },
      supportedFormats: ["json", "csv"],
      reportTypes: ["class-sheet"],
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  });
};

// src/index.ts
var app = new Hono2();
app.use("*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));
app.use("*", compressionMiddleware);
app.onError((error3, c) => {
  const errorResponse = handleError(error3);
  const status = error3.statusCode || 500;
  return c.json(errorResponse, { status });
});
var ocrService;
var dbService;
var ocrController;
var termController;
var gradingService;
var reportsService;
var schoolController;
var gradingController;
var studentController;
var promotionController;
var reportsController;
app.use("*", async (c, next) => {
  if (!dbService) {
    dbService = new DatabaseService(c.env);
    gradingService = new GradingService(c.env);
    reportsService = new ReportsService(dbService, gradingService);
    ocrService = new OCRService(c.env);
    studentController = new StudentController(dbService);
    termController = new TermController(dbService);
    promotionController = new PromotionController(c.env);
    gradingController = new GradingController(dbService, gradingService);
    reportsController = new ReportsController(dbService, reportsService);
    schoolController = new SchoolController(dbService);
    ocrController = new OCRController(ocrService);
  }
  await next();
});
app.get("/", (c) => {
  return c.json(createSuccessResponse({
    service: "SchoolPilot Athena-Beta",
    description: "Nigerian Grading System - Multi-Tenant Firebase Implementation",
    version: "1.0.0",
    environment: c.env.ENVIRONMENT || "development",
    features: [
      "Multi-tenant school management",
      "Flexible Nigerian term structure (10-13 weeks)",
      "Week 7 summative tests",
      "Weighted assessment calculation (60% + 20% + 20%)",
      "40% pass mark promotion system",
      "Real-time grade calculations",
      "Class rankings and statistics",
      "Batch student creation",
      "OCR-powered student registration from documents",
      "Cloudflare Workers AI integration",
      "Term date validation per school",
      "Promotion analysis and recommendations"
    ],
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  }));
});
app.get("/health/check", (c) => {
  return c.json(createSuccessResponse({
    status: "healthy",
    service: "athena-beta",
    database: "connected",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  }));
});
app.get("/api", (c) => {
  return c.json(createSuccessResponse({
    title: "SchoolPilot Athena-Beta API",
    version: "v1",
    baseUrl: "/api/v1",
    endpoints: {
      schools: [
        "GET /api/v1/schools - List all schools",
        "POST /api/v1/schools - Create new school",
        "GET /api/v1/schools/:id - Get school details",
        "PUT /api/v1/schools/:id - Update school",
        "GET /api/v1/schools/:id/stats - School statistics",
        "POST /api/v1/schools/validate-term-date - Validate term start date"
      ],
      students: [
        "GET /api/v1/students - List all students",
        "POST /api/v1/students - Create new student",
        "POST /api/v1/students/batch - Create multiple students",
        "GET /api/v1/students/:id - Get student details",
        "GET /api/v1/students/grade/:gradeLevel - Get students by grade",
        "GET /api/v1/students/school/:schoolId - Get students by school (minimal fields)",
        "GET /api/v1/students/:id/summary/:termId - Student academic summary"
      ],
      terms: [
        "GET /api/v1/terms - List all terms",
        "POST /api/v1/terms - Create new term",
        "GET /api/v1/terms/:id - Get term details",
        "GET /api/v1/terms/active - Get active term",
        "GET /api/v1/terms/active/school/:schoolId - Get active term for specific school",
        "PUT /api/v1/terms/:id/week - Update term week",
        "GET /api/v1/terms/:id/progress - Term progress statistics"
      ],
      subjects: [
        "GET /api/v1/subjects?schoolId=:schoolId - List all subjects (optionally filtered by school)",
        "GET /api/v1/subjects/grade/:gradeLevel?schoolId=:schoolId - Get subjects by grade (optionally filtered by school)"
      ],
      grading: [
        "POST /api/v1/grading/assessments/record - Record assessment score",
        "POST /api/v1/grading/assessments/batch - Record batch assessments for multiple subjects",
        "GET /api/v1/grading/students/:studentId/assessments/:termId - Student assessments",
        "POST /api/v1/grading/subject-totals/calculate - Calculate subject total",
        "GET /api/v1/grading/subject-totals/:studentId/:termId - Student subject totals",
        "GET /api/v1/grading/term-results/:studentId/:termId - Get term result",
        "GET /api/v1/grading/class-results/:termId - Get class results"
      ],
      promotions: [
        "AUTOMATIC - Promotion calculations triggered when assessments recorded in final weeks",
        "GET /api/v1/promotions/statistics/:termId - Promotion statistics",
        "GET /api/v1/promotions/preview/:studentId/:termId - Promotion preview",
        "GET /api/v1/promotions/analysis/:studentId/:termId - Detailed promotion analysis",
        "GET /api/v1/promotions/class-summary/:termId/:gradeLevel - Class promotion summary"
      ],
      ocr: [
        "POST /api/v1/ocr/student-list - Extract student names from compressed image"
      ],
      reports: [
        "GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId - Generate comprehensive class sheet (auto-calculates term results for students with complete assessments)",
        "GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId/export - Export class sheet in different formats"
      ]
    },
    nigerianGradingSystem: {
      termStructure: "Flexible 10-13 weeks (Week 1: Revision, Week 7: Summative tests, Last week: Final revision)",
      assessmentWeights: "Weekly: 60%, Summative: 20%, Exam: 20%",
      gradeScale: "A: 70-100%, B: 60-69%, C: 50-59%, D: 40-49%, F: 0-39%",
      passmark: "40% minimum per subject",
      promotion: "Pass 5+ subjects, 40%+ average, all core subjects passed"
    }
  }));
});
app.route(
  "/api/v1/schools",
  new Hono2().get("/", (c) => schoolController.getAllSchools(c))
  // UNUSED: Not called by athena-client
  // .post('/', (c) => schoolController.createSchool(c))
  // .get('/health', (c) => schoolController.healthCheck(c))
  // .get('/:id', (c) => schoolController.getSchool(c))
  // .put('/:id', (c) => schoolController.updateSchool(c))
  // .get('/:id/stats', (c) => schoolController.getSchoolStats(c))
  // .post('/validate-term-date', (c) => schoolController.validateTermStartDate(c))
);
app.route(
  "/api/v1/students",
  new Hono2().post("/batch", (c) => studentController.createStudentsBatch(c)).get("/school/:schoolId", (c) => studentController.getStudentsBySchool(c)).get("/:id", (c) => studentController.getStudent(c))
);
app.route(
  "/api/v1/terms",
  new Hono2().get("/active", (c) => termController.getActiveTerm(c)).get("/active/school/:schoolId", (c) => termController.getActiveTermBySchool(c))
  // UNUSED: Not called by athena-client
  // .get('/:id', (c) => termController.getTerm(c))
  // .put('/:id/week', (c) => termController.updateTermWeek(c))
  // .put('/:id/complete', (c) => termController.completeTerm(c))
  // .get('/:id/progress', (c) => termController.getTermProgress(c))
);
app.route(
  "/api/v1/grading",
  new Hono2().post("/assessments/record", (c) => gradingController.recordAssessment(c))
  // UNUSED: Not called by athena-client
  // .post('/assessments/batch', (c) => gradingController.recordBatchAssessments(c))
  // .get('/students/:studentId/assessments/:termId', (c) => gradingController.getStudentAssessments(c))
  // .post('/subject-totals/calculate', (c) => gradingController.calculateSubjectTotal(c))
  // .get('/subject-totals/:studentId/:termId', (c) => gradingController.getStudentSubjectTotals(c))
  // .get('/term-results/:studentId/:termId', (c) => gradingController.getTermResult(c))
  // .post('/class-rankings/calculate', (c) => gradingController.calculateClassRankings(c))
  // .get('/class-results/:termId', (c) => gradingController.getClassResults(c))
);
app.route(
  "/api/v1/ocr",
  new Hono2().post("/student-list", (c) => ocrController.processStudentList(c))
);
app.route(
  "/api/v1/reports",
  new Hono2().get("/class-sheet/:termId/:gradeLevel/:schoolId", (c) => reportsController.generateClassSheet(c))
  // UNUSED: Not called by athena-client
  // .get('/class-sheet/:termId/:gradeLevel/:schoolId/export', (c) => reportsController.exportClassSheet(c))
);
app.notFound((c) => {
  return c.json(createErrorResponse("Endpoint not found", "NOT_FOUND"), 404);
});
var src_default = app;

// node_modules/.pnpm/wrangler@4.46.0_@cloudflare+workers-types@4.20251109.0/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/.pnpm/wrangler@4.46.0_@cloudflare+workers-types@4.20251109.0/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    return Response.json(error3, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-tSeue1/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// node_modules/.pnpm/wrangler@4.46.0_@cloudflare+workers-types@4.20251109.0/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-tSeue1/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
