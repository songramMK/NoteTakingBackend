const jwt = require("jsonwebtoken");
const GenRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET_KEY, {
    expiresIn: process.env.JWT_REFRESH_TOKEN_SECRET_TIME,
  });
};
const GenAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_TOKEN_SECRET_KEY, {
    expiresIn: process.env.JWT_ACCESS_TOKEN_SECRET_TIME,
  });
};
const GenAccessTokenPayload = () => {
  const Cookie = {
    secure: false,
    httpOnly: true,
    smaeSite: "lax",
    maxAge: Number(process.env.JWT_ACCESS_TOKEN_MAX_AGE) * 24 * 60 * 60 * 1000,
  };
  return Cookie;
};
const GenRefreshTokenPayload = () => {
  const Cookie = {
    secure: false,
    httpOnly: true,
    smaeSite: "strict",
    maxAge: Number(process.env.JWT_REFRESH_TOKEN_MAX_AGE) * 24 * 60 * 60 * 1000,
  };
  return Cookie;
};

const GenVerifyAccessToken = (AccessToken) => {
  return jwt.verify(AccessToken, process.env.JWT_ACCESS_TOKEN_SECRET_KEY);
};

const GenVerifyRefreshToken = (RefreshToken) => {
  return jwt.verify(RefreshToken, process.env.JWT_REFRESH_TOKEN_SECRET_KEY);
};

module.exports = {
  GenAccessToken,
  GenRefreshToken,
  GenRefreshTokenPayload,
  GenAccessTokenPayload,
  GenVerifyAccessToken,
  GenVerifyRefreshToken,
};
