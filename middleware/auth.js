export const isLoggedIn = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    req.session.error = "Please login first";
    res.redirect("/auth/login");
  }
};

export const isGuest = (req, res, next) => {
  if (!req.session.user) {
    return next();
  }
  res.redirect("/posts");
};