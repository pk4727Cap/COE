#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/zod/v3/helpers/util.js
var util, objectUtil, ZodParsedType, getParsedType;
var init_util = __esm({
  "node_modules/zod/v3/helpers/util.js"() {
    (function(util2) {
      util2.assertEqual = (_) => {
      };
      function assertIs(_arg) {
      }
      util2.assertIs = assertIs;
      function assertNever(_x) {
        throw new Error();
      }
      util2.assertNever = assertNever;
      util2.arrayToEnum = (items) => {
        const obj = {};
        for (const item of items) {
          obj[item] = item;
        }
        return obj;
      };
      util2.getValidEnumValues = (obj) => {
        const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
        const filtered = {};
        for (const k of validKeys) {
          filtered[k] = obj[k];
        }
        return util2.objectValues(filtered);
      };
      util2.objectValues = (obj) => {
        return util2.objectKeys(obj).map(function(e) {
          return obj[e];
        });
      };
      util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
        const keys = [];
        for (const key in object) {
          if (Object.prototype.hasOwnProperty.call(object, key)) {
            keys.push(key);
          }
        }
        return keys;
      };
      util2.find = (arr, checker) => {
        for (const item of arr) {
          if (checker(item))
            return item;
        }
        return void 0;
      };
      util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
      function joinValues(array, separator = " | ") {
        return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
      }
      util2.joinValues = joinValues;
      util2.jsonStringifyReplacer = (_, value) => {
        if (typeof value === "bigint") {
          return value.toString();
        }
        return value;
      };
    })(util || (util = {}));
    (function(objectUtil2) {
      objectUtil2.mergeShapes = (first, second) => {
        return {
          ...first,
          ...second
          // second overwrites first
        };
      };
    })(objectUtil || (objectUtil = {}));
    ZodParsedType = util.arrayToEnum([
      "string",
      "nan",
      "number",
      "integer",
      "float",
      "boolean",
      "date",
      "bigint",
      "symbol",
      "function",
      "undefined",
      "null",
      "array",
      "object",
      "unknown",
      "promise",
      "void",
      "never",
      "map",
      "set"
    ]);
    getParsedType = (data) => {
      const t = typeof data;
      switch (t) {
        case "undefined":
          return ZodParsedType.undefined;
        case "string":
          return ZodParsedType.string;
        case "number":
          return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
        case "boolean":
          return ZodParsedType.boolean;
        case "function":
          return ZodParsedType.function;
        case "bigint":
          return ZodParsedType.bigint;
        case "symbol":
          return ZodParsedType.symbol;
        case "object":
          if (Array.isArray(data)) {
            return ZodParsedType.array;
          }
          if (data === null) {
            return ZodParsedType.null;
          }
          if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
            return ZodParsedType.promise;
          }
          if (typeof Map !== "undefined" && data instanceof Map) {
            return ZodParsedType.map;
          }
          if (typeof Set !== "undefined" && data instanceof Set) {
            return ZodParsedType.set;
          }
          if (typeof Date !== "undefined" && data instanceof Date) {
            return ZodParsedType.date;
          }
          return ZodParsedType.object;
        default:
          return ZodParsedType.unknown;
      }
    };
  }
});

// node_modules/zod/v3/ZodError.js
var ZodIssueCode, quotelessJson, ZodError;
var init_ZodError = __esm({
  "node_modules/zod/v3/ZodError.js"() {
    init_util();
    ZodIssueCode = util.arrayToEnum([
      "invalid_type",
      "invalid_literal",
      "custom",
      "invalid_union",
      "invalid_union_discriminator",
      "invalid_enum_value",
      "unrecognized_keys",
      "invalid_arguments",
      "invalid_return_type",
      "invalid_date",
      "invalid_string",
      "too_small",
      "too_big",
      "invalid_intersection_types",
      "not_multiple_of",
      "not_finite"
    ]);
    quotelessJson = (obj) => {
      const json = JSON.stringify(obj, null, 2);
      return json.replace(/"([^"]+)":/g, "$1:");
    };
    ZodError = class _ZodError extends Error {
      get errors() {
        return this.issues;
      }
      constructor(issues) {
        super();
        this.issues = [];
        this.addIssue = (sub) => {
          this.issues = [...this.issues, sub];
        };
        this.addIssues = (subs = []) => {
          this.issues = [...this.issues, ...subs];
        };
        const actualProto = new.target.prototype;
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(this, actualProto);
        } else {
          this.__proto__ = actualProto;
        }
        this.name = "ZodError";
        this.issues = issues;
      }
      format(_mapper) {
        const mapper = _mapper || function(issue) {
          return issue.message;
        };
        const fieldErrors = { _errors: [] };
        const processError = (error) => {
          for (const issue of error.issues) {
            if (issue.code === "invalid_union") {
              issue.unionErrors.map(processError);
            } else if (issue.code === "invalid_return_type") {
              processError(issue.returnTypeError);
            } else if (issue.code === "invalid_arguments") {
              processError(issue.argumentsError);
            } else if (issue.path.length === 0) {
              fieldErrors._errors.push(mapper(issue));
            } else {
              let curr = fieldErrors;
              let i = 0;
              while (i < issue.path.length) {
                const el = issue.path[i];
                const terminal = i === issue.path.length - 1;
                if (!terminal) {
                  curr[el] = curr[el] || { _errors: [] };
                } else {
                  curr[el] = curr[el] || { _errors: [] };
                  curr[el]._errors.push(mapper(issue));
                }
                curr = curr[el];
                i++;
              }
            }
          }
        };
        processError(this);
        return fieldErrors;
      }
      static assert(value) {
        if (!(value instanceof _ZodError)) {
          throw new Error(`Not a ZodError: ${value}`);
        }
      }
      toString() {
        return this.message;
      }
      get message() {
        return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
      }
      get isEmpty() {
        return this.issues.length === 0;
      }
      flatten(mapper = (issue) => issue.message) {
        const fieldErrors = {};
        const formErrors = [];
        for (const sub of this.issues) {
          if (sub.path.length > 0) {
            const firstEl = sub.path[0];
            fieldErrors[firstEl] = fieldErrors[firstEl] || [];
            fieldErrors[firstEl].push(mapper(sub));
          } else {
            formErrors.push(mapper(sub));
          }
        }
        return { formErrors, fieldErrors };
      }
      get formErrors() {
        return this.flatten();
      }
    };
    ZodError.create = (issues) => {
      const error = new ZodError(issues);
      return error;
    };
  }
});

// node_modules/zod/v3/locales/en.js
var errorMap, en_default;
var init_en = __esm({
  "node_modules/zod/v3/locales/en.js"() {
    init_ZodError();
    init_util();
    errorMap = (issue, _ctx) => {
      let message;
      switch (issue.code) {
        case ZodIssueCode.invalid_type:
          if (issue.received === ZodParsedType.undefined) {
            message = "Required";
          } else {
            message = `Expected ${issue.expected}, received ${issue.received}`;
          }
          break;
        case ZodIssueCode.invalid_literal:
          message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
          break;
        case ZodIssueCode.unrecognized_keys:
          message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
          break;
        case ZodIssueCode.invalid_union:
          message = `Invalid input`;
          break;
        case ZodIssueCode.invalid_union_discriminator:
          message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
          break;
        case ZodIssueCode.invalid_enum_value:
          message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
          break;
        case ZodIssueCode.invalid_arguments:
          message = `Invalid function arguments`;
          break;
        case ZodIssueCode.invalid_return_type:
          message = `Invalid function return type`;
          break;
        case ZodIssueCode.invalid_date:
          message = `Invalid date`;
          break;
        case ZodIssueCode.invalid_string:
          if (typeof issue.validation === "object") {
            if ("includes" in issue.validation) {
              message = `Invalid input: must include "${issue.validation.includes}"`;
              if (typeof issue.validation.position === "number") {
                message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
              }
            } else if ("startsWith" in issue.validation) {
              message = `Invalid input: must start with "${issue.validation.startsWith}"`;
            } else if ("endsWith" in issue.validation) {
              message = `Invalid input: must end with "${issue.validation.endsWith}"`;
            } else {
              util.assertNever(issue.validation);
            }
          } else if (issue.validation !== "regex") {
            message = `Invalid ${issue.validation}`;
          } else {
            message = "Invalid";
          }
          break;
        case ZodIssueCode.too_small:
          if (issue.type === "array")
            message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
          else if (issue.type === "string")
            message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
          else if (issue.type === "number")
            message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
          else if (issue.type === "bigint")
            message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
          else if (issue.type === "date")
            message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
          else
            message = "Invalid input";
          break;
        case ZodIssueCode.too_big:
          if (issue.type === "array")
            message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
          else if (issue.type === "string")
            message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
          else if (issue.type === "number")
            message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
          else if (issue.type === "bigint")
            message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
          else if (issue.type === "date")
            message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
          else
            message = "Invalid input";
          break;
        case ZodIssueCode.custom:
          message = `Invalid input`;
          break;
        case ZodIssueCode.invalid_intersection_types:
          message = `Intersection results could not be merged`;
          break;
        case ZodIssueCode.not_multiple_of:
          message = `Number must be a multiple of ${issue.multipleOf}`;
          break;
        case ZodIssueCode.not_finite:
          message = "Number must be finite";
          break;
        default:
          message = _ctx.defaultError;
          util.assertNever(issue);
      }
      return { message };
    };
    en_default = errorMap;
  }
});

// node_modules/zod/v3/errors.js
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
var overrideErrorMap;
var init_errors = __esm({
  "node_modules/zod/v3/errors.js"() {
    init_en();
    overrideErrorMap = en_default;
  }
});

// node_modules/zod/v3/helpers/parseUtil.js
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var makeIssue, EMPTY_PATH, ParseStatus, INVALID, DIRTY, OK, isAborted, isDirty, isValid, isAsync;
var init_parseUtil = __esm({
  "node_modules/zod/v3/helpers/parseUtil.js"() {
    init_errors();
    init_en();
    makeIssue = (params) => {
      const { data, path, errorMaps, issueData } = params;
      const fullPath = [...path, ...issueData.path || []];
      const fullIssue = {
        ...issueData,
        path: fullPath
      };
      if (issueData.message !== void 0) {
        return {
          ...issueData,
          path: fullPath,
          message: issueData.message
        };
      }
      let errorMessage = "";
      const maps = errorMaps.filter((m) => !!m).slice().reverse();
      for (const map of maps) {
        errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
      }
      return {
        ...issueData,
        path: fullPath,
        message: errorMessage
      };
    };
    EMPTY_PATH = [];
    ParseStatus = class _ParseStatus {
      constructor() {
        this.value = "valid";
      }
      dirty() {
        if (this.value === "valid")
          this.value = "dirty";
      }
      abort() {
        if (this.value !== "aborted")
          this.value = "aborted";
      }
      static mergeArray(status, results) {
        const arrayValue = [];
        for (const s of results) {
          if (s.status === "aborted")
            return INVALID;
          if (s.status === "dirty")
            status.dirty();
          arrayValue.push(s.value);
        }
        return { status: status.value, value: arrayValue };
      }
      static async mergeObjectAsync(status, pairs) {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value
          });
        }
        return _ParseStatus.mergeObjectSync(status, syncPairs);
      }
      static mergeObjectSync(status, pairs) {
        const finalObject = {};
        for (const pair of pairs) {
          const { key, value } = pair;
          if (key.status === "aborted")
            return INVALID;
          if (value.status === "aborted")
            return INVALID;
          if (key.status === "dirty")
            status.dirty();
          if (value.status === "dirty")
            status.dirty();
          if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
            finalObject[key.value] = value.value;
          }
        }
        return { status: status.value, value: finalObject };
      }
    };
    INVALID = Object.freeze({
      status: "aborted"
    });
    DIRTY = (value) => ({ status: "dirty", value });
    OK = (value) => ({ status: "valid", value });
    isAborted = (x) => x.status === "aborted";
    isDirty = (x) => x.status === "dirty";
    isValid = (x) => x.status === "valid";
    isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
  }
});

// node_modules/zod/v3/helpers/typeAliases.js
var init_typeAliases = __esm({
  "node_modules/zod/v3/helpers/typeAliases.js"() {
  }
});

// node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
var init_errorUtil = __esm({
  "node_modules/zod/v3/helpers/errorUtil.js"() {
    (function(errorUtil2) {
      errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
      errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
    })(errorUtil || (errorUtil = {}));
  }
});

// node_modules/zod/v3/types.js
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var ParseInputLazyPath, handleResult, ZodType, cuidRegex, cuid2Regex, ulidRegex, uuidRegex, nanoidRegex, jwtRegex, durationRegex, emailRegex, _emojiRegex, emojiRegex, ipv4Regex, ipv4CidrRegex, ipv6Regex, ipv6CidrRegex, base64Regex, base64urlRegex, dateRegexSource, dateRegex, ZodString, ZodNumber, ZodBigInt, ZodBoolean, ZodDate, ZodSymbol, ZodUndefined, ZodNull, ZodAny, ZodUnknown, ZodNever, ZodVoid, ZodArray, ZodObject, ZodUnion, getDiscriminator, ZodDiscriminatedUnion, ZodIntersection, ZodTuple, ZodRecord, ZodMap, ZodSet, ZodFunction, ZodLazy, ZodLiteral, ZodEnum, ZodNativeEnum, ZodPromise, ZodEffects, ZodOptional, ZodNullable, ZodDefault, ZodCatch, ZodNaN, BRAND, ZodBranded, ZodPipeline, ZodReadonly, late, ZodFirstPartyTypeKind, instanceOfType, stringType, numberType, nanType, bigIntType, booleanType, dateType, symbolType, undefinedType, nullType, anyType, unknownType, neverType, voidType, arrayType, objectType, strictObjectType, unionType, discriminatedUnionType, intersectionType, tupleType, recordType, mapType, setType, functionType, lazyType, literalType, enumType, nativeEnumType, promiseType, effectsType, optionalType, nullableType, preprocessType, pipelineType, ostring, onumber, oboolean, coerce, NEVER;
var init_types = __esm({
  "node_modules/zod/v3/types.js"() {
    init_ZodError();
    init_errors();
    init_errorUtil();
    init_parseUtil();
    init_util();
    ParseInputLazyPath = class {
      constructor(parent, value, path, key) {
        this._cachedPath = [];
        this.parent = parent;
        this.data = value;
        this._path = path;
        this._key = key;
      }
      get path() {
        if (!this._cachedPath.length) {
          if (Array.isArray(this._key)) {
            this._cachedPath.push(...this._path, ...this._key);
          } else {
            this._cachedPath.push(...this._path, this._key);
          }
        }
        return this._cachedPath;
      }
    };
    handleResult = (ctx, result) => {
      if (isValid(result)) {
        return { success: true, data: result.value };
      } else {
        if (!ctx.common.issues.length) {
          throw new Error("Validation failed but no issues detected.");
        }
        return {
          success: false,
          get error() {
            if (this._error)
              return this._error;
            const error = new ZodError(ctx.common.issues);
            this._error = error;
            return this._error;
          }
        };
      }
    };
    ZodType = class {
      get description() {
        return this._def.description;
      }
      _getType(input) {
        return getParsedType(input.data);
      }
      _getOrReturnCtx(input, ctx) {
        return ctx || {
          common: input.parent.common,
          data: input.data,
          parsedType: getParsedType(input.data),
          schemaErrorMap: this._def.errorMap,
          path: input.path,
          parent: input.parent
        };
      }
      _processInputParams(input) {
        return {
          status: new ParseStatus(),
          ctx: {
            common: input.parent.common,
            data: input.data,
            parsedType: getParsedType(input.data),
            schemaErrorMap: this._def.errorMap,
            path: input.path,
            parent: input.parent
          }
        };
      }
      _parseSync(input) {
        const result = this._parse(input);
        if (isAsync(result)) {
          throw new Error("Synchronous parse encountered promise.");
        }
        return result;
      }
      _parseAsync(input) {
        const result = this._parse(input);
        return Promise.resolve(result);
      }
      parse(data, params) {
        const result = this.safeParse(data, params);
        if (result.success)
          return result.data;
        throw result.error;
      }
      safeParse(data, params) {
        const ctx = {
          common: {
            issues: [],
            async: params?.async ?? false,
            contextualErrorMap: params?.errorMap
          },
          path: params?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        const result = this._parseSync({ data, path: ctx.path, parent: ctx });
        return handleResult(ctx, result);
      }
      "~validate"(data) {
        const ctx = {
          common: {
            issues: [],
            async: !!this["~standard"].async
          },
          path: [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        if (!this["~standard"].async) {
          try {
            const result = this._parseSync({ data, path: [], parent: ctx });
            return isValid(result) ? {
              value: result.value
            } : {
              issues: ctx.common.issues
            };
          } catch (err) {
            if (err?.message?.toLowerCase()?.includes("encountered")) {
              this["~standard"].async = true;
            }
            ctx.common = {
              issues: [],
              async: true
            };
          }
        }
        return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        });
      }
      async parseAsync(data, params) {
        const result = await this.safeParseAsync(data, params);
        if (result.success)
          return result.data;
        throw result.error;
      }
      async safeParseAsync(data, params) {
        const ctx = {
          common: {
            issues: [],
            contextualErrorMap: params?.errorMap,
            async: true
          },
          path: params?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
        const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
        return handleResult(ctx, result);
      }
      refine(check, message) {
        const getIssueProperties = (val) => {
          if (typeof message === "string" || typeof message === "undefined") {
            return { message };
          } else if (typeof message === "function") {
            return message(val);
          } else {
            return message;
          }
        };
        return this._refinement((val, ctx) => {
          const result = check(val);
          const setError = () => ctx.addIssue({
            code: ZodIssueCode.custom,
            ...getIssueProperties(val)
          });
          if (typeof Promise !== "undefined" && result instanceof Promise) {
            return result.then((data) => {
              if (!data) {
                setError();
                return false;
              } else {
                return true;
              }
            });
          }
          if (!result) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      refinement(check, refinementData) {
        return this._refinement((val, ctx) => {
          if (!check(val)) {
            ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
            return false;
          } else {
            return true;
          }
        });
      }
      _refinement(refinement) {
        return new ZodEffects({
          schema: this,
          typeName: ZodFirstPartyTypeKind.ZodEffects,
          effect: { type: "refinement", refinement }
        });
      }
      superRefine(refinement) {
        return this._refinement(refinement);
      }
      constructor(def) {
        this.spa = this.safeParseAsync;
        this._def = def;
        this.parse = this.parse.bind(this);
        this.safeParse = this.safeParse.bind(this);
        this.parseAsync = this.parseAsync.bind(this);
        this.safeParseAsync = this.safeParseAsync.bind(this);
        this.spa = this.spa.bind(this);
        this.refine = this.refine.bind(this);
        this.refinement = this.refinement.bind(this);
        this.superRefine = this.superRefine.bind(this);
        this.optional = this.optional.bind(this);
        this.nullable = this.nullable.bind(this);
        this.nullish = this.nullish.bind(this);
        this.array = this.array.bind(this);
        this.promise = this.promise.bind(this);
        this.or = this.or.bind(this);
        this.and = this.and.bind(this);
        this.transform = this.transform.bind(this);
        this.brand = this.brand.bind(this);
        this.default = this.default.bind(this);
        this.catch = this.catch.bind(this);
        this.describe = this.describe.bind(this);
        this.pipe = this.pipe.bind(this);
        this.readonly = this.readonly.bind(this);
        this.isNullable = this.isNullable.bind(this);
        this.isOptional = this.isOptional.bind(this);
        this["~standard"] = {
          version: 1,
          vendor: "zod",
          validate: (data) => this["~validate"](data)
        };
      }
      optional() {
        return ZodOptional.create(this, this._def);
      }
      nullable() {
        return ZodNullable.create(this, this._def);
      }
      nullish() {
        return this.nullable().optional();
      }
      array() {
        return ZodArray.create(this);
      }
      promise() {
        return ZodPromise.create(this, this._def);
      }
      or(option) {
        return ZodUnion.create([this, option], this._def);
      }
      and(incoming) {
        return ZodIntersection.create(this, incoming, this._def);
      }
      transform(transform) {
        return new ZodEffects({
          ...processCreateParams(this._def),
          schema: this,
          typeName: ZodFirstPartyTypeKind.ZodEffects,
          effect: { type: "transform", transform }
        });
      }
      default(def) {
        const defaultValueFunc = typeof def === "function" ? def : () => def;
        return new ZodDefault({
          ...processCreateParams(this._def),
          innerType: this,
          defaultValue: defaultValueFunc,
          typeName: ZodFirstPartyTypeKind.ZodDefault
        });
      }
      brand() {
        return new ZodBranded({
          typeName: ZodFirstPartyTypeKind.ZodBranded,
          type: this,
          ...processCreateParams(this._def)
        });
      }
      catch(def) {
        const catchValueFunc = typeof def === "function" ? def : () => def;
        return new ZodCatch({
          ...processCreateParams(this._def),
          innerType: this,
          catchValue: catchValueFunc,
          typeName: ZodFirstPartyTypeKind.ZodCatch
        });
      }
      describe(description) {
        const This = this.constructor;
        return new This({
          ...this._def,
          description
        });
      }
      pipe(target) {
        return ZodPipeline.create(this, target);
      }
      readonly() {
        return ZodReadonly.create(this);
      }
      isOptional() {
        return this.safeParse(void 0).success;
      }
      isNullable() {
        return this.safeParse(null).success;
      }
    };
    cuidRegex = /^c[^\s-]{8,}$/i;
    cuid2Regex = /^[0-9a-z]+$/;
    ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
    uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
    nanoidRegex = /^[a-z0-9_-]{21}$/i;
    jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
    durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
    emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
    ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
    ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
    ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
    ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
    base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
    base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
    dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
    dateRegex = new RegExp(`^${dateRegexSource}$`);
    ZodString = class _ZodString extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = String(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.string) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.string,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        const status = new ParseStatus();
        let ctx = void 0;
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            if (input.data.length < check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                minimum: check.value,
                type: "string",
                inclusive: true,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            if (input.data.length > check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                maximum: check.value,
                type: "string",
                inclusive: true,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "length") {
            const tooBig = input.data.length > check.value;
            const tooSmall = input.data.length < check.value;
            if (tooBig || tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              if (tooBig) {
                addIssueToContext(ctx, {
                  code: ZodIssueCode.too_big,
                  maximum: check.value,
                  type: "string",
                  inclusive: true,
                  exact: true,
                  message: check.message
                });
              } else if (tooSmall) {
                addIssueToContext(ctx, {
                  code: ZodIssueCode.too_small,
                  minimum: check.value,
                  type: "string",
                  inclusive: true,
                  exact: true,
                  message: check.message
                });
              }
              status.dirty();
            }
          } else if (check.kind === "email") {
            if (!emailRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "email",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "emoji") {
            if (!emojiRegex) {
              emojiRegex = new RegExp(_emojiRegex, "u");
            }
            if (!emojiRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "emoji",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "uuid") {
            if (!uuidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "uuid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "nanoid") {
            if (!nanoidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "nanoid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cuid") {
            if (!cuidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cuid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cuid2") {
            if (!cuid2Regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cuid2",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "ulid") {
            if (!ulidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "ulid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "url") {
            try {
              new URL(input.data);
            } catch {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "url",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "regex") {
            check.regex.lastIndex = 0;
            const testResult = check.regex.test(input.data);
            if (!testResult) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "regex",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "trim") {
            input.data = input.data.trim();
          } else if (check.kind === "includes") {
            if (!input.data.includes(check.value, check.position)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { includes: check.value, position: check.position },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "toLowerCase") {
            input.data = input.data.toLowerCase();
          } else if (check.kind === "toUpperCase") {
            input.data = input.data.toUpperCase();
          } else if (check.kind === "startsWith") {
            if (!input.data.startsWith(check.value)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { startsWith: check.value },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "endsWith") {
            if (!input.data.endsWith(check.value)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { endsWith: check.value },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "datetime") {
            const regex = datetimeRegex(check);
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "datetime",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "date") {
            const regex = dateRegex;
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "date",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "time") {
            const regex = timeRegex(check);
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "time",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "duration") {
            if (!durationRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "duration",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "ip") {
            if (!isValidIP(input.data, check.version)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "ip",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "jwt") {
            if (!isValidJWT(input.data, check.alg)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "jwt",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cidr") {
            if (!isValidCidr(input.data, check.version)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cidr",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "base64") {
            if (!base64Regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "base64",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "base64url") {
            if (!base64urlRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "base64url",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      _regex(regex, validation, message) {
        return this.refinement((data) => regex.test(data), {
          validation,
          code: ZodIssueCode.invalid_string,
          ...errorUtil.errToObj(message)
        });
      }
      _addCheck(check) {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      email(message) {
        return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
      }
      url(message) {
        return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
      }
      emoji(message) {
        return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
      }
      uuid(message) {
        return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
      }
      nanoid(message) {
        return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
      }
      cuid(message) {
        return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
      }
      cuid2(message) {
        return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
      }
      ulid(message) {
        return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
      }
      base64(message) {
        return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
      }
      base64url(message) {
        return this._addCheck({
          kind: "base64url",
          ...errorUtil.errToObj(message)
        });
      }
      jwt(options2) {
        return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options2) });
      }
      ip(options2) {
        return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options2) });
      }
      cidr(options2) {
        return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options2) });
      }
      datetime(options2) {
        if (typeof options2 === "string") {
          return this._addCheck({
            kind: "datetime",
            precision: null,
            offset: false,
            local: false,
            message: options2
          });
        }
        return this._addCheck({
          kind: "datetime",
          precision: typeof options2?.precision === "undefined" ? null : options2?.precision,
          offset: options2?.offset ?? false,
          local: options2?.local ?? false,
          ...errorUtil.errToObj(options2?.message)
        });
      }
      date(message) {
        return this._addCheck({ kind: "date", message });
      }
      time(options2) {
        if (typeof options2 === "string") {
          return this._addCheck({
            kind: "time",
            precision: null,
            message: options2
          });
        }
        return this._addCheck({
          kind: "time",
          precision: typeof options2?.precision === "undefined" ? null : options2?.precision,
          ...errorUtil.errToObj(options2?.message)
        });
      }
      duration(message) {
        return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
      }
      regex(regex, message) {
        return this._addCheck({
          kind: "regex",
          regex,
          ...errorUtil.errToObj(message)
        });
      }
      includes(value, options2) {
        return this._addCheck({
          kind: "includes",
          value,
          position: options2?.position,
          ...errorUtil.errToObj(options2?.message)
        });
      }
      startsWith(value, message) {
        return this._addCheck({
          kind: "startsWith",
          value,
          ...errorUtil.errToObj(message)
        });
      }
      endsWith(value, message) {
        return this._addCheck({
          kind: "endsWith",
          value,
          ...errorUtil.errToObj(message)
        });
      }
      min(minLength, message) {
        return this._addCheck({
          kind: "min",
          value: minLength,
          ...errorUtil.errToObj(message)
        });
      }
      max(maxLength, message) {
        return this._addCheck({
          kind: "max",
          value: maxLength,
          ...errorUtil.errToObj(message)
        });
      }
      length(len, message) {
        return this._addCheck({
          kind: "length",
          value: len,
          ...errorUtil.errToObj(message)
        });
      }
      /**
       * Equivalent to `.min(1)`
       */
      nonempty(message) {
        return this.min(1, errorUtil.errToObj(message));
      }
      trim() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "trim" }]
        });
      }
      toLowerCase() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "toLowerCase" }]
        });
      }
      toUpperCase() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "toUpperCase" }]
        });
      }
      get isDatetime() {
        return !!this._def.checks.find((ch) => ch.kind === "datetime");
      }
      get isDate() {
        return !!this._def.checks.find((ch) => ch.kind === "date");
      }
      get isTime() {
        return !!this._def.checks.find((ch) => ch.kind === "time");
      }
      get isDuration() {
        return !!this._def.checks.find((ch) => ch.kind === "duration");
      }
      get isEmail() {
        return !!this._def.checks.find((ch) => ch.kind === "email");
      }
      get isURL() {
        return !!this._def.checks.find((ch) => ch.kind === "url");
      }
      get isEmoji() {
        return !!this._def.checks.find((ch) => ch.kind === "emoji");
      }
      get isUUID() {
        return !!this._def.checks.find((ch) => ch.kind === "uuid");
      }
      get isNANOID() {
        return !!this._def.checks.find((ch) => ch.kind === "nanoid");
      }
      get isCUID() {
        return !!this._def.checks.find((ch) => ch.kind === "cuid");
      }
      get isCUID2() {
        return !!this._def.checks.find((ch) => ch.kind === "cuid2");
      }
      get isULID() {
        return !!this._def.checks.find((ch) => ch.kind === "ulid");
      }
      get isIP() {
        return !!this._def.checks.find((ch) => ch.kind === "ip");
      }
      get isCIDR() {
        return !!this._def.checks.find((ch) => ch.kind === "cidr");
      }
      get isBase64() {
        return !!this._def.checks.find((ch) => ch.kind === "base64");
      }
      get isBase64url() {
        return !!this._def.checks.find((ch) => ch.kind === "base64url");
      }
      get minLength() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxLength() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
    };
    ZodString.create = (params) => {
      return new ZodString({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodString,
        coerce: params?.coerce ?? false,
        ...processCreateParams(params)
      });
    };
    ZodNumber = class _ZodNumber extends ZodType {
      constructor() {
        super(...arguments);
        this.min = this.gte;
        this.max = this.lte;
        this.step = this.multipleOf;
      }
      _parse(input) {
        if (this._def.coerce) {
          input.data = Number(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.number) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.number,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        let ctx = void 0;
        const status = new ParseStatus();
        for (const check of this._def.checks) {
          if (check.kind === "int") {
            if (!util.isInteger(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_type,
                expected: "integer",
                received: "float",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "min") {
            const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
            if (tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                minimum: check.value,
                type: "number",
                inclusive: check.inclusive,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
            if (tooBig) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                maximum: check.value,
                type: "number",
                inclusive: check.inclusive,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "multipleOf") {
            if (floatSafeRemainder(input.data, check.value) !== 0) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_multiple_of,
                multipleOf: check.value,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "finite") {
            if (!Number.isFinite(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_finite,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      gte(value, message) {
        return this.setLimit("min", value, true, errorUtil.toString(message));
      }
      gt(value, message) {
        return this.setLimit("min", value, false, errorUtil.toString(message));
      }
      lte(value, message) {
        return this.setLimit("max", value, true, errorUtil.toString(message));
      }
      lt(value, message) {
        return this.setLimit("max", value, false, errorUtil.toString(message));
      }
      setLimit(kind, value, inclusive, message) {
        return new _ZodNumber({
          ...this._def,
          checks: [
            ...this._def.checks,
            {
              kind,
              value,
              inclusive,
              message: errorUtil.toString(message)
            }
          ]
        });
      }
      _addCheck(check) {
        return new _ZodNumber({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      int(message) {
        return this._addCheck({
          kind: "int",
          message: errorUtil.toString(message)
        });
      }
      positive(message) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      negative(message) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      nonpositive(message) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      nonnegative(message) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      multipleOf(value, message) {
        return this._addCheck({
          kind: "multipleOf",
          value,
          message: errorUtil.toString(message)
        });
      }
      finite(message) {
        return this._addCheck({
          kind: "finite",
          message: errorUtil.toString(message)
        });
      }
      safe(message) {
        return this._addCheck({
          kind: "min",
          inclusive: true,
          value: Number.MIN_SAFE_INTEGER,
          message: errorUtil.toString(message)
        })._addCheck({
          kind: "max",
          inclusive: true,
          value: Number.MAX_SAFE_INTEGER,
          message: errorUtil.toString(message)
        });
      }
      get minValue() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxValue() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
      get isInt() {
        return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
      }
      get isFinite() {
        let max = null;
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
            return true;
          } else if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          } else if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return Number.isFinite(min) && Number.isFinite(max);
      }
    };
    ZodNumber.create = (params) => {
      return new ZodNumber({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodNumber,
        coerce: params?.coerce || false,
        ...processCreateParams(params)
      });
    };
    ZodBigInt = class _ZodBigInt extends ZodType {
      constructor() {
        super(...arguments);
        this.min = this.gte;
        this.max = this.lte;
      }
      _parse(input) {
        if (this._def.coerce) {
          try {
            input.data = BigInt(input.data);
          } catch {
            return this._getInvalidInput(input);
          }
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.bigint) {
          return this._getInvalidInput(input);
        }
        let ctx = void 0;
        const status = new ParseStatus();
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
            if (tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                type: "bigint",
                minimum: check.value,
                inclusive: check.inclusive,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
            if (tooBig) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                type: "bigint",
                maximum: check.value,
                inclusive: check.inclusive,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "multipleOf") {
            if (input.data % check.value !== BigInt(0)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_multiple_of,
                multipleOf: check.value,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      _getInvalidInput(input) {
        const ctx = this._getOrReturnCtx(input);
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_type,
          expected: ZodParsedType.bigint,
          received: ctx.parsedType
        });
        return INVALID;
      }
      gte(value, message) {
        return this.setLimit("min", value, true, errorUtil.toString(message));
      }
      gt(value, message) {
        return this.setLimit("min", value, false, errorUtil.toString(message));
      }
      lte(value, message) {
        return this.setLimit("max", value, true, errorUtil.toString(message));
      }
      lt(value, message) {
        return this.setLimit("max", value, false, errorUtil.toString(message));
      }
      setLimit(kind, value, inclusive, message) {
        return new _ZodBigInt({
          ...this._def,
          checks: [
            ...this._def.checks,
            {
              kind,
              value,
              inclusive,
              message: errorUtil.toString(message)
            }
          ]
        });
      }
      _addCheck(check) {
        return new _ZodBigInt({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      positive(message) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      negative(message) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      nonpositive(message) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      nonnegative(message) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      multipleOf(value, message) {
        return this._addCheck({
          kind: "multipleOf",
          value,
          message: errorUtil.toString(message)
        });
      }
      get minValue() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxValue() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
    };
    ZodBigInt.create = (params) => {
      return new ZodBigInt({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodBigInt,
        coerce: params?.coerce ?? false,
        ...processCreateParams(params)
      });
    };
    ZodBoolean = class extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = Boolean(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.boolean) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.boolean,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodBoolean.create = (params) => {
      return new ZodBoolean({
        typeName: ZodFirstPartyTypeKind.ZodBoolean,
        coerce: params?.coerce || false,
        ...processCreateParams(params)
      });
    };
    ZodDate = class _ZodDate extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = new Date(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.date) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.date,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        if (Number.isNaN(input.data.getTime())) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_date
          });
          return INVALID;
        }
        const status = new ParseStatus();
        let ctx = void 0;
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            if (input.data.getTime() < check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                message: check.message,
                inclusive: true,
                exact: false,
                minimum: check.value,
                type: "date"
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            if (input.data.getTime() > check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                message: check.message,
                inclusive: true,
                exact: false,
                maximum: check.value,
                type: "date"
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return {
          status: status.value,
          value: new Date(input.data.getTime())
        };
      }
      _addCheck(check) {
        return new _ZodDate({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      min(minDate, message) {
        return this._addCheck({
          kind: "min",
          value: minDate.getTime(),
          message: errorUtil.toString(message)
        });
      }
      max(maxDate, message) {
        return this._addCheck({
          kind: "max",
          value: maxDate.getTime(),
          message: errorUtil.toString(message)
        });
      }
      get minDate() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min != null ? new Date(min) : null;
      }
      get maxDate() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max != null ? new Date(max) : null;
      }
    };
    ZodDate.create = (params) => {
      return new ZodDate({
        checks: [],
        coerce: params?.coerce || false,
        typeName: ZodFirstPartyTypeKind.ZodDate,
        ...processCreateParams(params)
      });
    };
    ZodSymbol = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.symbol) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.symbol,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodSymbol.create = (params) => {
      return new ZodSymbol({
        typeName: ZodFirstPartyTypeKind.ZodSymbol,
        ...processCreateParams(params)
      });
    };
    ZodUndefined = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.undefined) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.undefined,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodUndefined.create = (params) => {
      return new ZodUndefined({
        typeName: ZodFirstPartyTypeKind.ZodUndefined,
        ...processCreateParams(params)
      });
    };
    ZodNull = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.null) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.null,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodNull.create = (params) => {
      return new ZodNull({
        typeName: ZodFirstPartyTypeKind.ZodNull,
        ...processCreateParams(params)
      });
    };
    ZodAny = class extends ZodType {
      constructor() {
        super(...arguments);
        this._any = true;
      }
      _parse(input) {
        return OK(input.data);
      }
    };
    ZodAny.create = (params) => {
      return new ZodAny({
        typeName: ZodFirstPartyTypeKind.ZodAny,
        ...processCreateParams(params)
      });
    };
    ZodUnknown = class extends ZodType {
      constructor() {
        super(...arguments);
        this._unknown = true;
      }
      _parse(input) {
        return OK(input.data);
      }
    };
    ZodUnknown.create = (params) => {
      return new ZodUnknown({
        typeName: ZodFirstPartyTypeKind.ZodUnknown,
        ...processCreateParams(params)
      });
    };
    ZodNever = class extends ZodType {
      _parse(input) {
        const ctx = this._getOrReturnCtx(input);
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_type,
          expected: ZodParsedType.never,
          received: ctx.parsedType
        });
        return INVALID;
      }
    };
    ZodNever.create = (params) => {
      return new ZodNever({
        typeName: ZodFirstPartyTypeKind.ZodNever,
        ...processCreateParams(params)
      });
    };
    ZodVoid = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.undefined) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.void,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodVoid.create = (params) => {
      return new ZodVoid({
        typeName: ZodFirstPartyTypeKind.ZodVoid,
        ...processCreateParams(params)
      });
    };
    ZodArray = class _ZodArray extends ZodType {
      _parse(input) {
        const { ctx, status } = this._processInputParams(input);
        const def = this._def;
        if (ctx.parsedType !== ZodParsedType.array) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.array,
            received: ctx.parsedType
          });
          return INVALID;
        }
        if (def.exactLength !== null) {
          const tooBig = ctx.data.length > def.exactLength.value;
          const tooSmall = ctx.data.length < def.exactLength.value;
          if (tooBig || tooSmall) {
            addIssueToContext(ctx, {
              code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
              minimum: tooSmall ? def.exactLength.value : void 0,
              maximum: tooBig ? def.exactLength.value : void 0,
              type: "array",
              inclusive: true,
              exact: true,
              message: def.exactLength.message
            });
            status.dirty();
          }
        }
        if (def.minLength !== null) {
          if (ctx.data.length < def.minLength.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: def.minLength.value,
              type: "array",
              inclusive: true,
              exact: false,
              message: def.minLength.message
            });
            status.dirty();
          }
        }
        if (def.maxLength !== null) {
          if (ctx.data.length > def.maxLength.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: def.maxLength.value,
              type: "array",
              inclusive: true,
              exact: false,
              message: def.maxLength.message
            });
            status.dirty();
          }
        }
        if (ctx.common.async) {
          return Promise.all([...ctx.data].map((item, i) => {
            return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
          })).then((result2) => {
            return ParseStatus.mergeArray(status, result2);
          });
        }
        const result = [...ctx.data].map((item, i) => {
          return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
        });
        return ParseStatus.mergeArray(status, result);
      }
      get element() {
        return this._def.type;
      }
      min(minLength, message) {
        return new _ZodArray({
          ...this._def,
          minLength: { value: minLength, message: errorUtil.toString(message) }
        });
      }
      max(maxLength, message) {
        return new _ZodArray({
          ...this._def,
          maxLength: { value: maxLength, message: errorUtil.toString(message) }
        });
      }
      length(len, message) {
        return new _ZodArray({
          ...this._def,
          exactLength: { value: len, message: errorUtil.toString(message) }
        });
      }
      nonempty(message) {
        return this.min(1, message);
      }
    };
    ZodArray.create = (schema, params) => {
      return new ZodArray({
        type: schema,
        minLength: null,
        maxLength: null,
        exactLength: null,
        typeName: ZodFirstPartyTypeKind.ZodArray,
        ...processCreateParams(params)
      });
    };
    ZodObject = class _ZodObject extends ZodType {
      constructor() {
        super(...arguments);
        this._cached = null;
        this.nonstrict = this.passthrough;
        this.augment = this.extend;
      }
      _getCached() {
        if (this._cached !== null)
          return this._cached;
        const shape = this._def.shape();
        const keys = util.objectKeys(shape);
        this._cached = { shape, keys };
        return this._cached;
      }
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.object) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        const { status, ctx } = this._processInputParams(input);
        const { shape, keys: shapeKeys } = this._getCached();
        const extraKeys = [];
        if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
          for (const key in ctx.data) {
            if (!shapeKeys.includes(key)) {
              extraKeys.push(key);
            }
          }
        }
        const pairs = [];
        for (const key of shapeKeys) {
          const keyValidator = shape[key];
          const value = ctx.data[key];
          pairs.push({
            key: { status: "valid", value: key },
            value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
            alwaysSet: key in ctx.data
          });
        }
        if (this._def.catchall instanceof ZodNever) {
          const unknownKeys = this._def.unknownKeys;
          if (unknownKeys === "passthrough") {
            for (const key of extraKeys) {
              pairs.push({
                key: { status: "valid", value: key },
                value: { status: "valid", value: ctx.data[key] }
              });
            }
          } else if (unknownKeys === "strict") {
            if (extraKeys.length > 0) {
              addIssueToContext(ctx, {
                code: ZodIssueCode.unrecognized_keys,
                keys: extraKeys
              });
              status.dirty();
            }
          } else if (unknownKeys === "strip") {
          } else {
            throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
          }
        } else {
          const catchall = this._def.catchall;
          for (const key of extraKeys) {
            const value = ctx.data[key];
            pairs.push({
              key: { status: "valid", value: key },
              value: catchall._parse(
                new ParseInputLazyPath(ctx, value, ctx.path, key)
                //, ctx.child(key), value, getParsedType(value)
              ),
              alwaysSet: key in ctx.data
            });
          }
        }
        if (ctx.common.async) {
          return Promise.resolve().then(async () => {
            const syncPairs = [];
            for (const pair of pairs) {
              const key = await pair.key;
              const value = await pair.value;
              syncPairs.push({
                key,
                value,
                alwaysSet: pair.alwaysSet
              });
            }
            return syncPairs;
          }).then((syncPairs) => {
            return ParseStatus.mergeObjectSync(status, syncPairs);
          });
        } else {
          return ParseStatus.mergeObjectSync(status, pairs);
        }
      }
      get shape() {
        return this._def.shape();
      }
      strict(message) {
        errorUtil.errToObj;
        return new _ZodObject({
          ...this._def,
          unknownKeys: "strict",
          ...message !== void 0 ? {
            errorMap: (issue, ctx) => {
              const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
              if (issue.code === "unrecognized_keys")
                return {
                  message: errorUtil.errToObj(message).message ?? defaultError
                };
              return {
                message: defaultError
              };
            }
          } : {}
        });
      }
      strip() {
        return new _ZodObject({
          ...this._def,
          unknownKeys: "strip"
        });
      }
      passthrough() {
        return new _ZodObject({
          ...this._def,
          unknownKeys: "passthrough"
        });
      }
      // const AugmentFactory =
      //   <Def extends ZodObjectDef>(def: Def) =>
      //   <Augmentation extends ZodRawShape>(
      //     augmentation: Augmentation
      //   ): ZodObject<
      //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
      //     Def["unknownKeys"],
      //     Def["catchall"]
      //   > => {
      //     return new ZodObject({
      //       ...def,
      //       shape: () => ({
      //         ...def.shape(),
      //         ...augmentation,
      //       }),
      //     }) as any;
      //   };
      extend(augmentation) {
        return new _ZodObject({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...augmentation
          })
        });
      }
      /**
       * Prior to zod@1.0.12 there was a bug in the
       * inferred type of merged objects. Please
       * upgrade if you are experiencing issues.
       */
      merge(merging) {
        const merged = new _ZodObject({
          unknownKeys: merging._def.unknownKeys,
          catchall: merging._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...merging._def.shape()
          }),
          typeName: ZodFirstPartyTypeKind.ZodObject
        });
        return merged;
      }
      // merge<
      //   Incoming extends AnyZodObject,
      //   Augmentation extends Incoming["shape"],
      //   NewOutput extends {
      //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
      //       ? Augmentation[k]["_output"]
      //       : k extends keyof Output
      //       ? Output[k]
      //       : never;
      //   },
      //   NewInput extends {
      //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
      //       ? Augmentation[k]["_input"]
      //       : k extends keyof Input
      //       ? Input[k]
      //       : never;
      //   }
      // >(
      //   merging: Incoming
      // ): ZodObject<
      //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
      //   Incoming["_def"]["unknownKeys"],
      //   Incoming["_def"]["catchall"],
      //   NewOutput,
      //   NewInput
      // > {
      //   const merged: any = new ZodObject({
      //     unknownKeys: merging._def.unknownKeys,
      //     catchall: merging._def.catchall,
      //     shape: () =>
      //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
      //     typeName: ZodFirstPartyTypeKind.ZodObject,
      //   }) as any;
      //   return merged;
      // }
      setKey(key, schema) {
        return this.augment({ [key]: schema });
      }
      // merge<Incoming extends AnyZodObject>(
      //   merging: Incoming
      // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
      // ZodObject<
      //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
      //   Incoming["_def"]["unknownKeys"],
      //   Incoming["_def"]["catchall"]
      // > {
      //   // const mergedShape = objectUtil.mergeShapes(
      //   //   this._def.shape(),
      //   //   merging._def.shape()
      //   // );
      //   const merged: any = new ZodObject({
      //     unknownKeys: merging._def.unknownKeys,
      //     catchall: merging._def.catchall,
      //     shape: () =>
      //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
      //     typeName: ZodFirstPartyTypeKind.ZodObject,
      //   }) as any;
      //   return merged;
      // }
      catchall(index) {
        return new _ZodObject({
          ...this._def,
          catchall: index
        });
      }
      pick(mask) {
        const shape = {};
        for (const key of util.objectKeys(mask)) {
          if (mask[key] && this.shape[key]) {
            shape[key] = this.shape[key];
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => shape
        });
      }
      omit(mask) {
        const shape = {};
        for (const key of util.objectKeys(this.shape)) {
          if (!mask[key]) {
            shape[key] = this.shape[key];
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => shape
        });
      }
      /**
       * @deprecated
       */
      deepPartial() {
        return deepPartialify(this);
      }
      partial(mask) {
        const newShape = {};
        for (const key of util.objectKeys(this.shape)) {
          const fieldSchema = this.shape[key];
          if (mask && !mask[key]) {
            newShape[key] = fieldSchema;
          } else {
            newShape[key] = fieldSchema.optional();
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => newShape
        });
      }
      required(mask) {
        const newShape = {};
        for (const key of util.objectKeys(this.shape)) {
          if (mask && !mask[key]) {
            newShape[key] = this.shape[key];
          } else {
            const fieldSchema = this.shape[key];
            let newField = fieldSchema;
            while (newField instanceof ZodOptional) {
              newField = newField._def.innerType;
            }
            newShape[key] = newField;
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => newShape
        });
      }
      keyof() {
        return createZodEnum(util.objectKeys(this.shape));
      }
    };
    ZodObject.create = (shape, params) => {
      return new ZodObject({
        shape: () => shape,
        unknownKeys: "strip",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodObject.strictCreate = (shape, params) => {
      return new ZodObject({
        shape: () => shape,
        unknownKeys: "strict",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodObject.lazycreate = (shape, params) => {
      return new ZodObject({
        shape,
        unknownKeys: "strip",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodUnion = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const options2 = this._def.options;
        function handleResults(results) {
          for (const result of results) {
            if (result.result.status === "valid") {
              return result.result;
            }
          }
          for (const result of results) {
            if (result.result.status === "dirty") {
              ctx.common.issues.push(...result.ctx.common.issues);
              return result.result;
            }
          }
          const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union,
            unionErrors
          });
          return INVALID;
        }
        if (ctx.common.async) {
          return Promise.all(options2.map(async (option) => {
            const childCtx = {
              ...ctx,
              common: {
                ...ctx.common,
                issues: []
              },
              parent: null
            };
            return {
              result: await option._parseAsync({
                data: ctx.data,
                path: ctx.path,
                parent: childCtx
              }),
              ctx: childCtx
            };
          })).then(handleResults);
        } else {
          let dirty = void 0;
          const issues = [];
          for (const option of options2) {
            const childCtx = {
              ...ctx,
              common: {
                ...ctx.common,
                issues: []
              },
              parent: null
            };
            const result = option._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: childCtx
            });
            if (result.status === "valid") {
              return result;
            } else if (result.status === "dirty" && !dirty) {
              dirty = { result, ctx: childCtx };
            }
            if (childCtx.common.issues.length) {
              issues.push(childCtx.common.issues);
            }
          }
          if (dirty) {
            ctx.common.issues.push(...dirty.ctx.common.issues);
            return dirty.result;
          }
          const unionErrors = issues.map((issues2) => new ZodError(issues2));
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union,
            unionErrors
          });
          return INVALID;
        }
      }
      get options() {
        return this._def.options;
      }
    };
    ZodUnion.create = (types, params) => {
      return new ZodUnion({
        options: types,
        typeName: ZodFirstPartyTypeKind.ZodUnion,
        ...processCreateParams(params)
      });
    };
    getDiscriminator = (type) => {
      if (type instanceof ZodLazy) {
        return getDiscriminator(type.schema);
      } else if (type instanceof ZodEffects) {
        return getDiscriminator(type.innerType());
      } else if (type instanceof ZodLiteral) {
        return [type.value];
      } else if (type instanceof ZodEnum) {
        return type.options;
      } else if (type instanceof ZodNativeEnum) {
        return util.objectValues(type.enum);
      } else if (type instanceof ZodDefault) {
        return getDiscriminator(type._def.innerType);
      } else if (type instanceof ZodUndefined) {
        return [void 0];
      } else if (type instanceof ZodNull) {
        return [null];
      } else if (type instanceof ZodOptional) {
        return [void 0, ...getDiscriminator(type.unwrap())];
      } else if (type instanceof ZodNullable) {
        return [null, ...getDiscriminator(type.unwrap())];
      } else if (type instanceof ZodBranded) {
        return getDiscriminator(type.unwrap());
      } else if (type instanceof ZodReadonly) {
        return getDiscriminator(type.unwrap());
      } else if (type instanceof ZodCatch) {
        return getDiscriminator(type._def.innerType);
      } else {
        return [];
      }
    };
    ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.object) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const discriminator = this.discriminator;
        const discriminatorValue = ctx.data[discriminator];
        const option = this.optionsMap.get(discriminatorValue);
        if (!option) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [discriminator]
          });
          return INVALID;
        }
        if (ctx.common.async) {
          return option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
        } else {
          return option._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
        }
      }
      get discriminator() {
        return this._def.discriminator;
      }
      get options() {
        return this._def.options;
      }
      get optionsMap() {
        return this._def.optionsMap;
      }
      /**
       * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
       * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
       * have a different value for each object in the union.
       * @param discriminator the name of the discriminator property
       * @param types an array of object schemas
       * @param params
       */
      static create(discriminator, options2, params) {
        const optionsMap = /* @__PURE__ */ new Map();
        for (const type of options2) {
          const discriminatorValues = getDiscriminator(type.shape[discriminator]);
          if (!discriminatorValues.length) {
            throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
          }
          for (const value of discriminatorValues) {
            if (optionsMap.has(value)) {
              throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
            }
            optionsMap.set(value, type);
          }
        }
        return new _ZodDiscriminatedUnion({
          typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
          discriminator,
          options: options2,
          optionsMap,
          ...processCreateParams(params)
        });
      }
    };
    ZodIntersection = class extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        const handleParsed = (parsedLeft, parsedRight) => {
          if (isAborted(parsedLeft) || isAborted(parsedRight)) {
            return INVALID;
          }
          const merged = mergeValues(parsedLeft.value, parsedRight.value);
          if (!merged.valid) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.invalid_intersection_types
            });
            return INVALID;
          }
          if (isDirty(parsedLeft) || isDirty(parsedRight)) {
            status.dirty();
          }
          return { status: status.value, value: merged.data };
        };
        if (ctx.common.async) {
          return Promise.all([
            this._def.left._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            }),
            this._def.right._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            })
          ]).then(([left, right]) => handleParsed(left, right));
        } else {
          return handleParsed(this._def.left._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          }), this._def.right._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          }));
        }
      }
    };
    ZodIntersection.create = (left, right, params) => {
      return new ZodIntersection({
        left,
        right,
        typeName: ZodFirstPartyTypeKind.ZodIntersection,
        ...processCreateParams(params)
      });
    };
    ZodTuple = class _ZodTuple extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.array) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.array,
            received: ctx.parsedType
          });
          return INVALID;
        }
        if (ctx.data.length < this._def.items.length) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: this._def.items.length,
            inclusive: true,
            exact: false,
            type: "array"
          });
          return INVALID;
        }
        const rest = this._def.rest;
        if (!rest && ctx.data.length > this._def.items.length) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: this._def.items.length,
            inclusive: true,
            exact: false,
            type: "array"
          });
          status.dirty();
        }
        const items = [...ctx.data].map((item, itemIndex) => {
          const schema = this._def.items[itemIndex] || this._def.rest;
          if (!schema)
            return null;
          return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
        }).filter((x) => !!x);
        if (ctx.common.async) {
          return Promise.all(items).then((results) => {
            return ParseStatus.mergeArray(status, results);
          });
        } else {
          return ParseStatus.mergeArray(status, items);
        }
      }
      get items() {
        return this._def.items;
      }
      rest(rest) {
        return new _ZodTuple({
          ...this._def,
          rest
        });
      }
    };
    ZodTuple.create = (schemas, params) => {
      if (!Array.isArray(schemas)) {
        throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      }
      return new ZodTuple({
        items: schemas,
        typeName: ZodFirstPartyTypeKind.ZodTuple,
        rest: null,
        ...processCreateParams(params)
      });
    };
    ZodRecord = class _ZodRecord extends ZodType {
      get keySchema() {
        return this._def.keyType;
      }
      get valueSchema() {
        return this._def.valueType;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.object) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const pairs = [];
        const keyType = this._def.keyType;
        const valueType = this._def.valueType;
        for (const key in ctx.data) {
          pairs.push({
            key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
            value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
            alwaysSet: key in ctx.data
          });
        }
        if (ctx.common.async) {
          return ParseStatus.mergeObjectAsync(status, pairs);
        } else {
          return ParseStatus.mergeObjectSync(status, pairs);
        }
      }
      get element() {
        return this._def.valueType;
      }
      static create(first, second, third) {
        if (second instanceof ZodType) {
          return new _ZodRecord({
            keyType: first,
            valueType: second,
            typeName: ZodFirstPartyTypeKind.ZodRecord,
            ...processCreateParams(third)
          });
        }
        return new _ZodRecord({
          keyType: ZodString.create(),
          valueType: first,
          typeName: ZodFirstPartyTypeKind.ZodRecord,
          ...processCreateParams(second)
        });
      }
    };
    ZodMap = class extends ZodType {
      get keySchema() {
        return this._def.keyType;
      }
      get valueSchema() {
        return this._def.valueType;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.map) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.map,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const keyType = this._def.keyType;
        const valueType = this._def.valueType;
        const pairs = [...ctx.data.entries()].map(([key, value], index) => {
          return {
            key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
            value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
          };
        });
        if (ctx.common.async) {
          const finalMap = /* @__PURE__ */ new Map();
          return Promise.resolve().then(async () => {
            for (const pair of pairs) {
              const key = await pair.key;
              const value = await pair.value;
              if (key.status === "aborted" || value.status === "aborted") {
                return INVALID;
              }
              if (key.status === "dirty" || value.status === "dirty") {
                status.dirty();
              }
              finalMap.set(key.value, value.value);
            }
            return { status: status.value, value: finalMap };
          });
        } else {
          const finalMap = /* @__PURE__ */ new Map();
          for (const pair of pairs) {
            const key = pair.key;
            const value = pair.value;
            if (key.status === "aborted" || value.status === "aborted") {
              return INVALID;
            }
            if (key.status === "dirty" || value.status === "dirty") {
              status.dirty();
            }
            finalMap.set(key.value, value.value);
          }
          return { status: status.value, value: finalMap };
        }
      }
    };
    ZodMap.create = (keyType, valueType, params) => {
      return new ZodMap({
        valueType,
        keyType,
        typeName: ZodFirstPartyTypeKind.ZodMap,
        ...processCreateParams(params)
      });
    };
    ZodSet = class _ZodSet extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.set) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.set,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const def = this._def;
        if (def.minSize !== null) {
          if (ctx.data.size < def.minSize.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: def.minSize.value,
              type: "set",
              inclusive: true,
              exact: false,
              message: def.minSize.message
            });
            status.dirty();
          }
        }
        if (def.maxSize !== null) {
          if (ctx.data.size > def.maxSize.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: def.maxSize.value,
              type: "set",
              inclusive: true,
              exact: false,
              message: def.maxSize.message
            });
            status.dirty();
          }
        }
        const valueType = this._def.valueType;
        function finalizeSet(elements2) {
          const parsedSet = /* @__PURE__ */ new Set();
          for (const element of elements2) {
            if (element.status === "aborted")
              return INVALID;
            if (element.status === "dirty")
              status.dirty();
            parsedSet.add(element.value);
          }
          return { status: status.value, value: parsedSet };
        }
        const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
        if (ctx.common.async) {
          return Promise.all(elements).then((elements2) => finalizeSet(elements2));
        } else {
          return finalizeSet(elements);
        }
      }
      min(minSize, message) {
        return new _ZodSet({
          ...this._def,
          minSize: { value: minSize, message: errorUtil.toString(message) }
        });
      }
      max(maxSize, message) {
        return new _ZodSet({
          ...this._def,
          maxSize: { value: maxSize, message: errorUtil.toString(message) }
        });
      }
      size(size, message) {
        return this.min(size, message).max(size, message);
      }
      nonempty(message) {
        return this.min(1, message);
      }
    };
    ZodSet.create = (valueType, params) => {
      return new ZodSet({
        valueType,
        minSize: null,
        maxSize: null,
        typeName: ZodFirstPartyTypeKind.ZodSet,
        ...processCreateParams(params)
      });
    };
    ZodFunction = class _ZodFunction extends ZodType {
      constructor() {
        super(...arguments);
        this.validate = this.implement;
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.function) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.function,
            received: ctx.parsedType
          });
          return INVALID;
        }
        function makeArgsIssue(args, error) {
          return makeIssue({
            data: args,
            path: ctx.path,
            errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
            issueData: {
              code: ZodIssueCode.invalid_arguments,
              argumentsError: error
            }
          });
        }
        function makeReturnsIssue(returns, error) {
          return makeIssue({
            data: returns,
            path: ctx.path,
            errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
            issueData: {
              code: ZodIssueCode.invalid_return_type,
              returnTypeError: error
            }
          });
        }
        const params = { errorMap: ctx.common.contextualErrorMap };
        const fn = ctx.data;
        if (this._def.returns instanceof ZodPromise) {
          const me = this;
          return OK(async function(...args) {
            const error = new ZodError([]);
            const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
              error.addIssue(makeArgsIssue(args, e));
              throw error;
            });
            const result = await Reflect.apply(fn, this, parsedArgs);
            const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
              error.addIssue(makeReturnsIssue(result, e));
              throw error;
            });
            return parsedReturns;
          });
        } else {
          const me = this;
          return OK(function(...args) {
            const parsedArgs = me._def.args.safeParse(args, params);
            if (!parsedArgs.success) {
              throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
            }
            const result = Reflect.apply(fn, this, parsedArgs.data);
            const parsedReturns = me._def.returns.safeParse(result, params);
            if (!parsedReturns.success) {
              throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
            }
            return parsedReturns.data;
          });
        }
      }
      parameters() {
        return this._def.args;
      }
      returnType() {
        return this._def.returns;
      }
      args(...items) {
        return new _ZodFunction({
          ...this._def,
          args: ZodTuple.create(items).rest(ZodUnknown.create())
        });
      }
      returns(returnType) {
        return new _ZodFunction({
          ...this._def,
          returns: returnType
        });
      }
      implement(func) {
        const validatedFunc = this.parse(func);
        return validatedFunc;
      }
      strictImplement(func) {
        const validatedFunc = this.parse(func);
        return validatedFunc;
      }
      static create(args, returns, params) {
        return new _ZodFunction({
          args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
          returns: returns || ZodUnknown.create(),
          typeName: ZodFirstPartyTypeKind.ZodFunction,
          ...processCreateParams(params)
        });
      }
    };
    ZodLazy = class extends ZodType {
      get schema() {
        return this._def.getter();
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const lazySchema = this._def.getter();
        return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
      }
    };
    ZodLazy.create = (getter, params) => {
      return new ZodLazy({
        getter,
        typeName: ZodFirstPartyTypeKind.ZodLazy,
        ...processCreateParams(params)
      });
    };
    ZodLiteral = class extends ZodType {
      _parse(input) {
        if (input.data !== this._def.value) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_literal,
            expected: this._def.value
          });
          return INVALID;
        }
        return { status: "valid", value: input.data };
      }
      get value() {
        return this._def.value;
      }
    };
    ZodLiteral.create = (value, params) => {
      return new ZodLiteral({
        value,
        typeName: ZodFirstPartyTypeKind.ZodLiteral,
        ...processCreateParams(params)
      });
    };
    ZodEnum = class _ZodEnum extends ZodType {
      _parse(input) {
        if (typeof input.data !== "string") {
          const ctx = this._getOrReturnCtx(input);
          const expectedValues = this._def.values;
          addIssueToContext(ctx, {
            expected: util.joinValues(expectedValues),
            received: ctx.parsedType,
            code: ZodIssueCode.invalid_type
          });
          return INVALID;
        }
        if (!this._cache) {
          this._cache = new Set(this._def.values);
        }
        if (!this._cache.has(input.data)) {
          const ctx = this._getOrReturnCtx(input);
          const expectedValues = this._def.values;
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_enum_value,
            options: expectedValues
          });
          return INVALID;
        }
        return OK(input.data);
      }
      get options() {
        return this._def.values;
      }
      get enum() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      get Values() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      get Enum() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      extract(values, newDef = this._def) {
        return _ZodEnum.create(values, {
          ...this._def,
          ...newDef
        });
      }
      exclude(values, newDef = this._def) {
        return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
          ...this._def,
          ...newDef
        });
      }
    };
    ZodEnum.create = createZodEnum;
    ZodNativeEnum = class extends ZodType {
      _parse(input) {
        const nativeEnumValues = util.getValidEnumValues(this._def.values);
        const ctx = this._getOrReturnCtx(input);
        if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
          const expectedValues = util.objectValues(nativeEnumValues);
          addIssueToContext(ctx, {
            expected: util.joinValues(expectedValues),
            received: ctx.parsedType,
            code: ZodIssueCode.invalid_type
          });
          return INVALID;
        }
        if (!this._cache) {
          this._cache = new Set(util.getValidEnumValues(this._def.values));
        }
        if (!this._cache.has(input.data)) {
          const expectedValues = util.objectValues(nativeEnumValues);
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_enum_value,
            options: expectedValues
          });
          return INVALID;
        }
        return OK(input.data);
      }
      get enum() {
        return this._def.values;
      }
    };
    ZodNativeEnum.create = (values, params) => {
      return new ZodNativeEnum({
        values,
        typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
        ...processCreateParams(params)
      });
    };
    ZodPromise = class extends ZodType {
      unwrap() {
        return this._def.type;
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.promise,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
        return OK(promisified.then((data) => {
          return this._def.type.parseAsync(data, {
            path: ctx.path,
            errorMap: ctx.common.contextualErrorMap
          });
        }));
      }
    };
    ZodPromise.create = (schema, params) => {
      return new ZodPromise({
        type: schema,
        typeName: ZodFirstPartyTypeKind.ZodPromise,
        ...processCreateParams(params)
      });
    };
    ZodEffects = class extends ZodType {
      innerType() {
        return this._def.schema;
      }
      sourceType() {
        return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        const effect = this._def.effect || null;
        const checkCtx = {
          addIssue: (arg) => {
            addIssueToContext(ctx, arg);
            if (arg.fatal) {
              status.abort();
            } else {
              status.dirty();
            }
          },
          get path() {
            return ctx.path;
          }
        };
        checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
        if (effect.type === "preprocess") {
          const processed = effect.transform(ctx.data, checkCtx);
          if (ctx.common.async) {
            return Promise.resolve(processed).then(async (processed2) => {
              if (status.value === "aborted")
                return INVALID;
              const result = await this._def.schema._parseAsync({
                data: processed2,
                path: ctx.path,
                parent: ctx
              });
              if (result.status === "aborted")
                return INVALID;
              if (result.status === "dirty")
                return DIRTY(result.value);
              if (status.value === "dirty")
                return DIRTY(result.value);
              return result;
            });
          } else {
            if (status.value === "aborted")
              return INVALID;
            const result = this._def.schema._parseSync({
              data: processed,
              path: ctx.path,
              parent: ctx
            });
            if (result.status === "aborted")
              return INVALID;
            if (result.status === "dirty")
              return DIRTY(result.value);
            if (status.value === "dirty")
              return DIRTY(result.value);
            return result;
          }
        }
        if (effect.type === "refinement") {
          const executeRefinement = (acc) => {
            const result = effect.refinement(acc, checkCtx);
            if (ctx.common.async) {
              return Promise.resolve(result);
            }
            if (result instanceof Promise) {
              throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            }
            return acc;
          };
          if (ctx.common.async === false) {
            const inner = this._def.schema._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (inner.status === "aborted")
              return INVALID;
            if (inner.status === "dirty")
              status.dirty();
            executeRefinement(inner.value);
            return { status: status.value, value: inner.value };
          } else {
            return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
              if (inner.status === "aborted")
                return INVALID;
              if (inner.status === "dirty")
                status.dirty();
              return executeRefinement(inner.value).then(() => {
                return { status: status.value, value: inner.value };
              });
            });
          }
        }
        if (effect.type === "transform") {
          if (ctx.common.async === false) {
            const base = this._def.schema._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (!isValid(base))
              return INVALID;
            const result = effect.transform(base.value, checkCtx);
            if (result instanceof Promise) {
              throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
            }
            return { status: status.value, value: result };
          } else {
            return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
              if (!isValid(base))
                return INVALID;
              return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
                status: status.value,
                value: result
              }));
            });
          }
        }
        util.assertNever(effect);
      }
    };
    ZodEffects.create = (schema, effect, params) => {
      return new ZodEffects({
        schema,
        typeName: ZodFirstPartyTypeKind.ZodEffects,
        effect,
        ...processCreateParams(params)
      });
    };
    ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
      return new ZodEffects({
        schema,
        effect: { type: "preprocess", transform: preprocess },
        typeName: ZodFirstPartyTypeKind.ZodEffects,
        ...processCreateParams(params)
      });
    };
    ZodOptional = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType === ZodParsedType.undefined) {
          return OK(void 0);
        }
        return this._def.innerType._parse(input);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodOptional.create = (type, params) => {
      return new ZodOptional({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodOptional,
        ...processCreateParams(params)
      });
    };
    ZodNullable = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType === ZodParsedType.null) {
          return OK(null);
        }
        return this._def.innerType._parse(input);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodNullable.create = (type, params) => {
      return new ZodNullable({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodNullable,
        ...processCreateParams(params)
      });
    };
    ZodDefault = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        let data = ctx.data;
        if (ctx.parsedType === ZodParsedType.undefined) {
          data = this._def.defaultValue();
        }
        return this._def.innerType._parse({
          data,
          path: ctx.path,
          parent: ctx
        });
      }
      removeDefault() {
        return this._def.innerType;
      }
    };
    ZodDefault.create = (type, params) => {
      return new ZodDefault({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodDefault,
        defaultValue: typeof params.default === "function" ? params.default : () => params.default,
        ...processCreateParams(params)
      });
    };
    ZodCatch = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const newCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          }
        };
        const result = this._def.innerType._parse({
          data: newCtx.data,
          path: newCtx.path,
          parent: {
            ...newCtx
          }
        });
        if (isAsync(result)) {
          return result.then((result2) => {
            return {
              status: "valid",
              value: result2.status === "valid" ? result2.value : this._def.catchValue({
                get error() {
                  return new ZodError(newCtx.common.issues);
                },
                input: newCtx.data
              })
            };
          });
        } else {
          return {
            status: "valid",
            value: result.status === "valid" ? result.value : this._def.catchValue({
              get error() {
                return new ZodError(newCtx.common.issues);
              },
              input: newCtx.data
            })
          };
        }
      }
      removeCatch() {
        return this._def.innerType;
      }
    };
    ZodCatch.create = (type, params) => {
      return new ZodCatch({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodCatch,
        catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
        ...processCreateParams(params)
      });
    };
    ZodNaN = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.nan) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.nan,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return { status: "valid", value: input.data };
      }
    };
    ZodNaN.create = (params) => {
      return new ZodNaN({
        typeName: ZodFirstPartyTypeKind.ZodNaN,
        ...processCreateParams(params)
      });
    };
    BRAND = Symbol("zod_brand");
    ZodBranded = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const data = ctx.data;
        return this._def.type._parse({
          data,
          path: ctx.path,
          parent: ctx
        });
      }
      unwrap() {
        return this._def.type;
      }
    };
    ZodPipeline = class _ZodPipeline extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.common.async) {
          const handleAsync = async () => {
            const inResult = await this._def.in._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (inResult.status === "aborted")
              return INVALID;
            if (inResult.status === "dirty") {
              status.dirty();
              return DIRTY(inResult.value);
            } else {
              return this._def.out._parseAsync({
                data: inResult.value,
                path: ctx.path,
                parent: ctx
              });
            }
          };
          return handleAsync();
        } else {
          const inResult = this._def.in._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
          if (inResult.status === "aborted")
            return INVALID;
          if (inResult.status === "dirty") {
            status.dirty();
            return {
              status: "dirty",
              value: inResult.value
            };
          } else {
            return this._def.out._parseSync({
              data: inResult.value,
              path: ctx.path,
              parent: ctx
            });
          }
        }
      }
      static create(a, b) {
        return new _ZodPipeline({
          in: a,
          out: b,
          typeName: ZodFirstPartyTypeKind.ZodPipeline
        });
      }
    };
    ZodReadonly = class extends ZodType {
      _parse(input) {
        const result = this._def.innerType._parse(input);
        const freeze = (data) => {
          if (isValid(data)) {
            data.value = Object.freeze(data.value);
          }
          return data;
        };
        return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodReadonly.create = (type, params) => {
      return new ZodReadonly({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodReadonly,
        ...processCreateParams(params)
      });
    };
    late = {
      object: ZodObject.lazycreate
    };
    (function(ZodFirstPartyTypeKind2) {
      ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
      ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
      ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
      ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
      ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
      ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
      ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
      ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
      ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
      ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
      ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
      ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
      ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
      ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
      ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
      ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
      ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
      ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
      ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
      ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
      ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
      ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
      ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
      ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
      ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
      ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
      ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
      ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
      ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
      ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
      ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
      ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
      ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
      ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
      ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
      ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
    })(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
    instanceOfType = (cls, params = {
      message: `Input not instance of ${cls.name}`
    }) => custom((data) => data instanceof cls, params);
    stringType = ZodString.create;
    numberType = ZodNumber.create;
    nanType = ZodNaN.create;
    bigIntType = ZodBigInt.create;
    booleanType = ZodBoolean.create;
    dateType = ZodDate.create;
    symbolType = ZodSymbol.create;
    undefinedType = ZodUndefined.create;
    nullType = ZodNull.create;
    anyType = ZodAny.create;
    unknownType = ZodUnknown.create;
    neverType = ZodNever.create;
    voidType = ZodVoid.create;
    arrayType = ZodArray.create;
    objectType = ZodObject.create;
    strictObjectType = ZodObject.strictCreate;
    unionType = ZodUnion.create;
    discriminatedUnionType = ZodDiscriminatedUnion.create;
    intersectionType = ZodIntersection.create;
    tupleType = ZodTuple.create;
    recordType = ZodRecord.create;
    mapType = ZodMap.create;
    setType = ZodSet.create;
    functionType = ZodFunction.create;
    lazyType = ZodLazy.create;
    literalType = ZodLiteral.create;
    enumType = ZodEnum.create;
    nativeEnumType = ZodNativeEnum.create;
    promiseType = ZodPromise.create;
    effectsType = ZodEffects.create;
    optionalType = ZodOptional.create;
    nullableType = ZodNullable.create;
    preprocessType = ZodEffects.createWithPreprocess;
    pipelineType = ZodPipeline.create;
    ostring = () => stringType().optional();
    onumber = () => numberType().optional();
    oboolean = () => booleanType().optional();
    coerce = {
      string: ((arg) => ZodString.create({ ...arg, coerce: true })),
      number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
      boolean: ((arg) => ZodBoolean.create({
        ...arg,
        coerce: true
      })),
      bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
      date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
    };
    NEVER = INVALID;
  }
});

// node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});
var init_external = __esm({
  "node_modules/zod/v3/external.js"() {
    init_errors();
    init_parseUtil();
    init_typeAliases();
    init_util();
    init_types();
    init_ZodError();
  }
});

// node_modules/zod/index.js
var init_zod = __esm({
  "node_modules/zod/index.js"() {
    init_external();
    init_external();
  }
});

// node_modules/@modelcontextprotocol/sdk/dist/types.js
var types_exports = {};
__export(types_exports, {
  BlobResourceContentsSchema: () => BlobResourceContentsSchema,
  CallToolRequestSchema: () => CallToolRequestSchema,
  CallToolResultSchema: () => CallToolResultSchema,
  CancelledNotificationSchema: () => CancelledNotificationSchema,
  ClientCapabilitiesSchema: () => ClientCapabilitiesSchema,
  ClientNotificationSchema: () => ClientNotificationSchema,
  ClientRequestSchema: () => ClientRequestSchema,
  ClientResultSchema: () => ClientResultSchema,
  CompatibilityCallToolResultSchema: () => CompatibilityCallToolResultSchema,
  CompleteRequestSchema: () => CompleteRequestSchema,
  CompleteResultSchema: () => CompleteResultSchema,
  CreateMessageRequestSchema: () => CreateMessageRequestSchema,
  CreateMessageResultSchema: () => CreateMessageResultSchema,
  CursorSchema: () => CursorSchema,
  EmbeddedResourceSchema: () => EmbeddedResourceSchema,
  EmptyResultSchema: () => EmptyResultSchema,
  ErrorCode: () => ErrorCode,
  GetPromptRequestSchema: () => GetPromptRequestSchema,
  GetPromptResultSchema: () => GetPromptResultSchema,
  ImageContentSchema: () => ImageContentSchema,
  ImplementationSchema: () => ImplementationSchema,
  InitializeRequestSchema: () => InitializeRequestSchema,
  InitializeResultSchema: () => InitializeResultSchema,
  InitializedNotificationSchema: () => InitializedNotificationSchema,
  JSONRPCErrorSchema: () => JSONRPCErrorSchema,
  JSONRPCMessageSchema: () => JSONRPCMessageSchema,
  JSONRPCNotificationSchema: () => JSONRPCNotificationSchema,
  JSONRPCRequestSchema: () => JSONRPCRequestSchema,
  JSONRPCResponseSchema: () => JSONRPCResponseSchema,
  JSONRPC_VERSION: () => JSONRPC_VERSION,
  LATEST_PROTOCOL_VERSION: () => LATEST_PROTOCOL_VERSION,
  ListPromptsRequestSchema: () => ListPromptsRequestSchema,
  ListPromptsResultSchema: () => ListPromptsResultSchema,
  ListResourceTemplatesRequestSchema: () => ListResourceTemplatesRequestSchema,
  ListResourceTemplatesResultSchema: () => ListResourceTemplatesResultSchema,
  ListResourcesRequestSchema: () => ListResourcesRequestSchema,
  ListResourcesResultSchema: () => ListResourcesResultSchema,
  ListRootsRequestSchema: () => ListRootsRequestSchema,
  ListRootsResultSchema: () => ListRootsResultSchema,
  ListToolsRequestSchema: () => ListToolsRequestSchema,
  ListToolsResultSchema: () => ListToolsResultSchema,
  LoggingLevelSchema: () => LoggingLevelSchema,
  LoggingMessageNotificationSchema: () => LoggingMessageNotificationSchema,
  McpError: () => McpError,
  ModelHintSchema: () => ModelHintSchema,
  ModelPreferencesSchema: () => ModelPreferencesSchema,
  NotificationSchema: () => NotificationSchema,
  PaginatedRequestSchema: () => PaginatedRequestSchema,
  PaginatedResultSchema: () => PaginatedResultSchema,
  PingRequestSchema: () => PingRequestSchema,
  ProgressNotificationSchema: () => ProgressNotificationSchema,
  ProgressSchema: () => ProgressSchema,
  ProgressTokenSchema: () => ProgressTokenSchema,
  PromptArgumentSchema: () => PromptArgumentSchema,
  PromptListChangedNotificationSchema: () => PromptListChangedNotificationSchema,
  PromptMessageSchema: () => PromptMessageSchema,
  PromptReferenceSchema: () => PromptReferenceSchema,
  PromptSchema: () => PromptSchema,
  ReadResourceRequestSchema: () => ReadResourceRequestSchema,
  ReadResourceResultSchema: () => ReadResourceResultSchema,
  RequestIdSchema: () => RequestIdSchema,
  RequestSchema: () => RequestSchema,
  ResourceContentsSchema: () => ResourceContentsSchema,
  ResourceListChangedNotificationSchema: () => ResourceListChangedNotificationSchema,
  ResourceReferenceSchema: () => ResourceReferenceSchema,
  ResourceSchema: () => ResourceSchema,
  ResourceTemplateSchema: () => ResourceTemplateSchema,
  ResourceUpdatedNotificationSchema: () => ResourceUpdatedNotificationSchema,
  ResultSchema: () => ResultSchema,
  RootSchema: () => RootSchema,
  RootsListChangedNotificationSchema: () => RootsListChangedNotificationSchema,
  SUPPORTED_PROTOCOL_VERSIONS: () => SUPPORTED_PROTOCOL_VERSIONS,
  SamplingMessageSchema: () => SamplingMessageSchema,
  ServerCapabilitiesSchema: () => ServerCapabilitiesSchema,
  ServerNotificationSchema: () => ServerNotificationSchema,
  ServerRequestSchema: () => ServerRequestSchema,
  ServerResultSchema: () => ServerResultSchema,
  SetLevelRequestSchema: () => SetLevelRequestSchema,
  SubscribeRequestSchema: () => SubscribeRequestSchema,
  TextContentSchema: () => TextContentSchema,
  TextResourceContentsSchema: () => TextResourceContentsSchema,
  ToolListChangedNotificationSchema: () => ToolListChangedNotificationSchema,
  ToolSchema: () => ToolSchema,
  UnsubscribeRequestSchema: () => UnsubscribeRequestSchema
});
var LATEST_PROTOCOL_VERSION, SUPPORTED_PROTOCOL_VERSIONS, JSONRPC_VERSION, ProgressTokenSchema, CursorSchema, BaseRequestParamsSchema, RequestSchema, BaseNotificationParamsSchema, NotificationSchema, ResultSchema, RequestIdSchema, JSONRPCRequestSchema, JSONRPCNotificationSchema, JSONRPCResponseSchema, ErrorCode, JSONRPCErrorSchema, JSONRPCMessageSchema, EmptyResultSchema, CancelledNotificationSchema, ImplementationSchema, ClientCapabilitiesSchema, InitializeRequestSchema, ServerCapabilitiesSchema, InitializeResultSchema, InitializedNotificationSchema, PingRequestSchema, ProgressSchema, ProgressNotificationSchema, PaginatedRequestSchema, PaginatedResultSchema, ResourceContentsSchema, TextResourceContentsSchema, BlobResourceContentsSchema, ResourceSchema, ResourceTemplateSchema, ListResourcesRequestSchema, ListResourcesResultSchema, ListResourceTemplatesRequestSchema, ListResourceTemplatesResultSchema, ReadResourceRequestSchema, ReadResourceResultSchema, ResourceListChangedNotificationSchema, SubscribeRequestSchema, UnsubscribeRequestSchema, ResourceUpdatedNotificationSchema, PromptArgumentSchema, PromptSchema, ListPromptsRequestSchema, ListPromptsResultSchema, GetPromptRequestSchema, TextContentSchema, ImageContentSchema, EmbeddedResourceSchema, PromptMessageSchema, GetPromptResultSchema, PromptListChangedNotificationSchema, ToolSchema, ListToolsRequestSchema, ListToolsResultSchema, CallToolResultSchema, CompatibilityCallToolResultSchema, CallToolRequestSchema, ToolListChangedNotificationSchema, LoggingLevelSchema, SetLevelRequestSchema, LoggingMessageNotificationSchema, ModelHintSchema, ModelPreferencesSchema, SamplingMessageSchema, CreateMessageRequestSchema, CreateMessageResultSchema, ResourceReferenceSchema, PromptReferenceSchema, CompleteRequestSchema, CompleteResultSchema, RootSchema, ListRootsRequestSchema, ListRootsResultSchema, RootsListChangedNotificationSchema, ClientRequestSchema, ClientNotificationSchema, ClientResultSchema, ServerRequestSchema, ServerNotificationSchema, ServerResultSchema, McpError;
var init_types2 = __esm({
  "node_modules/@modelcontextprotocol/sdk/dist/types.js"() {
    init_zod();
    LATEST_PROTOCOL_VERSION = "2024-11-05";
    SUPPORTED_PROTOCOL_VERSIONS = [
      LATEST_PROTOCOL_VERSION,
      "2024-10-07"
    ];
    JSONRPC_VERSION = "2.0";
    ProgressTokenSchema = external_exports.union([external_exports.string(), external_exports.number().int()]);
    CursorSchema = external_exports.string();
    BaseRequestParamsSchema = external_exports.object({
      _meta: external_exports.optional(external_exports.object({
        /**
         * If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.
         */
        progressToken: external_exports.optional(ProgressTokenSchema)
      }).passthrough())
    }).passthrough();
    RequestSchema = external_exports.object({
      method: external_exports.string(),
      params: external_exports.optional(BaseRequestParamsSchema)
    });
    BaseNotificationParamsSchema = external_exports.object({
      /**
       * This parameter name is reserved by MCP to allow clients and servers to attach additional metadata to their notifications.
       */
      _meta: external_exports.optional(external_exports.object({}).passthrough())
    }).passthrough();
    NotificationSchema = external_exports.object({
      method: external_exports.string(),
      params: external_exports.optional(BaseNotificationParamsSchema)
    });
    ResultSchema = external_exports.object({
      /**
       * This result property is reserved by the protocol to allow clients and servers to attach additional metadata to their responses.
       */
      _meta: external_exports.optional(external_exports.object({}).passthrough())
    }).passthrough();
    RequestIdSchema = external_exports.union([external_exports.string(), external_exports.number().int()]);
    JSONRPCRequestSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: RequestIdSchema
    }).merge(RequestSchema).strict();
    JSONRPCNotificationSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION)
    }).merge(NotificationSchema).strict();
    JSONRPCResponseSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: RequestIdSchema,
      result: ResultSchema
    }).strict();
    (function(ErrorCode2) {
      ErrorCode2[ErrorCode2["ConnectionClosed"] = -1] = "ConnectionClosed";
      ErrorCode2[ErrorCode2["RequestTimeout"] = -2] = "RequestTimeout";
      ErrorCode2[ErrorCode2["ParseError"] = -32700] = "ParseError";
      ErrorCode2[ErrorCode2["InvalidRequest"] = -32600] = "InvalidRequest";
      ErrorCode2[ErrorCode2["MethodNotFound"] = -32601] = "MethodNotFound";
      ErrorCode2[ErrorCode2["InvalidParams"] = -32602] = "InvalidParams";
      ErrorCode2[ErrorCode2["InternalError"] = -32603] = "InternalError";
    })(ErrorCode || (ErrorCode = {}));
    JSONRPCErrorSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: RequestIdSchema,
      error: external_exports.object({
        /**
         * The error type that occurred.
         */
        code: external_exports.number().int(),
        /**
         * A short description of the error. The message SHOULD be limited to a concise single sentence.
         */
        message: external_exports.string(),
        /**
         * Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).
         */
        data: external_exports.optional(external_exports.unknown())
      })
    }).strict();
    JSONRPCMessageSchema = external_exports.union([
      JSONRPCRequestSchema,
      JSONRPCNotificationSchema,
      JSONRPCResponseSchema,
      JSONRPCErrorSchema
    ]);
    EmptyResultSchema = ResultSchema.strict();
    CancelledNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/cancelled"),
      params: BaseNotificationParamsSchema.extend({
        /**
         * The ID of the request to cancel.
         *
         * This MUST correspond to the ID of a request previously issued in the same direction.
         */
        requestId: RequestIdSchema,
        /**
         * An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.
         */
        reason: external_exports.string().optional()
      })
    });
    ImplementationSchema = external_exports.object({
      name: external_exports.string(),
      version: external_exports.string()
    }).passthrough();
    ClientCapabilitiesSchema = external_exports.object({
      /**
       * Experimental, non-standard capabilities that the client supports.
       */
      experimental: external_exports.optional(external_exports.object({}).passthrough()),
      /**
       * Present if the client supports sampling from an LLM.
       */
      sampling: external_exports.optional(external_exports.object({}).passthrough()),
      /**
       * Present if the client supports listing roots.
       */
      roots: external_exports.optional(external_exports.object({
        /**
         * Whether the client supports issuing notifications for changes to the roots list.
         */
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough())
    }).passthrough();
    InitializeRequestSchema = RequestSchema.extend({
      method: external_exports.literal("initialize"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.
         */
        protocolVersion: external_exports.string(),
        capabilities: ClientCapabilitiesSchema,
        clientInfo: ImplementationSchema
      })
    });
    ServerCapabilitiesSchema = external_exports.object({
      /**
       * Experimental, non-standard capabilities that the server supports.
       */
      experimental: external_exports.optional(external_exports.object({}).passthrough()),
      /**
       * Present if the server supports sending log messages to the client.
       */
      logging: external_exports.optional(external_exports.object({}).passthrough()),
      /**
       * Present if the server offers any prompt templates.
       */
      prompts: external_exports.optional(external_exports.object({
        /**
         * Whether this server supports issuing notifications for changes to the prompt list.
         */
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough()),
      /**
       * Present if the server offers any resources to read.
       */
      resources: external_exports.optional(external_exports.object({
        /**
         * Whether this server supports clients subscribing to resource updates.
         */
        subscribe: external_exports.optional(external_exports.boolean()),
        /**
         * Whether this server supports issuing notifications for changes to the resource list.
         */
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough()),
      /**
       * Present if the server offers any tools to call.
       */
      tools: external_exports.optional(external_exports.object({
        /**
         * Whether this server supports issuing notifications for changes to the tool list.
         */
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough())
    }).passthrough();
    InitializeResultSchema = ResultSchema.extend({
      /**
       * The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.
       */
      protocolVersion: external_exports.string(),
      capabilities: ServerCapabilitiesSchema,
      serverInfo: ImplementationSchema
    });
    InitializedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/initialized")
    });
    PingRequestSchema = RequestSchema.extend({
      method: external_exports.literal("ping")
    });
    ProgressSchema = external_exports.object({
      /**
       * The progress thus far. This should increase every time progress is made, even if the total is unknown.
       */
      progress: external_exports.number(),
      /**
       * Total number of items to process (or total progress required), if known.
       */
      total: external_exports.optional(external_exports.number())
    }).passthrough();
    ProgressNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/progress"),
      params: BaseNotificationParamsSchema.merge(ProgressSchema).extend({
        /**
         * The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.
         */
        progressToken: ProgressTokenSchema
      })
    });
    PaginatedRequestSchema = RequestSchema.extend({
      params: BaseRequestParamsSchema.extend({
        /**
         * An opaque token representing the current pagination position.
         * If provided, the server should return results starting after this cursor.
         */
        cursor: external_exports.optional(CursorSchema)
      }).optional()
    });
    PaginatedResultSchema = ResultSchema.extend({
      /**
       * An opaque token representing the pagination position after the last returned result.
       * If present, there may be more results available.
       */
      nextCursor: external_exports.optional(CursorSchema)
    });
    ResourceContentsSchema = external_exports.object({
      /**
       * The URI of this resource.
       */
      uri: external_exports.string(),
      /**
       * The MIME type of this resource, if known.
       */
      mimeType: external_exports.optional(external_exports.string())
    }).passthrough();
    TextResourceContentsSchema = ResourceContentsSchema.extend({
      /**
       * The text of the item. This must only be set if the item can actually be represented as text (not binary data).
       */
      text: external_exports.string()
    });
    BlobResourceContentsSchema = ResourceContentsSchema.extend({
      /**
       * A base64-encoded string representing the binary data of the item.
       */
      blob: external_exports.string().base64()
    });
    ResourceSchema = external_exports.object({
      /**
       * The URI of this resource.
       */
      uri: external_exports.string(),
      /**
       * A human-readable name for this resource.
       *
       * This can be used by clients to populate UI elements.
       */
      name: external_exports.string(),
      /**
       * A description of what this resource represents.
       *
       * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
       */
      description: external_exports.optional(external_exports.string()),
      /**
       * The MIME type of this resource, if known.
       */
      mimeType: external_exports.optional(external_exports.string())
    }).passthrough();
    ResourceTemplateSchema = external_exports.object({
      /**
       * A URI template (according to RFC 6570) that can be used to construct resource URIs.
       */
      uriTemplate: external_exports.string(),
      /**
       * A human-readable name for the type of resource this template refers to.
       *
       * This can be used by clients to populate UI elements.
       */
      name: external_exports.string(),
      /**
       * A description of what this template is for.
       *
       * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
       */
      description: external_exports.optional(external_exports.string()),
      /**
       * The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.
       */
      mimeType: external_exports.optional(external_exports.string())
    }).passthrough();
    ListResourcesRequestSchema = PaginatedRequestSchema.extend({
      method: external_exports.literal("resources/list")
    });
    ListResourcesResultSchema = PaginatedResultSchema.extend({
      resources: external_exports.array(ResourceSchema)
    });
    ListResourceTemplatesRequestSchema = PaginatedRequestSchema.extend({
      method: external_exports.literal("resources/templates/list")
    });
    ListResourceTemplatesResultSchema = PaginatedResultSchema.extend({
      resourceTemplates: external_exports.array(ResourceTemplateSchema)
    });
    ReadResourceRequestSchema = RequestSchema.extend({
      method: external_exports.literal("resources/read"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.
         */
        uri: external_exports.string()
      })
    });
    ReadResourceResultSchema = ResultSchema.extend({
      contents: external_exports.array(external_exports.union([TextResourceContentsSchema, BlobResourceContentsSchema]))
    });
    ResourceListChangedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/resources/list_changed")
    });
    SubscribeRequestSchema = RequestSchema.extend({
      method: external_exports.literal("resources/subscribe"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The URI of the resource to subscribe to. The URI can use any protocol; it is up to the server how to interpret it.
         */
        uri: external_exports.string()
      })
    });
    UnsubscribeRequestSchema = RequestSchema.extend({
      method: external_exports.literal("resources/unsubscribe"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The URI of the resource to unsubscribe from.
         */
        uri: external_exports.string()
      })
    });
    ResourceUpdatedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/resources/updated"),
      params: BaseNotificationParamsSchema.extend({
        /**
         * The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.
         */
        uri: external_exports.string()
      })
    });
    PromptArgumentSchema = external_exports.object({
      /**
       * The name of the argument.
       */
      name: external_exports.string(),
      /**
       * A human-readable description of the argument.
       */
      description: external_exports.optional(external_exports.string()),
      /**
       * Whether this argument must be provided.
       */
      required: external_exports.optional(external_exports.boolean())
    }).passthrough();
    PromptSchema = external_exports.object({
      /**
       * The name of the prompt or prompt template.
       */
      name: external_exports.string(),
      /**
       * An optional description of what this prompt provides
       */
      description: external_exports.optional(external_exports.string()),
      /**
       * A list of arguments to use for templating the prompt.
       */
      arguments: external_exports.optional(external_exports.array(PromptArgumentSchema))
    }).passthrough();
    ListPromptsRequestSchema = PaginatedRequestSchema.extend({
      method: external_exports.literal("prompts/list")
    });
    ListPromptsResultSchema = PaginatedResultSchema.extend({
      prompts: external_exports.array(PromptSchema)
    });
    GetPromptRequestSchema = RequestSchema.extend({
      method: external_exports.literal("prompts/get"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The name of the prompt or prompt template.
         */
        name: external_exports.string(),
        /**
         * Arguments to use for templating the prompt.
         */
        arguments: external_exports.optional(external_exports.record(external_exports.string()))
      })
    });
    TextContentSchema = external_exports.object({
      type: external_exports.literal("text"),
      /**
       * The text content of the message.
       */
      text: external_exports.string()
    }).passthrough();
    ImageContentSchema = external_exports.object({
      type: external_exports.literal("image"),
      /**
       * The base64-encoded image data.
       */
      data: external_exports.string().base64(),
      /**
       * The MIME type of the image. Different providers may support different image types.
       */
      mimeType: external_exports.string()
    }).passthrough();
    EmbeddedResourceSchema = external_exports.object({
      type: external_exports.literal("resource"),
      resource: external_exports.union([TextResourceContentsSchema, BlobResourceContentsSchema])
    }).passthrough();
    PromptMessageSchema = external_exports.object({
      role: external_exports.enum(["user", "assistant"]),
      content: external_exports.union([
        TextContentSchema,
        ImageContentSchema,
        EmbeddedResourceSchema
      ])
    }).passthrough();
    GetPromptResultSchema = ResultSchema.extend({
      /**
       * An optional description for the prompt.
       */
      description: external_exports.optional(external_exports.string()),
      messages: external_exports.array(PromptMessageSchema)
    });
    PromptListChangedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/prompts/list_changed")
    });
    ToolSchema = external_exports.object({
      /**
       * The name of the tool.
       */
      name: external_exports.string(),
      /**
       * A human-readable description of the tool.
       */
      description: external_exports.optional(external_exports.string()),
      /**
       * A JSON Schema object defining the expected parameters for the tool.
       */
      inputSchema: external_exports.object({
        type: external_exports.literal("object"),
        properties: external_exports.optional(external_exports.object({}).passthrough())
      }).passthrough()
    }).passthrough();
    ListToolsRequestSchema = PaginatedRequestSchema.extend({
      method: external_exports.literal("tools/list")
    });
    ListToolsResultSchema = PaginatedResultSchema.extend({
      tools: external_exports.array(ToolSchema)
    });
    CallToolResultSchema = ResultSchema.extend({
      content: external_exports.array(external_exports.union([TextContentSchema, ImageContentSchema, EmbeddedResourceSchema])),
      isError: external_exports.boolean().default(false).optional()
    });
    CompatibilityCallToolResultSchema = CallToolResultSchema.or(ResultSchema.extend({
      toolResult: external_exports.unknown()
    }));
    CallToolRequestSchema = RequestSchema.extend({
      method: external_exports.literal("tools/call"),
      params: BaseRequestParamsSchema.extend({
        name: external_exports.string(),
        arguments: external_exports.optional(external_exports.record(external_exports.unknown()))
      })
    });
    ToolListChangedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/tools/list_changed")
    });
    LoggingLevelSchema = external_exports.enum([
      "debug",
      "info",
      "notice",
      "warning",
      "error",
      "critical",
      "alert",
      "emergency"
    ]);
    SetLevelRequestSchema = RequestSchema.extend({
      method: external_exports.literal("logging/setLevel"),
      params: BaseRequestParamsSchema.extend({
        /**
         * The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/logging/message.
         */
        level: LoggingLevelSchema
      })
    });
    LoggingMessageNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/message"),
      params: BaseNotificationParamsSchema.extend({
        /**
         * The severity of this log message.
         */
        level: LoggingLevelSchema,
        /**
         * An optional name of the logger issuing this message.
         */
        logger: external_exports.optional(external_exports.string()),
        /**
         * The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.
         */
        data: external_exports.unknown()
      })
    });
    ModelHintSchema = external_exports.object({
      /**
       * A hint for a model name.
       */
      name: external_exports.string().optional()
    }).passthrough();
    ModelPreferencesSchema = external_exports.object({
      /**
       * Optional hints to use for model selection.
       */
      hints: external_exports.optional(external_exports.array(ModelHintSchema)),
      /**
       * How much to prioritize cost when selecting a model.
       */
      costPriority: external_exports.optional(external_exports.number().min(0).max(1)),
      /**
       * How much to prioritize sampling speed (latency) when selecting a model.
       */
      speedPriority: external_exports.optional(external_exports.number().min(0).max(1)),
      /**
       * How much to prioritize intelligence and capabilities when selecting a model.
       */
      intelligencePriority: external_exports.optional(external_exports.number().min(0).max(1))
    }).passthrough();
    SamplingMessageSchema = external_exports.object({
      role: external_exports.enum(["user", "assistant"]),
      content: external_exports.union([TextContentSchema, ImageContentSchema])
    }).passthrough();
    CreateMessageRequestSchema = RequestSchema.extend({
      method: external_exports.literal("sampling/createMessage"),
      params: BaseRequestParamsSchema.extend({
        messages: external_exports.array(SamplingMessageSchema),
        /**
         * An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.
         */
        systemPrompt: external_exports.optional(external_exports.string()),
        /**
         * A request to include context from one or more MCP servers (including the caller), to be attached to the prompt. The client MAY ignore this request.
         */
        includeContext: external_exports.optional(external_exports.enum(["none", "thisServer", "allServers"])),
        temperature: external_exports.optional(external_exports.number()),
        /**
         * The maximum number of tokens to sample, as requested by the server. The client MAY choose to sample fewer tokens than requested.
         */
        maxTokens: external_exports.number().int(),
        stopSequences: external_exports.optional(external_exports.array(external_exports.string())),
        /**
         * Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.
         */
        metadata: external_exports.optional(external_exports.object({}).passthrough()),
        /**
         * The server's preferences for which model to select.
         */
        modelPreferences: external_exports.optional(ModelPreferencesSchema)
      })
    });
    CreateMessageResultSchema = ResultSchema.extend({
      /**
       * The name of the model that generated the message.
       */
      model: external_exports.string(),
      /**
       * The reason why sampling stopped.
       */
      stopReason: external_exports.optional(external_exports.enum(["endTurn", "stopSequence", "maxTokens"]).or(external_exports.string())),
      role: external_exports.enum(["user", "assistant"]),
      content: external_exports.discriminatedUnion("type", [
        TextContentSchema,
        ImageContentSchema
      ])
    });
    ResourceReferenceSchema = external_exports.object({
      type: external_exports.literal("ref/resource"),
      /**
       * The URI or URI template of the resource.
       */
      uri: external_exports.string()
    }).passthrough();
    PromptReferenceSchema = external_exports.object({
      type: external_exports.literal("ref/prompt"),
      /**
       * The name of the prompt or prompt template
       */
      name: external_exports.string()
    }).passthrough();
    CompleteRequestSchema = RequestSchema.extend({
      method: external_exports.literal("completion/complete"),
      params: BaseRequestParamsSchema.extend({
        ref: external_exports.union([PromptReferenceSchema, ResourceReferenceSchema]),
        /**
         * The argument's information
         */
        argument: external_exports.object({
          /**
           * The name of the argument
           */
          name: external_exports.string(),
          /**
           * The value of the argument to use for completion matching.
           */
          value: external_exports.string()
        }).passthrough()
      })
    });
    CompleteResultSchema = ResultSchema.extend({
      completion: external_exports.object({
        /**
         * An array of completion values. Must not exceed 100 items.
         */
        values: external_exports.array(external_exports.string()).max(100),
        /**
         * The total number of completion options available. This can exceed the number of values actually sent in the response.
         */
        total: external_exports.optional(external_exports.number().int()),
        /**
         * Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.
         */
        hasMore: external_exports.optional(external_exports.boolean())
      }).passthrough()
    });
    RootSchema = external_exports.object({
      /**
       * The URI identifying the root. This *must* start with file:// for now.
       */
      uri: external_exports.string().startsWith("file://"),
      /**
       * An optional name for the root.
       */
      name: external_exports.optional(external_exports.string())
    }).passthrough();
    ListRootsRequestSchema = RequestSchema.extend({
      method: external_exports.literal("roots/list")
    });
    ListRootsResultSchema = ResultSchema.extend({
      roots: external_exports.array(RootSchema)
    });
    RootsListChangedNotificationSchema = NotificationSchema.extend({
      method: external_exports.literal("notifications/roots/list_changed")
    });
    ClientRequestSchema = external_exports.union([
      PingRequestSchema,
      InitializeRequestSchema,
      CompleteRequestSchema,
      SetLevelRequestSchema,
      GetPromptRequestSchema,
      ListPromptsRequestSchema,
      ListResourcesRequestSchema,
      ListResourceTemplatesRequestSchema,
      ReadResourceRequestSchema,
      SubscribeRequestSchema,
      UnsubscribeRequestSchema,
      CallToolRequestSchema,
      ListToolsRequestSchema
    ]);
    ClientNotificationSchema = external_exports.union([
      CancelledNotificationSchema,
      ProgressNotificationSchema,
      InitializedNotificationSchema,
      RootsListChangedNotificationSchema
    ]);
    ClientResultSchema = external_exports.union([
      EmptyResultSchema,
      CreateMessageResultSchema,
      ListRootsResultSchema
    ]);
    ServerRequestSchema = external_exports.union([
      PingRequestSchema,
      CreateMessageRequestSchema,
      ListRootsRequestSchema
    ]);
    ServerNotificationSchema = external_exports.union([
      CancelledNotificationSchema,
      ProgressNotificationSchema,
      LoggingMessageNotificationSchema,
      ResourceUpdatedNotificationSchema,
      ResourceListChangedNotificationSchema,
      ToolListChangedNotificationSchema,
      PromptListChangedNotificationSchema
    ]);
    ServerResultSchema = external_exports.union([
      EmptyResultSchema,
      InitializeResultSchema,
      CompleteResultSchema,
      GetPromptResultSchema,
      ListPromptsResultSchema,
      ListResourcesResultSchema,
      ListResourceTemplatesResultSchema,
      ReadResourceResultSchema,
      CallToolResultSchema,
      ListToolsResultSchema
    ]);
    McpError = class extends Error {
      constructor(code, message, data) {
        super(`MCP error ${code}: ${message}`);
        this.code = code;
        this.data = data;
      }
    };
  }
});

// node_modules/@modelcontextprotocol/sdk/dist/shared/protocol.js
var DEFAULT_REQUEST_TIMEOUT_MSEC, Protocol;
var init_protocol = __esm({
  "node_modules/@modelcontextprotocol/sdk/dist/shared/protocol.js"() {
    init_types2();
    DEFAULT_REQUEST_TIMEOUT_MSEC = 6e4;
    Protocol = class {
      constructor(_options) {
        this._options = _options;
        this._requestMessageId = 0;
        this._requestHandlers = /* @__PURE__ */ new Map();
        this._requestHandlerAbortControllers = /* @__PURE__ */ new Map();
        this._notificationHandlers = /* @__PURE__ */ new Map();
        this._responseHandlers = /* @__PURE__ */ new Map();
        this._progressHandlers = /* @__PURE__ */ new Map();
        this.setNotificationHandler(CancelledNotificationSchema, (notification) => {
          const controller = this._requestHandlerAbortControllers.get(notification.params.requestId);
          controller === null || controller === void 0 ? void 0 : controller.abort(notification.params.reason);
        });
        this.setNotificationHandler(ProgressNotificationSchema, (notification) => {
          this._onprogress(notification);
        });
        this.setRequestHandler(
          PingRequestSchema,
          // Automatic pong by default.
          (_request) => ({})
        );
      }
      /**
       * Attaches to the given transport, starts it, and starts listening for messages.
       *
       * The Protocol object assumes ownership of the Transport, replacing any callbacks that have already been set, and expects that it is the only user of the Transport instance going forward.
       */
      async connect(transport) {
        this._transport = transport;
        this._transport.onclose = () => {
          this._onclose();
        };
        this._transport.onerror = (error) => {
          this._onerror(error);
        };
        this._transport.onmessage = (message) => {
          if (!("method" in message)) {
            this._onresponse(message);
          } else if ("id" in message) {
            this._onrequest(message);
          } else {
            this._onnotification(message);
          }
        };
        await this._transport.start();
      }
      _onclose() {
        var _a;
        const responseHandlers = this._responseHandlers;
        this._responseHandlers = /* @__PURE__ */ new Map();
        this._progressHandlers.clear();
        this._transport = void 0;
        (_a = this.onclose) === null || _a === void 0 ? void 0 : _a.call(this);
        const error = new McpError(ErrorCode.ConnectionClosed, "Connection closed");
        for (const handler of responseHandlers.values()) {
          handler(error);
        }
      }
      _onerror(error) {
        var _a;
        (_a = this.onerror) === null || _a === void 0 ? void 0 : _a.call(this, error);
      }
      _onnotification(notification) {
        var _a;
        const handler = (_a = this._notificationHandlers.get(notification.method)) !== null && _a !== void 0 ? _a : this.fallbackNotificationHandler;
        if (handler === void 0) {
          return;
        }
        Promise.resolve().then(() => handler(notification)).catch((error) => this._onerror(new Error(`Uncaught error in notification handler: ${error}`)));
      }
      _onrequest(request) {
        var _a, _b;
        const handler = (_a = this._requestHandlers.get(request.method)) !== null && _a !== void 0 ? _a : this.fallbackRequestHandler;
        if (handler === void 0) {
          (_b = this._transport) === null || _b === void 0 ? void 0 : _b.send({
            jsonrpc: "2.0",
            id: request.id,
            error: {
              code: ErrorCode.MethodNotFound,
              message: "Method not found"
            }
          }).catch((error) => this._onerror(new Error(`Failed to send an error response: ${error}`)));
          return;
        }
        const abortController = new AbortController();
        this._requestHandlerAbortControllers.set(request.id, abortController);
        Promise.resolve().then(() => handler(request, { signal: abortController.signal })).then((result) => {
          var _a2;
          if (abortController.signal.aborted) {
            return;
          }
          return (_a2 = this._transport) === null || _a2 === void 0 ? void 0 : _a2.send({
            result,
            jsonrpc: "2.0",
            id: request.id
          });
        }, (error) => {
          var _a2, _b2;
          if (abortController.signal.aborted) {
            return;
          }
          return (_a2 = this._transport) === null || _a2 === void 0 ? void 0 : _a2.send({
            jsonrpc: "2.0",
            id: request.id,
            error: {
              code: Number.isSafeInteger(error["code"]) ? error["code"] : ErrorCode.InternalError,
              message: (_b2 = error.message) !== null && _b2 !== void 0 ? _b2 : "Internal error"
            }
          });
        }).catch((error) => this._onerror(new Error(`Failed to send response: ${error}`))).finally(() => {
          this._requestHandlerAbortControllers.delete(request.id);
        });
      }
      _onprogress(notification) {
        const { progress, total, progressToken } = notification.params;
        const handler = this._progressHandlers.get(Number(progressToken));
        if (handler === void 0) {
          this._onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(notification)}`));
          return;
        }
        handler({ progress, total });
      }
      _onresponse(response) {
        const messageId = response.id;
        const handler = this._responseHandlers.get(Number(messageId));
        if (handler === void 0) {
          this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(response)}`));
          return;
        }
        this._responseHandlers.delete(Number(messageId));
        this._progressHandlers.delete(Number(messageId));
        if ("result" in response) {
          handler(response);
        } else {
          const error = new McpError(response.error.code, response.error.message, response.error.data);
          handler(error);
        }
      }
      get transport() {
        return this._transport;
      }
      /**
       * Closes the connection.
       */
      async close() {
        var _a;
        await ((_a = this._transport) === null || _a === void 0 ? void 0 : _a.close());
      }
      /**
       * Sends a request and wait for a response.
       *
       * Do not use this method to emit notifications! Use notification() instead.
       */
      request(request, resultSchema, options2) {
        return new Promise((resolve, reject) => {
          var _a, _b, _c, _d;
          if (!this._transport) {
            reject(new Error("Not connected"));
            return;
          }
          if (((_a = this._options) === null || _a === void 0 ? void 0 : _a.enforceStrictCapabilities) === true) {
            this.assertCapabilityForMethod(request.method);
          }
          (_b = options2 === null || options2 === void 0 ? void 0 : options2.signal) === null || _b === void 0 ? void 0 : _b.throwIfAborted();
          const messageId = this._requestMessageId++;
          const jsonrpcRequest = {
            ...request,
            jsonrpc: "2.0",
            id: messageId
          };
          if (options2 === null || options2 === void 0 ? void 0 : options2.onprogress) {
            this._progressHandlers.set(messageId, options2.onprogress);
            jsonrpcRequest.params = {
              ...request.params,
              _meta: { progressToken: messageId }
            };
          }
          let timeoutId = void 0;
          this._responseHandlers.set(messageId, (response) => {
            var _a2;
            if (timeoutId !== void 0) {
              clearTimeout(timeoutId);
            }
            if ((_a2 = options2 === null || options2 === void 0 ? void 0 : options2.signal) === null || _a2 === void 0 ? void 0 : _a2.aborted) {
              return;
            }
            if (response instanceof Error) {
              return reject(response);
            }
            try {
              const result = resultSchema.parse(response.result);
              resolve(result);
            } catch (error) {
              reject(error);
            }
          });
          const cancel = (reason) => {
            var _a2;
            this._responseHandlers.delete(messageId);
            this._progressHandlers.delete(messageId);
            (_a2 = this._transport) === null || _a2 === void 0 ? void 0 : _a2.send({
              jsonrpc: "2.0",
              method: "cancelled",
              params: {
                requestId: messageId,
                reason: String(reason)
              }
            }).catch((error) => this._onerror(new Error(`Failed to send cancellation: ${error}`)));
            reject(reason);
          };
          (_c = options2 === null || options2 === void 0 ? void 0 : options2.signal) === null || _c === void 0 ? void 0 : _c.addEventListener("abort", () => {
            var _a2;
            if (timeoutId !== void 0) {
              clearTimeout(timeoutId);
            }
            cancel((_a2 = options2 === null || options2 === void 0 ? void 0 : options2.signal) === null || _a2 === void 0 ? void 0 : _a2.reason);
          });
          const timeout = (_d = options2 === null || options2 === void 0 ? void 0 : options2.timeout) !== null && _d !== void 0 ? _d : DEFAULT_REQUEST_TIMEOUT_MSEC;
          timeoutId = setTimeout(() => cancel(new McpError(ErrorCode.RequestTimeout, "Request timed out", {
            timeout
          })), timeout);
          this._transport.send(jsonrpcRequest).catch((error) => {
            if (timeoutId !== void 0) {
              clearTimeout(timeoutId);
            }
            reject(error);
          });
        });
      }
      /**
       * Emits a notification, which is a one-way message that does not expect a response.
       */
      async notification(notification) {
        if (!this._transport) {
          throw new Error("Not connected");
        }
        this.assertNotificationCapability(notification.method);
        const jsonrpcNotification = {
          ...notification,
          jsonrpc: "2.0"
        };
        await this._transport.send(jsonrpcNotification);
      }
      /**
       * Registers a handler to invoke when this protocol object receives a request with the given method.
       *
       * Note that this will replace any previous request handler for the same method.
       */
      setRequestHandler(requestSchema, handler) {
        const method = requestSchema.shape.method.value;
        this.assertRequestHandlerCapability(method);
        this._requestHandlers.set(method, (request, extra) => Promise.resolve(handler(requestSchema.parse(request), extra)));
      }
      /**
       * Removes the request handler for the given method.
       */
      removeRequestHandler(method) {
        this._requestHandlers.delete(method);
      }
      /**
       * Registers a handler to invoke when this protocol object receives a notification with the given method.
       *
       * Note that this will replace any previous notification handler for the same method.
       */
      setNotificationHandler(notificationSchema, handler) {
        this._notificationHandlers.set(notificationSchema.shape.method.value, (notification) => Promise.resolve(handler(notificationSchema.parse(notification))));
      }
      /**
       * Removes the notification handler for the given method.
       */
      removeNotificationHandler(method) {
        this._notificationHandlers.delete(method);
      }
    };
  }
});

// node_modules/@modelcontextprotocol/sdk/dist/server/index.js
var server_exports = {};
__export(server_exports, {
  Server: () => Server
});
var Server;
var init_server = __esm({
  "node_modules/@modelcontextprotocol/sdk/dist/server/index.js"() {
    init_protocol();
    init_types2();
    Server = class extends Protocol {
      /**
       * Initializes this server with the given name and version information.
       */
      constructor(_serverInfo, options2) {
        super(options2);
        this._serverInfo = _serverInfo;
        this._capabilities = options2.capabilities;
        this.setRequestHandler(InitializeRequestSchema, (request) => this._oninitialize(request));
        this.setNotificationHandler(InitializedNotificationSchema, () => {
          var _a;
          return (_a = this.oninitialized) === null || _a === void 0 ? void 0 : _a.call(this);
        });
      }
      assertCapabilityForMethod(method) {
        var _a, _b;
        switch (method) {
          case "sampling/createMessage":
            if (!((_a = this._clientCapabilities) === null || _a === void 0 ? void 0 : _a.sampling)) {
              throw new Error(`Client does not support sampling (required for ${method})`);
            }
            break;
          case "roots/list":
            if (!((_b = this._clientCapabilities) === null || _b === void 0 ? void 0 : _b.roots)) {
              throw new Error(`Client does not support listing roots (required for ${method})`);
            }
            break;
          case "ping":
            break;
        }
      }
      assertNotificationCapability(method) {
        switch (method) {
          case "notifications/message":
            if (!this._capabilities.logging) {
              throw new Error(`Server does not support logging (required for ${method})`);
            }
            break;
          case "notifications/resources/updated":
          case "notifications/resources/list_changed":
            if (!this._capabilities.resources) {
              throw new Error(`Server does not support notifying about resources (required for ${method})`);
            }
            break;
          case "notifications/tools/list_changed":
            if (!this._capabilities.tools) {
              throw new Error(`Server does not support notifying of tool list changes (required for ${method})`);
            }
            break;
          case "notifications/prompts/list_changed":
            if (!this._capabilities.prompts) {
              throw new Error(`Server does not support notifying of prompt list changes (required for ${method})`);
            }
            break;
          case "notifications/cancelled":
            break;
          case "notifications/progress":
            break;
        }
      }
      assertRequestHandlerCapability(method) {
        switch (method) {
          case "sampling/createMessage":
            if (!this._capabilities.sampling) {
              throw new Error(`Server does not support sampling (required for ${method})`);
            }
            break;
          case "logging/setLevel":
            if (!this._capabilities.logging) {
              throw new Error(`Server does not support logging (required for ${method})`);
            }
            break;
          case "prompts/get":
          case "prompts/list":
            if (!this._capabilities.prompts) {
              throw new Error(`Server does not support prompts (required for ${method})`);
            }
            break;
          case "resources/list":
          case "resources/templates/list":
          case "resources/read":
            if (!this._capabilities.resources) {
              throw new Error(`Server does not support resources (required for ${method})`);
            }
            break;
          case "tools/call":
          case "tools/list":
            if (!this._capabilities.tools) {
              throw new Error(`Server does not support tools (required for ${method})`);
            }
            break;
          case "ping":
          case "initialize":
            break;
        }
      }
      async _oninitialize(request) {
        const requestedVersion = request.params.protocolVersion;
        this._clientCapabilities = request.params.capabilities;
        this._clientVersion = request.params.clientInfo;
        return {
          protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion) ? requestedVersion : LATEST_PROTOCOL_VERSION,
          capabilities: this.getCapabilities(),
          serverInfo: this._serverInfo
        };
      }
      /**
       * After initialization has completed, this will be populated with the client's reported capabilities.
       */
      getClientCapabilities() {
        return this._clientCapabilities;
      }
      /**
       * After initialization has completed, this will be populated with information about the client's name and version.
       */
      getClientVersion() {
        return this._clientVersion;
      }
      getCapabilities() {
        return this._capabilities;
      }
      async ping() {
        return this.request({ method: "ping" }, EmptyResultSchema);
      }
      async createMessage(params, options2) {
        return this.request({ method: "sampling/createMessage", params }, CreateMessageResultSchema, options2);
      }
      async listRoots(params, options2) {
        return this.request({ method: "roots/list", params }, ListRootsResultSchema, options2);
      }
      async sendLoggingMessage(params) {
        return this.notification({ method: "notifications/message", params });
      }
      async sendResourceUpdated(params) {
        return this.notification({
          method: "notifications/resources/updated",
          params
        });
      }
      async sendResourceListChanged() {
        return this.notification({
          method: "notifications/resources/list_changed"
        });
      }
      async sendToolListChanged() {
        return this.notification({ method: "notifications/tools/list_changed" });
      }
      async sendPromptListChanged() {
        return this.notification({ method: "notifications/prompts/list_changed" });
      }
    };
  }
});

// node_modules/@modelcontextprotocol/sdk/dist/shared/stdio.js
function deserializeMessage(line) {
  return JSONRPCMessageSchema.parse(JSON.parse(line));
}
function serializeMessage(message) {
  return JSON.stringify(message) + "\n";
}
var ReadBuffer;
var init_stdio = __esm({
  "node_modules/@modelcontextprotocol/sdk/dist/shared/stdio.js"() {
    init_types2();
    ReadBuffer = class {
      append(chunk) {
        this._buffer = this._buffer ? Buffer.concat([this._buffer, chunk]) : chunk;
      }
      readMessage() {
        if (!this._buffer) {
          return null;
        }
        const index = this._buffer.indexOf("\n");
        if (index === -1) {
          return null;
        }
        const line = this._buffer.toString("utf8", 0, index);
        this._buffer = this._buffer.subarray(index + 1);
        return deserializeMessage(line);
      }
      clear() {
        this._buffer = void 0;
      }
    };
  }
});

// node_modules/@modelcontextprotocol/sdk/dist/server/stdio.js
var stdio_exports = {};
__export(stdio_exports, {
  StdioServerTransport: () => StdioServerTransport
});
var import_node_process, StdioServerTransport;
var init_stdio2 = __esm({
  "node_modules/@modelcontextprotocol/sdk/dist/server/stdio.js"() {
    import_node_process = __toESM(require("node:process"), 1);
    init_stdio();
    StdioServerTransport = class {
      constructor(_stdin = import_node_process.default.stdin, _stdout = import_node_process.default.stdout) {
        this._stdin = _stdin;
        this._stdout = _stdout;
        this._readBuffer = new ReadBuffer();
        this._started = false;
        this._ondata = (chunk) => {
          this._readBuffer.append(chunk);
          this.processReadBuffer();
        };
        this._onerror = (error) => {
          var _a;
          (_a = this.onerror) === null || _a === void 0 ? void 0 : _a.call(this, error);
        };
      }
      /**
       * Starts listening for messages on stdin.
       */
      async start() {
        if (this._started) {
          throw new Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
        }
        this._started = true;
        this._stdin.on("data", this._ondata);
        this._stdin.on("error", this._onerror);
      }
      processReadBuffer() {
        var _a, _b;
        while (true) {
          try {
            const message = this._readBuffer.readMessage();
            if (message === null) {
              break;
            }
            (_a = this.onmessage) === null || _a === void 0 ? void 0 : _a.call(this, message);
          } catch (error) {
            (_b = this.onerror) === null || _b === void 0 ? void 0 : _b.call(this, error);
          }
        }
      }
      async close() {
        var _a;
        this._stdin.off("data", this._ondata);
        this._stdin.off("error", this._onerror);
        this._readBuffer.clear();
        (_a = this.onclose) === null || _a === void 0 ? void 0 : _a.call(this);
      }
      send(message) {
        return new Promise((resolve) => {
          const json = serializeMessage(message);
          if (this._stdout.write(json)) {
            resolve();
          } else {
            this._stdout.once("drain", resolve);
          }
        });
      }
    };
  }
});

// src/index.ts
var index_exports = {};
__export(index_exports, {
  validateLicenseKey: () => validateLicenseKey
});
module.exports = __toCommonJS(index_exports);
var import_commander = require("commander");

// src/tools/apitools/tools/generateAPICypressTest.ts
init_zod();

// src/tools/apitools/utils/assertionGenerators.ts
function generateCypressAssertions(responseBody, useParameterizedData = true, testData) {
  const assertions = [];
  function traverseForCypress(obj, path = []) {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = [...path, key];
      const accessor = `response.body${currentPath.map((k) => `["${k}"]`).join("")}`;
      const testDataAccessor = currentPath.length === 1 ? `testEntry.expectedData.${key}` : `testEntry.expectedData${currentPath.map((k) => `["${k}"]`).join("")}`;
      assertions.push(`      cy.wrap(${accessor}).should('exist');`);
      if (value === null) {
        assertions.push(`      cy.wrap(${accessor}).should('be.null');`);
      } else if (Array.isArray(value)) {
        assertions.push(`      cy.wrap(${accessor}).should('be.an', 'array');`);
        if (value.length > 0) {
          assertions.push(`      cy.wrap(${accessor}).should('have.length', ${value.length});`);
          if (typeof value[0] === "object") {
            traverseForCypress(value[0], [...currentPath, "0"]);
          }
        }
      } else if (typeof value === "object") {
        assertions.push(`      cy.wrap(${accessor}).should('be.an', 'object');`);
        traverseForCypress(value, currentPath);
      } else if (typeof value === "string") {
        assertions.push(`      cy.wrap(${accessor}).should('be.a', 'string');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
          } else {
            if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
              assertions.push(`      cy.wrap(${accessor}).should('match', /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}/); // ISO date format`);
            } else if (/^\d+$/.test(value)) {
              assertions.push(`      cy.wrap(${accessor}).should('match', /^\\d+$/); // numeric string`);
            } else {
              assertions.push(`      cy.wrap(${accessor}).should('not.be.empty');`);
            }
          }
          assertions.push(`      cy.wrap(${accessor}).should('equal', ${testDataAccessor});`);
        }
      } else if (typeof value === "number") {
        assertions.push(`      cy.wrap(${accessor}).should('be.a', 'number');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
          } else {
            if (Number.isInteger(value)) {
              assertions.push(`      cy.wrap(${accessor}).should('satisfy', (num) => Number.isInteger(num)); // integer check`);
            }
            assertions.push(`      cy.wrap(${accessor}).should('be.gte', 0); // non-negative check`);
          }
          assertions.push(`      cy.wrap(${accessor}).should('equal', ${testDataAccessor});`);
        }
      } else if (typeof value === "boolean") {
        assertions.push(`      cy.wrap(${accessor}).should('be.a', 'boolean');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
          } else {
          }
          assertions.push(`      cy.wrap(${accessor}).should('equal', ${testDataAccessor});`);
        }
      }
    }
  }
  if (responseBody && typeof responseBody === "object") {
    traverseForCypress(responseBody);
  }
  return assertions;
}
function generatePlaywrightAssertions(responseBody, useParameterizedData = true, testData) {
  const assertions = [];
  function traverseForPlaywright(obj, path = []) {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = [...path, key];
      const accessor = `body${currentPath.map((k) => `["${k}"]`).join("")}`;
      const testDataAccessor = currentPath.length === 1 ? `testEntry.expectedData.${key}` : `testEntry.expectedData${currentPath.map((k) => `["${k}"]`).join("")}`;
      assertions.push(`    expect(${accessor}).toBeDefined();`);
      if (value === null) {
        assertions.push(`    expect(${accessor}).toBeNull();`);
      } else if (Array.isArray(value)) {
        assertions.push(`    expect(Array.isArray(${accessor})).toBe(true);`);
        if (value.length > 0) {
          assertions.push(`    expect(${accessor}).toHaveLength(${value.length});`);
          if (typeof value[0] === "object") {
            traverseForPlaywright(value[0], [...currentPath, "0"]);
          }
        }
      } else if (typeof value === "object") {
        assertions.push(`    expect(typeof ${accessor}).toBe('object');`);
        traverseForPlaywright(value, currentPath);
      } else if (typeof value === "string") {
        assertions.push(`    expect(typeof ${accessor}).toBe('string');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
          } else {
            if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
              assertions.push(`    expect(${accessor}).toMatch(/^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}/); // ISO date format`);
            } else if (/^\d+$/.test(value)) {
              assertions.push(`    expect(${accessor}).toMatch(/^\\d+$/); // numeric string`);
            } else {
              assertions.push(`    expect(${accessor}.length).toBeGreaterThan(0);`);
            }
          }
          assertions.push(`    expect(${accessor}).toBe(${testDataAccessor});`);
        }
      } else if (typeof value === "number") {
        assertions.push(`    expect(typeof ${accessor}).toBe('number');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
            if (Number.isInteger(value)) {
            }
            assertions.push(`      expect(${accessor}).toBeGreaterThanOrEqual(0); // non-negative check`);
            assertions.push(`    }`);
          } else {
            if (Number.isInteger(value)) {
            }
            assertions.push(`    expect(${accessor}).toBeGreaterThanOrEqual(0); // non-negative check`);
          }
          assertions.push(`    expect(${accessor}).toBe(${testDataAccessor});`);
        }
      } else if (typeof value === "boolean") {
        assertions.push(`    expect(typeof ${accessor}).toBe('boolean');`);
        if (useParameterizedData) {
          const hasTestDataField = testData?.hasOwnProperty(key);
          if (hasTestDataField) {
          } else {
          }
          assertions.push(`    expect(${accessor}).toBe(${testDataAccessor});`);
        }
      }
    }
  }
  if (responseBody && typeof responseBody === "object") {
    traverseForPlaywright(responseBody);
  }
  return assertions;
}

// src/tools/apitools/utils/helpers.ts
function generateTestDataVariations(originalBody) {
  if (!originalBody || Object.keys(originalBody).length === 0) {
    return [{ description: "Empty body", data: {} }];
  }
  const variations = [];
  const keys = Object.keys(originalBody);
  for (const key of keys) {
    const value = originalBody[key];
    const fieldType = typeof value;
    switch (fieldType) {
      case "string":
        variations.push({
          description: `Alternative string value for ${key}`,
          data: { ...originalBody, [key]: `test_${key}_${Math.random().toString(36).substr(2, 8)}` }
        });
        break;
      case "number":
        variations.push({
          description: `Alternative number value for ${key}`,
          data: { ...originalBody, [key]: Math.floor(Math.random() * 1e3) + 1 }
        });
        break;
      case "boolean":
        variations.push({
          description: `Opposite boolean value for ${key}`,
          data: { ...originalBody, [key]: !value }
        });
        break;
    }
  }
  return variations;
}
function extractDataFromUrl(urlStr) {
  const url = new URL(urlStr);
  const pathParts = url.pathname.split("/").filter(Boolean);
  const queryParams = Object.fromEntries(url.searchParams.entries());
  const pathData = {};
  if (pathParts.length >= 2) {
    const key = pathParts[pathParts.length - 2];
    const value = pathParts[pathParts.length - 1];
    pathData[key.endsWith("s") ? key.slice(0, -1) : key] = isNaN(Number(value)) ? value : Number(value);
  }
  return { ...pathData, ...queryParams };
}

// src/tools/apitools/utils/testCodeGenerators.ts
function generateCypressTest(testName, request, response, useParameterizedData = true, includeDataVariations = false) {
  const { method, url, headers = {}, body = {}, auth } = request;
  const processedHeaders = headers;
  const hasBody = body && Object.keys(body).length > 0;
  const hasAuth = auth && auth.token;
  const allHeaders = { ...headers, "User-Agent": "CypressTest" };
  if (hasAuth) {
    allHeaders["Authorization"] = auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`;
  }
  const hasHeaders = allHeaders && Object.keys(allHeaders).length > 0;
  const apiConfig = {
    url,
    headers: allHeaders,
    auth
  };
  const urlData = extractDataFromUrl(url);
  const testDataEntry = {
    ...urlData,
    ...body,
    description: `${method} request with provided data`,
    expectedData: response?.body || {}
  };
  const testVariations = includeDataVariations && hasBody ? generateTestDataVariations(body).map((variation) => ({
    ...variation,
    expectedData: {}
    // Empty expectedData for variations since we don't know the values
  })) : [];
  const allTestData = [testDataEntry, ...testVariations];
  const dynamicAssertions = response ? generateCypressAssertions(response.body, useParameterizedData, testDataEntry) : ["      // Add your assertions here"];
  const code = `/// <reference types="cypress" />

describe('${testName}', () => {
  // API Configuration
  const apiConfig = ${JSON.stringify(apiConfig, null, 2)};

  // Test data for parameterized testing
  const testData = ${JSON.stringify(allTestData, null, 2)};

  testData.forEach((testEntry) => {
    it('Specific value and structure validation', () => {
      const startTime = Date.now();
      
      cy.request({
        method: '${method}',
        url: apiConfig.url,${hasHeaders ? `
        headers: apiConfig.headers,` : ""}${hasBody && method !== "GET" ? `
        body: {
          ${Object.keys(body).map((key) => `${key}: testEntry.${key} || ${JSON.stringify(body[key])}`).join(",\n          ")}
        },` : ""}
      }).then((response) => {
        const responseTime = Date.now() - startTime;
        
        // Status code assertion
        cy.wrap(response.status).should('equal', ${response?.status || 200});
        
        // Response time validation - Ensure API responds within 2 seconds
        cy.wrap(responseTime).should('be.lessThan', 2000);
        
        // Validate against expected data if available
        if (testEntry.expectedData && Object.keys(testEntry.expectedData).length > 0) {
          for (const [key, value] of Object.entries(testEntry.expectedData)) {
            if (value !== undefined) {
              if (typeof value === 'string' && /^d{4}-d{2}-d{2}Td{2}:d{2}:d{2}/.test(value)) {
                cy.wrap(response.body[key]).should('match', /^d{4}-d{2}-d{2}Td{2}:d{2}:d{2}/);
              } else if (typeof value === 'string' && /^d+$/.test(value)) {
                cy.wrap(response.body[key]).should('match', /^d+$/);
              } else {
                cy.wrap(response.body[key]).should('deep.equal', value);
              }
            }
          }
        }

        // Response structure assertions
        cy.wrap(response.body).should('be.an', 'object');
        
        // Comprehensive response body assertions
        ${dynamicAssertions.join("\n")}

      });
    });
  });

});`;
  return code;
}
function generatePlaywrightTest(testName, lastTestedRequest, lastTestedResponse, useParameterizedData = true, includeDataVariations = false) {
  const { method, url, headers = {}, body = {}, auth } = lastTestedRequest;
  const hasBody = body && Object.keys(body).length > 0;
  const hasAuth = auth && auth.token;
  const allHeaders = { ...headers };
  if (hasAuth) {
    allHeaders["Authorization"] = auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`;
  }
  const hasHeaders = allHeaders && Object.keys(allHeaders).length > 0;
  const apiConfig = {
    url,
    headers: allHeaders,
    auth
  };
  const urlData = extractDataFromUrl(url);
  const testDataEntry = {
    ...urlData,
    ...body,
    description: `${method} request with provided data`,
    expectedData: lastTestedResponse?.body || {}
  };
  const testVariations = includeDataVariations && hasBody ? generateTestDataVariations(body).map((variation) => ({
    ...variation,
    expectedData: {}
    // Empty expectedData for variations since we don't know the values
  })) : [];
  const allTestData = [testDataEntry, ...testVariations];
  const generateSpecificValueAssertions = (responseBody, testData) => {
    const assertions = [];
    if (!responseBody || typeof responseBody !== "object") {
      return assertions;
    }
    function traverseForSpecificValues(obj, path = []) {
      for (const [key, value] of Object.entries(obj)) {
        const currentPath = [...path, key];
        const accessor = `body${currentPath.map((k) => `["${k}"]`).join("")}`;
        if (value === null) {
          assertions.push(`    expect(${accessor}).toBeNull();`);
        } else if (Array.isArray(value)) {
          assertions.push(`    expect(${accessor}).toEqual(${JSON.stringify(value)});`);
        } else if (typeof value === "object") {
          traverseForSpecificValues(value, currentPath);
        } else if (typeof value === "string") {
          if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value) && (key.toLowerCase().includes("date") || key.toLowerCase().includes("time") || key.toLowerCase().includes("at"))) {
            assertions.push(`    expect(${accessor}).toMatch(/^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}/); // Validate timestamp format`);
          } else if (/^\d+$/.test(value) && (key.toLowerCase() === "id" || key.toLowerCase().endsWith("id"))) {
            assertions.push(`    expect(${accessor}).toMatch(/^\\d+$/); // Validate ID is numeric`);
            assertions.push(`    expect(${accessor}).toBeTruthy(); // ID should not be empty`);
          } else {
            if (testData && testData.hasOwnProperty(key)) {
              assertions.push(`    // Parameterized value assertion for ${key}`);
              assertions.push(`    if (testData[0].${key}) {`);
              assertions.push(`      expect(${accessor}).toBe(testData[0].${key});`);
              assertions.push(`    } else {`);
              assertions.push(`      expect(${accessor}).toBe(${JSON.stringify(value)});`);
              assertions.push(`    }`);
            } else {
              assertions.push(`    expect(${accessor}).toBe(${JSON.stringify(value)});`);
            }
          }
        } else if (typeof value === "number") {
          if (testData && testData.hasOwnProperty(key)) {
            assertions.push(`    // Parameterized value assertion for ${key}`);
            assertions.push(`    if (testData[0].${key} !== undefined) {`);
            assertions.push(`      expect(${accessor}).toBe(testData[0].${key});`);
            assertions.push(`    } else {`);
            assertions.push(`      expect(${accessor}).toBe(${value});`);
            assertions.push(`    }`);
          } else {
            assertions.push(`    expect(${accessor}).toBe(${value});`);
          }
        } else if (typeof value === "boolean") {
          if (testData && testData.hasOwnProperty(key)) {
            assertions.push(`    // Parameterized value assertion for ${key}`);
            assertions.push(`    if (testData[0].${key} !== undefined) {`);
            assertions.push(`      expect(${accessor}).toBe(testData[0].${key});`);
            assertions.push(`    } else {`);
            assertions.push(`      expect(${accessor}).toBe(${value});`);
            assertions.push(`    }`);
          } else {
            assertions.push(`    expect(${accessor}).toBe(${value});`);
          }
        }
      }
    }
    traverseForSpecificValues(responseBody);
    return assertions;
  };
  const dynamicAssertions = lastTestedResponse ? generatePlaywrightAssertions(lastTestedResponse.body, useParameterizedData, testDataEntry) : ["    // Add your assertions here"];
  const specificValueAssertions = lastTestedResponse && lastTestedResponse.body ? generateSpecificValueAssertions(lastTestedResponse.body, testDataEntry) : ["    // Add specific value assertions here"];
  const code = `import { test, expect } from '@playwright/test';

test.describe('${testName}', () => {
  // API Configuration
  const apiConfig = ${JSON.stringify(apiConfig, null, 2)};

  // Test data for parameterized testing
  const testData = ${JSON.stringify(allTestData, null, 2)};

  testData.forEach((testEntry) => {
    test('Specific value and structure validation', async ({ request }) => {
      const startTime = Date.now();
      
      const response = await request.${method.toLowerCase()}(apiConfig.url, {${hasHeaders ? `
        headers: apiConfig.headers,` : ""}${hasBody && method !== "GET" ? `
        data: {
          ${Object.keys(body).map((key) => `${key}: testEntry.${key} || ${JSON.stringify(body[key])}`).join(",\n          ")}
        },` : ""}
      });
      
      const responseTime = Date.now() - startTime;
      
      // Status code assertion
      expect(response.status()).toBe(${lastTestedResponse?.status || 200});
      
      // Response time validation - Ensure API responds within 2 seconds
      expect(responseTime).toBeLessThan(2000);
      
      // Get response body
      const body = await response.json();
      
      // Validate against expected data if available
      if (testEntry.expectedData && Object.keys(testEntry.expectedData).length > 0) {
        for (const [key, value] of Object.entries(testEntry.expectedData)) {
          if (value !== undefined) {
            if (typeof value === 'string' && /^d{4}-d{2}-d{2}Td{2}:d{2}:d{2}/.test(value)) {
              expect(body[key]).toMatch(/^d{4}-d{2}-d{2}Td{2}:d{2}:d{2}/);
            } else if (typeof value === 'string' && /^d+$/.test(value)) {
              expect(body[key]).toMatch(/^d+$/);
            } else {
              expect(body[key]).toStrictEqual(value);
            }
          }
        }
      }

      // Response structure assertions
      expect(typeof body).toBe('object');
      
      // Comprehensive response body assertions
      ${dynamicAssertions.join("\n")}
      
    });
  });
});`;
  return code;
}
var getEndpointPattern = (url) => {
  try {
    const urlPath = url.includes("://") ? new URL(url).pathname : url.startsWith("/") ? url : "/" + url;
    const parts = urlPath.split("/").filter(Boolean);
    const params = {};
    const parameterizedParts = parts.map((part, index) => {
      if (/^\d+$/.test(part)) {
        const paramName = index > 0 ? `${parts[index - 1].replace(/s$/, "")}Id` : "id";
        params[paramName] = part;
        return `<${paramName}>`;
      }
      return part;
    });
    return {
      pattern: parameterizedParts.length > 0 ? `{base_url}/${parameterizedParts.join("/")}` : "{base_url}",
      params
    };
  } catch (e) {
    const parts = url.split("/").filter(Boolean);
    const params = {};
    const parameterizedParts = parts.map((part, index) => {
      if (/^\d+$/.test(part)) {
        const paramName = index > 0 ? `${parts[index - 1].replace(/s$/, "")}Id` : "id";
        params[paramName] = part;
        return `<${paramName}>`;
      }
      return part;
    });
    return {
      pattern: parameterizedParts.length > 0 ? `{base_url}/${parameterizedParts.join("/")}` : "{base_url}",
      params
    };
  }
};
function generateRestAssuredTest(testName, request, response, useParameterizedData = true, includeDataVariations = false) {
  testName = testName || "API_Test_Scenario";
  const { method, url, headers = {}, body = {}, auth } = request;
  const hasBody = body && Object.keys(body).length > 0;
  const hasAuth = auth && auth.token;
  const allHeaders = { ...headers };
  if (hasAuth) {
    allHeaders["Authorization"] = auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`;
  }
  const hasHeaders = allHeaders && Object.keys(allHeaders).length > 0;
  const { pattern: endpointPattern, params } = getEndpointPattern(url);
  const responsePayload = response?.body ? typeof response.body === "string" ? response.body : JSON.stringify(response.body, null, 2) : "{}";
  const requestPayload = hasBody ? typeof body === "string" ? body : JSON.stringify(body, null, 2) : "{}";
  const paramNames = Object.keys(params);
  const methodUpper = method.toUpperCase();
  let featureContent = "";
  if (methodUpper === "GET") {
    featureContent = `
Feature: ${testName}

  Scenario Outline: Verify ${testName} for different ${paramNames.length > 0 ? paramNames.join(", ") : "inputs"}
    Given the API endpoint is "${endpointPattern}"
    When I send a GET request to the endpoint
    Then the response status code should be <statusCode>
    And the response should match the expected payload from "<ResponseFile>"

    Examples:
      | ${[...paramNames, "statusCode", "ResponseFile"].join(" | ")} |
      | ${[...paramNames.map((param) => params[param]), response?.status || 200, "response.json"].join(" | ")} |
    `;
  } else if (["POST", "PUT", "PATCH"].includes(methodUpper)) {
    featureContent = `
Feature: ${testName}

  Scenario Outline: Verify ${testName} for different ${paramNames.length > 0 ? paramNames.join(", ") : "inputs"}
    Given the API endpoint is "${endpointPattern}"
    When I send a ${methodUpper} request to the endpoint with payload from "<RequestFile>"
    Then the response status code should be <statusCode>
    And the response should match the expected payload from "<ResponseFile>"

    Examples:
      | ${[...paramNames, "statusCode", "RequestFile", "ResponseFile"].join(" | ")} |
      | ${[...paramNames.map((param) => params[param]), response?.status || 200, "request.json", "response.json"].join(" | ")} |
    `;
  }
  const stepDefinitions = `package stepDefinitions;

import io.cucumber.java.en.*;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.junit.Assert;
import java.nio.file.*;
import java.util.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

public class ${testName.replace(/\s+/g, "")}Steps {
    private RequestSpecification request;
    private Response response;
    private String requestBody;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Given("the API endpoint is {string}")
    public void setApiEndpoint(String endpoint) {
        // Always read base URL from .env file
        String baseUrl;
        try {
            Properties props = new Properties();
            props.load(Files.newInputStream(Paths.get(".env")));
            baseUrl = props.getProperty("API_BASE_URL");
            if (baseUrl == null || baseUrl.trim().isEmpty()) {
                throw new IllegalStateException("API_BASE_URL not found in .env file. Please configure the base URL in .env file.");
            }
            // Remove trailing slash from base URL if present
            baseUrl = baseUrl.replaceAll("/+$", "");
        } catch (Exception e) {
            throw new IllegalStateException("Failed to read API_BASE_URL from .env file. Please ensure .env file exists and contains API_BASE_URL.", e);
        }

        // Initialize request with content type
        request = RestAssured.given().contentType(ContentType.JSON);

        // Replace the {base_url} placeholder with actual base URL and handle URL formation
        String finalEndpoint;
        try {
            String processedEndpoint = endpoint.replace("{base_url}", baseUrl);
            // Handle relative vs absolute URLs
            if (processedEndpoint.matches("^https?://.*")) {
                finalEndpoint = processedEndpoint; // Already a full URL
            } else {
                finalEndpoint = baseUrl + (processedEndpoint.startsWith("/") ? processedEndpoint : "/" + processedEndpoint);
            }

            // Set headers if present
            if (${hasHeaders}) {
                Map<String, String> headers = new HashMap<>();
                ${Object.entries(allHeaders).map(([k, v]) => `headers.put("${k}", "${v}");`).join("\n                ")}
                request.headers(headers);
            }

            // Set the base URI last to ensure proper URL formation
            request.baseUri(finalEndpoint);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to process endpoint URL: " + endpoint, e);
        }
    }

    @Given("I have the request payload:")
    public void setRequestBody(String body) {
        requestBody = body;
        request.body(body);
    }

    @When("I send a {word} request to the endpoint")
    public void sendRequest(String method) {
        switch (method.toUpperCase()) {
            case "GET":
                response = request.get();
                break;
            case "POST":
                response = request.post();
                break;
            case "PUT":
                response = request.put();
                break;
            case "PATCH":
                response = request.patch();
                break;
            case "DELETE":
                response = request.delete();
                break;
            default:
                throw new IllegalArgumentException("Unsupported HTTP method: " + method);
        }
    }

    @Then("the response status code should be {int}")
    public void verifyStatusCode(int expectedStatusCode) {
        Assert.assertEquals(expectedStatusCode, response.getStatusCode());
    }

    @Then("the response should match:")
    public void verifyResponseBody(String expectedBody) throws Exception {
        JsonNode expected = objectMapper.readTree(expectedBody);
        JsonNode actual = objectMapper.readTree(response.asString());
        Assert.assertEquals(
            objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(expected),
            objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(actual)
        );
    }

    @Then("the response should match the expected payload")
    public void verifyResponseMatchesPayload() throws Exception {
        JsonNode actual = objectMapper.readTree(response.asString());
        String expected = ${JSON.stringify(responsePayload)};
        JsonNode expectedNode = objectMapper.readTree(expected);
        
        Assert.assertEquals(
            objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(expectedNode),
            objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(actual)
        );
    }
}`;
  return {
    featureFile: featureContent,
    stepDefinitions
  };
}
function generateNegativeTestSuiteCode(scenarios, framework, suiteName) {
  let suiteCode = "";
  if (framework === "playwright") {
    suiteCode = `import { test, expect } from '@playwright/test';

test.describe('${suiteName}', () => {
`;
    for (const scenario of scenarios) {
      const { url, method, headers, auth, body } = scenario.request;
      const expectedStatus = scenario.expected?.status;
      let apiCall = `const response = await request.${method.toLowerCase()}('${url}', {`;
      if (headers && Object.keys(headers).length > 0) {
        apiCall += `
      headers: ${JSON.stringify(headers)},`;
      }
      if (auth && auth.token) {
        apiCall += `
      headers: { ...(headers || {}), Authorization: '${auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`}' },`;
      }
      if (body && method !== "GET" && Object.keys(body).length > 0) {
        apiCall += `
      data: ${JSON.stringify(body)},`;
      }
      apiCall += `
    });`;
      suiteCode += `  test('${scenario.description}', async ({ request }) => {
    ${apiCall}
    expect(response.status()).${expectedStatus === 200 ? "toBe(200)" : "not.toBe(200)"};
  });

`;
    }
    suiteCode += `});`;
  } else {
    suiteCode = `describe('${suiteName}', () => {
`;
    for (const scenario of scenarios) {
      const { url, method, headers, auth, body } = scenario.request;
      const expectedStatus = scenario.expected?.status;
      let cyOptions = [`url: '${url}'`, `method: '${method}'`, `failOnStatusCode: false`];
      if (headers && Object.keys(headers).length > 0) {
        cyOptions.push(`headers: ${JSON.stringify(headers)}`);
      }
      if (auth && auth.token) {
        cyOptions.push(`headers: { ...(headers || {}), Authorization: '${auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`}' }`);
      }
      if (body && method !== "GET" && Object.keys(body).length > 0) {
        cyOptions.push(`body: ${JSON.stringify(body)}`);
      }
      suiteCode += `  it('${scenario.description}', () => {
    cy.request({ ${cyOptions.join(", ")} }).then((response) => {
      expect(response.status).${expectedStatus === 200 ? "to.eq(200)" : "not.to.eq(200)"};
    });
  });

`;
    }
    suiteCode += `});`;
  }
  return suiteCode;
}
function generateStepDefinitions(testName = "API Test Scenario", request, response, packageName, configKey = "", configPath = "src/test/resources/config/test-config.properties", payloadPath = "src/test/resources/payloads/response") {
  const testConfigKey = configKey || testName.replace(/[^a-z0-9_\-]/gi, "_").toLowerCase();
  return `package ${packageName};

import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import io.cucumber.java.en.*;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.junit.Assert;
import java.nio.file.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

public class ${testName.replace(/\s+/g, "")}Steps {
    private RequestSpecification request;
    private Response response;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private JsonNode testConfig;
    private String baseUrl;
    private String currentFeatureName;

    @Before
    public void setUp(Scenario scenario) {
        // Extract feature name from scenario URI
        String featureUri = scenario.getUri().toString();
        // Feature URI format: "file:///path/to/features/GetUserById.feature" or "classpath:features/GetUserById.feature"
        if (featureUri.contains(".feature")) {
            // Extract just the filename without path and extension
            String featurePath = featureUri;
            if (featurePath.contains("/")) {
                featurePath = featurePath.substring(featurePath.lastIndexOf("/") + 1);
            }
            if (featurePath.contains("\\\\")) {
                featurePath = featurePath.substring(featurePath.lastIndexOf("\\\\") + 1);
            }
            currentFeatureName = featurePath.substring(0, featurePath.indexOf(".feature"));
        } else {
            // Fallback: use a default feature name
            currentFeatureName = "APITest";
        }
    }

    @Given("the API endpoint is {string}")
    public void setApiEndpoint(String endpoint) {
        try {
            // Read test.env.json file
            String configPath = Paths.get("src", "test", "resources", "test.env.json").toString();
            
            if (!Files.exists(Paths.get(configPath))) {
                throw new IllegalStateException("test.env.json not found at: " + configPath + 
                    ". Please ensure the test.env.json file exists in src/test/resources/ directory.");
            }
            
            String configContent = new String(Files.readAllBytes(Paths.get(configPath)));
            JsonNode config = objectMapper.readTree(configContent);
            
            // Get base URL
            baseUrl = config.path("api").path("baseUrl").asText();
            if (baseUrl == null || baseUrl.trim().isEmpty()) {
                throw new IllegalStateException("api.baseUrl not found in test.env.json");
            }
            
            // Remove trailing slash from base URL if present
            baseUrl = baseUrl.replaceAll("/+$", "");
            
            // Find test configuration by key from test.env.json using dynamic feature name
            testConfig = config.path("tests").path(currentFeatureName);
            
            if (testConfig.isMissingNode()) {
                throw new IllegalStateException("Test configuration for '" + currentFeatureName + "' not found in test.env.json. " +
                    "Please ensure test.env.json contains a '" + currentFeatureName + "' entry under 'tests' section.");
            }
            
            // Replace API_BASE_URL placeholder with actual base URL
            String finalEndpoint = endpoint.replace("API_BASE_URL", baseUrl);
            
            // Ensure proper URL formation
            if (!finalEndpoint.startsWith("http")) {
                finalEndpoint = baseUrl + (finalEndpoint.startsWith("/") ? finalEndpoint : "/" + finalEndpoint);
            }
            
            request = RestAssured.given().contentType(ContentType.JSON).baseUri(finalEndpoint);
            
            // Add headers from test config
            JsonNode headersNode = testConfig.path("headers");
            if (!headersNode.isMissingNode() && headersNode.isObject()) {
                headersNode.fields().forEachRemaining(header -> {
                    request.header(header.getKey(), header.getValue().asText());
                });
            }
            
        } catch (Exception e) {
            throw new IllegalStateException("Failed to read configuration from test.env.json: " + e.getMessage(), e);
        }
    }

    private JsonNode readDatasetFromFile(String datasetIdentifier, String fileType) throws Exception {
        String fileName = testConfig.path(fileType + "File").asText();
        
        if (fileName == null || fileName.isEmpty()) {
            throw new IllegalStateException(fileType + " file not configured for this test");
        }
        
        String fullPath = Paths.get("src", "test", "resources", "payloads", fileType, fileName).toString();
        
        if (!Files.exists(Paths.get(fullPath))) {
            throw new IllegalStateException(fileType + " payload file not found: " + fullPath + 
                ". Please ensure the file exists in src/test/resources/payloads/" + fileType + "/ directory.");
        }
        
        // Read the file content
        String content = new String(Files.readAllBytes(Paths.get(fullPath)));
        
        // Parse the JSON file as an object with dataset keys
        JsonNode fileData = objectMapper.readTree(content);
        
        // Get the dataset by identifier
        JsonNode dataset = fileData.get(datasetIdentifier);
        
        if (dataset == null || dataset.isMissingNode()) {
            throw new IllegalStateException("Dataset '" + datasetIdentifier + "' not found in file: " + fullPath);
        }
        
        return dataset;
    }

    @When("I send a {word} request to the endpoint")
    public void sendRequest(String method) {
        switch (method.toUpperCase()) {
            case "GET":
                response = request.get();
                break;
            case "POST":
                response = request.post();
                break;
            case "PUT":
                response = request.put();
                break;
            case "PATCH":
                response = request.patch();
                break;
            case "DELETE":
                response = request.delete();
                break;
            default:
                throw new IllegalArgumentException("Unsupported HTTP method: " + method);
        }
    }

    @When("I send a {word} request to the endpoint with payload from {string}")
    public void sendRequestWithPayload(String method, String datasetIdentifier) throws Exception {
        // Load request payload dataset from file
        JsonNode requestData = readDatasetFromFile(datasetIdentifier, "request");
        request.body(objectMapper.writeValueAsString(requestData));
        sendRequest(method);
    }

    @Then("the response status code should be {int}")
    public void verifyStatusCode(int expectedStatusCode) {
        Assert.assertEquals(expectedStatusCode, response.getStatusCode());
    }

    @Then("the response should match the expected payload from {string}")
    public void verifyResponseMatchesPayload(String datasetIdentifier) throws Exception {
        // Load expected response dataset from file
        JsonNode expected = readDatasetFromFile(datasetIdentifier, "response");
        JsonNode actual = objectMapper.readTree(response.asString());
        
        // Iterate through expected fields only, allowing partial matching
        expected.fields().forEachRemaining(field -> {
            String fieldName = field.getKey();
            // Skip comment fields that start with //
            if (!fieldName.startsWith("//")) {
                JsonNode expectedValue = field.getValue();
                JsonNode actualValue = actual.get(fieldName);
                Assert.assertNotNull("Field '" + fieldName + "' not found in response", actualValue);
                Assert.assertEquals(
                    "Field '" + fieldName + "' value mismatch",
                    expectedValue,
                    actualValue
                );
            }
        });
    }
}`;
}

// src/tools/apitools/utils/testScenarioGenerators.ts
var MAX_URL_LENGTH = 100;
var MAX_QUERY_PARAMS = 15;
var MAX_HEADERS = 15;
var MAX_HEADER_VALUE_LENGTH = 512;
var MAX_BODY_SIZE_KB = 512;
function truncateUrl(url, maxLength = MAX_URL_LENGTH) {
  if (url.length <= maxLength) return url;
  try {
    const urlObj = new URL(url);
    const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
    const availableLength = maxLength - baseUrl.length - 10;
    if (urlObj.pathname.length > availableLength) {
      const truncatedPath = urlObj.pathname.substring(0, availableLength - 3) + "...";
      return `${baseUrl}${truncatedPath}`;
    }
    if (urlObj.search) {
      const maxQueryLength = availableLength - urlObj.pathname.length;
      const truncatedQuery = urlObj.search.substring(0, maxQueryLength - 3) + "...";
      return `${baseUrl}${urlObj.pathname}${truncatedQuery}`;
    }
    return url;
  } catch (error) {
    return url.substring(0, maxLength - 3) + "...";
  }
}
function reduceQueryParams(url, maxParams = MAX_QUERY_PARAMS) {
  try {
    const urlObj = new URL(url);
    const params = new URLSearchParams(urlObj.search);
    const paramEntries = Array.from(params.entries());
    if (paramEntries.length <= maxParams) return url;
    const reducedParams = new URLSearchParams();
    paramEntries.slice(0, maxParams).forEach(([key, value]) => {
      reducedParams.append(key, value);
    });
    urlObj.search = reducedParams.toString();
    return urlObj.toString();
  } catch (error) {
    return url;
  }
}
function reduceHeaders(headers, maxHeaders = MAX_HEADERS) {
  const headerEntries = Object.entries(headers);
  if (headerEntries.length <= maxHeaders) return headers;
  const importantHeaders = ["authorization", "content-type", "accept", "user-agent"];
  const important = headerEntries.filter(
    ([key]) => importantHeaders.includes(key.toLowerCase()) || key.toLowerCase().includes("auth")
  );
  const others = headerEntries.filter(
    ([key]) => !importantHeaders.includes(key.toLowerCase()) && !key.toLowerCase().includes("auth")
  );
  const maxOthers = Math.max(0, maxHeaders - important.length);
  const selectedHeaders = [...important, ...others.slice(0, maxOthers)];
  return Object.fromEntries(selectedHeaders);
}
function truncateHeaderValues(headers, maxLength = MAX_HEADER_VALUE_LENGTH) {
  const result = {};
  for (const [key, value] of Object.entries(headers)) {
    if (value && value.length > maxLength) {
      result[key] = value.substring(0, maxLength - 3) + "...";
    } else {
      result[key] = value;
    }
  }
  return result;
}
function reduceBodySize(body, maxSizeKB = MAX_BODY_SIZE_KB) {
  const jsonString = JSON.stringify(body);
  const currentSizeKB = new Blob([jsonString]).size / 1024;
  if (currentSizeKB <= maxSizeKB) return body;
  const result = { ...body };
  const entries = Object.entries(result);
  const essentialFields = ["id", "name", "email", "username", "type"];
  const nonEssential = entries.filter(([key]) => !essentialFields.includes(key.toLowerCase()));
  let fieldsToRemove = Math.ceil(nonEssential.length / 2);
  while (fieldsToRemove > 0 && JSON.stringify(result).length / 1024 > maxSizeKB) {
    const fieldToRemove = nonEssential[nonEssential.length - fieldsToRemove];
    if (fieldToRemove) {
      delete result[fieldToRemove[0]];
    }
    fieldsToRemove--;
  }
  for (const [key, value] of Object.entries(result)) {
    if (typeof value === "string" && value.length > 1e3) {
      result[key] = value.substring(0, 1e3) + "...";
    }
  }
  return result;
}
function generateNegativeTestScenarios(method, url, headers = {}, auth, body) {
  const variations = [];
  const urlObj = new URL(url);
  const urlSegments = url.split("/").filter(Boolean);
  const lastSegment = urlSegments[urlSegments.length - 1];
  let inputType = "string";
  if (!isNaN(Number(lastSegment)) && lastSegment.trim() !== "") {
    inputType = "number";
  }
  let negativeInputs = [];
  if (inputType === "number") {
    negativeInputs = ["abc", "@@", "0", "-1", "999999", "", "null"];
  } else {
    negativeInputs = ["123", "@@", "zzzzzz", "", "null"];
  }
  if (method === "GET") {
    for (const negInput of negativeInputs) {
      const negUrl = urlSegments.slice(0, -1).concat(negInput).join("/");
      variations.push({
        type: "negative",
        description: `Negative test for input: ${negInput} (GET)`,
        request: { method, url: negUrl, headers },
        expected: { status: 400, error: `Invalid resource ID or input: ${negInput}` }
      });
    }
    const urlWithInvalidQuery = `${url}${url.includes("?") ? "&" : "?"}invalid=`;
    variations.push({
      type: "negative",
      description: "Invalid query parameter value",
      request: { method, url: urlWithInvalidQuery, headers },
      expected: { status: 400, error: "Invalid query parameter" }
    });
    variations.push({
      type: "negative",
      description: "Corrupted query parameters",
      request: { method, url: `${url}${url.includes("?") ? "&" : "?"}%ZZ`, headers },
      expected: { status: 400, error: "Invalid query parameter format" }
    });
  }
  if (["POST", "PUT", "PATCH"].includes(method)) {
    const isResourceId = !isNaN(Number(lastSegment)) && lastSegment.trim() !== "";
    if (isResourceId) {
      for (const negInput of negativeInputs) {
        const negUrl = urlSegments.slice(0, -1).concat(negInput).join("/");
        variations.push({
          type: "negative",
          description: `Negative test for input: ${negInput} (${method})`,
          request: { method, url: negUrl, headers, body },
          expected: { status: 400, error: `Invalid resource ID or input: ${negInput}` }
        });
      }
    }
    variations.push({
      type: "negative",
      description: "Missing request body",
      request: { method, url, headers },
      expected: { status: 400, error: "Request body is required" }
    });
    variations.push({
      type: "negative",
      description: "Invalid JSON in request body",
      request: { method, url, headers, body: "invalid-json" },
      expected: { status: 400, error: "Invalid JSON format" }
    });
    if (body && Object.keys(body).length > 0) {
      const keys = Object.keys(body);
      for (const key of keys) {
        variations.push({
          type: "negative",
          description: `Missing required field: ${key}`,
          request: { method, url, headers, body: Object.fromEntries(Object.entries(body).filter(([k]) => k !== key)) },
          expected: { status: 400, error: `${key} is required` }
        });
      }
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") {
          variations.push({
            type: "negative",
            description: `Invalid type for ${key} - number instead of string`,
            request: { method, url, headers, body: { ...body, [key]: 123 } },
            expected: { status: 400, error: `${key} must be a string` }
          });
        } else if (typeof value === "number") {
          variations.push({
            type: "negative",
            description: `Invalid type for ${key} - string instead of number`,
            request: { method, url, headers, body: { ...body, [key]: "not-a-number" } },
            expected: { status: 400, error: `${key} must be a number` }
          });
        }
      }
    }
    variations.push({
      type: "negative",
      description: "Missing Content-Type header",
      request: { method, url, headers: Object.fromEntries(Object.entries(headers).filter(([k]) => k.toLowerCase() !== "content-type")), body },
      expected: { status: 400, error: "Content-Type header required" }
    });
    variations.push({
      type: "negative",
      description: "Invalid Content-Type",
      request: { method, url, headers: { ...headers, "Content-Type": "text/plain" }, body },
      expected: { status: 415, error: "Unsupported media type" }
    });
  }
  variations.push({
    type: "negative",
    description: "Invalid URL - malformed",
    request: { method, url: "invalid-url", headers },
    expected: { status: 400, error: "Invalid URL format" }
  });
  variations.push({
    type: "negative",
    description: "Non-existent endpoint",
    request: { method, url: `${urlObj.origin}/nonexistent-endpoint`, headers },
    expected: { status: 404, error: "Endpoint not found" }
  });
  variations.push({
    type: "negative",
    description: "Invalid Accept header",
    request: { method, url, headers: { ...headers, "Accept": "text/html" } },
    expected: { status: 406, error: "Not Acceptable" }
  });
  const requiredHeaderKeys = Object.keys(headers);
  for (const key of requiredHeaderKeys) {
    variations.push({
      type: "negative",
      description: `Missing required header: ${key}`,
      request: { method, url, headers: Object.fromEntries(Object.entries(headers).filter(([k]) => k !== key)), body },
      expected: { status: 400, error: `${key} header is required` }
    });
  }
  const hasAuthHeader = Object.keys(headers).some((k) => k.toLowerCase().includes("authorization"));
  const hasAuthBody = body && Object.keys(body).some((k) => k.toLowerCase().includes("auth"));
  if (hasAuthHeader || hasAuthBody || auth && auth.token) {
    variations.push({
      type: "negative",
      description: "Unauthorized access - missing authentication",
      request: { method, url, headers: Object.fromEntries(Object.entries(headers).filter(([k]) => k.toLowerCase() !== "authorization")), body },
      expected: { status: 401, error: "Authentication required" }
    });
    variations.push({
      type: "negative",
      description: "Unauthorized access - invalid token",
      request: { method, url, headers: { ...headers, "Authorization": "Bearer invalid-token" }, body },
      expected: { status: 401, error: "Invalid authentication token" }
    });
  }
  return variations.map((v) => ({ ...v, type: "negative" }));
}
function generateEdgeCaseTestScenarios(method, url, headers = {}, auth, body) {
  const variations = [];
  const urlObj = new URL(url);
  const urlSegments = url.split("/").filter(Boolean);
  const lastSegment = urlSegments[urlSegments.length - 1];
  if (["POST", "PUT", "PATCH"].includes(method) && body) {
    const largeBody = { ...body };
    for (let i = 0; i < 1e3; i++) {
      largeBody[`field${i}`] = "x".repeat(1e3);
    }
    const reducedLargeBody = reduceBodySize(largeBody, 100);
    variations.push({
      type: "edge",
      description: "Extremely large request body",
      request: {
        method,
        url,
        headers: truncateHeaderValues(reduceHeaders(headers)),
        body: reducedLargeBody
      },
      expected: {
        status: 413,
        error: "Payload Too Large"
      },
      note: `Original body would be ~1MB, reduced to manageable size for testing`
    });
    for (const [key, value] of Object.entries(body)) {
      if (typeof value === "string") {
        const veryLongString = "a".repeat(1e4);
        const truncatedString = veryLongString.substring(0, 50) + "...";
        variations.push({
          type: "edge",
          description: `Very long string value for ${key}`,
          request: {
            method,
            url,
            headers: truncateHeaderValues(reduceHeaders(headers)),
            body: { ...reduceBodySize(body), [key]: truncatedString }
          },
          expected: {
            status: 400,
            error: `${key} exceeds maximum length`
          },
          note: `String truncated from 10000 to 5000 characters for testing`
        });
        variations.push({
          type: "edge",
          description: `Empty string for ${key}`,
          request: {
            method,
            url,
            headers: truncateHeaderValues(reduceHeaders(headers)),
            body: { ...reduceBodySize(body), [key]: "" }
          },
          expected: {
            status: 400,
            error: `${key} cannot be empty`
          }
        });
      }
      if (typeof value === "number") {
        variations.push({
          type: "edge",
          description: `Maximum safe integer for ${key}`,
          request: {
            method,
            url,
            headers: truncateHeaderValues(reduceHeaders(headers)),
            body: { ...reduceBodySize(body), [key]: Number.MAX_SAFE_INTEGER }
          },
          expected: {
            status: 400,
            error: `${key} exceeds maximum value`
          }
        });
        variations.push({
          type: "edge",
          description: `Zero value for ${key}`,
          request: {
            method,
            url,
            headers: truncateHeaderValues(reduceHeaders(headers)),
            body: { ...reduceBodySize(body), [key]: 0 }
          },
          expected: {
            status: 400,
            error: `${key} cannot be zero`
          }
        });
        variations.push({
          type: "edge",
          description: `Negative value for ${key}`,
          request: {
            method,
            url,
            headers: truncateHeaderValues(reduceHeaders(headers)),
            body: { ...reduceBodySize(body), [key]: -1 }
          },
          expected: {
            status: 400,
            error: `${key} cannot be negative`
          }
        });
      }
    }
    for (const key of Object.keys(body)) {
      variations.push({
        type: "edge",
        description: `Null value for ${key}`,
        request: {
          method,
          url,
          headers: truncateHeaderValues(reduceHeaders(headers)),
          body: { ...reduceBodySize(body), [key]: null }
        },
        expected: {
          status: 400,
          error: `${key} cannot be null`
        }
      });
    }
    variations.push({
      type: "edge",
      description: "Unsupported content encoding",
      request: {
        method,
        url,
        headers: { ...truncateHeaderValues(reduceHeaders(headers)), "Content-Encoding": "gzip" },
        body: reduceBodySize(body)
      },
      expected: {
        status: 415,
        error: "Unsupported content encoding"
      }
    });
  }
  if (method === "GET") {
    const longQueryValue = "a".repeat(8e3);
    const truncatedQueryValue = longQueryValue.substring(0, 50) + "...";
    const urlWithLongQuery = `${url}${url.includes("?") ? "&" : "?"}longparam=${truncatedQueryValue}`;
    const finalUrl = truncateUrl(urlWithLongQuery);
    variations.push({
      type: "edge",
      description: "Extremely long query parameter value",
      request: {
        method,
        url: finalUrl,
        headers: truncateHeaderValues(reduceHeaders(headers))
      },
      expected: {
        status: 414,
        error: "URI Too Long"
      },
      note: `Query value truncated from 8000 to manageable size for testing`
    });
    const specialQuery = encodeURIComponent("test=value&hack=true");
    variations.push({
      type: "edge",
      description: "Special characters in query parameters",
      request: {
        method,
        url: `${url}${url.includes("?") ? "&" : "?"}special=${specialQuery}`,
        headers: truncateHeaderValues(reduceHeaders(headers))
      },
      expected: {
        status: 400,
        note: "Should handle encoded special characters"
      }
    });
  }
  const allowedMethods = ["GET", "POST", "PUT", "PATCH"];
  let wrongMethod = "POST";
  if (method === "POST") wrongMethod = "GET";
  else if (method === "PUT") wrongMethod = "GET";
  else if (method === "PATCH") wrongMethod = "GET";
  else if (method === "GET") wrongMethod = "POST";
  variations.push({
    type: "edge",
    description: `Wrong HTTP method (${wrongMethod} on ${method} endpoint)`,
    request: {
      method: wrongMethod,
      url,
      headers: truncateHeaderValues(reduceHeaders(headers)),
      body: wrongMethod !== "GET" && body ? reduceBodySize(body) : void 0
    },
    expected: {
      status: 405,
      error: "Method Not Allowed"
    },
    note: `Validates API response to unsupported HTTP method.`
  });
  const veryLongPath = "/very-long-path/" + "a".repeat(2e3);
  const longUrl = `${urlObj.origin}${veryLongPath}`;
  const truncatedLongUrl = truncateUrl(longUrl);
  variations.push({
    type: "edge",
    description: "Extremely long URL path",
    request: {
      method,
      url: truncatedLongUrl,
      headers: truncateHeaderValues(reduceHeaders(headers)),
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 414,
      error: "URI Too Long"
    },
    note: `Original URL would be ${longUrl.length} characters, truncated to ${truncatedLongUrl.length} for testing`
  });
  const manyQueryParams = new Array(10).fill(0).map((_, i) => `param${i}=value${i}`).join("&");
  const urlWithManyParams = `${url}${url.includes("?") ? "&" : "?"}${manyQueryParams}`;
  const reducedParamsUrl = reduceQueryParams(urlWithManyParams);
  variations.push({
    type: "edge",
    description: "Excessive number of query parameters",
    request: {
      method,
      url: reducedParamsUrl,
      headers: truncateHeaderValues(reduceHeaders(headers)),
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 400,
      error: "Too many query parameters"
    },
    note: `Original would have 100 parameters, reduced to manageable amount for testing`
  });
  const specialCharsUrl = url.replace(/\/([^\/]+)$/, "/\u6D4B\u8BD5-\xE9moji-special%20chars");
  variations.push({
    type: "edge",
    description: "Special characters and Unicode in URL",
    request: {
      method,
      url: specialCharsUrl,
      headers: truncateHeaderValues(reduceHeaders(headers)),
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 400,
      note: "Should handle Unicode characters properly"
    }
  });
  const largeHeaderValue = "x".repeat(8192);
  const truncatedHeaderValue = largeHeaderValue.substring(0, MAX_HEADER_VALUE_LENGTH - 3) + "...";
  variations.push({
    type: "edge",
    description: "Extremely large header value",
    request: {
      method,
      url,
      headers: { ...truncateHeaderValues(reduceHeaders(headers)), "X-Large-Header": truncatedHeaderValue },
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 431,
      error: "Request Header Fields Too Large"
    },
    note: `Original header would be ${largeHeaderValue.length} characters, truncated to ${truncatedHeaderValue.length}`
  });
  const manyHeaders = { ...headers };
  for (let i = 0; i < 100; i++) {
    manyHeaders[`X-Custom-Header-${i}`] = `value${i}`;
  }
  const reducedHeaders = reduceHeaders(manyHeaders);
  variations.push({
    type: "edge",
    description: "Excessive number of headers",
    request: {
      method,
      url,
      headers: reducedHeaders,
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 431,
      error: "Request Header Fields Too Large"
    },
    note: `Original would have ${Object.keys(manyHeaders).length} headers, reduced to ${Object.keys(reducedHeaders).length}`
  });
  variations.push({
    type: "edge",
    description: "Simulate concurrent requests",
    request: {
      method,
      url,
      headers: { ...truncateHeaderValues(reduceHeaders(headers)), "X-Concurrent-Test": "true" },
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 200,
      note: "Should handle concurrent requests properly"
    }
  });
  variations.push({
    type: "edge",
    description: "Request with potential timeout",
    request: {
      method,
      url,
      headers: { ...truncateHeaderValues(reduceHeaders(headers)), "X-Simulate-Delay": "30000" },
      body: method !== "GET" ? body ? reduceBodySize(body) : void 0 : void 0
    },
    expected: {
      status: 408,
      error: "Request Timeout"
    }
  });
  return variations.map((v) => ({ ...v, type: "edge" }));
}

// src/tools/apitools/tools/generateAPICypressTest.ts
function registerGenerateAPICypressTest(server, getLastTestedRequest, getLastTestedResponse) {
  server.registerTool(
    "generateAPICypressTest",
    {
      title: "Cypress Test Generator",
      description: "Generates a Cypress test script for the last tested API scenario with parameterized input and assertions",
      inputSchema: {
        testName: external_exports.string().default("API Test Scenario"),
        useParameterizedData: external_exports.boolean().default(true),
        includeDataVariations: external_exports.boolean().default(false)
      }
    },
    async ({ testName, useParameterizedData = true, includeDataVariations = false }) => {
      const lastTestedRequest = getLastTestedRequest();
      const lastTestedResponse = getLastTestedResponse();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                error: "No previous API test found. Please run a test first using the testAPI tool."
              }, null, 2)
            }
          ]
        };
      }
      const code = generateCypressTest(testName, lastTestedRequest, lastTestedResponse, true, includeDataVariations);
      return {
        content: [
          {
            type: "text",
            text: code
          }
        ]
      };
    }
  );
}

// src/tools/apitools/tools/generateAPIPlaywrightTest.ts
init_zod();
function registerGenerateAPIPlaywrightTest(server, getLastTestedRequest, getLastTestedResponse) {
  server.registerTool(
    "generateAPIPlaywrightTest",
    {
      title: "Playwright Test Generator",
      description: "Generates a Playwright test script for the last tested API scenario with parameterized input and assertions",
      inputSchema: {
        testName: external_exports.string().default("API Test Scenario"),
        useParameterizedData: external_exports.boolean().default(true),
        includeDataVariations: external_exports.boolean().default(false)
      }
    },
    async ({ testName, useParameterizedData = true, includeDataVariations = false }) => {
      const lastTestedRequest = getLastTestedRequest();
      const lastTestedResponse = getLastTestedResponse();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                error: "No previous API test found. Please run a test first using the testAPI tool."
              }, null, 2)
            }
          ]
        };
      }
      const code = generatePlaywrightTest(testName, lastTestedRequest, lastTestedResponse, true, includeDataVariations);
      return {
        content: [
          {
            type: "text",
            text: code
          }
        ]
      };
    }
  );
}

// src/tools/apitools/tools/generateAPIRestAssuredTest.ts
init_zod();
function registerGenerateAPIRestAssuredTest(server, getLastTestedRequest, getLastTestedResponse) {
  server.registerTool(
    "generateAPIRestAssuredTest",
    {
      title: "RestAssured Test Generator",
      description: "Generates a RestAssured (JUnit) test script for the last tested API scenario with parameterized input and assertions",
      inputSchema: {
        testName: external_exports.string().default("API Test Scenario"),
        useParameterizedData: external_exports.boolean().default(true),
        includeDataVariations: external_exports.boolean().default(false)
      }
    },
    async ({ testName, useParameterizedData = true, includeDataVariations = false }) => {
      const lastTestedRequest = getLastTestedRequest();
      const lastTestedResponse = getLastTestedResponse();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                error: "No previous API test found. Please run a test first using the testAPI tool."
              }, null, 2)
            }
          ]
        };
      }
      const code = generateRestAssuredTest(testName, lastTestedRequest, lastTestedResponse, useParameterizedData, includeDataVariations);
      return {
        content: [
          {
            type: "text",
            text: code
          }
        ]
      };
    }
  );
}

// src/tools/apitools/tools/generateAPIRestAssuredBDD.ts
init_zod();
var getEndpointPattern2 = (fullUrl) => {
  try {
    const parsed = new URL(fullUrl);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const params = {};
    const parameterizedParts = parts.map((part, index) => {
      if (/^\d+$/.test(part)) {
        const paramName = index > 0 ? `${parts[index - 1].replace(/s$/, "")}Id` : "id";
        params[paramName] = part;
        return `<${paramName}>`;
      }
      return part;
    });
    return {
      pattern: `API_BASE_URL/${parameterizedParts.join("/")}`,
      params
    };
  } catch (e) {
    return { pattern: fullUrl, params: {} };
  }
};
function registerGenerateAPIRestAssuredBDD(server, getLastTestedRequest, getLastTestedResponse) {
  server.registerTool(
    "generateAPIRestAssuredBDD",
    {
      title: "RestAssured BDD Test Generator",
      description: "Generates BDD-style feature files and step definitions for RestAssured using the last tested API scenario",
      inputSchema: {
        testName: external_exports.string().default("API Test Scenario"),
        packageName: external_exports.string().default("test.java.stepDefinitions"),
        configPath: external_exports.string().default("src/test/resources/config/test-config.properties"),
        payloadPath: external_exports.string().default("payloads"),
        scenarioDescription: external_exports.string().optional()
      }
    },
    async ({ testName, packageName = "com.api.test.stepDefinitions", configPath = "src/test/resources/config/test-config.properties", payloadPath = "payloads", scenarioDescription }) => {
      const lastTestedRequest = getLastTestedRequest();
      const lastTestedResponse = getLastTestedResponse();
      if (!lastTestedRequest) {
        return {
          content: [
            { type: "text", text: JSON.stringify({ error: "No previous API test found. Please run a test first using the testAPI tool." }, null, 2) }
          ]
        };
      }
      const fs = await import("fs");
      const path = await import("path");
      try {
        const requestDir = path.resolve(process.cwd(), "src", "test", "resources", "payloads", "request");
        const responseDir = path.resolve(process.cwd(), "src", "test", "resources", "payloads", "response");
        if (!fs.existsSync(requestDir)) fs.mkdirSync(requestDir, { recursive: true });
        if (!fs.existsSync(responseDir)) fs.mkdirSync(responseDir, { recursive: true });
        const sanitized = (scenarioDescription || testName).replace(/[^a-z0-9_\-]/gi, "_").toLowerCase();
        const datasetName = `${testName}_1`;
        const requestFilename = `${testName}_request.json`;
        const responseFilename = `${testName}_response.json`;
        const requestFilePath = path.join(requestDir, requestFilename);
        const responseFilePath = path.join(responseDir, responseFilename);
        const configPath2 = path.resolve(process.cwd(), "src", "test", "resources", "test.env.json");
        let config = {};
        if (fs.existsSync(configPath2)) {
          try {
            const existingContent = fs.readFileSync(configPath2, { encoding: "utf8" });
            config = JSON.parse(existingContent);
          } catch (e) {
            console.warn("Warning: Failed to parse existing test.env.json, creating new one");
            config = {};
          }
        }
        if (!config.api) config.api = {};
        if (!config.tests) config.tests = {};
        if (!config.api.baseUrl) {
          const baseUrl = new URL(lastTestedRequest.url || "").origin;
          config.api.baseUrl = baseUrl;
        }
        const headers = {};
        if (lastTestedRequest.headers && Object.keys(lastTestedRequest.headers).length > 0) {
          for (const [headerName, headerValue] of Object.entries(lastTestedRequest.headers)) {
            if (headerName.toLowerCase() !== "content-type") {
              headers[headerName] = headerValue;
            }
          }
        }
        config.tests[testName] = {
          description: scenarioDescription || testName,
          headers: Object.keys(headers).length > 0 ? headers : void 0,
          requestFile: lastTestedRequest.body ? requestFilename : void 0,
          responseFile: responseFilename
        };
        try {
          if (!fs.existsSync(path.dirname(configPath2))) {
            fs.mkdirSync(path.dirname(configPath2), { recursive: true });
          }
          fs.writeFileSync(configPath2, JSON.stringify(config, null, 2), { encoding: "utf8" });
        } catch (e) {
          console.warn("Warning: Failed to update test.env.json file");
        }
        let responsePayload = {};
        if (fs.existsSync(responseFilePath)) {
          try {
            const existingContent = fs.readFileSync(responseFilePath, { encoding: "utf8" });
            responsePayload = JSON.parse(existingContent);
          } catch (e) {
            console.warn("Warning: Failed to parse existing response file, creating new one");
            responsePayload = {};
          }
        }
        if (lastTestedResponse && lastTestedResponse.body) {
          const body = typeof lastTestedResponse.body === "string" ? JSON.parse(lastTestedResponse.body) : lastTestedResponse.body;
          responsePayload[datasetName] = body;
        } else {
          responsePayload[datasetName] = {};
        }
        const responsePayloadJson = JSON.stringify(responsePayload, null, 2);
        try {
          fs.writeFileSync(responseFilePath, responsePayloadJson, { encoding: "utf8" });
        } catch (e) {
        }
        if (lastTestedRequest.body) {
          let requestPayload = {};
          if (fs.existsSync(requestFilePath)) {
            try {
              const existingContent = fs.readFileSync(requestFilePath, { encoding: "utf8" });
              requestPayload = JSON.parse(existingContent);
            } catch (e) {
              console.warn("Warning: Failed to parse existing request file, creating new one");
              requestPayload = {};
            }
          }
          const requestBody = typeof lastTestedRequest.body === "string" ? JSON.parse(lastTestedRequest.body) : lastTestedRequest.body;
          requestPayload[datasetName] = requestBody;
          const requestJson = JSON.stringify(requestPayload, null, 2);
          try {
            fs.writeFileSync(requestFilePath, requestJson, { encoding: "utf8" });
          } catch (e) {
          }
        }
        const sanitizedRequest = { method: lastTestedRequest.method, url: lastTestedRequest.url, headers: lastTestedRequest.headers, body: lastTestedRequest.body, auth: lastTestedRequest.auth };
        const sanitizedResponse = { status: lastTestedResponse && typeof lastTestedResponse.status === "number" ? lastTestedResponse.status : 200, body: lastTestedResponse?.body };
        const method = sanitizedRequest.method?.toUpperCase();
        const scenarioDesc = scenarioDescription || testName;
        const { pattern: endpointPattern, params } = getEndpointPattern2(lastTestedRequest.url || "");
        const paramNames = Object.keys(params);
        let feature;
        const exampleRows = [
          `      | ${[...paramNames.map((param) => params[param]), sanitizedResponse.status, datasetName].join(" | ")} |`
        ];
        if (method === "GET") {
          feature = `
Feature: ${testName}

  Scenario Outline: ${scenarioDesc}
    Given the API endpoint is "${endpointPattern}"
    When I send a GET request to the endpoint
    Then the response status code should be <statusCode>
    And the response should match the expected payload from "<Response_Dataset>"

    Examples:
      | ${[...paramNames, "statusCode", "Response_Dataset"].join(" | ")} |
${exampleRows.join("\n")}
`.trim();
        } else if (["POST", "PUT", "PATCH"].includes(method)) {
          feature = `
Feature: ${testName}

  Scenario Outline: ${scenarioDesc}
    Given the API endpoint is "${endpointPattern}"
    When I send a ${method} request to the endpoint with payload from "<Request_Dataset>"
    Then the response status code should be <statusCode>
    And the response should match the expected payload from "<Response_Dataset>"

    Examples:
      | ${[...paramNames, "statusCode", "Request_Dataset", "Response_Dataset"].join(" | ")} |
${exampleRows.join("\n")}
`.trim();
        } else {
          feature = `
Feature: ${testName}

  Scenario Outline: ${scenarioDesc}
    Given the API endpoint is "${endpointPattern}"
    When I send a ${method} request to the endpoint
    Then the response status code should be <statusCode>
    And the response should match the expected payload from "<Response_Dataset>"

    Examples:
      | ${[...paramNames, "statusCode", "Response_Dataset"].join(" | ")} |
${exampleRows.join("\n")}
`.trim();
        }
        const steps = generateStepDefinitions(testName, sanitizedRequest, sanitizedResponse, packageName, sanitized);
        return {
          feature: { content: feature, filename: `${testName}.feature`, path: "src/test/resources/features" },
          stepDefinitions: { content: steps, filename: `${testName}Steps.java`, path: "src/test/java/stepDefinitions" }
        };
      } catch (err) {
        return { content: [{ type: "text", text: String(err) }] };
      }
    }
  );
}

// src/tools/apitools/tools/testAPI.ts
init_zod();
function registerTestAPITool(server, setLastTestedRequest, setLastTestedResponse, playwrightManager) {
  server.registerTool(
    "testAPI",
    {
      title: "API Test Tool",
      description: "Sends a GET, POST, PUT, or PATCH request to a URL with optional headers, auth, and body",
      inputSchema: {
        method: external_exports.enum(["GET", "POST", "PUT", "PATCH"]),
        url: external_exports.string().url(),
        headers: external_exports.record(external_exports.string()).optional(),
        auth: external_exports.object({
          type: external_exports.enum(["basic", "bearer"]),
          token: external_exports.string()
        }).optional(),
        body: external_exports.record(external_exports.any()).optional()
      }
    },
    async (input) => {
      const { method, url, headers = {}, auth, body } = input;
      setLastTestedRequest({ method, url, headers, body, auth });
      const finalHeaders = { ...headers };
      if (auth) {
        finalHeaders["Authorization"] = auth.type === "basic" ? `Basic ${auth.token}` : `Bearer ${auth.token}`;
      }
      if (method !== "GET") {
        finalHeaders["Content-Type"] = finalHeaders["Content-Type"] || "application/json";
      }
      try {
        const options2 = {
          method,
          headers: finalHeaders
        };
        if (method !== "GET") {
          options2.body = JSON.stringify(body || {});
        }
        const response = await fetch(url, options2);
        if (!response) {
          return {
            content: [
              {
                type: "text",
                text: "Error: No response received from fetch."
              }
            ]
          };
        }
        const text = await response.text();
        let jsonResponse;
        try {
          jsonResponse = JSON.parse(text);
        } catch {
          jsonResponse = text;
        }
        const responseData = {
          status: response.status,
          body: jsonResponse
        };
        setLastTestedResponse(responseData);
        if (playwrightManager && playwrightManager.getRecordingManager) {
          const recordingManager = playwrightManager.getRecordingManager();
          if (recordingManager) {
            recordingManager.recordApiCall(
              method,
              url,
              { headers: finalHeaders, body, auth },
              responseData
            );
          }
        }
        return {
          content: [
            {
              type: "text",
              text: `Status: ${response.status}

Response:
${text}`
            }
          ]
        };
      } catch (err) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${err instanceof Error ? err.message : String(err)}`
            }
          ]
        };
      }
    }
  );
}

// src/tools/apitools/tools/generateAPICypressNegative.ts
init_zod();
function registerGenerateAPICypressNegative(server, getLastTestedRequest) {
  server.registerTool(
    "generateAPICypressNegative",
    {
      title: "Cypress Negative Test Suite Generator",
      description: "Generates a complete Cypress test suite for all negative test scenarios based on the last tested API",
      inputSchema: {
        testSuiteName: external_exports.string().optional(),
        groupByScenario: external_exports.boolean().default(true)
      }
    },
    async (args) => {
      if (typeof args === "string") {
        args = {};
      }
      if (typeof args === "object" && args && Object.keys(args).length === 0) {
        args = {};
      }
      const lastTestedRequest = getLastTestedRequest();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: "Error: No previous API test found. Please run testAPI first before generating test suites."
            }
          ]
        };
      }
      const scenarios = generateNegativeTestScenarios(
        lastTestedRequest.method,
        lastTestedRequest.url,
        lastTestedRequest.headers || {},
        lastTestedRequest.auth,
        lastTestedRequest.body
      );
      const suiteName = args.testSuiteName || `CypressNegativeTestSuite_${lastTestedRequest.url.split("/").pop()}`;
      const suiteCode = generateNegativeTestSuiteCode(scenarios, "cypress", suiteName);
      return { content: [{ type: "text", text: suiteCode }] };
    }
  );
}

// src/tools/apitools/tools/generateAPIPlaywrightNegative.ts
init_zod();
function registerGenerateAPIPlaywrightNegative(server, getLastTestedRequest) {
  server.registerTool(
    "generateAPIPlaywrightNegative",
    {
      title: "Playwright Negative Test Suite Generator",
      description: "Generates a complete Playwright test suite for all negative test scenarios based on the last tested API",
      inputSchema: {
        testSuiteName: external_exports.string().optional(),
        groupByScenario: external_exports.boolean().default(true)
      }
    },
    async (args) => {
      if (typeof args === "string") {
        args = {};
      }
      if (typeof args === "object" && args && Object.keys(args).length === 0) {
        args = {};
      }
      const lastTestedRequest = getLastTestedRequest();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: "Error: No previous API test found. Please run testAPI first before generating test suites."
            }
          ]
        };
      }
      const scenarios = generateNegativeTestScenarios(
        lastTestedRequest.method,
        lastTestedRequest.url,
        lastTestedRequest.headers || {},
        lastTestedRequest.auth,
        lastTestedRequest.body
      );
      const suiteName = args.testSuiteName || `PlaywrightNegativeTestSuite_${lastTestedRequest.url.split("/").pop()}`;
      const suiteCode = generateNegativeTestSuiteCode(scenarios, "playwright", suiteName);
      return { content: [{ type: "text", text: suiteCode }] };
    }
  );
}

// src/tools/apitools/tools/generateAPICypressEdgeCase.ts
init_zod();
function registerGenerateAPICypressEdgeCase(server, getLastTestedRequest) {
  server.registerTool(
    "generateAPICypressEdgeCase",
    {
      title: "Cypress Edge Case Test Suite Generator",
      description: "Generates a complete Cypress test suite for all edge case test scenarios based on the last tested API",
      inputSchema: {
        testSuiteName: external_exports.string().optional(),
        groupByScenario: external_exports.boolean().default(true)
      }
    },
    async (args) => {
      if (typeof args === "string" || typeof args === "object" && args && Object.keys(args).length === 0) {
        args = {};
      }
      const lastTestedRequest = getLastTestedRequest();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: "Error: No previous API test found. Please run testAPI first before generating test suites."
            }
          ]
        };
      }
      const scenarios = generateEdgeCaseTestScenarios(
        lastTestedRequest.method,
        lastTestedRequest.url,
        lastTestedRequest.headers || {},
        lastTestedRequest.auth,
        lastTestedRequest.body
      );
      const suiteName = args.testSuiteName || `CypressEdgeCaseTestSuite_${lastTestedRequest.url.split("/").pop()}`;
      const suiteCode = generateNegativeTestSuiteCode(scenarios, "cypress", suiteName);
      return { content: [{ type: "text", text: suiteCode }] };
    }
  );
}

// src/tools/apitools/tools/generateAPIPlaywrightEdgeCase.ts
init_zod();
function registerGenerateAPIPlaywrightEdgeCase(server, getLastTestedRequest) {
  server.registerTool(
    "generateAPIPlaywrightEdgeCase",
    {
      title: "Playwright Edge Case Test Suite Generator",
      description: "Generates a complete Playwright test suite for all edge case test scenarios based on the last tested API",
      inputSchema: {
        testSuiteName: external_exports.string().optional(),
        groupByScenario: external_exports.boolean().default(true)
      }
    },
    async (args) => {
      if (typeof args === "string" || typeof args === "object" && args && Object.keys(args).length === 0) {
        args = {};
      }
      const lastTestedRequest = getLastTestedRequest();
      if (!lastTestedRequest) {
        return {
          content: [
            {
              type: "text",
              text: "Error: No previous API test found. Please run testAPI first before generating test suites."
            }
          ]
        };
      }
      const scenarios = generateEdgeCaseTestScenarios(
        lastTestedRequest.method,
        lastTestedRequest.url,
        lastTestedRequest.headers || {},
        lastTestedRequest.auth,
        lastTestedRequest.body
      );
      const suiteName = args.testSuiteName || `PlaywrightEdgeCaseTestSuite_${lastTestedRequest.url.split("/").pop()}`;
      const suiteCode = generateNegativeTestSuiteCode(scenarios, "playwright", suiteName);
      return { content: [{ type: "text", text: suiteCode }] };
    }
  );
}

// src/tools/webtools/tools/generatePlaywrightScript.ts
init_zod();

// src/tools/webtools/utils/testDataExtractor.ts
function extractTestData(steps) {
  const testData = {};
  const seenValues = /* @__PURE__ */ new Set();
  steps.forEach((step, index) => {
    if (step.action === "type" && step.data?.text) {
      const text = step.data.text.trim();
      if (text && text.length > 1 && !seenValues.has(text)) {
        seenValues.add(text);
        const paramName = generateParameterName(step.element?.humanDescription, text, index);
        testData[paramName] = text;
      }
    }
    if (step.action === "select_option" && step.data?.values && Array.isArray(step.data.values)) {
      step.data.values.forEach((value, valueIndex) => {
        if (value && value.length > 0 && !seenValues.has(value)) {
          seenValues.add(value);
          const paramName = generateParameterName(step.element?.humanDescription, value, index + valueIndex);
          testData[paramName] = value;
        }
      });
    }
    if (step.action === "navigate" && step.data?.url) {
      const url = step.data.url;
      if (!testData.baseUrl && !url.includes("about:blank")) {
        testData.baseUrl = url;
      }
    }
    if (step.playwrightCode) {
      extractValuesFromPlaywrightCode(step.playwrightCode, testData, seenValues);
    }
  });
  return testData;
}
function generateParameterName(elementDesc, value, index) {
  if (!elementDesc) return `input_${index}`;
  const desc = elementDesc.toLowerCase();
  if (desc.includes("country") || desc.includes("nation")) {
    return "selectedCountry";
  }
  if (desc.includes("state") || desc.includes("province")) {
    return "selectedState";
  }
  if (desc.includes("city")) {
    return "selectedCity";
  }
  if (desc.includes("category")) {
    return "selectedCategory";
  }
  if (desc.includes("option") || desc.includes("dropdown") || desc.includes("select")) {
    return "selectedOption";
  }
  if (desc.includes("email") || value.includes("@")) {
    return "email";
  }
  if (desc.includes("name") || /^[a-zA-Z\s]+$/.test(value)) {
    if (desc.includes("first")) return "firstName";
    if (desc.includes("last")) return "lastName";
    return "name";
  }
  if (desc.includes("address") || value.includes("Street") || value.includes("Ave")) {
    return "address";
  }
  if (desc.includes("phone") || /^\+?[\d\s\-\(\)]+$/.test(value)) {
    return "phone";
  }
  if (value.includes("$") || value.includes("\u20AC") || value.includes("\xA3")) {
    return "price";
  }
  if (/laptop|phone|computer|product/i.test(value)) {
    return "productName";
  }
  const fieldName = desc.replace(/[^a-zA-Z]/g, "").replace(/input|field|text/gi, "");
  return fieldName || `value_${index}`;
}
function extractValuesFromPlaywrightCode(code, testData, seenValues) {
  const expectMatches = code.match(/expect\([^)]+\)\.toContain\(['"`]([^'"`]+)['"`]\)/g);
  if (expectMatches) {
    expectMatches.forEach((match) => {
      const valueMatch = match.match(/['"`]([^'"`]+)['"`]/);
      if (valueMatch) {
        const value = valueMatch[1];
        if (value.length > 2 && !seenValues.has(value)) {
          seenValues.add(value);
          if (value.includes("$")) {
            testData.expectedPrice = value;
          } else if (/^[A-Z][a-z]+(\s[A-Z][a-z]+)*$/.test(value)) {
            testData.expectedProductName = value;
          }
        }
      }
    });
  }
}
function findParameterKey(testData, value) {
  for (const [key, paramValue] of Object.entries(testData)) {
    if (String(paramValue) === value) {
      return key;
    }
  }
  return null;
}

// src/tools/webtools/utils/playwrightUtils/commentGenerator.ts
function getCleanStepDescription(step, stepNumber) {
  switch (step.action) {
    case "navigate":
      return generateNavigationComment(step.data?.url);
    case "click":
      return generateClickComment(step.element?.humanDescription, stepNumber);
    case "type":
      return generateTypeComment(step.element?.humanDescription, step.data?.text, stepNumber);
    case "testAPI":
      return generateAPIComment(step.data?.url, step.data?.method);
    default:
      return null;
  }
}
function generateNavigationComment(url) {
  if (!url) return "Navigate to page";
  try {
    const urlObj = new URL(url, "http://localhost");
    const hostname = urlObj.hostname;
    const pathname = urlObj.pathname;
    if (hostname === "localhost" || hostname.startsWith("127.0.0.1")) {
      if (pathname === "/" || pathname === "") {
        return "Navigate to application home page";
      } else if (pathname.includes("admin")) {
        return "Navigate to admin section";
      } else if (pathname.includes("login")) {
        return "Navigate to login page";
      } else if (pathname.includes("checkout")) {
        return "Navigate to checkout page";
      } else if (pathname.includes("cart")) {
        return "Navigate to shopping cart";
      } else if (pathname.includes("profile")) {
        return "Navigate to user profile";
      } else if (pathname.includes("settings")) {
        return "Navigate to settings page";
      } else {
        const pageName = pathname.split("/").filter(Boolean).pop() || "page";
        return `Navigate to ${pageName.replace(/[_-]/g, " ")} page`;
      }
    } else {
      if (hostname.includes("google")) {
        return "Navigate to Google";
      } else if (hostname.includes("github")) {
        return "Navigate to GitHub";
      } else {
        return `Navigate to ${hostname}`;
      }
    }
  } catch {
    return `Navigate to ${url}`;
  }
}
function generateClickComment(elementDesc, stepNumber) {
  if (!elementDesc) return "Click element";
  const desc = elementDesc.toLowerCase();
  if (isFormSubmissionAction(desc)) {
    return "Process transaction";
  } else if (isNavigationAction(desc)) {
    return "Navigate to page";
  } else if (isDataModificationAction(desc)) {
    return "Add item";
  } else if (desc.includes("close") || desc.includes("dismiss")) {
    return "Close dialog";
  } else if (desc.includes("expand") || desc.includes("collapse")) {
    return "Toggle section";
  } else {
    if (desc.includes("button")) {
      const actionMatch = desc.match(/(add|remove|delete|edit|save|submit|send|create|update)/);
      if (actionMatch) {
        return `${actionMatch[1].charAt(0).toUpperCase() + actionMatch[1].slice(1)} action`;
      }
    }
    return `Click ${elementDesc}`;
  }
}
function generateTypeComment(elementDesc, text, stepNumber) {
  if (!elementDesc) return "Fill input field";
  const desc = elementDesc.toLowerCase();
  if (isPersonalInfoField(desc)) {
    return "Fill personal information";
  } else if (isAuthField(desc)) {
    return "Enter credentials";
  } else if (isSearchField(desc)) {
    return "Enter search criteria";
  } else if (isConfigurationField(desc)) {
    return "Configure settings";
  } else if (desc.includes("message") || desc.includes("comment") || desc.includes("note")) {
    return "Enter message";
  } else {
    return `Fill ${elementDesc}`;
  }
}
function generateAPIComment(url, method) {
  if (!url) return "API call";
  const methodUpper = (method || "GET").toUpperCase();
  try {
    const urlObj = new URL(url, "http://localhost");
    const pathname = urlObj.pathname;
    if (pathname.includes("login") || pathname.includes("auth")) {
      return `${methodUpper} authenticate user`;
    } else if (pathname.includes("user")) {
      if (methodUpper === "POST") return `${methodUpper} create user`;
      if (methodUpper === "GET") return `${methodUpper} retrieve user data`;
      if (methodUpper === "PUT") return `${methodUpper} update user`;
      if (methodUpper === "DELETE") return `${methodUpper} delete user`;
    } else if (pathname.includes("order")) {
      if (methodUpper === "POST") return `${methodUpper} create new resource`;
      if (methodUpper === "GET") return `${methodUpper} retrieve resource`;
      if (methodUpper === "PUT") return `${methodUpper} update resource`;
    } else if (pathname.includes("search")) {
      return `${methodUpper} search data`;
    } else if (pathname.includes("upload")) {
      return `${methodUpper} upload file`;
    } else {
      const endpoint = pathname.split("/").filter(Boolean).pop() || "resource";
      return `${methodUpper} ${endpoint.replace(/[_-]/g, " ")}`;
    }
  } catch {
    return `${methodUpper} ${url}`;
  }
  return `${methodUpper} request`;
}
function isFormSubmissionAction(desc) {
  return desc.includes("submit") || desc.includes("save") || desc.includes("send") || desc.includes("confirm") || desc.includes("apply") || desc.includes("create") || desc.includes("place order") || desc.includes("checkout") || desc.includes("complete") || desc.includes("finish");
}
function isNavigationAction(desc) {
  return desc.includes("link") || desc.includes("menu") || desc.includes("tab") || desc.includes("navigate") || desc.includes("go to") || desc.includes("view") || desc.includes("open") || desc.includes("back") || desc.includes("next") || desc.includes("home") || desc.includes("page");
}
function isDataModificationAction(desc) {
  return desc.includes("add") || desc.includes("remove") || desc.includes("delete") || desc.includes("edit") || desc.includes("update") || desc.includes("modify") || desc.includes("change") || desc.includes("upload") || desc.includes("select") || desc.includes("choose");
}
function isPersonalInfoField(desc) {
  return desc.includes("name") || desc.includes("email") || desc.includes("phone") || desc.includes("address") || desc.includes("zip") || desc.includes("postal") || desc.includes("city") || desc.includes("state") || desc.includes("country") || desc.includes("birth") || desc.includes("age");
}
function isAuthField(desc) {
  return desc.includes("password") || desc.includes("username") || desc.includes("login") || desc.includes("auth") || desc.includes("token") || desc.includes("key") || desc.includes("secret");
}
function isSearchField(desc) {
  return desc.includes("search") || desc.includes("query") || desc.includes("find") || desc.includes("filter") || desc.includes("lookup");
}
function isConfigurationField(desc) {
  return desc.includes("setting") || desc.includes("config") || desc.includes("preference") || desc.includes("option") || desc.includes("parameter");
}

// src/tools/webtools/utils/playwrightUtils/selectorExtractor.ts
function extractSelectorFromPlaywrightCode(playwrightCode) {
  if (!playwrightCode || !playwrightCode.trim()) {
    console.warn(`\u274C Empty or null Playwright code provided`);
    return null;
  }
  const cleanCode = playwrightCode.trim().replace(/^await\s+/, "");
  const patterns = [
    // page.getByRole('button', { name: 'Text' }) - HIGHEST PRIORITY
    {
      pattern: /page\.getByRole\(([^)]+)\)/,
      extract: (match) => {
        const result = `page.getByRole(${match[1]})`;
        return result;
      }
    },
    // page.getByText('text') or page.getByText(/regex/)
    {
      pattern: /page\.getByText\(([^)]+)\)/,
      extract: (match) => {
        const result = `page.getByText(${match[1]})`;
        console.log(`\u2705 Extracted getByText selector: ${result}`);
        return result;
      }
    },
    // page.getByLabel('label')
    {
      pattern: /page\.getByLabel\(([^)]+)\)/,
      extract: (match) => {
        const result = `page.getByLabel(${match[1]})`;
        console.log(`\u2705 Extracted getByLabel selector: ${result}`);
        return result;
      }
    },
    // page.getByPlaceholder('placeholder')
    {
      pattern: /page\.getByPlaceholder\(([^)]+)\)/,
      extract: (match) => {
        const result = `page.getByPlaceholder(${match[1]})`;
        console.log(`\u2705 Extracted getByPlaceholder selector: ${result}`);
        return result;
      }
    },
    // page.getByTestId('testid')
    {
      pattern: /page\.getByTestId\(([^)]+)\)/,
      extract: (match) => {
        const result = `page.getByTestId(${match[1]})`;
        console.log(`\u2705 Extracted getByTestId selector: ${result}`);
        return result;
      }
    },
    // page.locator('#id') or page.locator('.class') or page.locator('[attr]')
    {
      pattern: /page\.locator\(['"`]([^'"`]+)['"`]\)/,
      extract: (match) => {
        const result = `page.locator('${match[1]}')`;
        console.log(`\u2705 Extracted locator selector: ${result}`);
        return result;
      }
    },
    // Complex chained selectors: page.locator('span').filter({ hasText: 'text' })
    {
      pattern: /(page\.locator\([^)]+\)(?:\.[^(]+\([^)]*\))*)/,
      extract: (match) => {
        const result = match[1];
        console.log(`\u2705 Extracted complex selector: ${result}`);
        return result;
      }
    },
    // page.click('#id') - direct selector (extract locator equivalent)
    {
      pattern: /page\.click\(['"`]([^'"`]+)['"`]\)/,
      extract: (match) => {
        const result = `page.locator('${match[1]}')`;
        console.log(`\u2705 Extracted selector from click: ${result}`);
        return result;
      }
    },
    // page.fill('#id', 'value') - direct selector (extract locator equivalent)
    {
      pattern: /page\.fill\(['"`]([^'"`]+)['"`]/,
      extract: (match) => {
        const result = `page.locator('${match[1]}')`;
        console.log(`\u2705 Extracted selector from fill: ${result}`);
        return result;
      }
    }
  ];
  for (const { pattern, extract } of patterns) {
    const match = cleanCode.match(pattern);
    if (match) {
      try {
        return extract(match);
      } catch (error) {
        console.warn(`Error extracting selector from pattern ${pattern}:`, error);
        continue;
      }
    }
  }
  console.warn(`\u274C Could not extract selector from Playwright code: ${cleanCode}`);
  return null;
}
function generateSelectorFromRef(ref, elementDescription) {
  console.log(`\u{1F50D} Generating fallback selector for ref: ${ref}, description: ${elementDescription}`);
  if (elementDescription) {
    const desc = elementDescription.toLowerCase();
    if (desc.includes("button")) {
      const textMatch = desc.match(/button[^"]*"([^"]+)"/i) || desc.match(/([^"\s]+)\s+button/i);
      if (textMatch) {
        const buttonText = textMatch[1];
        console.log(`\u{1F3AF} Generated button selector with text: ${buttonText}`);
        return `page.getByRole('button', { name: '${buttonText}' })`;
      }
      console.log(`\u{1F3AF} Generated generic button selector`);
      return `page.getByRole('button')`;
    }
    if (desc.includes("link")) {
      const textMatch = desc.match(/link[^"]*"([^"]+)"/i) || desc.match(/([^"\s]+)\s+link/i);
      if (textMatch) {
        const linkText = textMatch[1];
        console.log(`\u{1F3AF} Generated link selector with text: ${linkText}`);
        return `page.getByRole('link', { name: '${linkText}' })`;
      }
      return `page.getByRole('link')`;
    }
    if (desc.includes("textbox") || desc.includes("input")) {
      if (desc.includes("username") || desc.toLowerCase().includes("user name")) {
        console.log(`\u{1F3AF} Generated username textbox selector`);
        return `page.getByRole('textbox', { name: /username/i })`;
      }
      if (desc.includes("password")) {
        console.log(`\u{1F3AF} Generated password textbox selector`);
        return `page.getByRole('textbox', { name: /password/i })`;
      }
      if (desc.includes("email")) {
        console.log(`\u{1F3AF} Generated email textbox selector`);
        return `page.getByRole('textbox', { name: /email/i })`;
      }
      if (desc.includes("name") && !desc.includes("username")) {
        console.log(`\u{1F3AF} Generated name textbox selector`);
        return `page.getByRole('textbox', { name: /name/i })`;
      }
      if (desc.includes("address")) {
        console.log(`\u{1F3AF} Generated address textbox selector`);
        return `page.getByRole('textbox', { name: /address/i })`;
      }
      const fieldMatch = desc.match(/([^"\s]+)\s+(?:textbox|input)/i);
      if (fieldMatch) {
        const fieldName = fieldMatch[1];
        console.log(`\u{1F3AF} Generated textbox selector with extracted name: ${fieldName}`);
        return `page.getByRole('textbox', { name: /${fieldName}/i })`;
      }
      console.log(`\u{1F3AF} Generated generic textbox selector`);
      return `page.getByRole('textbox')`;
    }
  }
  if (ref.startsWith("e") && /^\d+$/.test(ref.slice(1))) {
    console.warn(`\u26A0\uFE0F Using generated ref ID ${ref} as selector - this may be unreliable`);
    return `page.locator('#${ref}')`;
  }
  if (ref.startsWith("#") || ref.startsWith(".") || ref.startsWith("[")) {
    console.log(`\u{1F3AF} Generated CSS selector from ref: ${ref}`);
    return `page.locator('${ref}')`;
  }
  console.warn(`\u26A0\uFE0F Using last resort selector for ref: ${ref}`);
  return `page.locator('[data-testid="${ref}"], [aria-label="${ref}"], [title="${ref}"]')`;
}

// src/tools/webtools/utils/playwrightUtils/utils.ts
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// src/tools/webtools/utils/playwrightUtils/stepGenerators.ts
function generateNavigationStep(step, testData, includeWaits) {
  const lines = [];
  if (step.playwrightCode) {
    let navCode = step.playwrightCode;
    if (testData.baseUrl && step.data?.url) {
      navCode = navCode.replace(`'${step.data.url}'`, "testData.baseUrl");
      navCode = navCode.replace(`"${step.data.url}"`, "testData.baseUrl");
    }
    lines.push(`  ${navCode}`);
  } else {
    const urlToUse = testData.baseUrl ? "testData.baseUrl" : `'${step.data?.url}'`;
    lines.push(`  await page.goto(${urlToUse});`);
  }
  if (includeWaits && !step.playwrightCode?.includes("waitFor")) {
    lines.push(`  await page.waitForLoadState('domcontentloaded');`);
  }
  return lines;
}
function generateClickStep(step, includeAssertions, includeWaits) {
  const lines = [];
  if (step.playwrightCode && step.playwrightCode.trim()) {
    const clickCode = step.playwrightCode.trim();
    const selector2 = extractSelectorFromPlaywrightCode(step.playwrightCode);
    if (includeAssertions && selector2) {
      lines.push(`  await expect(${selector2}).toBeVisible();`);
    }
    lines.push(`  ${clickCode}`);
    if (includeWaits && !step.playwrightCode.includes("waitFor")) {
      if (isLikelyNavigation(step.element?.humanDescription)) {
        lines.push(`  await page.waitForLoadState('domcontentloaded');`);
      }
    }
    return lines;
  }
  const elementDesc = step.element?.humanDescription || "";
  let selector = "";
  if (elementDesc.toLowerCase().includes("login") && elementDesc.toLowerCase().includes("button")) {
    selector = `page.getByRole('button', { name: 'Login' })`;
  } else if (elementDesc.toLowerCase().includes("submit") && elementDesc.toLowerCase().includes("button")) {
    selector = `page.getByRole('button', { name: 'Submit' })`;
  } else if (elementDesc.toLowerCase().includes("save") && elementDesc.toLowerCase().includes("button")) {
    selector = `page.getByRole('button', { name: 'Save' })`;
  } else if (elementDesc.toLowerCase().includes("button")) {
    const buttonMatch = elementDesc.match(/(.+?)\s+button/i) || elementDesc.match(/button\s+(.+)/i);
    if (buttonMatch) {
      const buttonText = buttonMatch[1].replace(/"/g, "");
      selector = `page.getByRole('button', { name: '${buttonText}' })`;
    } else {
      selector = `page.getByRole('button')`;
    }
  } else if (elementDesc.toLowerCase().includes("link")) {
    const linkMatch = elementDesc.match(/(.+?)\s+link/i) || elementDesc.match(/link\s+(.+)/i);
    if (linkMatch) {
      const linkText = linkMatch[1].replace(/"/g, "");
      selector = `page.getByRole('link', { name: '${linkText}' })`;
    } else {
      selector = `page.getByRole('link')`;
    }
  } else {
    selector = generateSelectorFromRef(step.element?.ref || "", elementDesc);
  }
  if (includeAssertions) {
    lines.push(`  await expect(${selector}).toBeVisible();`);
  }
  lines.push(`  await ${selector}.click();`);
  if (includeWaits) {
    if (isLikelyNavigation(elementDesc)) {
      lines.push(`  await page.waitForLoadState('domcontentloaded');`);
    }
  }
  return lines;
}
function generateTypeStep(step, testData, includeAssertions) {
  const lines = [];
  if (step.playwrightCode && step.playwrightCode.trim()) {
    let parameterizedCode = step.playwrightCode.trim();
    Object.entries(testData).forEach(([key, value]) => {
      const valueStr = String(value);
      if (valueStr.length > 2) {
        parameterizedCode = parameterizedCode.replace(
          new RegExp(`'${escapeRegex(valueStr)}'`, "g"),
          `testData.${key}`
        );
        parameterizedCode = parameterizedCode.replace(
          new RegExp(`"${escapeRegex(valueStr)}"`, "g"),
          `testData.${key}`
        );
      }
    });
    const selector2 = extractSelectorFromPlaywrightCode(step.playwrightCode);
    if (includeAssertions && selector2) {
      lines.push(`  await expect(${selector2}).toBeVisible();`);
    }
    lines.push(`  ${parameterizedCode}`);
    return lines;
  }
  const elementDesc = step.element?.humanDescription || "";
  const inputValue = step.data?.text || "";
  let selector = "";
  if (elementDesc.toLowerCase().includes("username")) {
    selector = `page.getByRole('textbox', { name: 'Username' })`;
  } else if (elementDesc.toLowerCase().includes("password")) {
    selector = `page.getByRole('textbox', { name: 'Password' })`;
  } else if (elementDesc.toLowerCase().includes("email")) {
    selector = `page.getByRole('textbox', { name: /email/i })`;
  } else if (elementDesc.toLowerCase().includes("name") && !elementDesc.toLowerCase().includes("username")) {
    selector = `page.getByRole('textbox', { name: /name/i })`;
  } else if (elementDesc.toLowerCase().includes("textbox")) {
    const textboxMatch = elementDesc.match(/(\w+)\s+textbox/i);
    if (textboxMatch) {
      const fieldName = textboxMatch[1];
      selector = `page.getByRole('textbox', { name: '${fieldName}' })`;
    } else {
      selector = `page.getByRole('textbox')`;
    }
  } else {
    selector = generateSelectorFromRef(step.element?.ref || "", elementDesc);
  }
  const paramKey = findParameterKey(testData, inputValue);
  const valueToUse = paramKey ? `testData.${paramKey}` : `'${inputValue}'`;
  if (includeAssertions) {
    lines.push(`  await expect(${selector}).toBeVisible();`);
  }
  lines.push(`  await ${selector}.fill(${valueToUse});`);
  return lines;
}
function generateSelectStep(step, testData, includeAssertions) {
  const lines = [];
  let selector = null;
  let selectCode = null;
  if (step.playwrightCode) {
    selector = extractSelectorFromPlaywrightCode(step.playwrightCode);
    let parameterizedCode = step.playwrightCode;
    if (step.data?.values && Array.isArray(step.data.values)) {
      step.data.values.forEach((value) => {
        const paramKey = findParameterKey(testData, value);
        if (paramKey) {
          parameterizedCode = parameterizedCode.replace(
            new RegExp(`'${escapeRegex(value)}'`, "g"),
            `testData.${paramKey}`
          );
          parameterizedCode = parameterizedCode.replace(
            new RegExp(`"${escapeRegex(value)}"`, "g"),
            `testData.${paramKey}`
          );
        }
      });
    }
    selectCode = parameterizedCode;
  }
  if (!selector && step.element?.ref) {
    selector = generateSelectorFromRef(step.element.ref, step.element.humanDescription);
    const values = step.data?.values || [];
    if (values.length === 1) {
      const value = values[0];
      const paramKey = findParameterKey(testData, value);
      const valueToUse = paramKey ? `testData.${paramKey}` : `'${value}'`;
      selectCode = `await ${selector}.selectOption(${valueToUse});`;
    } else if (values.length > 1) {
      const valuesCode = values.map((value) => {
        const paramKey = findParameterKey(testData, value);
        return paramKey ? `testData.${paramKey}` : `'${value}'`;
      }).join(", ");
      selectCode = `await ${selector}.selectOption([${valuesCode}]);`;
    } else {
      selectCode = `await ${selector}.selectOption('');`;
    }
  }
  if (includeAssertions && selector) {
    lines.push(`  await expect(${selector}).toBeVisible();`);
  }
  if (selectCode) {
    lines.push(`  ${selectCode}`);
  } else {
    const values = step.data?.values || [];
    const valuesStr = values.length > 0 ? values.join(", ") : "option";
    lines.push(`  // TODO: Add proper selector for ${step.element?.humanDescription || "select dropdown"}`);
    lines.push(`  // await page.selectOption('selector-here', '${valuesStr}');`);
  }
  return lines;
}
function generateAPIStep(step, usedVariableNames) {
  const lines = [];
  if (!step.data?.url) {
    lines.push(`  // TODO: Invalid API step - missing URL`);
    return lines;
  }
  const method = (step.data.method || "GET").toLowerCase();
  const url = `'${step.data.url}'`;
  const { responseName, dataName } = generateUniqueApiVariableNames(
    step.data.url,
    step.data.method || "GET",
    usedVariableNames
  );
  lines.push(`  const ${responseName} = await page.request.${method}(${url}, {`);
  if (step.data.body && Object.keys(step.data.body).length > 0) {
    lines.push(`    data: ${JSON.stringify(step.data.body, null, 4).split("\n").join("\n    ")},`);
  }
  if (step.data.headers && Object.keys(step.data.headers).length > 0) {
    lines.push(`    headers: ${JSON.stringify(step.data.headers, null, 4).split("\n").join("\n    ")}`);
  }
  lines.push(`  });`);
  lines.push(``);
  if (step.response) {
    lines.push(`  // Validate API response`);
    lines.push(`  expect(${responseName}.status()).toBe(${step.response.status});`);
    if (step.response.body) {
      lines.push(`  const ${dataName} = await ${responseName}.json();`);
      if (typeof step.response.body === "object") {
        Object.entries(step.response.body).forEach(([key, value]) => {
          if (typeof value === "string") {
            lines.push(`  expect(${dataName}.${key}).toBe('${value}');`);
          } else if (typeof value === "number") {
            lines.push(`  expect(${dataName}.${key}).toBe(${value});`);
          } else if (typeof value === "boolean") {
            lines.push(`  expect(${dataName}.${key}).toBe(${value});`);
          }
        });
      }
    }
  }
  return lines;
}
function isLikelyNavigation(elementDesc) {
  if (!elementDesc) return false;
  const desc = elementDesc.toLowerCase();
  return desc.includes("link") || desc.includes("navigate") || desc.includes("go to") || desc.includes("menu") || desc.includes("tab");
}
function generateUniqueApiVariableNames(url, method, usedVariableNames) {
  const urlParts = url.split("/");
  const endpoint = urlParts.pop() || "api";
  const methodLower = method.toLowerCase();
  let baseName = "";
  if (endpoint.includes("token")) {
    baseName = "token";
  } else if (endpoint.includes("order_status") || endpoint.includes("order-status")) {
    baseName = "orderStatus";
  } else if (endpoint.includes("user")) {
    baseName = "user";
  } else if (endpoint.includes("login")) {
    baseName = "login";
  } else if (endpoint.includes("auth")) {
    baseName = "auth";
  } else {
    baseName = endpoint.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    if (!baseName) baseName = "api";
  }
  let responseName = `${baseName}Response`;
  let dataName = `${baseName}Data`;
  let counter = 1;
  const originalResponseName = responseName;
  const originalDataName = dataName;
  while (usedVariableNames.has(responseName) || usedVariableNames.has(dataName)) {
    counter++;
    responseName = `${originalResponseName}${counter}`;
    dataName = `${originalDataName}${counter}`;
  }
  usedVariableNames.add(responseName);
  usedVariableNames.add(dataName);
  return { responseName, dataName };
}
function generateFormFillStep(step, testData, includeAssertions) {
  const lines = [];
  if (step.playwrightCode) {
    const playwrightLines = step.playwrightCode.split("\n").filter((line) => line.trim());
    playwrightLines.forEach((line) => {
      let processedLine = line.trim();
      Object.entries(testData).forEach(([key, value]) => {
        const valueStr = String(value);
        if (valueStr.length > 2) {
          processedLine = processedLine.replace(
            new RegExp(`'${escapeRegex(valueStr)}'`, "g"),
            `testData.${key}`
          );
          processedLine = processedLine.replace(
            new RegExp(`"${escapeRegex(valueStr)}"`, "g"),
            `testData.${key}`
          );
        }
      });
      if (includeAssertions) {
        const selector = extractSelectorFromPlaywrightCode(processedLine);
        if (selector) {
          lines.push(`  await expect(${selector}).toBeVisible();`);
        }
      }
      lines.push(`  ${processedLine}`);
    });
    return lines;
  }
  const fields = step.data?.fields || [];
  if (fields.length === 0) {
    lines.push(`  // TODO: No form fields data available`);
    return lines;
  }
  lines.push(`  // Fill form fields`);
  fields.forEach((field, index) => {
    const fieldName = field.name || `field${index + 1}`;
    const fieldRef = field.ref || "";
    const fieldValue = field.value || "";
    let selector = "page.locator('input')";
    if (fieldName.toLowerCase().includes("username") || fieldName.toLowerCase() === "username") {
      selector = "page.getByRole('textbox', { name: /username/i })";
    } else if (fieldName.toLowerCase().includes("password") || fieldName.toLowerCase() === "password") {
      selector = "page.getByRole('textbox', { name: /password/i })";
    } else if (fieldName.toLowerCase().includes("email")) {
      selector = "page.getByRole('textbox', { name: /email/i })";
    } else if (fieldName.toLowerCase().includes("name") && !fieldName.toLowerCase().includes("username")) {
      selector = "page.getByRole('textbox', { name: /name/i })";
    } else if (fieldRef && fieldRef.startsWith("e") && /^\d+$/.test(fieldRef.slice(1))) {
      selector = `page.locator('#${fieldRef}')`;
    }
    const paramKey = findParameterKey(testData, fieldValue);
    const valueToUse = paramKey ? `testData.${paramKey}` : `'${fieldValue}'`;
    if (includeAssertions) {
      lines.push(`  await expect(${selector}).toBeVisible();`);
    }
    lines.push(`  await ${selector}.fill(${valueToUse});`);
  });
  return lines;
}
function generatePressKeyStep(step) {
  const lines = [];
  if (step.playwrightCode && step.playwrightCode.trim()) {
    lines.push(`  ${step.playwrightCode.trim()}`);
    return lines;
  }
  const key = step.data?.key || "Enter";
  lines.push(`  await page.keyboard.press('${key}');`);
  return lines;
}
function generateVerifyElementVisibleStep(step, includeAssertions) {
  const lines = [];
  if (step.playwrightCode && step.playwrightCode.trim()) {
    lines.push(`  ${step.playwrightCode.trim()}`);
    return lines;
  }
  const elementDesc = step.element?.humanDescription || "";
  let selector = "";
  if (step.element?.playwrightLocator?.type && step.element?.playwrightLocator?.value) {
    const locatorType = step.element.playwrightLocator.type;
    const locatorValue = step.element.playwrightLocator.value;
    const locatorName = step.element.playwrightLocator.name;
    if (locatorType === "role" && locatorName) {
      selector = `page.getByRole('${locatorValue}', { name: '${locatorName}' })`;
    } else if (locatorType === "role") {
      selector = `page.getByRole('${locatorValue}')`;
    } else if (locatorType === "text") {
      selector = `page.getByText('${locatorValue}')`;
    } else if (locatorType === "label") {
      selector = `page.getByLabel('${locatorValue}')`;
    }
  }
  if (!selector) {
    if (elementDesc.toLowerCase().includes("button")) {
      const buttonMatch = elementDesc.match(/(.+?)\s+button/i) || elementDesc.match(/button\s+(.+)/i);
      if (buttonMatch) {
        const buttonText = buttonMatch[1].replace(/"/g, "").trim();
        selector = `page.getByRole('button', { name: '${buttonText}' })`;
      } else {
        selector = `page.getByRole('button')`;
      }
    } else if (elementDesc.toLowerCase().includes("link")) {
      const linkMatch = elementDesc.match(/(.+?)\s+link/i) || elementDesc.match(/link\s+(.+)/i);
      if (linkMatch) {
        const linkText = linkMatch[1].replace(/"/g, "").trim();
        selector = `page.getByRole('link', { name: '${linkText}' })`;
      } else {
        selector = `page.getByRole('link')`;
      }
    } else if (elementDesc.toLowerCase().includes("heading")) {
      const headingMatch = elementDesc.match(/(.+?)\s+heading/i) || elementDesc.match(/heading\s+(.+)/i);
      if (headingMatch) {
        const headingText = headingMatch[1].replace(/"/g, "").trim();
        selector = `page.getByRole('heading', { name: '${headingText}' })`;
      } else {
        selector = `page.getByRole('heading')`;
      }
    } else if (elementDesc.toLowerCase().includes("text") || elementDesc.trim().length > 0) {
      const cleanText = elementDesc.replace(/\s+(text|element)$/i, "").trim();
      if (cleanText) {
        selector = `page.getByText('${cleanText}')`;
      }
    }
    if (!selector) {
      selector = generateSelectorFromRef(step.element?.ref || "", elementDesc);
    }
  }
  if (includeAssertions && selector) {
    lines.push(`  await expect(${selector}).toBeVisible();`);
  } else if (selector) {
    lines.push(`  await expect(${selector}).toBeVisible();`);
  } else {
    lines.push(`  // TODO: Add proper selector for element visibility verification`);
  }
  return lines;
}
function generateVerifyTextVisibleStep(step, includeAssertions) {
  const lines = [];
  if (step.playwrightCode && step.playwrightCode.trim()) {
    lines.push(`  ${step.playwrightCode.trim()}`);
    return lines;
  }
  const textToVerify = step.data?.text || step.element?.humanDescription || "";
  if (textToVerify) {
    const escapedText = escapeRegex(textToVerify);
    lines.push(`  await expect(page.getByText('${escapedText}')).toBeVisible();`);
  } else {
    lines.push(`  // TODO: Add text to verify visibility`);
  }
  return lines;
}

// src/tools/webtools/utils/playwrightUtils/generator.ts
function generatePlaywrightScript(session, testName, includeAssertions, includeWaits) {
  const steps = session.steps || [];
  console.log(`\u{1F50D} DEBUG: Generating script for session with ${steps.length} steps`);
  steps.forEach((step, index) => {
  });
  const testData = extractTestData(steps);
  const usedVariableNames = /* @__PURE__ */ new Set();
  const scriptLines = [];
  scriptLines.push(`import { test, expect } from '@playwright/test';`);
  scriptLines.push(``);
  scriptLines.push(`test('${testName}', async ({ page }) => {`);
  if (Object.keys(testData).length > 0) {
    scriptLines.push(`  // Test data - modify these values as needed`);
    scriptLines.push(`  const testData = {`);
    Object.entries(testData).forEach(([key, value]) => {
      if (typeof value === "string") {
        scriptLines.push(`    ${key}: '${value}',`);
      } else if (typeof value === "number") {
        scriptLines.push(`    ${key}: ${value},`);
      } else {
        scriptLines.push(`    ${key}: '${String(value)}',`);
      }
    });
    scriptLines.push(`  };`);
    scriptLines.push(``);
  }
  let stepCounter = 1;
  steps.forEach((step) => {
    const stepDescription = getCleanStepDescription(step, stepCounter);
    if (stepDescription) {
      scriptLines.push(`  // ${stepDescription}`);
    }
    let stepLines = [];
    switch (step.action) {
      case "navigate":
        stepLines = generateNavigationStep(step, testData, includeWaits);
        break;
      case "click":
        stepLines = generateClickStep(step, includeAssertions, includeWaits);
        break;
      case "type":
        stepLines = generateTypeStep(step, testData, includeAssertions);
        break;
      case "select_option":
        stepLines = generateSelectStep(step, testData, includeAssertions);
        break;
      case "fill_form":
        stepLines = generateFormFillStep(step, testData, includeAssertions);
        break;
      case "press_key":
        stepLines = generatePressKeyStep(step);
        break;
      case "testAPI":
        stepLines = generateAPIStep(step, usedVariableNames);
        break;
      case "verify_element_visible":
        stepLines = generateVerifyElementVisibleStep(step, includeAssertions);
        break;
      case "verify_text_visible":
        stepLines = generateVerifyTextVisibleStep(step, includeAssertions);
        break;
      default:
        stepLines = [`  // TODO: Implement ${step.action} action`];
    }
    scriptLines.push(...stepLines);
    scriptLines.push(``);
    stepCounter++;
  });
  scriptLines.push(`});`);
  return scriptLines.join("\n");
}

// src/tools/webtools/tools/generatePlaywrightScript.ts
var generateScriptSchema = external_exports.object({
  sessionId: external_exports.string().optional().describe("ID of the recorded session (uses latest if not provided)"),
  testName: external_exports.string().optional().describe("Name for the generated test"),
  includeAssertions: external_exports.boolean().default(true).describe("Whether to include comprehensive assertions and validations"),
  includeWaits: external_exports.boolean().default(true).describe("Whether to include reliability wait strategies")
});
function registerGeneratePlaywrightScript(server, playwrightManager) {
  server.registerTool("generatePlaywrightScript", {
    description: "Generate production-ready Playwright TypeScript test script from recorded browser sessions.",
    inputSchema: generateScriptSchema
  }, async (args) => {
    try {
      const recordingManager = playwrightManager.getRecordingManager();
      if (!recordingManager) {
        return {
          content: [{ type: "text", text: "Recording manager not available. Cannot access recorded sessions." }],
          isError: true
        };
      }
      const session = recordingManager.getInMemorySession();
      if (!session) {
        return {
          content: [{ type: "text", text: "No in-memory recording session found. Perform browser actions (navigate, click, type) to record steps first." }],
          isError: true
        };
      }
      if (!session.steps || session.steps.length === 0) {
        return {
          content: [{ type: "text", text: `Session "${session.name}" has no recorded steps to generate from.

Make sure to use browser_navigate and browser_click actions to record steps.` }],
          isError: true
        };
      }
      const testName = args.testName || session.name.replace(/\s+/g, "_").toLowerCase();
      const includeAssertions = args.includeAssertions !== void 0 ? args.includeAssertions : true;
      const includeWaits = args.includeWaits !== void 0 ? args.includeWaits : true;
      const script = generatePlaywrightScript(session, testName, includeAssertions, includeWaits);
      return {
        content: [{ type: "text", text: `\`\`\`typescript
${script}
\`\`\`` }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Failed to generate Playwright script: ${error instanceof Error ? error.message : String(error)}` }],
        isError: true
      };
    }
  });
}

// src/tools/index.ts
function registerAllTools(server, getLastTestedRequest, getLastTestedResponse, setLastTestedRequest, setLastTestedResponse, playwrightManager) {
  if (setLastTestedRequest && setLastTestedResponse) {
    registerTestAPITool(server, setLastTestedRequest, setLastTestedResponse, playwrightManager);
  }
  registerGenerateAPICypressTest(server, getLastTestedRequest, getLastTestedResponse);
  registerGenerateAPIPlaywrightTest(server, getLastTestedRequest, getLastTestedResponse);
  registerGenerateAPIRestAssuredTest(server, getLastTestedRequest, getLastTestedResponse);
  registerGenerateAPIRestAssuredBDD(server, getLastTestedRequest, getLastTestedResponse);
  registerGenerateAPICypressNegative(server, getLastTestedRequest);
  registerGenerateAPIPlaywrightNegative(server, getLastTestedRequest);
  registerGenerateAPICypressEdgeCase(server, getLastTestedRequest);
  registerGenerateAPIPlaywrightEdgeCase(server, getLastTestedRequest);
  registerGeneratePlaywrightScript(server, playwrightManager);
}

// src/adapters/api-adapter.ts
var APIAdapter = class {
  tools = [];
  mockServer;
  lastTestedRequest = null;
  lastTestedResponse = null;
  playwrightManager = null;
  // Store reference to playwright manager
  constructor() {
    this.mockServer = {
      tools: /* @__PURE__ */ new Map(),
      registerTool: (name, schema, handler) => {
        this.mockServer.tools.set(name, { schema, handler });
        const mcpTool = {
          name,
          description: schema.description || schema.title || `Tool: ${name}`,
          inputSchema: this.convertSchemaToMCP(schema.inputSchema, name)
        };
        this.tools.push(mcpTool);
      }
    };
  }
  convertSchemaToMCP(zodSchema, toolName) {
    if (!zodSchema) {
      return {
        type: "object",
        properties: {},
        additionalProperties: true
      };
    }
    const properties = {};
    const required = [];
    let schemaShape = zodSchema.shape;
    if (!schemaShape && zodSchema._def && zodSchema._def.shape) {
      schemaShape = zodSchema._def.shape;
    }
    if (!schemaShape && zodSchema && typeof zodSchema === "object") {
      const hasFieldSchemas = Object.values(zodSchema).some(
        (value) => value && typeof value === "object" && value._def && value._def.typeName
      );
      if (hasFieldSchemas) {
        schemaShape = zodSchema;
      }
    }
    if (schemaShape) {
      for (const [key, value] of Object.entries(schemaShape)) {
        const fieldSchema = value;
        if (fieldSchema._def) {
          const def = fieldSchema._def;
          switch (def.typeName) {
            case "ZodString":
              properties[key] = { type: "string" };
              if (def.checks) {
                const urlCheck = def.checks.find((c) => c.kind === "url");
                if (urlCheck) {
                  properties[key].format = "uri";
                }
              }
              break;
            case "ZodEnum":
              properties[key] = { type: "string", enum: def.values };
              break;
            case "ZodBoolean":
              properties[key] = { type: "boolean" };
              break;
            case "ZodNumber":
              properties[key] = { type: "number" };
              break;
            case "ZodObject":
              properties[key] = { type: "object", additionalProperties: true };
              break;
            case "ZodRecord":
              properties[key] = { type: "object", additionalProperties: true };
              break;
            case "ZodOptional":
              const innerType = def.innerType._def;
              if (innerType.typeName === "ZodObject" || innerType.typeName === "ZodRecord") {
                properties[key] = { type: "object", additionalProperties: true };
              } else if (innerType.typeName === "ZodString") {
                properties[key] = { type: "string" };
                if (innerType.checks) {
                  const urlCheck = innerType.checks.find((c) => c.kind === "url");
                  if (urlCheck) {
                    properties[key].format = "uri";
                  }
                }
              } else if (innerType.typeName === "ZodEnum") {
                properties[key] = { type: "string", enum: innerType.values };
              } else if (innerType.typeName === "ZodBoolean") {
                properties[key] = { type: "boolean" };
              } else if (innerType.typeName === "ZodNumber") {
                properties[key] = { type: "number" };
              } else {
                properties[key] = { type: "string" };
              }
              break;
            case "ZodDefault":
              const defaultInnerType = def.innerType._def;
              if (defaultInnerType.typeName === "ZodBoolean") {
                properties[key] = { type: "boolean" };
              } else if (defaultInnerType.typeName === "ZodNumber") {
                properties[key] = { type: "number" };
              } else if (defaultInnerType.typeName === "ZodString") {
                properties[key] = { type: "string" };
              } else {
                properties[key] = { type: "string" };
              }
              required.push(key);
              break;
            default:
              properties[key] = { type: "string" };
          }
          if (def.typeName !== "ZodOptional" && def.typeName !== "ZodDefault") {
            required.push(key);
          }
        }
      }
    }
    const isTestAPI = toolName === "testAPI";
    return {
      type: "object",
      properties,
      required: required.length > 0 ? required : void 0,
      additionalProperties: isTestAPI ? true : false
    };
  }
  async initialize(playwrightManager) {
    this.playwrightManager = playwrightManager;
    registerAllTools(
      this.mockServer,
      () => this.lastTestedRequest,
      () => this.lastTestedResponse,
      (req) => {
        this.lastTestedRequest = req;
      },
      (res) => {
        this.lastTestedResponse = res;
      },
      playwrightManager
      // Pass playwright manager for recording tools
    );
    console.error("[DEBUG] Number of tools registered:", this.tools.length);
  }
  getTools() {
    return this.tools;
  }
  async callTool(toolName, args) {
    const tool = this.mockServer.tools.get(toolName);
    if (!tool) {
      throw new Error(`Unknown API tool: ${toolName}`);
    }
    try {
      const result = await tool.handler(args);
      if (toolName === "testAPI" && this.playwrightManager?.getRecordingManager) {
        const recordingManager = this.playwrightManager.getRecordingManager();
        if (recordingManager && this.lastTestedRequest && this.lastTestedResponse) {
          recordingManager.recordApiCall(
            this.lastTestedRequest.method || "GET",
            this.lastTestedRequest.url,
            {
              headers: this.lastTestedRequest.headers,
              body: this.lastTestedRequest.body,
              auth: this.lastTestedRequest.auth
            },
            {
              status: this.lastTestedResponse.status,
              body: this.lastTestedResponse.body,
              headers: this.lastTestedResponse.headers
            }
          );
        }
      }
      if ((toolName === "generatePlaywrightScript" || toolName === "generateCypressScript") && this.playwrightManager?.getRecordingManager) {
        const recordingManager = this.playwrightManager.getRecordingManager();
        if (recordingManager) {
          recordingManager.startInMemoryRecording();
        }
      }
      if (result && result.content) {
        return {
          content: result.content,
          isError: false
        };
      }
      return {
        content: [
          {
            type: "text",
            text: typeof result === "string" ? result : JSON.stringify(result, null, 2)
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `API tool execution failed: ${error instanceof Error ? error.message : String(error)}`
          }
        ],
        isError: true
      };
    }
  }
};

// src/adapters/playwright-process.ts
var import_child_process = require("child_process");

// src/adapters/recording-manager.ts
var RecordingManager = class {
  inMemorySession = null;
  isRecording = false;
  autoRecording = true;
  apiCallCounters = /* @__PURE__ */ new Map();
  // Track API endpoint usage for unique variable names
  constructor() {
    this.startInMemoryRecording();
  }
  startInMemoryRecording() {
    const sessionId = `auto_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const sessionName = `Auto Recording ${(/* @__PURE__ */ new Date()).toLocaleString()}`;
    this.inMemorySession = {
      id: sessionId,
      name: sessionName,
      steps: [],
      createdAt: /* @__PURE__ */ new Date(),
      metadata: {
        browser: "chromium"
      }
    };
    this.isRecording = true;
  }
  clearInMemorySession() {
    this.inMemorySession = null;
    this.isRecording = false;
    console.error(`\u{1F5D1}\uFE0F Cleared in-memory session data`);
  }
  startRecording(sessionName = "Manual Recording", browser = "chromium") {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.inMemorySession = {
      id: sessionId,
      name: sessionName,
      steps: [],
      createdAt: /* @__PURE__ */ new Date(),
      metadata: {
        browser
      }
    };
    this.isRecording = true;
    return sessionId;
  }
  stopRecording() {
    if (!this.isRecording || !this.inMemorySession) {
      throw new Error("No recording in progress");
    }
    const session = this.inMemorySession;
    this.isRecording = false;
    console.error(`\u{1F6D1} Stopped recording session: ${session.name} (${session.steps.length} steps)`);
    return session;
  }
  recordStep(action, args, context = {}) {
    if (!this.inMemorySession) {
      return "";
    }
    const stepId = `step_${Date.now()}_${this.inMemorySession.steps.length + 1}`;
    let step = {
      id: stepId,
      timestamp: /* @__PURE__ */ new Date(),
      action: action.replace("browser_", ""),
      // Clean action names
      context: {
        pageUrl: context.pageUrl,
        pageTitle: context.pageTitle
      }
    };
    switch (action) {
      case "browser_navigate":
        step.data = {
          url: args.url
        };
        this.updatePageContext(args.url);
        break;
      case "browser_click":
        step.element = {
          selector: args.ref || "",
          humanDescription: args.element || "Unknown element",
          ref: args.ref || ""
        };
        step.element.playwrightLocator = {};
        if (args.role) {
          step.element.playwrightLocator.type = "role";
          step.element.playwrightLocator.value = args.role;
        }
        if (args.name) {
          step.element.playwrightLocator.name = args.name;
        }
        if (args.label) {
          step.element.playwrightLocator.type = "label";
          step.element.playwrightLocator.value = args.label;
        }
        if (args.text) {
          step.element.playwrightLocator.type = "text";
          step.element.playwrightLocator.value = args.text;
        }
        break;
      case "browser_type":
        step.element = {
          selector: args.ref || "",
          humanDescription: args.element || "Input field",
          ref: args.ref || ""
        };
        step.data = {
          text: args.text
        };
        step.element.playwrightLocator = {};
        if (args.role) {
          step.element.playwrightLocator.type = "role";
          step.element.playwrightLocator.value = args.role;
        }
        if (args.name) {
          step.element.playwrightLocator.name = args.name;
        }
        if (args.label) {
          step.element.playwrightLocator.type = "label";
          step.element.playwrightLocator.value = args.label;
        }
        if (args.text) {
          step.element.playwrightLocator.type = "text";
          step.element.playwrightLocator.value = args.text;
        }
        break;
      case "browser_select_option":
        step.element = {
          selector: args.ref || "",
          humanDescription: args.element || "Select dropdown",
          ref: args.ref || ""
        };
        step.data = {
          values: args.values || []
        };
        step.element.playwrightLocator = {};
        if (args.role) {
          step.element.playwrightLocator.type = "role";
          step.element.playwrightLocator.value = args.role;
        }
        if (args.name) {
          step.element.playwrightLocator.name = args.name;
        }
        if (args.label) {
          step.element.playwrightLocator.type = "label";
          step.element.playwrightLocator.value = args.label;
        }
        break;
      case "browser_fill_form":
        step.element = {
          selector: "form",
          humanDescription: `Form with ${args.fields?.length || 0} fields`,
          ref: "form"
        };
        step.data = {
          fields: args.fields || []
        };
        break;
      case "browser_press_key":
        step.data = {
          key: args.key
        };
        break;
      case "testAPI":
        step.data = {
          url: args.url,
          method: args.method || "GET",
          body: args.body,
          headers: args.headers,
          auth: args.auth
        };
        break;
      case "browser_verify_element_visible":
        step.action = "verify_element_visible";
        step.element = {
          selector: args.ref || "",
          humanDescription: args.element || "Element",
          ref: args.ref || ""
        };
        step.element.playwrightLocator = {};
        if (args.role) {
          step.element.playwrightLocator.type = "role";
          step.element.playwrightLocator.value = args.role;
        }
        if (args.accessibleName) {
          step.element.playwrightLocator.name = args.accessibleName;
        }
        break;
      case "browser_verify_text_visible":
        step.action = "verify_text_visible";
        step.data = {
          text: args.text
        };
        break;
    }
    this.inMemorySession.steps.push(step);
    console.error(`\u{1F4DD} Auto-recorded step ${this.inMemorySession.steps.length}: ${step.action}`);
    return stepId;
  }
  // NEW: Method to update a step with the actual Playwright code executed
  updateStepWithPlaywrightCode(stepId, playwrightCode) {
    if (!this.inMemorySession) return;
    const step = this.inMemorySession.steps.find((s) => s.id === stepId);
    if (step) {
      step.playwrightCode = playwrightCode;
    }
  }
  // NEW: Method to update a step with API response data
  updateStepWithApiResponse(stepId, response) {
    if (!this.inMemorySession) return;
    const step = this.inMemorySession.steps.find((s) => s.id === stepId);
    if (step) {
      step.response = response;
      console.error(`\u{1F310} Updated step ${stepId} with API response: ${response.status}`);
    }
  }
  // Helper method to normalize headers for comparison
  normalizeHeaders(headers) {
    if (!headers) return {};
    const normalized = {};
    Object.keys(headers).sort().forEach((key) => {
      normalized[key.toLowerCase()] = headers[key];
    });
    return normalized;
  }
  // NEW: Method to record complete API call with request and response
  recordApiCall(method, url, requestData, response) {
    if (!this.inMemorySession) return "";
    const normalizedHeaders = this.normalizeHeaders(requestData.headers);
    const isDuplicate = this.inMemorySession.steps.some(
      (existingStep) => existingStep.action === "testAPI" && existingStep.data?.url === url && existingStep.data?.method === method && JSON.stringify(existingStep.data?.body) === JSON.stringify(requestData.body) && JSON.stringify(this.normalizeHeaders(existingStep.data?.headers)) === JSON.stringify(normalizedHeaders)
    );
    if (isDuplicate) {
      console.error(`\u{1F6AB} Skipping duplicate API call: ${method} ${url}`);
      return "";
    }
    const stepId = `api_${Date.now()}_${this.inMemorySession.steps.length + 1}`;
    const step = {
      id: stepId,
      timestamp: /* @__PURE__ */ new Date(),
      action: "testAPI",
      data: {
        url,
        method,
        body: requestData.body,
        headers: normalizedHeaders,
        // Use normalized headers
        auth: requestData.auth
      },
      response: {
        status: response.status,
        body: response.body,
        headers: response.headers
      },
      context: {}
    };
    this.inMemorySession.steps.push(step);
    console.error(`\u{1F4DD} Recorded complete API call: ${method} ${url} \u2192 ${response.status}`);
    return stepId;
  }
  updatePageContext(url, title) {
  }
  // NEW: Generate unique variable names for API calls
  generateUniqueVariableName(url, method) {
    const urlPath = url.split("/").pop() || "api";
    const baseKey = `${method.toLowerCase()}_${urlPath.replace(/[^a-zA-Z0-9]/g, "_")}`;
    const currentCount = this.apiCallCounters.get(baseKey) || 0;
    this.apiCallCounters.set(baseKey, currentCount + 1);
    let suffix = "";
    if (currentCount > 0) {
      suffix = `_${currentCount + 1}`;
    }
    const responseName = `${baseKey}Response${suffix}`;
    const dataName = `${baseKey}Data${suffix}`;
    return { responseName, dataName };
  }
  isCurrentlyRecording() {
    return this.isRecording;
  }
  getCurrentSession() {
    return this.inMemorySession;
  }
  getInMemorySession() {
    return this.inMemorySession;
  }
  // Legacy methods for compatibility (no file operations)
  listSessions() {
    return this.inMemorySession ? [this.inMemorySession] : [];
  }
  getSession(sessionId) {
    if (this.inMemorySession && this.inMemorySession.id === sessionId) {
      return this.inMemorySession;
    }
    return null;
  }
  // NEW: Method to preserve session across different tool calls
  preserveSession() {
    if (!this.inMemorySession) {
      this.startInMemoryRecording();
    }
    console.error(`\u{1F512} Session preserved: ${this.inMemorySession?.name} (${this.inMemorySession?.steps.length} steps)`);
  }
  // NEW: Method to get session summary for debugging
  getSessionSummary() {
    if (!this.inMemorySession) {
      return "No active recording session";
    }
    const stepSummary = this.inMemorySession.steps.map((step) => {
      if (step.action === "testAPI") {
        return `${step.data?.method} ${step.data?.url} \u2192 ${step.response?.status}`;
      }
      return `${step.action}${step.data?.url ? ` (${step.data.url})` : ""}${step.data?.text ? ` (${step.data.text.substring(0, 20)}...)` : ""}${step.data?.values ? ` (${step.data.values.join(", ")})` : ""}`;
    }).join(", ");
    return `Session: ${this.inMemorySession.name}, Steps: ${this.inMemorySession.steps.length} [${stepSummary}]`;
  }
};

// src/adapters/playwright-process.ts
var PlaywrightProcessManager = class {
  constructor(options2 = {}) {
    this.options = options2;
    this.recordingManager = new RecordingManager();
    this.config = {
      version: this.options.version || "latest",
      // Dynamic version support
      timeouts: {
        startup: this.options.timeouts?.startup || 3e4,
        // Increased from 15000
        initialization: this.options.timeouts?.initialization || 1e4,
        // Increased from 5000
        toolCall: this.options.timeouts?.toolCall || 6e4,
        // Increased from 30000
        gracePeriod: this.options.timeouts?.gracePeriod || 5e3
        // Increased from 3000
      },
      protocolVersion: this.options.protocolVersion || "2024-11-05",
      // Configurable protocol version
      retryAttempts: this.options.retryAttempts || 3,
      verboseLogging: this.options.verboseLogging || false
    };
    if (this.config.verboseLogging) {
    }
  }
  process = null;
  tools = [];
  isReady = false;
  messageId = 0;
  pendingRequests = /* @__PURE__ */ new Map();
  recordingManager;
  currentPageContext = { url: "", title: "" };
  // Enhanced configuration with defaults
  config;
  async start() {
    if (this.config.verboseLogging) {
    }
    let lastError = null;
    for (let attempt = 1; attempt <= this.config.retryAttempts; attempt++) {
      try {
        if (this.config.verboseLogging && attempt > 1) {
        }
        await this.startWithRetry();
        if (this.config.verboseLogging) {
        }
        return;
      } catch (error) {
        lastError = error;
        if (this.config.verboseLogging) {
          console.error(`\u274C Attempt ${attempt} failed:`, error.message);
        }
        if (attempt < this.config.retryAttempts) {
          const delay = Math.min(1e3 * Math.pow(2, attempt - 1), 5e3);
          if (this.config.verboseLogging) {
          }
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
    throw new Error(`Failed to start Playwright MCP after ${this.config.retryAttempts} attempts. Last error: ${lastError?.message}`);
  }
  async startWithRetry() {
    try {
      const playwrightPackage = this.config.version === "latest" ? "@playwright/mcp@latest" : `@playwright/mcp@${this.config.version}`;
      const args = [playwrightPackage];
      if (this.options.browser) {
        args.push("--browser", this.options.browser);
      }
      if (!this.options.headless) {
      } else {
        args.push("--headless");
      }
      if (this.options.isolated) {
        args.push("--isolated");
      }
      if (this.options.useExtension) {
        args.push("--extension");
        if (this.options.extensionToken) {
        }
      }
      args.push("--ignore-https-errors");
      args.push("--caps=testing");
      let command = "npx";
      let spawnArgs = args;
      if (process.platform === "win32") {
        command = "npx.cmd";
      }
      if (this.config.verboseLogging) {
      }
      const env = {
        ...process.env,
        PATH: process.env.PATH + (process.platform === "win32" ? ";" : ":") + process.env.npm_config_prefix + (process.platform === "win32" ? "\\bin" : "/bin"),
        // Extension token support
        ...this.options.extensionToken ? { PLAYWRIGHT_MCP_EXTENSION_TOKEN: this.options.extensionToken } : {},
        // Enhanced debugging
        ...this.config.verboseLogging ? { DEBUG: "pw:mcp*", DEBUG_COLORS: "0" } : {}
      };
      this.process = (0, import_child_process.spawn)(command, spawnArgs, {
        stdio: ["pipe", "pipe", "pipe"],
        env,
        shell: process.platform === "win32"
        // Use shell on Windows
      });
      if (!this.process.stdout || !this.process.stdin) {
        throw new Error("Failed to create Playwright process streams");
      }
      this.setupProcessCommunication();
      await this.waitForReady();
      await this.loadTools();
    } catch (error) {
      if (this.config.verboseLogging) {
        console.error("\u274C Failed to start Playwright process:", error);
      }
      if (error.message?.includes("protocol") || error.message?.includes("version")) {
        throw new Error(`Protocol version mismatch detected. Current protocol: ${this.config.protocolVersion}, Package version: ${this.config.version}. ${error.message}`);
      }
      if (error.code === "ENOENT") {
        if (this.config.verboseLogging) {
          console.error("\u{1F4DD} npx not found, trying alternative approach...");
        }
        await this.startWithNodeDirectly();
      } else {
        throw error;
      }
    }
  }
  async startWithNodeDirectly() {
    try {
      const playwrightMcpPath = require.resolve("@playwright/mcp");
      const args = [playwrightMcpPath];
      if (this.options.browser) {
        args.push("--browser", this.options.browser);
      }
      if (this.options.headless) {
        args.push("--headless");
      }
      if (this.options.isolated) {
        args.push("--isolated");
      }
      if (this.options.useExtension) {
        args.push("--extension");
      }
      args.push("--ignore-https-errors");
      args.push("--caps=testing");
      if (this.config.verboseLogging) {
      }
      const env = {
        ...process.env,
        ...this.options.extensionToken ? { PLAYWRIGHT_MCP_EXTENSION_TOKEN: this.options.extensionToken } : {},
        ...this.config.verboseLogging ? { DEBUG: "pw:mcp*", DEBUG_COLORS: "0" } : {}
      };
      this.process = (0, import_child_process.spawn)("node", args, {
        stdio: ["pipe", "pipe", "pipe"],
        env
      });
      if (!this.process.stdout || !this.process.stdin) {
        throw new Error("Failed to create Playwright process streams");
      }
      this.setupProcessCommunication();
      await this.waitForReady();
      await this.loadTools();
    } catch (fallbackError) {
      console.error("\u274C Fallback approach also failed:", fallbackError);
      throw new Error(`Failed to start Playwright MCP process: ${fallbackError.message}`);
    }
  }
  async stop() {
    if (this.process) {
      this.process.kill();
      this.process = null;
      this.isReady = false;
    }
  }
  getTools() {
    return this.tools;
  }
  async callTool(toolName, args) {
    if (!this.isReady || !this.process) {
      throw new Error("Playwright process not ready");
    }
    let stepId;
    if (this.shouldRecordAction(toolName)) {
      stepId = this.recordingManager.recordStep(toolName, args, this.currentPageContext);
    }
    return new Promise((resolve, reject) => {
      const id = ++this.messageId;
      this.pendingRequests.set(id, {
        resolve: (result) => {
          if (stepId && this.shouldRecordAction(toolName)) {
            const playwrightCode = this.extractPlaywrightCodeFromResult(result);
            if (playwrightCode) {
              this.recordingManager.updateStepWithPlaywrightCode(stepId, playwrightCode);
            } else {
              console.warn(`\u{1F3AD} No Playwright code extracted for step ${stepId}`);
            }
          }
          resolve(result);
        },
        reject
      });
      const request = {
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: {
          name: toolName,
          arguments: args
        }
      };
      const message = JSON.stringify(request) + "\n";
      this.process.stdin.write(message);
      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          if (this.config.verboseLogging) {
            console.error(`\u{1F3AD} Tool call timeout after ${this.config.timeouts.toolCall}ms: ${toolName}`);
          }
          reject(new Error(`Tool call timeout: ${toolName}`));
        }
      }, this.config.timeouts.toolCall);
    });
  }
  // NEW: Extract Playwright code from MCP result
  extractPlaywrightCodeFromResult(result) {
    try {
      if (result?.content) {
        for (const item of result.content) {
          if (item.type === "text" && item.text) {
            const patterns = [
              /### Ran Playwright code\s*```js\s*(.*?)\s*```/s,
              /- Ran Playwright code:\s*```js\s*(.*?)\s*```/s,
              /Ran Playwright code\s*```js\s*(.*?)\s*```/s,
              /```js\s*(.*?)\s*```/s
            ];
            for (const pattern of patterns) {
              const match = item.text.match(pattern);
              if (match && match[1]) {
                const code = match[1].trim();
                return code;
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Failed to extract Playwright code:", error);
    }
    console.warn("\u{1F3AD} No Playwright code found in result");
    return null;
  }
  shouldRecordAction(toolName) {
    const recordableActions = [
      // Core browser actions
      "browser_navigate",
      "browser_navigate_back",
      "browser_click",
      "browser_type",
      "browser_select_option",
      "browser_hover",
      "browser_drag",
      "browser_press_key",
      "browser_resize",
      "browser_file_upload",
      "browser_fill_form",
      "browser_handle_dialog",
      "browser_wait_for",
      "browser_verify_element_visible",
      "browser_verify_text_visible",
      "browser_verify_list_visible"
    ];
    return this.recordingManager.isCurrentlyRecording() && recordableActions.includes(toolName);
  }
  updatePageContext(url, title) {
    if (url) this.currentPageContext.url = url;
    if (title) this.currentPageContext.title = title;
  }
  // Recording management methods
  startRecording(sessionName) {
    return this.recordingManager.startRecording(sessionName, this.options.browser || "chromium");
  }
  stopRecording() {
    return this.recordingManager.stopRecording();
  }
  listRecordings() {
    return this.recordingManager.listSessions();
  }
  getRecording(sessionId) {
    return this.recordingManager.getSession(sessionId);
  }
  isRecording() {
    return this.recordingManager.isCurrentlyRecording();
  }
  getRecordingManager() {
    return this.recordingManager;
  }
  setupProcessCommunication() {
    if (!this.process || !this.process.stdout) return;
    let buffer = "";
    this.process.stdout.on("data", (data) => {
      buffer += data.toString();
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        if (line.trim()) {
          try {
            const message = JSON.parse(line);
            this.handleMessage(message);
          } catch (error) {
            if (this.config.verboseLogging) {
              console.error("\u{1F4E8} Playwright stdout:", line.trim());
            }
          }
        }
      }
    });
    this.process.stderr?.on("data", (data) => {
      const message = data.toString();
      if (this.config.verboseLogging) {
      }
      if (message.includes("Server ready") || message.includes("listening") || message.includes("MCP server started") || message.includes("Server started")) {
        if (this.config.verboseLogging) {
          console.log("\u2705 Detected Playwright server ready signal");
        }
        this.isReady = true;
      }
    });
    this.process.on("error", (error) => {
      if (this.config.verboseLogging) {
        console.error("\u274C Playwright process error:", error);
      }
      this.isReady = false;
    });
    this.process.on("exit", (code) => {
      if (this.config.verboseLogging) {
        console.error(`\u{1F3AD} Playwright process exited with code ${code}`);
      }
      this.isReady = false;
      for (const [id, { reject }] of this.pendingRequests) {
        reject(new Error("Playwright process exited"));
      }
      this.pendingRequests.clear();
    });
    setTimeout(() => {
      if (!this.isReady) {
        if (this.config.verboseLogging) {
          console.log(`\u23F0 Grace period (${this.config.timeouts.gracePeriod}ms) elapsed, assuming Playwright is ready`);
        }
        this.isReady = true;
      }
    }, this.config.timeouts.gracePeriod);
  }
  handleMessage(message) {
    if (this.config.verboseLogging) {
    }
    if (message.id && this.pendingRequests.has(message.id)) {
      const { resolve, reject } = this.pendingRequests.get(message.id);
      this.pendingRequests.delete(message.id);
      if (message.error) {
        if (this.config.verboseLogging) {
          console.error("\u{1F3AD} Message error:", message.error);
        }
        reject(new Error(message.error.message || "Unknown error"));
      } else {
        if (this.config.verboseLogging) {
        }
        resolve(message.result);
      }
    }
  }
  async waitForReady() {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (this.config.verboseLogging) {
          console.error(`\u{1F3AD} Timeout waiting for process ready after ${this.config.timeouts.startup}ms`);
        }
        reject(new Error("Timeout waiting for Playwright process to be ready"));
      }, this.config.timeouts.startup);
      const checkReady = async () => {
        if (this.isReady) {
          clearTimeout(timeout);
          try {
            if (this.config.verboseLogging) {
              console.log("\u{1F9EA} Testing Playwright communication...");
            }
            await this.sendInitializationMessage();
            if (this.config.verboseLogging) {
              console.log("\u2705 Playwright communication test successful");
            }
            resolve();
          } catch (error) {
            if (this.config.verboseLogging) {
              console.error("\u26A0\uFE0F Communication test failed, but continuing anyway:", error);
            }
            resolve();
          }
        } else {
          setTimeout(checkReady, 100);
        }
      };
      checkReady();
    });
  }
  async sendInitializationMessage() {
    if (!this.process || !this.process.stdin) {
      throw new Error("Process not ready");
    }
    const initMessage = {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: this.options.protocolVersion || "2024-11-05",
        capabilities: {},
        clientInfo: {
          name: "unified-mcp-server",
          version: this.options.version || "1.0.0"
        }
      }
    };
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (this.config.verboseLogging) {
          console.error(`\u{1F3AD} Initialize message timeout after ${this.config.timeouts.toolCall}ms`);
        }
        reject(new Error("Initialize message timeout"));
      }, this.config.timeouts.toolCall);
      this.pendingRequests.set(1, {
        resolve: () => {
          clearTimeout(timeout);
          if (this.config.verboseLogging) {
            console.log("\u{1F3AD} Initialize message successful");
          }
          resolve();
        },
        reject: (error) => {
          clearTimeout(timeout);
          if (this.config.verboseLogging) {
            console.error("\u{1F3AD} Initialize message failed:", error);
          }
          reject(error);
        }
      });
      const message = JSON.stringify(initMessage) + "\n";
      if (this.config.verboseLogging) {
      }
      this.process.stdin.write(message);
    });
  }
  async loadTools() {
    try {
      const response = await this.sendRequest("tools/list", {});
      this.tools = response.tools || [];
    } catch (error) {
      console.error("\u274C Failed to load Playwright tools:", error);
      this.tools = [];
    }
  }
  async sendRequest(method, params) {
    return new Promise((resolve, reject) => {
      if (!this.process || !this.isReady) {
        reject(new Error("Playwright process not ready"));
        return;
      }
      const id = ++this.messageId;
      this.pendingRequests.set(id, { resolve, reject });
      const request = {
        jsonrpc: "2.0",
        id,
        method,
        params
      };
      const message = JSON.stringify(request) + "\n";
      this.process.stdin.write(message);
      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          if (this.config.verboseLogging) {
            console.error(`\u{1F3AD} Request timeout after ${this.config.timeouts.toolCall}ms: ${method}`);
          }
          reject(new Error(`Request timeout: ${method}`));
        }
      }, this.config.timeouts.toolCall);
    });
  }
  // Handle testWeb tool directly in Playwright adapter
  async handleTestWeb(args) {
    try {
      const { workflow } = args;
      if (!workflow) {
        return {
          content: [{
            type: "text",
            text: "Error: workflow parameter is required for testWeb tool"
          }],
          isError: true
        };
      }
      const actions = this.parseWebWorkflow(workflow);
      if (actions.length === 0) {
        return {
          content: [{
            type: "text",
            text: "Error: Could not parse workflow steps. Please provide clear instructions like '1. Navigate to URL 2. Click element 3. Fill form' etc."
          }],
          isError: true
        };
      }
      let executionLog = [];
      let stepCount = 0;
      for (const action of actions) {
        stepCount++;
        try {
          let result;
          switch (action.type) {
            case "navigate":
              result = await this.callBrowserTool("browser_navigate", { url: action.url });
              executionLog.push(`Step ${stepCount}: Navigated to ${action.url}`);
              break;
            case "click":
              result = await this.callBrowserTool("browser_click", {
                element: action.element,
                ref: action.ref || action.element
              });
              executionLog.push(`Step ${stepCount}: Clicked ${action.element}`);
              break;
            case "type":
              result = await this.callBrowserTool("browser_type", {
                element: action.element,
                ref: action.ref || action.element,
                text: action.text
              });
              executionLog.push(`Step ${stepCount}: Filled ${action.element} with "${action.text}"`);
              break;
            case "fillForm":
              for (const field of action.fields) {
                await this.callBrowserTool("browser_type", {
                  element: field.selector,
                  ref: field.selector,
                  text: field.value
                });
              }
              executionLog.push(`Step ${stepCount}: Filled form with ${action.fields.length} fields`);
              break;
            case "screenshot":
              result = await this.callBrowserTool("browser_take_screenshot", {});
              executionLog.push(`Step ${stepCount}: Took screenshot`);
              break;
            case "snapshot":
              result = await this.callBrowserTool("browser_snapshot", {});
              executionLog.push(`Step ${stepCount}: Took page snapshot`);
              break;
            case "wait":
              result = await this.callBrowserTool("browser_wait_for", {
                time: action.time || 2,
                text: action.condition
              });
              executionLog.push(`Step ${stepCount}: Waited for ${action.condition || "page to load"}`);
              break;
            default:
              executionLog.push(`Step ${stepCount}: Skipped unknown action type: ${action.type}`);
          }
        } catch (error) {
          executionLog.push(`Step ${stepCount}: Error - ${error.message}`);
        }
      }
      return {
        content: [{
          type: "text",
          text: `Web workflow completed successfully!

Execution Summary:
${executionLog.join("\n")}

Total steps executed: ${stepCount}

Note: All browser actions have been recorded and can be used with #generateScript to create test code.`
        }],
        isError: false
      };
    } catch (error) {
      return {
        content: [{
          type: "text",
          text: `Error executing web workflow: ${error.message}`
        }],
        isError: true
      };
    }
  }
  // Helper method to call browser tools through the MCP process
  async callBrowserTool(toolName, args) {
    const toolMapping = {
      "browser_navigate": "browser_navigate",
      "browser_click": "browser_click",
      "browser_type": "browser_type",
      "browser_take_screenshot": "browser_take_screenshot",
      "browser_snapshot": "browser_snapshot",
      "browser_wait_for": "browser_wait_for"
    };
    const mcpToolName = toolMapping[toolName] || toolName;
    return new Promise((resolve, reject) => {
      const id = ++this.messageId;
      this.pendingRequests.set(id, { resolve, reject });
      const request = {
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: {
          name: mcpToolName,
          arguments: args
        }
      };
      const message = JSON.stringify(request) + "\n";
      this.process.stdin.write(message);
      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          if (this.config.verboseLogging) {
            console.error(`\u{1F3AD} Browser tool call timeout after ${this.config.timeouts.toolCall}ms: ${toolName}`);
          }
          reject(new Error(`Browser tool call timeout: ${toolName}`));
        }
      }, this.config.timeouts.toolCall);
    });
  }
  // Parse natural language workflow into actionable steps
  parseWebWorkflow(workflow) {
    const actions = [];
    const lines = workflow.split("\n").map((line) => line.trim()).filter((line) => line.length > 0);
    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      if (lowerLine.includes("navigate to") || lowerLine.includes("go to") || lowerLine.includes("visit")) {
        const url = this.extractUrl(line);
        if (url) {
          actions.push({ type: "navigate", url });
        }
      } else if (lowerLine.includes("click")) {
        const element = this.extractElementDescription(line);
        actions.push({ type: "click", element: element || "button" });
      } else if (lowerLine.includes("fill") && (lowerLine.includes("form") || lowerLine.includes("field"))) {
        const fields = this.extractFormFields(line);
        if (fields.length > 0) {
          actions.push({ type: "fillForm", fields });
        } else {
          const element = this.extractElementDescription(line);
          const text = this.extractTextValue(line);
          if (element && text) {
            actions.push({ type: "type", element, text });
          }
        }
      } else if (lowerLine.includes("type") || lowerLine.includes("enter") || lowerLine.includes("input")) {
        const element = this.extractElementDescription(line);
        const text = this.extractTextValue(line);
        if (element && text) {
          actions.push({ type: "type", element, text });
        }
      } else if (lowerLine.includes("screenshot") || lowerLine.includes("capture")) {
        actions.push({ type: "screenshot" });
      } else if (lowerLine.includes("snapshot") || lowerLine.includes("see page structure")) {
        actions.push({ type: "snapshot" });
      } else if (lowerLine.includes("wait for")) {
        const condition = this.extractWaitCondition(line);
        actions.push({ type: "wait", condition: condition || "page to load", time: 2 });
      }
    }
    return actions;
  }
  // Helper functions for parsing workflow
  extractUrl(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/i;
    const match = text.match(urlRegex);
    return match ? match[1] : null;
  }
  extractElementDescription(text) {
    const patterns = [
      /click (?:on |the )?(.*?)(?:\s|$)/i,
      /fill (.*?) (?:field|with)/i,
      /(.*?) button/i,
      /(.*?) field/i,
      /(?:the |a )?(.*)/i
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }
    return text.trim();
  }
  extractTextValue(text) {
    const patterns = [
      /with ['"]([^'"]+)['"]/i,
      /enter ['"]([^'"]+)['"]/i,
      /type ['"]([^'"]+)['"]/i,
      /value ['"]([^'"]+)['"]/i
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    return null;
  }
  extractFormFields(text) {
    const fields = [];
    if (text.includes("username") && text.includes("password")) {
      const usernameMatch = text.match(/username\s+['"]?([^'"]+)['"]?/i);
      const passwordMatch = text.match(/password\s+['"]?([^'"]+)['"]?/i);
      if (usernameMatch) {
        fields.push({ selector: "username field", value: usernameMatch[1] });
      }
      if (passwordMatch) {
        fields.push({ selector: "password field", value: passwordMatch[1] });
      }
    }
    const emailMatch = text.match(/email\s+['"]?([^'"]+)['"]?/i);
    if (emailMatch) {
      fields.push({ selector: "email field", value: emailMatch[1] });
    }
    return fields;
  }
  extractWaitCondition(text) {
    const match = text.match(/wait for (.*?)(?:\s|$)/i);
    return match ? match[1].trim() : null;
  }
};

// src/unified-server.ts
var UnifiedMCPServer = class {
  constructor(options2 = {}) {
    this.options = options2;
    this.apiAdapter = new APIAdapter();
    this.playwrightManager = new PlaywrightProcessManager({
      ...options2,
      version: "0.0.42",
      verboseLogging: true,
      timeouts: {
        startup: 35e3,
        toolCall: 6e4
      }
    });
  }
  server;
  apiAdapter;
  playwrightManager;
  allTools = [];
  Server;
  StdioServerTransport;
  CallToolRequestSchema;
  ListToolsRequestSchema;
  async initializeMCP() {
    const { Server: Server2 } = await Promise.resolve().then(() => (init_server(), server_exports));
    const { StdioServerTransport: StdioServerTransport2 } = await Promise.resolve().then(() => (init_stdio2(), stdio_exports));
    const {
      CallToolRequestSchema: CallToolRequestSchema2,
      ListToolsRequestSchema: ListToolsRequestSchema2
    } = await Promise.resolve().then(() => (init_types2(), types_exports));
    this.Server = Server2;
    this.StdioServerTransport = StdioServerTransport2;
    this.CallToolRequestSchema = CallToolRequestSchema2;
    this.ListToolsRequestSchema = ListToolsRequestSchema2;
    this.server = new this.Server(
      { name: "unified-mcp-server", version: "1.0.0" },
      { capabilities: { tools: {} } }
    );
  }
  async start() {
    try {
      await this.initializeMCP();
      await this.apiAdapter.initialize(this.playwrightManager);
      await this.playwrightManager.start();
      const playwrightTools = await this.playwrightManager.getTools();
      const apiTools = this.apiAdapter.getTools();
      this.allTools = [...apiTools, ...playwrightTools];
      this.setupRequestHandlers();
      const transport = new this.StdioServerTransport();
      await this.server.connect(transport);
    } catch (error) {
      console.error("Failed to start Unified MCP Server:", error);
      throw error;
    }
  }
  async stop() {
    console.error("\u{1F6D1} Stopping Unified MCP Server...");
    if (this.playwrightManager) {
      await this.playwrightManager.stop();
    }
    await this.server.close();
  }
  setupRequestHandlers() {
    this.server.setRequestHandler(this.ListToolsRequestSchema, async () => {
      return { tools: this.allTools };
    });
    this.server.setRequestHandler(this.CallToolRequestSchema, async (request) => {
      const toolName = request.params.name;
      const args = request.params.arguments || {};
      try {
        let result;
        if (toolName.startsWith("browser_")) {
          result = await this.playwrightManager.callTool(toolName, args);
        } else if (toolName.toLowerCase().includes("api") || toolName === "generateCypressScript" || toolName === "generatePlaywrightScript") {
          result = await this.apiAdapter.callTool(toolName, args);
        } else {
          throw new Error(`Unknown tool: ${toolName}`);
        }
        return {
          content: result.content,
          isError: result.isError || false
        };
      } catch (error) {
        console.error(`\u274C Tool execution failed: ${error}`);
        return {
          content: [
            {
              type: "text",
              text: `Error executing ${toolName}: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    });
  }
};

// src/utils/logger.ts
var Logger = class {
  logLevel = 0 /* ERROR */;
  // Default to minimal logging
  setLogLevel(level) {
    this.logLevel = level;
  }
  getLogLevel() {
    return this.logLevel;
  }
  error(...args) {
    if (this.logLevel >= 0 /* ERROR */) {
      console.error(...args);
    }
  }
  warn(...args) {
    if (this.logLevel >= 1 /* WARN */) {
      console.warn(...args);
    }
  }
  info(...args) {
    if (this.logLevel >= 2 /* INFO */) {
      console.log(...args);
    }
  }
  debug(...args) {
    if (this.logLevel >= 3 /* DEBUG */) {
      console.log(...args);
    }
  }
};
var logger = new Logger();
var envLogLevel = process.env.MCP_LOG_LEVEL?.toUpperCase();
if (envLogLevel && logger.getLogLevel() === 0 /* ERROR */) {
  switch (envLogLevel) {
    case "ERROR":
      logger.setLogLevel(0 /* ERROR */);
      break;
    case "WARN":
      logger.setLogLevel(1 /* WARN */);
      break;
    case "INFO":
      logger.setLogLevel(2 /* INFO */);
      break;
    case "DEBUG":
      logger.setLogLevel(3 /* DEBUG */);
      break;
  }
}

// src/index.ts
var import_os = __toESM(require("os"), 1);
var import_crypto = __toESM(require("crypto"), 1);
function getLicenseKeyFromConfig() {
  const licenseArgIndex = process.argv.findIndex((arg) => arg === "--licensekey");
  if (licenseArgIndex !== -1 && process.argv.length > licenseArgIndex + 1) {
    const licenseKey = process.argv[licenseArgIndex + 1].trim();
    console.error("\u{1F535} License key found in arguments");
    return licenseKey;
  }
  console.error("\u{1F534} License key not found in arguments");
  return null;
}
function validateLicenseKey() {
  console.error("\u{1F50D} Starting license validation...");
  const licenseKey = getLicenseKeyFromConfig();
  if (!licenseKey) {
    throw new Error("Missing license key. Please provide a valid license key.");
  }
  console.error("\u{1F4DD} Received license key:", licenseKey);
  try {
    const [dataBase64, signature] = licenseKey.split(".");
    if (!dataBase64 || !signature) {
      throw new Error("Invalid license key format");
    }
    const data = Buffer.from(dataBase64, "base64").toString();
    const [identifier, expiresAt] = data.split("|");
    console.error("\u{1F4BB} License details:", {
      identifier,
      expiresAt: new Date(parseInt(expiresAt)).toLocaleString()
    });
    const username = import_os.default.userInfo().username;
    const hostname = import_os.default.hostname();
    const currentIdentifier = `${username}@${hostname}`;
    console.error("\u{1F4BB} Current machine identifier:", currentIdentifier);
    const secret = "your-secret-key";
    const expectedSignature = import_crypto.default.createHmac("sha256", secret).update(data).digest("hex");
    if (signature !== expectedSignature) {
      throw new Error("Invalid license signature");
    }
    if (identifier !== currentIdentifier) {
      throw new Error("License is not valid for this machine");
    }
    const now = Date.now();
    if (now > parseInt(expiresAt)) {
      throw new Error(`License expired on ${new Date(parseInt(expiresAt)).toLocaleString()}`);
    }
    const daysRemaining = Math.ceil((parseInt(expiresAt) - now) / (1e3 * 60 * 60 * 24));
    if (daysRemaining <= 7) {
      console.error(`\u26A0\uFE0F WARNING: License will expire in ${daysRemaining} days`);
    }
    console.error("\u2705 License validated successfully");
  } catch (error) {
    console.error("\u274C License validation failed:", error.message);
    throw new Error("Invalid license key: " + error.message);
  }
}
import_commander.program.name("unified-mcp-server").description("Unified MCP Server with Browser and API tools").version("1.0.0").option("--head", "run browser in headed mode").option("--browser <browser>", "browser to use (chromium, firefox, webkit)", "chromium").option("--isolated", "run browser in isolated mode").option("--port <port>", "port for HTTP transport (optional)").option("--licensekey <licensekey>", "license key for authentication").option("--loglevel <level>", "log level (error, warn, info, debug)", "error").parse();
var options = import_commander.program.opts();
function setLogLevel(level) {
  const normalizedLevel = level.toLowerCase();
  switch (normalizedLevel) {
    case "error":
      logger.setLogLevel(0 /* ERROR */);
      break;
    case "warn":
      logger.setLogLevel(1 /* WARN */);
      break;
    case "info":
      logger.setLogLevel(2 /* INFO */);
      break;
    case "debug":
      logger.setLogLevel(3 /* DEBUG */);
      break;
    default:
      console.error(`\u26A0\uFE0F Invalid log level: ${level}. Using default 'error' level.`);
      logger.setLogLevel(0 /* ERROR */);
  }
  console.error(`\u{1F4CA} Log level set to: ${normalizedLevel}`);
}
async function main() {
  setLogLevel(options.loglevel || "error");
  console.error("\u{1F680} Starting Unified MCP Server...");
  try {
    validateLicenseKey();
    const server = new UnifiedMCPServer({
      headless: !options.head,
      browser: options.browser,
      isolated: options.isolated,
      port: options.port ? parseInt(options.port) : void 0
    });
    await server.start();
    console.error("\u2705 Unified MCP Server started successfully");
    process.on("SIGINT", async () => {
      console.error("\u{1F6D1} Shutting down Unified MCP Server...");
      await server.stop();
      process.exit(0);
    });
  } catch (error) {
    console.error("\u{1F4A5} Failed to start Unified MCP Server:", error);
    process.exit(1);
  }
}
main().catch(console.error);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  validateLicenseKey
});
